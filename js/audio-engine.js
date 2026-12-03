(function () {
  const STORAGE_ENGINE_STATE_KEY = "psr_sx_audio_engine_state_v1";
  const IDB_DB_NAME = "psr_sx_workstation_media_db_v1";
  const IDB_STORE_MEDIA = "media_blobs";
  const IDB_STORE_STYLES = "style_documents";

  const FALLBACK_GM_NAMES = {
    0: "Acoustic Grand Piano",
    4: "Electric Piano 1",
    21: "Accordion",
    23: "Tango Accordion",
    24: "Acoustic Guitar (Nylon)",
    25: "Acoustic Guitar (Steel)",
    27: "Electric Guitar (Clean)",
    28: "Electric Guitar (Muted)",
    32: "Acoustic Bass",
    33: "Electric Bass (Finger)",
    34: "Electric Bass (Pick)",
    36: "Slap Bass 1",
    48: "String Ensemble 1",
    49: "String Ensemble 2",
    56: "Trumpet",
    61: "Brass Section",
    73: "Flute",
    81: "Lead 2 (Sawtooth)"
  };

  class AudioEngine {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.leadBus = null;
      this.accompanimentBus = null;
      this.drumBus = null;
      this.reverbConvolver = null;
      this.reverbSendGain = null;

      this.styleEqLow = null;
      this.styleEqMid = null;
      this.styleEqHigh = null;

      this.bassEditInput = null;
      this.bassEditOutput = null;
      this.bassCompNode = null;
      this.bassLowEq = null;
      this.bassMidEq = null;
      this.bassHighEq = null;

      this.guitarEditInput = null;
      this.guitarEditOutput = null;
      this.guitarDriveNode = null;
      this.guitarChorusDelay = null;
      this.guitarChorusGain = null;
      this.guitarDelayNode = null;
      this.guitarDelayFeedback = null;
      this.guitarDelayWet = null;
      this.guitarLowEq = null;
      this.guitarMidEq = null;
      this.guitarHighEq = null;

      this.channelEditNodes = {};
      this.activeVoices = new Map();

      this.bufferSize = 256;
      this.otsSilentOnAssign = true;

      this.bassEditConfig = {
        octave: 0,
        volume: 1.0,
        sustainAmount: 0.65,
        compAmount: 0.45,
        lowDb: 2.5,
        midDb: 0.5,
        highDb: 1.5
      };

      this.guitarEditConfig = {
        octave: 0,
        volume: 1.0,
        sustainAmount: 0.65,
        chorusMix: 0.25,
        reverbMix: 0.24,
        delayMix: 0.14,
        driveAmount: 0.12,
        lowDb: 1.0,
        midDb: 2.0,
        highDb: 2.5
      };

      this.channelEditConfigs = {};

      this.sf2Banks = [];
      this.activeSf2BankId = null;
      this.sf2Presets = [];
      this.sf2Enabled = false;
      this.sf2Assignments = { r1: -1, r2: -1 };

      this.padBuffers = [null, null, null, null];
      this.padNames = ["", "", "", ""];

      this.channelWavSamples = [];
      this.channelSampleMap = {};
      this.channelInstrumentMap = {};

      this.drumWavMap = {};
      this.drumWavNames = {};
      this.drumWavParams = {};

      this.activeDrumKitBank = { msb: 127, lsb: 0, program: 1 };
      this.sampleLibrary = [];

      this.songBuffer = null;
      this.songSource = null;
      this.songPlaying = false;
      this.songLoop = false;

      this.midiOctaveShift = 0;
      this.midiChannelOctaves = {};
      this.midiChannelNotes = {};

      this.idbDb = null;
      this.persistenceReady = false;
    }

    setOtsSilentOnAssign(flag) {
      this.otsSilentOnAssign = Boolean(flag);
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      if (!this.masterGain) {
        this._buildAudioGraph();
      }
      return this.ctx;
    }

    _createImpulseResponse(duration = 1.35, decay = 2.6) {
      const ctx = this.ctx;
      if (!ctx) return null;
      const len = Math.max(1, Math.floor(ctx.sampleRate * duration));
      const impulse = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const data = impulse.getChannelData(ch);
        for (let i = 0; i < len; i++) {
          const env = Math.pow(1 - i / len, decay);
          data[i] = (Math.random() * 2 - 1) * env;
        }
      }
      return impulse;
    }

    _makeDistortionCurve(amount = 0.2) {
      const k = Math.max(1, amount * 120);
      const nSamples = 256;
      const curve = new Float32Array(nSamples);
      for (let i = 0; i < nSamples; ++i) {
        const x = (i * 2) / nSamples - 1;
        curve[i] = ((3 + k) * x * 20 * (Math.PI / 180)) / (Math.PI + k * Math.abs(x));
      }
      return curve;
    }

    _buildAudioGraph() {
      const ctx = this.ctx;
      if (!ctx) return;

      this.masterGain = ctx.createGain();
      this.masterGain.gain.value = 0.85;

      this.reverbConvolver = ctx.createConvolver();
      this.reverbConvolver.buffer = this._createImpulseResponse(1.3, 2.5);
      this.reverbSendGain = ctx.createGain();
      this.reverbSendGain.gain.value = 0.22;
      this.reverbConvolver.connect(this.reverbSendGain);
      this.reverbSendGain.connect(this.masterGain);

      this.styleEqLow = ctx.createBiquadFilter();
      this.styleEqLow.type = "lowshelf";
      this.styleEqLow.frequency.value = 180;
      this.styleEqLow.gain.value = 2;

      this.styleEqMid = ctx.createBiquadFilter();
      this.styleEqMid.type = "peaking";
      this.styleEqMid.frequency.value = 1100;
      this.styleEqMid.Q.value = 1.0;
      this.styleEqMid.gain.value = 0;

      this.styleEqHigh = ctx.createBiquadFilter();
      this.styleEqHigh.type = "highshelf";
      this.styleEqHigh.frequency.value = 4500;
      this.styleEqHigh.gain.value = 2;

      this.leadBus = ctx.createGain();
      this.leadBus.gain.value = 0.92;

      this.accompanimentBus = ctx.createGain();
      this.accompanimentBus.gain.value = 0.82;

      this.drumBus = ctx.createGain();
      this.drumBus.gain.value = 0.95;

      this.leadBus.connect(this.masterGain);
      this.drumBus.connect(this.masterGain);

      this.accompanimentBus.connect(this.styleEqLow);
      this.styleEqLow.connect(this.styleEqMid);
      this.styleEqMid.connect(this.styleEqHigh);
      this.styleEqHigh.connect(this.masterGain);

      this.masterGain.connect(ctx.destination);

      this._buildBassChain();
      this._buildGuitarChain();
      [13, 14, 15, 16].forEach((ch) => this._buildChannelChain(ch));
    }

    _buildBassChain() {
      const ctx = this.ctx;
      if (!ctx || !this.accompanimentBus) return;
      const cfg = this.bassEditConfig;

      this.bassEditInput = ctx.createGain();
      this.bassEditInput.gain.value = 1.0;

      this.bassCompNode = ctx.createDynamicsCompressor();
      this.bassCompNode.threshold.value = -18;
      this.bassCompNode.knee.value = 18;
      this.bassCompNode.ratio.value = 2 + (cfg.compAmount || 0) * 8;
      this.bassCompNode.attack.value = 0.008;
      this.bassCompNode.release.value = 0.18;

      this.bassLowEq = ctx.createBiquadFilter();
      this.bassLowEq.type = "lowshelf";
      this.bassLowEq.frequency.value = 140;
      this.bassLowEq.gain.value = cfg.lowDb ?? 2.5;

      this.bassMidEq = ctx.createBiquadFilter();
      this.bassMidEq.type = "peaking";
      this.bassMidEq.frequency.value = 650;
      this.bassMidEq.Q.value = 1.2;
      this.bassMidEq.gain.value = cfg.midDb ?? 0.5;

      this.bassHighEq = ctx.createBiquadFilter();
      this.bassHighEq.type = "highshelf";
      this.bassHighEq.frequency.value = 3200;
      this.bassHighEq.gain.value = cfg.highDb ?? 1.5;

      this.bassEditOutput = ctx.createGain();
      this.bassEditOutput.gain.value = cfg.volume ?? 1.0;

      this.bassEditInput.connect(this.bassCompNode);
      this.bassCompNode.connect(this.bassLowEq);
      this.bassLowEq.connect(this.bassMidEq);
      this.bassMidEq.connect(this.bassHighEq);
      this.bassHighEq.connect(this.bassEditOutput);
      this.bassEditOutput.connect(this.accompanimentBus);
    }

    _buildGuitarChain() {
      const ctx = this.ctx;
      if (!ctx || !this.accompanimentBus) return;
      const cfg = this.guitarEditConfig;

      this.guitarEditInput = ctx.createGain();
      this.guitarEditInput.gain.value = 1.0;

      this.guitarDriveNode = ctx.createWaveShaper();
      this.guitarDriveNode.curve = this._makeDistortionCurve(cfg.driveAmount || 0.12);
      this.guitarDriveNode.oversample = "2x";

      this.guitarLowEq = ctx.createBiquadFilter();
      this.guitarLowEq.type = "lowshelf";
      this.guitarLowEq.frequency.value = 220;
      this.guitarLowEq.gain.value = cfg.lowDb ?? 1.0;

      this.guitarMidEq = ctx.createBiquadFilter();
      this.guitarMidEq.type = "peaking";
      this.guitarMidEq.frequency.value = 1350;
      this.guitarMidEq.Q.value = 1.1;
      this.guitarMidEq.gain.value = cfg.midDb ?? 2.0;

      this.guitarHighEq = ctx.createBiquadFilter();
      this.guitarHighEq.type = "highshelf";
      this.guitarHighEq.frequency.value = 4200;
      this.guitarHighEq.gain.value = cfg.highDb ?? 2.5;

      this.guitarChorusDelay = ctx.createDelay(0.05);
      this.guitarChorusDelay.delayTime.value = 0.018;
      this.guitarChorusGain = ctx.createGain();
      this.guitarChorusGain.gain.value = cfg.chorusMix ?? 0.25;

      this.guitarDelayNode = ctx.createDelay(1.0);
      this.guitarDelayNode.delayTime.value = 0.26;
      this.guitarDelayFeedback = ctx.createGain();
      this.guitarDelayFeedback.gain.value = 0.28;
      this.guitarDelayWet = ctx.createGain();
      this.guitarDelayWet.gain.value = cfg.delayMix ?? 0.14;

      const reverbSend = ctx.createGain();
      reverbSend.gain.value = cfg.reverbMix ?? 0.24;

      this.guitarEditOutput = ctx.createGain();
      this.guitarEditOutput.gain.value = cfg.volume ?? 1.0;

      const dryGain = ctx.createGain();
      dryGain.gain.value = 1.0;

      this.guitarEditInput.connect(this.guitarDriveNode);
      this.guitarDriveNode.connect(this.guitarLowEq);
      this.guitarLowEq.connect(this.guitarMidEq);
      this.guitarMidEq.connect(this.guitarHighEq);

      this.guitarHighEq.connect(dryGain);
      dryGain.connect(this.guitarEditOutput);

      this.guitarHighEq.connect(this.guitarChorusDelay);
      this.guitarChorusDelay.connect(this.guitarChorusGain);
      this.guitarChorusGain.connect(this.guitarEditOutput);

      this.guitarHighEq.connect(this.guitarDelayNode);
      this.guitarDelayNode.connect(this.guitarDelayFeedback);
      this.guitarDelayFeedback.connect(this.guitarDelayNode);
      this.guitarDelayNode.connect(this.guitarDelayWet);
      this.guitarDelayWet.connect(this.guitarEditOutput);

      if (this.reverbConvolver) {
        this.guitarHighEq.connect(reverbSend);
        reverbSend.connect(this.reverbConvolver);
      }

      this.guitarEditOutput.connect(this.accompanimentBus);
    }

    _getDefaultChannelEditConfig(ch = 13) {
      return {
        octave: 0,
        pitchSemis: 0,
        volume: 1.0,
        attack: 0.01,
        release: 0.25,
        chorusMix: ch === 14 ? 0.35 : 0.15,
        reverbMix: ch === 14 ? 0.40 : 0.20,
        delayMix: 0.0,
        driveAmount: 0.0,
        lowDb: 0,
        midDb: 0,
        highDb: 1
      };
    }

    getChannelEditConfig(ch) {
      const c = Number(ch);
      if (!this.channelEditConfigs[c]) {
        this.channelEditConfigs[c] = this._getDefaultChannelEditConfig(c);
      }
      return { ...this.channelEditConfigs[c] };
    }

    _buildChannelChain(ch) {
      const ctx = this.ctx;
      if (!ctx || !this.accompanimentBus) return null;
      const cfg = this.getChannelEditConfig(ch);

      const input = ctx.createGain();
      input.gain.value = 1.0;

      const drive = ctx.createWaveShaper();
      drive.curve = this._makeDistortionCurve(cfg.driveAmount || 0);
      drive.oversample = "2x";

      const lowEq = ctx.createBiquadFilter();
      lowEq.type = "lowshelf";
      lowEq.frequency.value = 200;
      lowEq.gain.value = cfg.lowDb ?? 0;

      const midEq = ctx.createBiquadFilter();
      midEq.type = "peaking";
      midEq.frequency.value = 1200;
      midEq.Q.value = 1.0;
      midEq.gain.value = cfg.midDb ?? 0;

      const highEq = ctx.createBiquadFilter();
      highEq.type = "highshelf";
      highEq.frequency.value = 4200;
      highEq.gain.value = cfg.highDb ?? 1;

      const chorusDelay = ctx.createDelay(0.06);
      chorusDelay.delayTime.value = 0.021;
      const chorusGain = ctx.createGain();
      chorusGain.gain.value = cfg.chorusMix ?? 0.15;

      const delayNode = ctx.createDelay(1.0);
      delayNode.delayTime.value = 0.28;
      const delayFb = ctx.createGain();
      delayFb.gain.value = 0.25;
      const delayWet = ctx.createGain();
      delayWet.gain.value = cfg.delayMix ?? 0;

      const reverbSend = ctx.createGain();
      reverbSend.gain.value = cfg.reverbMix ?? 0.2;

      const output = ctx.createGain();
      output.gain.value = cfg.volume ?? 1.0;

      input.connect(drive);
      drive.connect(lowEq);
      lowEq.connect(midEq);
      midEq.connect(highEq);
      highEq.connect(output);

      highEq.connect(chorusDelay);
      chorusDelay.connect(chorusGain);
      chorusGain.connect(output);

      highEq.connect(delayNode);
      delayNode.connect(delayFb);
      delayFb.connect(delayNode);
      delayNode.connect(delayWet);
      delayWet.connect(output);

      if (this.reverbConvolver) {
        highEq.connect(reverbSend);
        reverbSend.connect(this.reverbConvolver);
      }

      output.connect(this.accompanimentBus);

      this.channelEditNodes[ch] = {
        input,
        drive,
        lowEq,
        midEq,
        highEq,
        chorusDelay,
        chorusGain,
        delayNode,
        delayFb,
        delayWet,
        reverbSend,
        output
      };
      return this.channelEditNodes[ch];
    }

    setChannelEditConfig(ch, patch = {}) {
      const c = Number(ch);
      const current = this.getChannelEditConfig(c);
      const next = { ...current, ...patch };
      next.octave = Math.max(-3, Math.min(3, Number(next.octave) || 0));
      next.pitchSemis = Math.max(-24, Math.min(24, Number(next.pitchSemis) || 0));
      next.volume = Math.max(0, Math.min(1.5, Number(next.volume ?? 1)));
      next.attack = Math.max(0.001, Math.min(1.5, Number(next.attack ?? 0.01)));
      next.release = Math.max(0.02, Math.min(3.0, Number(next.release ?? 0.25)));
      next.chorusMix = Math.max(0, Math.min(1, Number(next.chorusMix ?? 0.15)));
      next.reverbMix = Math.max(0, Math.min(1, Number(next.reverbMix ?? 0.2)));
      next.delayMix = Math.max(0, Math.min(1, Number(next.delayMix ?? 0)));
      next.driveAmount = Math.max(0, Math.min(1, Number(next.driveAmount ?? 0)));
      next.lowDb = Math.max(-12, Math.min(12, Number(next.lowDb ?? 0)));
      next.midDb = Math.max(-12, Math.min(12, Number(next.midDb ?? 0)));
      next.highDb = Math.max(-12, Math.min(12, Number(next.highDb ?? 1)));

      this.channelEditConfigs[c] = next;

      this.ensureContext();
      const nodes = this.channelEditNodes[c] || this._buildChannelChain(c);
      if (nodes && this.ctx) {
        const now = this.ctx.currentTime;
        nodes.drive.curve = this._makeDistortionCurve(next.driveAmount);
        nodes.lowEq.gain.setTargetAtTime(next.lowDb, now, 0.02);
        nodes.midEq.gain.setTargetAtTime(next.midDb, now, 0.02);
        nodes.highEq.gain.setTargetAtTime(next.highDb, now, 0.02);
        nodes.chorusGain.gain.setTargetAtTime(next.chorusMix, now, 0.02);
        nodes.delayWet.gain.setTargetAtTime(next.delayMix, now, 0.02);
        if (nodes.reverbSend) {
          nodes.reverbSend.gain.setTargetAtTime(next.reverbMix, now, 0.02);
        }
        nodes.output.gain.setTargetAtTime(next.volume, now, 0.02);
      }

      this.persistEngineState();
      return { ...next };
    }

    resetChannelEditConfig(ch) {
      const c = Number(ch);
      this.channelEditConfigs[c] = this._getDefaultChannelEditConfig(c);
      return this.setChannelEditConfig(c, this.channelEditConfigs[c]);
    }

    _resolveDestinationBus(busType = "lead", channel = 1, customDest = null) {
      this.ensureContext();
      if (customDest) return customDest;
      const ch = Number(channel);
      if (ch === 11 && this.bassEditInput) return this.bassEditInput;
      if (ch === 12 && this.guitarEditInput) return this.guitarEditInput;
      if (ch >= 13 && ch <= 16) {
        const chNodes = this.channelEditNodes[ch] || this._buildChannelChain(ch);
        if (chNodes?.input) return chNodes.input;
      }
      if (busType === "drums" || ch === 9 || ch === 10) return this.drumBus || this.masterGain;
      if (busType === "accompaniment") return this.accompanimentBus || this.masterGain;
      return this.leadBus || this.masterGain;
    }

    getBassEditConfig() {
      return { ...this.bassEditConfig };
    }

    setBassEditConfig(patch = {}) {
      this.bassEditConfig = { ...this.bassEditConfig, ...patch };
      this.ensureContext();
      if (!this.bassEditInput) this._buildBassChain();
      if (this.ctx && this.bassCompNode) {
        const now = this.ctx.currentTime;
        this.bassCompNode.ratio.setTargetAtTime(
          2 + (this.bassEditConfig.compAmount || 0) * 8,
          now,
          0.02
        );
        this.bassLowEq.gain.setTargetAtTime(this.bassEditConfig.lowDb ?? 2.5, now, 0.02);
        this.bassMidEq.gain.setTargetAtTime(this.bassEditConfig.midDb ?? 0.5, now, 0.02);
        this.bassHighEq.gain.setTargetAtTime(this.bassEditConfig.highDb ?? 1.5, now, 0.02);
        this.bassEditOutput.gain.setTargetAtTime(this.bassEditConfig.volume ?? 1.0, now, 0.02);
      }
      this.persistEngineState();
      return this.getBassEditConfig();
    }

    resetBassEditConfig() {
      return this.setBassEditConfig({
        octave: 0,
        volume: 1.0,
        sustainAmount: 0.65,
        compAmount: 0.45,
        lowDb: 2.5,
        midDb: 0.5,
        highDb: 1.5
      });
    }

    getGuitarEditConfig() {
      return { ...this.guitarEditConfig };
    }

    setGuitarEditConfig(patch = {}) {
      this.guitarEditConfig = { ...this.guitarEditConfig, ...patch };
      this.ensureContext();
      if (!this.guitarEditInput) this._buildGuitarChain();
      if (this.ctx && this.guitarDriveNode) {
        const now = this.ctx.currentTime;
        this.guitarDriveNode.curve = this._makeDistortionCurve(this.guitarEditConfig.driveAmount || 0.12);
        this.guitarLowEq.gain.setTargetAtTime(this.guitarEditConfig.lowDb ?? 1.0, now, 0.02);
        this.guitarMidEq.gain.setTargetAtTime(this.guitarEditConfig.midDb ?? 2.0, now, 0.02);
        this.guitarHighEq.gain.setTargetAtTime(this.guitarEditConfig.highDb ?? 2.5, now, 0.02);
        this.guitarChorusGain.gain.setTargetAtTime(this.guitarEditConfig.chorusMix ?? 0.25, now, 0.02);
        this.guitarDelayWet.gain.setTargetAtTime(this.guitarEditConfig.delayMix ?? 0.14, now, 0.02);
        this.guitarEditOutput.gain.setTargetAtTime(this.guitarEditConfig.volume ?? 1.0, now, 0.02);
      }
      this.persistEngineState();
      return this.getGuitarEditConfig();
    }

    resetGuitarEditConfig() {
      return this.setGuitarEditConfig({
        octave: 0,
        volume: 1.0,
        sustainAmount: 0.65,
        chorusMix: 0.25,
        reverbMix: 0.24,
        delayMix: 0.14,
        driveAmount: 0.12,
        lowDb: 1.0,
        midDb: 2.0,
        highDb: 2.5
      });
    }

    setStyleEq(band, dbValue) {
      this.ensureContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const val = Number(dbValue) || 0;
      if (band === "low" && this.styleEqLow) {
        this.styleEqLow.gain.setTargetAtTime(val, now, 0.02);
      } else if (band === "mid" && this.styleEqMid) {
        this.styleEqMid.gain.setTargetAtTime(val, now, 0.02);
      } else if (band === "high" && this.styleEqHigh) {
        this.styleEqHigh.gain.setTargetAtTime(val, now, 0.02);
      }
    }

    setChannelVolumes(vols = {}) {
      this.ensureContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      if (typeof vols.master === "number" && this.masterGain) {
        this.masterGain.gain.setTargetAtTime(Math.max(0, Math.min(1.5, vols.master)), now, 0.02);
      }
      if (typeof vols.lead === "number" && this.leadBus) {
        this.leadBus.gain.setTargetAtTime(Math.max(0, Math.min(1.5, vols.lead)), now, 0.02);
      }
      if (typeof vols.accompaniment === "number" && this.accompanimentBus) {
        this.accompanimentBus.gain.setTargetAtTime(Math.max(0, Math.min(1.5, vols.accompaniment)), now, 0.02);
      }
      if (typeof vols.drums === "number" && this.drumBus) {
        this.drumBus.gain.setTargetAtTime(Math.max(0, Math.min(1.5, vols.drums)), now, 0.02);
      }
    }

    setBufferSize(size) {
      const allowed = [128, 256, 512, 1024];
      if (allowed.includes(Number(size))) {
        this.bufferSize = Number(size);
      }
    }

    getLatencyMetrics() {
      const sr = this.ctx?.sampleRate || 44100;
      const outputMs = ((this.bufferSize / sr) * 1000).toFixed(1);
      const totalWiredMs = Math.max(4, Math.round(Number(outputMs) * 2 + 2));
      const estimatedBluetoothMs = Math.max(90, Math.round(Number(outputMs) + 115));
      return {
        sampleRate: sr,
        outputMs,
        totalWiredMs,
        estimatedBluetoothMs
      };
    }

    setMidiOctaveShift(shift) {
      this.midiOctaveShift = Number(shift) || 0;
      this.persistEngineState();
    }

    setMidiChannelOctave(ch, oct) {
      this.midiChannelOctaves[Number(ch)] = Number(oct) || 0;
      this.persistEngineState();
    }

    assignMidiKeyNote(ch, slotIdx, note, label = "") {
      const c = Number(ch);
      if (!Array.isArray(this.midiChannelNotes[c])) {
        this.midiChannelNotes[c] = [];
      }
      this.midiChannelNotes[c][Number(slotIdx)] = {
        note: Math.max(0, Math.min(127, Number(note) || 60)),
        label
      };
      this.persistEngineState();
    }

    _midiToFreq(note) {
      return 440 * Math.pow(2, (Number(note) - 69) / 12);
    }

    _registerActiveVoice(key, stopFn) {
      this._stopVoiceByKey(key);
      this.activeVoices.set(key, stopFn);
    }

    _stopVoiceByKey(key) {
      const fn = this.activeVoices.get(key);
      if (typeof fn === "function") {
        try {
          fn();
        } catch (_) {}
      }
      this.activeVoices.delete(key);
    }

    noteOff(channel = 1, midiNote = 60) {
      this._stopVoiceByKey(`${Number(channel)}:${Number(midiNote)}`);
    }

    allNotesOff() {
      Array.from(this.activeVoices.keys()).forEach((k) => this._stopVoiceByKey(k));
    }

    _renderTone(freq, duration = 0.4, velocity = 0.85, program = 0, busType = "lead", channel = 1, customDest = null, opts = {}) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const dest = this._resolveDestinationBus(busType, channel, customDest);
      const now = ctx.currentTime;
      const prog = Number(program) || 0;
      const vel = Math.max(0.02, Math.min(1.2, Number(velocity) || 0.8));
      const baseFreq = Math.max(20, freq);

      const isAccordion = prog === 21 || prog === 23;
      const isBass = prog >= 32 && prog <= 39;
      const isStrings = prog >= 48 && prog <= 51;
      const isBrass = prog >= 56 && prog <= 63;

      let waveType = "triangle";
      if (isBass || isStrings || isBrass) waveType = "sawtooth";
      else if (prog >= 24 && prog <= 30) waveType = "triangle";
      else if (prog >= 80 && prog <= 87) waveType = "square";

      const osc1 = ctx.createOscillator();
      osc1.type = waveType;
      osc1.frequency.setValueAtTime(baseFreq, now);

      let osc2 = null;
      if (isAccordion || isStrings || isBrass) {
        osc2 = ctx.createOscillator();
        osc2.type = isAccordion ? "sawtooth" : waveType;
        const detuneCents = isAccordion ? 11 : 7;
        osc2.frequency.setValueAtTime(baseFreq * Math.pow(2, detuneCents / 1200), now);
      }

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      const baseCutoff = isBass ? 950 : isAccordion ? 2800 : 3600;
      filter.frequency.setValueAtTime(Math.min(14000, baseCutoff * (0.5 + vel * 0.7)), now);

      const gain = ctx.createGain();
      const attack = Math.max(0.002, opts.attack ?? (isStrings ? 0.08 : 0.01));
      const sustainDur = Math.max(0.05, Number(duration) || 0.35);
      const release = Math.max(0.03, opts.release ?? (isStrings ? 0.28 : 0.16));
      const peakGain = vel * (osc2 ? 0.16 : 0.24);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peakGain, now + attack);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + attack + sustainDur + release);

      osc1.connect(filter);
      if (osc2) osc2.connect(filter);
      filter.connect(gain);
      gain.connect(dest);

      const stopTime = now + attack + sustainDur + release + 0.03;
      osc1.start(now);
      osc1.stop(stopTime);
      if (osc2) {
        osc2.start(now);
        osc2.stop(stopTime);
      }

      const voiceKey = `${Number(channel)}:${Math.round(69 + 12 * Math.log2(baseFreq / 440))}`;
      this._registerActiveVoice(voiceKey, () => {
        try {
          const t = ctx.currentTime;
          gain.gain.cancelScheduledValues(t);
          gain.gain.setValueAtTime(Math.max(0.0001, gain.gain.value), t);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.025);
          osc1.stop(t + 0.03);
          if (osc2) osc2.stop(t + 0.03);
        } catch (_) {}
      });
    }

    playSynthInstrument(program = 0, midiNote = 60, duration = 0.4, midiVel = 100, busType = "lead", channel = 1, customDest = null) {
      const ch = Number(channel);
      let note = Number(midiNote) || 60;
      let dur = Number(duration) || 0.4;
      let vel = Math.max(0.02, Math.min(1.2, (Number(midiVel) || 100) / 127));
      const opts = {};

      if (ch === 11) {
        note += (this.bassEditConfig.octave || 0) * 12;
        dur *= 0.65 + (this.bassEditConfig.sustainAmount ?? 0.65) * 1.1;
        vel *= this.bassEditConfig.volume ?? 1.0;
      } else if (ch === 12) {
        note += (this.guitarEditConfig.octave || 0) * 12;
        dur *= 0.65 + (this.guitarEditConfig.sustainAmount ?? 0.65) * 1.1;
        vel *= this.guitarEditConfig.volume ?? 1.0;
      } else if (ch >= 13 && ch <= 16) {
        const cfg = this.getChannelEditConfig(ch);
        note += (cfg.octave || 0) * 12 + (cfg.pitchSemis || 0);
        vel *= cfg.volume ?? 1.0;
        opts.attack = cfg.attack;
        opts.release = cfg.release;
      }

      const freq = this._midiToFreq(Math.max(0, Math.min(127, note)));
      this._renderTone(freq, dur, vel, program, busType, ch, customDest, opts);
    }

    playNote(midiNote = 60, duration = 0.4, velocity = 0.85, program = 0, part = "r1") {
      const isLeft = part === "left";
      const ch = isLeft ? 11 : 1;
      const busType = isLeft ? "accompaniment" : "lead";

      if (this.sf2Enabled && !isLeft && Array.isArray(this.sf2Presets) && this.sf2Presets.length > 0) {
        const idx = part === "r2" ? this.sf2Assignments.r2 : this.sf2Assignments.r1;
        if (idx >= 0 && this.sf2Presets[idx]) {
          this.playSynthInstrument(idx, midiNote, duration, Math.round(velocity * 127), busType, ch, null);
          return;
        }
      }

      this.playSynthInstrument(program, midiNote, duration, Math.round(velocity * 127), busType, ch, null);
    }

    selectGmXgProgram(program = 0, part = "r1") {
      const p = Math.max(0, Math.min(127, Number(program) || 0));
      if (part === "left") {
        this.channelInstrumentMap.left = p;
      } else if (part === "r2") {
        this.channelInstrumentMap.r2 = p;
      } else {
        this.channelInstrumentMap.r1 = p;
      }
      this.persistEngineState();
    }

    setActiveDrumKitBank(bankObj) {
      if (bankObj && typeof bankObj === "object") {
        this.activeDrumKitBank = {
          msb: Number(bankObj.msb ?? 127),
          lsb: Number(bankObj.lsb ?? 0),
          program: Number(bankObj.program ?? 1)
        };
      }
    }

    setDrumWavParams(note, patch = {}) {
      const n = Number(note);
      const prev = this.drumWavParams[n] || {
        volume: 1.0,
        pitchSemis: 0,
        trimStart: 0,
        trimEnd: 1,
        delayMix: 0,
        reverbMix: 0.12
      };
      this.drumWavParams[n] = {
        ...prev,
        ...patch,
        trimStart: Math.max(0, Math.min(0.92, Number(patch.trimStart ?? prev.trimStart ?? 0))),
        trimEnd: Math.max(0.08, Math.min(1, Number(patch.trimEnd ?? prev.trimEnd ?? 1)))
      };
      if (this.drumWavParams[n].trimEnd <= this.drumWavParams[n].trimStart + 0.02) {
        this.drumWavParams[n].trimEnd = Math.min(1, this.drumWavParams[n].trimStart + 0.05);
      }
    }

    trimDrumWavSilence(note) {
      const n = Number(note);
      const entry = this.drumWavMap[n];
      if (!entry || !entry.buffer) return null;
      const buf = entry.buffer;
      const chData = buf.getChannelData(0);
      if (!chData || chData.length === 0) return null;

      const threshold = 0.015;
      let firstIdx = 0;
      while (firstIdx < chData.length && Math.abs(chData[firstIdx]) < threshold) {
        firstIdx++;
      }
      let lastIdx = chData.length - 1;
      while (lastIdx > firstIdx && Math.abs(chData[lastIdx]) < threshold) {
        lastIdx--;
      }

      const padSamples = Math.floor(buf.sampleRate * 0.008);
      firstIdx = Math.max(0, firstIdx - padSamples);
      lastIdx = Math.min(chData.length - 1, lastIdx + padSamples);

      const trimStart = Number((firstIdx / chData.length).toFixed(3));
      const trimEnd = Number(Math.max(trimStart + 0.04, lastIdx / chData.length).toFixed(3));
      this.setDrumWavParams(n, { trimStart, trimEnd });
      return { trimStart, trimEnd };
    }

    playAssignedDrumWav(note, midiVel = 100, channel = 10) {
      const n = Number(note);
      const entry = this.drumWavMap[n];
      if (!entry || !entry.buffer) return false;
      const ctx = this.ensureContext();
      if (!ctx) return false;

      const params = this.drumWavParams[n] || {};
      const src = ctx.createBufferSource();
      src.buffer = entry.buffer;

      const pitchSemis = Number(params.pitchSemis) || 0;
      src.playbackRate.setValueAtTime(Math.pow(2, pitchSemis / 12), ctx.currentTime);

      const durTotal = entry.buffer.duration;
      const startRatio = Math.max(0, Math.min(0.95, Number(params.trimStart) || 0));
      const endRatio = Math.max(startRatio + 0.02, Math.min(1, Number(params.trimEnd ?? 1)));
      const offset = durTotal * startRatio;
      const playDur = Math.max(0.02, durTotal * (endRatio - startRatio));

      const gain = ctx.createGain();
      const velScale = Math.max(0.02, Math.min(1.5, ((Number(midiVel) || 100) / 127) * (params.volume ?? 1)));
      gain.gain.setValueAtTime(velScale, ctx.currentTime);

      const dest = this._resolveDestinationBus("drums", channel, null);
      src.connect(gain);
      gain.connect(dest);

      if (this.reverbConvolver && (params.reverbMix || 0) > 0) {
        const revGain = ctx.createGain();
        revGain.gain.value = Math.min(1, Number(params.reverbMix));
        gain.connect(revGain);
        revGain.connect(this.reverbConvolver);
      }

      src.start(ctx.currentTime, offset, playDur);
      return true;
    }

    playDrum(note = 36, midiVel = 100, channel = 10) {
      if (this.playAssignedDrumWav(note, midiVel, channel)) return;
      const ctx = this.ensureContext();
      if (!ctx) return;

      const n = Number(note) || 36;
      const params = this.drumWavParams[n] || {};
      const pitchMult = Math.pow(2, (Number(params.pitchSemis) || 0) / 12);
      const vel = Math.max(0.05, Math.min(1.3, ((Number(midiVel) || 100) / 127) * (params.volume ?? 1)));
      const dest = this._resolveDestinationBus("drums", channel, null);
      const now = ctx.currentTime;

      const isKick = n === 35 || n === 36;
      const isSnare = n === 38 || n === 40;
      const isHatClosed = n === 42 || n === 44;
      const isHatOpen = n === 46;

      if (isKick) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(145 * pitchMult, now);
        osc.frequency.exponentialRampToValueAtTime(42 * pitchMult, now + 0.14);
        gain.gain.setValueAtTime(vel * 0.85, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.connect(gain);
        gain.connect(dest);
        osc.start(now);
        osc.stop(now + 0.25);
        return;
      }

      if (isSnare || isHatClosed || isHatOpen) {
        const dur = isHatClosed ? 0.06 : isHatOpen ? 0.28 : 0.18;
        const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
        const noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = noiseBuf.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;

        const noise = ctx.createBufferSource();
        noise.buffer = noiseBuf;

        const filter = ctx.createBiquadFilter();
        filter.type = isSnare ? "bandpass" : "highpass";
        filter.frequency.value = (isSnare ? 1650 : 6800) * pitchMult;

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(vel * (isSnare ? 0.55 : 0.35), now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(dest);
        noise.start(now);
        noise.stop(now + dur + 0.01);
        return;
      }

      const tomFreq = Math.max(65, (85 + ((n % 24) * 14)) * pitchMult);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(tomFreq * 1.4, now);
      osc.frequency.exponentialRampToValueAtTime(tomFreq * 0.7, now + 0.16);
      gain.gain.setValueAtTime(vel * 0.55, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(now);
      osc.stop(now + 0.2);
    }

    play61KeyDrum(keyNote = 48, midiVel = 100, channel = 10) {
      const drumNote = typeof window.map61KeyToDrumNote === "function"
        ? window.map61KeyToDrumNote(keyNote, this.activeDrumKitBank)
        : keyNote;
      this.playDrum(drumNote, midiVel, channel);
    }

    _refreshSampleLibrary() {
      const list = [];
      this.sf2Banks.forEach((b) => {
        (b.presets || []).forEach((p, idx) => {
          list.push({
            uid: `sf2:${b.id}:${idx}`,
            kind: "sf2_preset",
            bankId: b.id,
            presetIndex: idx,
            name: `${b.name} • ${p.name}`
          });
        });
      });
      this.channelWavSamples.forEach((w) => {
        list.push({
          uid: `wav:${w.id}`,
          kind: "channel_wav",
          wavId: w.id,
          name: `[WAV] ${w.name}`
        });
      });
      this.padBuffers.forEach((buf, idx) => {
        if (buf) {
          list.push({
            uid: `pad:${idx}`,
            kind: "pad_wav",
            padIndex: idx,
            name: `[PAD ${idx + 1}] ${this.padNames[idx] || `Sample ${idx + 1}`}`
          });
        }
      });
      this.sampleLibrary = list;
    }

    getChannelSample(ch) {
      return this.channelSampleMap[Number(ch)] || null;
    }

    assignChannelSample(ch, assignment) {
      const c = Number(ch);
      this.channelSampleMap[c] = { ...assignment };
      this.persistEngineState();
    }

    clearChannelSample(ch) {
      const c = Number(ch);
      delete this.channelSampleMap[c];
      this.persistEngineState();
    }

    getChannelSoundOptions(ch, gmList = []) {
      const opts = [];
      (this.channelWavSamples || []).forEach((w) => {
        opts.push({
          value: `wav:${w.id}`,
          label: `[WAV] ${w.name}`,
          kind: "wav",
          wavId: w.id
        });
      });
      (this.sf2Banks || []).forEach((b) => {
        (b.presets || []).forEach((p, idx) => {
          opts.push({
            value: `sf2:${b.id}:${idx}`,
            label: `[SF2] ${b.name} - ${p.name}`,
            kind: "sf2",
            bankId: b.id,
            presetIndex: idx
          });
        });
      });
      gmList.forEach((g) => {
        opts.push({
          value: `gm:${g.program}`,
          label: g.label,
          kind: "gm",
          program: g.program
        });
      });
      return opts;
    }

    playChannelSample(ch, midiNote = 60, duration = 0.4, midiVel = 100, fallbackProgram = 0, busType = "accompaniment", customDest = null) {
      const assignment = this.getChannelSample(ch);
      if (!assignment) return false;
      const ctx = this.ensureContext();
      if (!ctx) return false;

      if (assignment.type === "wav") {
        const wavEntry = this.channelWavSamples.find((w) => w.id === assignment.wavId);
        if (!wavEntry || !wavEntry.buffer) return false;
        const src = ctx.createBufferSource();
        src.buffer = wavEntry.buffer;
        const root = Number(assignment.rootKey ?? wavEntry.rootKey ?? 60);
        src.playbackRate.setValueAtTime(Math.pow(2, (Number(midiNote) - root) / 12), ctx.currentTime);

        const gain = ctx.createGain();
        const vel = Math.max(0.02, Math.min(1.2, (Number(midiVel) || 100) / 127));
        const dur = Math.max(0.05, Math.min(wavEntry.buffer.duration, Number(duration) || 0.4));
        gain.gain.setValueAtTime(vel * 0.85, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);

        const dest = this._resolveDestinationBus(busType, ch, customDest);
        src.connect(gain);
        gain.connect(dest);
        src.start(ctx.currentTime, 0, dur);
        return true;
      }

      if (assignment.type === "sf2") {
        this.playSynthInstrument(assignment.presetIndex || 0, midiNote, duration, midiVel, busType, ch, customDest);
        return true;
      }

      return false;
    }

    playSampleLibraryItem(uid, midiNote = 60, duration = 0.45, velocity = 0.9) {
      if (!uid) return false;
      if (uid.startsWith("pad:")) {
        const idx = Number(uid.split(":")[1]);
        const buf = this.padBuffers[idx];
        if (!buf) return false;
        const ctx = this.ensureContext();
        if (!ctx) return false;
        const src = ctx.createBufferSource();
        src.buffer = buf;
        src.playbackRate.setValueAtTime(Math.pow(2, (Number(midiNote) - 60) / 12), ctx.currentTime);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(Math.max(0.05, Math.min(1.2, velocity)), ctx.currentTime);
        src.connect(gain);
        gain.connect(this.masterGain || ctx.destination);
        src.start(ctx.currentTime);
        return true;
      }

      if (uid.startsWith("wav:")) {
        const wavId = uid.slice(4);
        const w = this.channelWavSamples.find((item) => item.id === wavId);
        if (!w || !w.buffer) return false;
        const ctx = this.ensureContext();
        if (!ctx) return false;
        const src = ctx.createBufferSource();
        src.buffer = w.buffer;
        src.playbackRate.setValueAtTime(Math.pow(2, (Number(midiNote) - (w.rootKey || 60)) / 12), ctx.currentTime);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(Math.max(0.05, Math.min(1.2, velocity)), ctx.currentTime);
        src.connect(gain);
        gain.connect(this.masterGain || ctx.destination);
        src.start(ctx.currentTime);
        return true;
      }

      if (uid.startsWith("sf2:")) {
        const parts = uid.split(":");
        const pIdx = Number(parts[2]) || 0;
        this.playSynthInstrument(pIdx, midiNote, duration, Math.round(velocity * 127), "lead", 1, null);
        return true;
      }

      return false;
    }

    _parseSf2Presets(arrayBuffer) {
      const presets = [];
      try {
        const dv = new DataView(arrayBuffer);
        const len = dv.byteLength;
        const readStr = (offset, maxLen = 20) => {
          let out = "";
          for (let i = 0; i < maxLen && offset + i < len; i++) {
            const code = dv.getUint8(offset + i);
            if (code === 0) break;
            out += String.fromCharCode(code);
          }
          return out.trim();
        };

        for (let i = 0; i < len - 28; i += 4) {
          if (
            dv.getUint8(i) === 112 &&
            dv.getUint8(i + 1) === 100 &&
            dv.getUint8(i + 2) === 114 &&
            dv.getUint8(i + 3) === 105
          ) {
            const chunkSize = dv.getUint32(i + 4, true);
            const recordSize = 38;
            const count = Math.min(128, Math.floor(chunkSize / recordSize));
            const base = i + 8;
            for (let r = 0; r < count; r++) {
              const recOffset = base + r * recordSize;
              if (recOffset + 24 > len) break;
              const name = readStr(recOffset, 20) || `Preset ${r + 1}`;
              const presetNum = dv.getUint16(recOffset + 20, true);
              const bankNum = dv.getUint16(recOffset + 22, true);
              presets.push({
                name: `${String(presetNum + 1).padStart(3, "0")}: ${name}`,
                program: presetNum,
                bank: bankNum
              });
            }
            break;
          }
        }
      } catch (_) {}

      if (presets.length === 0) {
        Object.entries(FALLBACK_GM_NAMES).forEach(([prog, label]) => {
          presets.push({ name: label, program: Number(prog), bank: 0 });
        });
      }
      return presets;
    }

    activateSf2Bank(bankId, silent = false) {
      const found = this.sf2Banks.find((b) => b.id === bankId);
      if (!found) return null;
      this.activeSf2BankId = found.id;
      this.sf2Presets = found.presets || [];
      this.sf2Enabled = this.sf2Presets.length > 0;
      if (!silent) {
        this.sf2Assignments.r1 = this.sf2Presets.length > 0 ? 0 : -1;
      }
      this.persistEngineState();
      return found;
    }

    async loadSf2File(file, channel = null) {
      if (!file) throw new Error("Archivo .SF2 vacío");
      this.ensureContext();
      const buf = await file.arrayBuffer();
      const presets = this._parseSf2Presets(buf);
      const bankId = `sf2_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      const bank = {
        id: bankId,
        name: file.name.replace(/\.sf2$/i, ""),
        sizeMB: (file.size / (1024 * 1024)).toFixed(2),
        presets
      };

      this.sf2Banks = [bank, ...this.sf2Banks.filter((b) => b.name !== bank.name)];
      this.activateSf2Bank(bank.id, this.otsSilentOnAssign);

      if (channel !== null && channel !== undefined && presets.length > 0) {
        this.assignChannelSample(channel, {
          type: "sf2",
          bankId: bank.id,
          presetIndex: 0,
          label: `[SF2] ${bank.name} - ${presets[0].name}`
        });
      }

      this._refreshSampleLibrary();
      this.persistEngineState();
      return bank;
    }

    async loadDrumWavFile(note, file) {
      if (!file) throw new Error("Archivo WAV vacío");
      const ctx = this.ensureContext();
      if (!ctx) throw new Error("AudioContext no disponible");
      const arr = await file.arrayBuffer();
      const decoded = await ctx.decodeAudioData(arr.slice(0));
      const n = Number(note);
      this.drumWavMap[n] = { buffer: decoded, name: file.name };
      this.drumWavNames[n] = file.name.replace(/\.[^/.]+$/, "");
      if (!this.drumWavParams[n]) {
        this.drumWavParams[n] = {
          volume: 1.0,
          pitchSemis: 0,
          trimStart: 0,
          trimEnd: 1,
          delayMix: 0,
          reverbMix: 0.12
        };
      }
      this._refreshSampleLibrary();
      await this._saveMediaBlob(`drum_wav_${n}`, file.name, arr);
      this.persistEngineState();
      return { note: n, name: file.name };
    }

    async loadChannelWavFile(ch, file, rootKey = 60) {
      if (!file) throw new Error("Archivo WAV vacío");
      const ctx = this.ensureContext();
      if (!ctx) throw new Error("AudioContext no disponible");
      const arr = await file.arrayBuffer();
      const decoded = await ctx.decodeAudioData(arr.slice(0));
      const cleanName = file.name.replace(/\.[^/.]+$/, "");
      const wavId = `chw_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

      this.channelWavSamples.unshift({
        id: wavId,
        name: cleanName,
        rootKey: Number(rootKey) || 60,
        buffer: decoded,
        rawArrayBuffer: arr
      });

      this.assignChannelSample(ch, {
        type: "wav",
        wavId,
        name: cleanName,
        rootKey: Number(rootKey) || 60,
        label: `[WAV] ${cleanName}`
      });

      this._refreshSampleLibrary();
      await this._saveMediaBlob(`ch_wav_${wavId}`, cleanName, arr);
      this.persistEngineState();
      return { id: wavId, name: cleanName };
    }

    async loadAudioFile(file, kind = "pad", index = 0) {
      if (!file) throw new Error("Archivo vacío");
      const ctx = this.ensureContext();
      if (!ctx) throw new Error("AudioContext no disponible");
      const arr = await file.arrayBuffer();
      const decoded = await ctx.decodeAudioData(arr.slice(0));
      const cleanName = file.name.replace(/\.[^/.]+$/, "");

      if (kind === "song") {
        this.stopSong();
        this.songBuffer = { buffer: decoded, name: file.name };
        await this._saveMediaBlob("audio_song_main", file.name, arr);
        this.persistEngineState();
        return { kind: "song", name: file.name };
      }

      const slot = Math.max(0, Math.min(3, Number(index) || 0));
      this.padBuffers[slot] = decoded;
      this.padNames[slot] = cleanName;
      this._refreshSampleLibrary();
      await this._saveMediaBlob(`pad_wav_${slot}`, cleanName, arr);
      this.persistEngineState();
      return { kind: "pad", slot, name: cleanName };
    }

    playSong(loop = false) {
      if (!this.songBuffer || !this.songBuffer.buffer) return false;
      const ctx = this.ensureContext();
      if (!ctx) return false;
      this.stopSong();

      const src = ctx.createBufferSource();
      src.buffer = this.songBuffer.buffer;
      src.loop = Boolean(loop);
      this.songLoop = Boolean(loop);
      src.connect(this.masterGain || ctx.destination);
      src.onended = () => {
        if (!this.songLoop) {
          this.songPlaying = false;
          this.songSource = null;
        }
      };
      src.start(ctx.currentTime);
      this.songSource = src;
      this.songPlaying = true;
      return true;
    }

    stopSong() {
      if (this.songSource) {
        try {
          this.songSource.stop();
        } catch (_) {}
        try {
          this.songSource.disconnect();
        } catch (_) {}
      }
      this.songSource = null;
      this.songPlaying = false;
    }

    async exportChannelWavSamplesSerializable() {
      const out = [];
      for (const item of this.channelWavSamples) {
        let b64 = "";
        if (item.rawArrayBuffer) {
          const bytes = new Uint8Array(item.rawArrayBuffer);
          let bin = "";
          for (let i = 0; i < bytes.length; i += 0x8000) {
            bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
          }
          b64 = btoa(bin);
        }
        out.push({
          id: item.id,
          name: item.name,
          rootKey: item.rootKey ?? 60,
          base64: b64
        });
      }
      return out;
    }

    async importChannelWavSamplesSerializable(list = []) {
      if (!Array.isArray(list) || list.length === 0) return;
      const ctx = this.ensureContext();
      if (!ctx) return;

      for (const entry of list) {
        if (!entry || !entry.base64) continue;
        try {
          const bin = atob(entry.base64);
          const bytes = new Uint8Array(bin.length);
          for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
          const arr = bytes.buffer;
          const decoded = await ctx.decodeAudioData(arr.slice(0));
          const exists = this.channelWavSamples.some((w) => w.id === entry.id);
          if (!exists) {
            this.channelWavSamples.push({
              id: entry.id || `chw_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
              name: entry.name || "WAV",
              rootKey: entry.rootKey ?? 60,
              buffer: decoded,
              rawArrayBuffer: arr
            });
          }
        } catch (_) {}
      }
      this._refreshSampleLibrary();
    }

    persistEngineState() {
      try {
        const payload = {
          bufferSize: this.bufferSize,
          bassEditConfig: this.bassEditConfig,
          guitarEditConfig: this.guitarEditConfig,
          channelEditConfigs: this.channelEditConfigs,
          sf2Banks: this.sf2Banks,
          activeSf2BankId: this.activeSf2BankId,
          sf2Enabled: this.sf2Enabled,
          sf2Assignments: this.sf2Assignments,
          padNames: this.padNames,
          channelSampleMap: this.channelSampleMap,
          channelInstrumentMap: this.channelInstrumentMap,
          drumWavNames: this.drumWavNames,
          drumWavParams: this.drumWavParams,
          midiOctaveShift: this.midiOctaveShift,
          midiChannelOctaves: this.midiChannelOctaves,
          midiChannelNotes: this.midiChannelNotes,
          channelWavMeta: this.channelWavSamples.map((w) => ({
            id: w.id,
            name: w.name,
            rootKey: w.rootKey ?? 60
          }))
        };
        localStorage.setItem(STORAGE_ENGINE_STATE_KEY, JSON.stringify(payload));
      } catch (_) {}
    }

    async _openIdb() {
      if (this.idbDb) return this.idbDb;
      if (!("indexedDB" in window)) return null;
      return new Promise((resolve) => {
        try {
          const req = indexedDB.open(IDB_DB_NAME, 1);
          req.onupgradeneeded = () => {
            const db = req.result;
            if (!db.objectStoreNames.contains(IDB_STORE_MEDIA)) {
              db.createObjectStore(IDB_STORE_MEDIA, { keyPath: "key" });
            }
            if (!db.objectStoreNames.contains(IDB_STORE_STYLES)) {
              db.createObjectStore(IDB_STORE_STYLES, { keyPath: "id" });
            }
          };
          req.onsuccess = () => {
            this.idbDb = req.result;
            resolve(this.idbDb);
          };
          req.onerror = () => resolve(null);
        } catch (_) {
          resolve(null);
        }
      });
    }

    async _saveMediaBlob(key, name, arrayBuffer) {
      const db = await this._openIdb();
      if (!db || !arrayBuffer) return;
      return new Promise((resolve) => {
        try {
          const tx = db.transaction(IDB_STORE_MEDIA, "readwrite");
          tx.objectStore(IDB_STORE_MEDIA).put({
            key,
            name,
            data: arrayBuffer.slice(0),
            updatedAt: Date.now()
          });
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        } catch (_) {
          resolve(false);
        }
      });
    }

    async _getAllMediaBlobs() {
      const db = await this._openIdb();
      if (!db) return [];
      return new Promise((resolve) => {
        try {
          const tx = db.transaction(IDB_STORE_MEDIA, "readonly");
          const req = tx.objectStore(IDB_STORE_MEDIA).getAll();
          req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
          req.onerror = () => resolve([]);
        } catch (_) {
          resolve([]);
        }
      });
    }

    async saveStyleDocumentWithBackup(doc, opts = {}) {
      const db = await this._openIdb();
      if (!db || !doc || !doc.id) return false;
      const record = {
        ...doc,
        updatedAt: Date.now()
      };
      if (opts.includeFullMediaBackup) {
        record.channelWavSamplesData = await this.exportChannelWavSamplesSerializable();
      }
      return new Promise((resolve) => {
        try {
          const tx = db.transaction(IDB_STORE_STYLES, "readwrite");
          tx.objectStore(IDB_STORE_STYLES).put(record);
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        } catch (_) {
          resolve(false);
        }
      });
    }

    async initPersistence() {
      if (this.persistenceReady) return;
      try {
        const raw = localStorage.getItem(STORAGE_ENGINE_STATE_KEY);
        if (raw) {
          const st = JSON.parse(raw);
          if (st.bufferSize) this.bufferSize = Number(st.bufferSize) || 256;
          if (st.bassEditConfig) this.bassEditConfig = { ...this.bassEditConfig, ...st.bassEditConfig };
          if (st.guitarEditConfig) this.guitarEditConfig = { ...this.guitarEditConfig, ...st.guitarEditConfig };
          if (st.channelEditConfigs && typeof st.channelEditConfigs === "object") {
            this.channelEditConfigs = JSON.parse(JSON.stringify(st.channelEditConfigs));
          }
          if (Array.isArray(st.sf2Banks)) this.sf2Banks = st.sf2Banks;
          if (st.activeSf2BankId) this.activeSf2BankId = st.activeSf2BankId;
          if (typeof st.sf2Enabled === "boolean") this.sf2Enabled = st.sf2Enabled;
          if (st.sf2Assignments) this.sf2Assignments = { ...this.sf2Assignments, ...st.sf2Assignments };
          if (Array.isArray(st.padNames)) this.padNames = st.padNames;
          if (st.channelSampleMap) this.channelSampleMap = st.channelSampleMap;
          if (st.channelInstrumentMap) this.channelInstrumentMap = st.channelInstrumentMap;
          if (st.drumWavNames) this.drumWavNames = st.drumWavNames;
          if (st.drumWavParams) this.drumWavParams = st.drumWavParams;
          if (typeof st.midiOctaveShift === "number") this.midiOctaveShift = st.midiOctaveShift;
          if (st.midiChannelOctaves) this.midiChannelOctaves = st.midiChannelOctaves;
          if (st.midiChannelNotes) this.midiChannelNotes = st.midiChannelNotes;
          if (Array.isArray(st.channelWavMeta)) {
            this.channelWavSamples = st.channelWavMeta.map((m) => ({
              id: m.id,
              name: m.name,
              rootKey: m.rootKey ?? 60,
              buffer: null,
              rawArrayBuffer: null
            }));
          }
        }

        if (this.activeSf2BankId) {
          const active = this.sf2Banks.find((b) => b.id === this.activeSf2BankId);
          if (active) this.sf2Presets = active.presets || [];
        }

        const blobs = await this._getAllMediaBlobs();
        if (blobs.length > 0 && (window.AudioContext || window.webkitAudioContext)) {
          const tempCtx = new (window.AudioContext || window.webkitAudioContext)();
          for (const item of blobs) {
            if (!item || !item.key || !item.data) continue;
            try {
              const decoded = await tempCtx.decodeAudioData(item.data.slice(0));
              if (item.key.startsWith("drum_wav_")) {
                const note = Number(item.key.replace("drum_wav_", ""));
                this.drumWavMap[note] = { buffer: decoded, name: item.name || `Drum ${note}` };
              } else if (item.key.startsWith("pad_wav_")) {
                const slot = Number(item.key.replace("pad_wav_", ""));
                if (slot >= 0 && slot < 4) {
                  this.padBuffers[slot] = decoded;
                  if (!this.padNames[slot]) this.padNames[slot] = item.name || `Pad ${slot + 1}`;
                }
              } else if (item.key === "audio_song_main") {
                this.songBuffer = { buffer: decoded, name: item.name || "Song" };
              } else if (item.key.startsWith("ch_wav_")) {
                const wavId = item.key.replace("ch_wav_", "");
                const existing = this.channelWavSamples.find((w) => w.id === wavId);
                if (existing) {
                  existing.buffer = decoded;
                  existing.rawArrayBuffer = item.data.slice(0);
                } else {
                  this.channelWavSamples.push({
                    id: wavId,
                    name: item.name || "WAV",
                    rootKey: 60,
                    buffer: decoded,
                    rawArrayBuffer: item.data.slice(0)
                  });
                }
              }
            } catch (_) {}
          }
          if (tempCtx.state !== "closed") {
            tempCtx.close().catch(() => {});
          }
        }

        this._refreshSampleLibrary();
        this.persistenceReady = true;
      } catch (_) {}
    }
  }

  window.AudioEngine = AudioEngine;
})();
