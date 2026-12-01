class AudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.drumGain = null;
    this.accompanimentGain = null;
    this.leadGain = null;
    this.reverbSendGain = null;
    this.reverbReturnGain = null;
    this.delaySendGain = null;
    this.delayReturnGain = null;
    this.analyser = null;
    this.isMuted = false;

    this.masterVolume = 0.85;
    this.drumVolume = 0.92;
    this.accompanimentVolume = 0.78;
    this.leadVolume = 0.88;
    this.reverbAmount = 0.22;
    this.delayAmount = 0.14;

    // Kit activo Yamaha (61 teclas C1..C6 / MSB-LSB-PC)
    this.activeDrumKitBank = { msb: 127, lsb: 0, program: 1 };
    this.activeDrumKitMode = "standard";

    // Mapeo de muestras WAV reales por nota MIDI (ej. 36: AudioBuffer)
    this.drumWavMap = {};
    this.drumWavNames = {};
    this.drumWavParams = {};

    // Mapeo MIDI extendido con octavas +- y más teclas en todos los canales (1..16)
    this.midiOctaveShift = 0; // en semitonos (-48..+48)
    this.midiChannelOctaves = {};
    this.midiCustomKeyMap = {};
    this.initDefaultMidiMappings();
  }

  setActiveDrumKitBank(bank = { msb: 127, lsb: 0, program: 1 }) {
    const msb = Number(bank?.msb ?? 127);
    const lsb = Number(bank?.lsb ?? 0);
    const program = Number(bank?.program ?? 1);
    this.activeDrumKitBank = { msb, lsb, program };
    if (typeof window.resolveYamahaDrumKit === "function") {
      const kit = window.resolveYamahaDrumKit(this.activeDrumKitBank);
      this.activeDrumKitMode = kit?.mode || "standard";
    } else {
      this.activeDrumKitMode = "standard";
    }
    return this.activeDrumKitBank;
  }

  initDefaultMidiMappings() {
    const baseDrums = [
      36, 38, 37, 42, 46, 49, 51, 50, 47, 43, 41, 56, 73, 74, 62, 63, 64, 65, 66, 75, 82,
      35, 39, 40, 44, 45, 48, 52, 53, 54, 55, 57, 58, 59, 60, 61, 67, 68, 69, 70, 71, 72, 76, 77
    ];
    const baseMelodic = [
      24, 26, 28, 29, 31, 33, 35, 36, 38, 40, 41, 43, 45, 47, 48, 50, 52, 53, 55, 57, 59, 60,
      62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79, 81, 83, 84
    ];
    for (let ch = 1; ch <= 16; ch++) {
      this.midiChannelOctaves[ch] = 0;
      const source = ch === 9 || ch === 10 ? baseDrums : baseMelodic;
      this.midiCustomKeyMap[ch] = source.map((note, idx) => ({
        index: idx,
        note,
        label: `CH${ch} • PAD ${idx + 1} (${note})`
      }));
    }
  }

  setMidiOctaveShift(semitones) {
    this.midiOctaveShift = Math.max(-48, Math.min(48, Number(semitones) || 0));
  }

  setMidiChannelOctave(channel, octaves) {
    const ch = Number(channel);
    this.midiChannelOctaves[ch] = Math.max(-4, Math.min(4, Number(octaves) || 0));
  }

  assignMidiKeyNote(channel, slotIndex, midiNote, label = "") {
    const ch = Number(channel);
    const idx = Number(slotIndex);
    if (!this.midiCustomKeyMap[ch]) this.midiCustomKeyMap[ch] = [];
    const clampedNote = Math.max(0, Math.min(127, Number(midiNote) || 60));
    this.midiCustomKeyMap[ch][idx] = {
      index: idx,
      note: clampedNote,
      label: label || `CH${ch} • PAD ${idx + 1} (${clampedNote})`
    };
  }

  resolveMidiNote(channel, rawNote) {
    const ch = Number(channel);
    const chOct = (this.midiChannelOctaves[ch] || 0) * 12;
    return Math.max(0, Math.min(127, Number(rawNote) + this.midiOctaveShift + chOct));
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.drumGain = this.ctx.createGain();
      this.accompanimentGain = this.ctx.createGain();
      this.leadGain = this.ctx.createGain();

      this.reverbSendGain = this.ctx.createGain();
      this.reverbReturnGain = this.ctx.createGain();
      this.delaySendGain = this.ctx.createGain();
      this.delayReturnGain = this.ctx.createGain();

      const delayNode = this.ctx.createDelay(1.0);
      delayNode.delayTime.value = 0.24;
      const delayFeedback = this.ctx.createGain();
      delayFeedback.gain.value = 0.28;
      this.delaySendGain.connect(delayNode);
      delayNode.connect(delayFeedback);
      delayFeedback.connect(delayNode);
      delayNode.connect(this.delayReturnGain);
      this.delayReturnGain.connect(this.masterGain);

      const convolver = this.ctx.createConvolver();
      convolver.buffer = this.createImpulseResponse(1.6, 2.4);
      this.reverbSendGain.connect(convolver);
      convolver.connect(this.reverbReturnGain);
      this.reverbReturnGain.connect(this.masterGain);

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 128;

      this.drumGain.connect(this.masterGain);
      this.accompanimentGain.connect(this.masterGain);
      this.leadGain.connect(this.masterGain);

      this.drumGain.connect(this.reverbSendGain);
      this.accompanimentGain.connect(this.reverbSendGain);
      this.leadGain.connect(this.reverbSendGain);

      this.leadGain.connect(this.delaySendGain);
      this.accompanimentGain.connect(this.delaySendGain);

      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);

      this.applyVolumes();
    }

    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
  }

  createImpulseResponse(duration = 1.5, decay = 2.0) {
    const rate = this.ctx.sampleRate;
    const length = Math.floor(rate * duration);
    const impulse = this.ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
      }
    }
    return impulse;
  }

  applyVolumes() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const m = this.isMuted ? 0 : this.masterVolume;
    this.masterGain.gain.setTargetAtTime(m, now, 0.015);
    this.drumGain.gain.setTargetAtTime(this.drumVolume, now, 0.015);
    this.accompanimentGain.gain.setTargetAtTime(this.accompanimentVolume, now, 0.015);
    this.leadGain.gain.setTargetAtTime(this.leadVolume, now, 0.015);
    this.reverbSendGain.gain.setTargetAtTime(this.reverbAmount * 0.65, now, 0.015);
    this.reverbReturnGain.gain.setTargetAtTime(this.reverbAmount * 0.55, now, 0.015);
    this.delaySendGain.gain.setTargetAtTime(this.delayAmount * 0.55, now, 0.015);
    this.delayReturnGain.gain.setTargetAtTime(this.delayAmount * 0.45, now, 0.015);
  }

  setChannelVolumes({ master, drums, accompaniment, lead, reverb, delay }) {
    if (master !== undefined) this.masterVolume = master;
    if (drums !== undefined) this.drumVolume = drums;
    if (accompaniment !== undefined) this.accompanimentVolume = accompaniment;
    if (lead !== undefined) this.leadVolume = lead;
    if (reverb !== undefined) this.reverbAmount = reverb;
    if (delay !== undefined) this.delayAmount = delay;
    this.applyVolumes();
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    this.applyVolumes();
    return this.isMuted;
  }

  midiToFreq(note) {
    return 440 * Math.pow(2, (note - 69) / 12);
  }

  getDrumWavParams(note) {
    const n = Number(note);
    if (!this.drumWavParams[n]) {
      this.drumWavParams[n] = {
        volume: 1.0,
        pitchSemis: 0,
        trimStart: 0.0,
        trimEnd: 1.0,
        delayMix: 0.0,
        reverbMix: 0.12,
        toneFreq: 18000,
        autoTrimSilence: true
      };
    }
    return this.drumWavParams[n];
  }

  setDrumWavParams(note, patch = {}) {
    const n = Number(note);
    const prev = this.getDrumWavParams(n);
    const trimStart =
      patch.trimStart !== undefined
        ? Math.max(0, Math.min(0.95, Number(patch.trimStart)))
        : prev.trimStart;
    const trimEnd =
      patch.trimEnd !== undefined
        ? Math.max(trimStart + 0.02, Math.min(1.0, Number(patch.trimEnd)))
        : prev.trimEnd;

    this.drumWavParams[n] = {
      ...prev,
      volume:
        patch.volume !== undefined
          ? Math.max(0, Math.min(1.6, Number(patch.volume)))
          : prev.volume,
      pitchSemis:
        patch.pitchSemis !== undefined
          ? Math.max(-24, Math.min(24, Number(patch.pitchSemis)))
          : prev.pitchSemis,
      trimStart,
      trimEnd,
      delayMix:
        patch.delayMix !== undefined
          ? Math.max(0, Math.min(1, Number(patch.delayMix)))
          : prev.delayMix,
      reverbMix:
        patch.reverbMix !== undefined
          ? Math.max(0, Math.min(1, Number(patch.reverbMix)))
          : prev.reverbMix,
      toneFreq:
        patch.toneFreq !== undefined
          ? Math.max(250, Math.min(20000, Number(patch.toneFreq)))
          : prev.toneFreq,
      autoTrimSilence:
        patch.autoTrimSilence !== undefined
          ? Boolean(patch.autoTrimSilence)
          : prev.autoTrimSilence
    };
    return this.drumWavParams[n];
  }

  computeTrimmedWindow(buffer, cfg) {
    const dur = buffer.duration || 0.2;
    let startRatio = cfg.trimStart ?? 0;
    let endRatio = cfg.trimEnd ?? 1;

    if (cfg.autoTrimSilence && buffer.length > 0) {
      const chData = buffer.getChannelData(0);
      const threshold = 0.012;
      let firstNonSilent = 0;
      for (let i = 0; i < chData.length; i++) {
        if (Math.abs(chData[i]) > threshold) {
          firstNonSilent = Math.max(0, i - Math.floor(buffer.sampleRate * 0.003));
          break;
        }
      }
      const autoStartRatio = firstNonSilent / chData.length;
      if (startRatio === 0 && autoStartRatio > 0.005 && autoStartRatio < 0.4) {
        startRatio = autoStartRatio;
      }
    }

    const startSec = Math.max(0, Math.min(dur * 0.95, startRatio * dur));
    const endSec = Math.max(startSec + 0.02, Math.min(dur, endRatio * dur));
    return { startSec, durationSec: Math.max(0.02, endSec - startSec) };
  }

  async loadDrumWavFile(midiNote, file) {
    this.ensureContext();
    const arrayBuffer = await file.arrayBuffer();
    const audioBuffer = await this.ctx.decodeAudioData(arrayBuffer);
    const note = Number(midiNote);
    this.drumWavMap[note] = audioBuffer;
    this.drumWavNames[note] = file.name.replace(/\.(wav|mp3|ogg|m4a)$/i, "");
    if (!this.drumWavParams[note]) {
      this.getDrumWavParams(note);
    }
    return {
      note,
      name: this.drumWavNames[note],
      duration: audioBuffer.duration,
      params: this.getDrumWavParams(note)
    };
  }

  clearDrumWav(midiNote) {
    const note = Number(midiNote);
    delete this.drumWavMap[note];
    delete this.drumWavNames[note];
  }

  playAssignedDrumWav(midiNote, velocity = 100, channel = 10) {
    const note = Number(midiNote);
    const buffer = this.drumWavMap[note];
    if (!buffer) return false;

    this.ensureContext();
    const now = this.ctx.currentTime;
    const cfg = this.getDrumWavParams(note);
    const { startSec, durationSec } = this.computeTrimmedWindow(buffer, cfg);

    const src = this.ctx.createBufferSource();
    src.buffer = buffer;

    const pitchRate = Math.pow(2, (cfg.pitchSemis || 0) / 12);
    src.playbackRate.setValueAtTime(Math.max(0.25, Math.min(4.0, pitchRate)), now);

    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(cfg.toneFreq || 18000, now);

    const gain = this.ctx.createGain();
    const velGain = (Math.max(1, Math.min(127, velocity)) / 127) * (cfg.volume ?? 1.0);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(velGain, now + 0.003);
    gain.gain.setTargetAtTime(0.0001, now + Math.max(0.015, durationSec - 0.015), 0.012);

    const targetBus = Number(channel) === 9 || Number(channel) === 10 ? this.drumGain : this.leadGain;

    src.connect(filter);
    filter.connect(gain);
    gain.connect(targetBus);

    if ((cfg.reverbMix || 0) > 0.005) {
      const revGain = this.ctx.createGain();
      revGain.gain.setValueAtTime(cfg.reverbMix, now);
      gain.connect(revGain);
      revGain.connect(this.reverbSendGain);
    }

    if ((cfg.delayMix || 0) > 0.005) {
      const delGain = this.ctx.createGain();
      delGain.gain.setValueAtTime(cfg.delayMix, now);
      gain.connect(delGain);
      delGain.connect(this.delaySendGain);
    }

    src.start(now, startSec, durationSec);
    src.stop(now + durationSec + 0.03);
    return true;
  }

  // Reproduce cualquiera de las 61 teclas (blancas y negras, C1..C6 = 36..96) según el kit Yamaha activo
  play61KeyDrum(keyNote, velocity = 100, channel = 10) {
    const rawKey = Number(keyNote);
    let table = [];
    if (typeof window.get61KeyDrumTable === "function") {
      table = window.get61KeyDrumTable(36, this.activeDrumKitBank);
    }

    let entry = table.find((item) => item.keyNote === rawKey);
    if (!entry && table.length === 61) {
      const wrappedIndex = (((rawKey - 36) % 61) + 61) % 61;
      entry = table[wrappedIndex];
    }

    const targetMidi = entry ? entry.midiNote : rawKey;
    if (this.drumWavMap[targetMidi]) {
      return this.playAssignedDrumWav(targetMidi, velocity, channel);
    }
    if (this.drumWavMap[rawKey]) {
      return this.playAssignedDrumWav(rawKey, velocity, channel);
    }

    return this.playDrum(targetMidi, velocity, channel);
  }

  playDrum(midiNote, velocity = 100, channel = 10) {
    if (this.playAssignedDrumWav(midiNote, velocity, channel)) {
      return;
    }

    this.ensureContext();
    const now = this.ctx.currentTime;
    const vel = Math.max(0.08, Math.min(1, velocity / 110));
    const mode = this.activeDrumKitMode || "standard";
    const isSynthKit = mode === "electronic" || mode === "analog" || mode === "dance";
    const isSoftKit = mode === "brush" || mode === "jazz";

    const out = this.ctx.createGain();
    out.gain.setValueAtTime(vel * (isSoftKit ? 0.82 : 1.0), now);
    out.connect(this.drumGain);

    const n = Number(midiNote);

    if (n === 35 || n === 36) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = isSynthKit ? "triangle" : "sine";
      const startPitch = n === 35 ? (isSynthKit ? 145 : 132) : (isSynthKit ? 165 : 148);
      const endPitch = isSynthKit ? 42 : 46;
      osc.frequency.setValueAtTime(startPitch, now);
      osc.frequency.exponentialRampToValueAtTime(endPitch, now + (isSynthKit ? 0.24 : 0.16));
      gain.gain.setValueAtTime(1.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + (isSynthKit ? 0.28 : 0.2));
      osc.connect(gain);
      gain.connect(out);
      osc.start(now);
      osc.stop(now + 0.3);
      return;
    }

    if (n === 38 || n === 40) {
      this.playNoiseBurst(now, isSoftKit ? 0.22 : 0.15, isSynthKit ? 1400 : 1900, 0.85, out);
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = isSynthKit ? "sawtooth" : "triangle";
      osc.frequency.setValueAtTime(n === 40 ? 225 : 190, now);
      osc.frequency.exponentialRampToValueAtTime(92, now + 0.09);
      gain.gain.setValueAtTime(0.55, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.connect(gain);
      gain.connect(out);
      osc.start(now);
      osc.stop(now + 0.11);
      return;
    }

    if (n === 37 || n === 75) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(n === 75 ? 1680 : 1250, now);
      gain.gain.setValueAtTime(0.45, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      osc.connect(gain);
      gain.connect(out);
      osc.start(now);
      osc.stop(now + 0.05);
      return;
    }

    if ([41, 43, 45, 47, 48, 50].includes(n)) {
      const pitchMap = { 41: 82, 43: 102, 45: 118, 47: 142, 48: 168, 50: 198 };
      const baseFreq = (pitchMap[n] || 130) * (isSynthKit ? 1.15 : 1.0);
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = isSynthKit ? "sawtooth" : "sine";
      osc.frequency.setValueAtTime(baseFreq * 1.35, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.72, now + 0.18);
      gain.gain.setValueAtTime(0.75, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.connect(gain);
      gain.connect(out);
      osc.start(now);
      osc.stop(now + 0.21);
      return;
    }

    if ([60, 61, 62, 63, 64, 65, 66].includes(n)) {
      const latinPitch = { 60: 390, 61: 310, 62: 340, 63: 265, 64: 225, 65: 295, 66: 235 };
      const freq = (latinPitch[n] || 280) * (mode === "latin" ? 1.06 : 1.0);
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq * 1.18, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.88, now + 0.12);
      gain.gain.setValueAtTime(0.65, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      osc.connect(gain);
      gain.connect(out);
      osc.start(now);
      osc.stop(now + 0.14);
      return;
    }

    if (n === 56) {
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc1.type = "square";
      osc2.type = "square";
      osc1.frequency.setValueAtTime(540, now);
      osc2.frequency.setValueAtTime(810, now);
      gain.gain.setValueAtTime(0.32, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(out);
      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 0.13);
      osc2.stop(now + 0.13);
      return;
    }

    if (n === 73 || n === 74) {
      const dur = n === 74 ? 0.18 : 0.09;
      this.playNoiseBurst(now, dur, 3400, 0.45, out);
      return;
    }

    const isOpen = n === 46 || n === 49 || n === 51 || n === 52 || n === 53 || n === 55 || n === 57 || n === 59;
    const dur = isOpen ? (isSoftKit ? 0.42 : 0.34) : 0.055;
    const freq = isOpen ? 6800 : (isSoftKit ? 7600 : 9200);
    this.playNoiseBurst(now, dur, freq, isOpen ? 0.36 : 0.3, out);
  }

  playNoiseBurst(startTime, duration, filterFreq, amp, destination) {
    const bufferSize = Math.max(1, Math.floor(this.ctx.sampleRate * duration));
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.setValueAtTime(filterFreq, startTime);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(amp, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(destination);

    noise.start(startTime);
    noise.stop(startTime + duration + 0.01);
  }

  playSynthInstrument(program, midiNote, durationSec = 0.25, velocity = 95, targetBusType = "accompaniment", channel = 11) {
    this.ensureContext();
    const now = this.ctx.currentTime;
    const resolvedNote = this.resolveMidiNote(channel, midiNote);
    const freq = this.midiToFreq(resolvedNote);
    const vel = Math.max(0.06, Math.min(1, velocity / 120));
    const p = Number(program) || 0;

    const bus =
      targetBusType === "lead"
        ? this.leadGain
        : targetBusType === "drums"
          ? this.drumGain
          : this.accompanimentGain;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    let wave1 = "triangle";
    let wave2 = "sine";
    let detune2 = 0;
    let cutoff = 2800;
    let attack = 0.01;
    let release = Math.max(0.08, durationSec);

    if (p >= 0 && p <= 7) {
      wave1 = p >= 4 && p <= 5 ? "sine" : "triangle";
      wave2 = "triangle";
      detune2 = p === 3 ? 9 : 3;
      cutoff = p === 7 ? 4200 : 3200;
      release = Math.max(0.14, durationSec * 1.2);
    } else if (p >= 8 && p <= 15) {
      wave1 = "sine";
      wave2 = "triangle";
      detune2 = 12;
      cutoff = 5200;
      release = Math.max(0.12, durationSec);
    } else if (p >= 16 && p <= 23) {
      wave1 = "sawtooth";
      wave2 = p >= 21 && p <= 23 ? "square" : "triangle";
      detune2 = p >= 21 && p <= 23 ? 6 : 12;
      cutoff = 2300;
      attack = 0.02;
      release = Math.max(0.16, durationSec * 1.1);
    } else if (p >= 24 && p <= 31) {
      wave1 = p <= 25 ? "triangle" : "sawtooth";
      wave2 = "sine";
      detune2 = 4;
      cutoff = p >= 29 ? 3600 : 2400;
      release = Math.max(0.14, durationSec * 1.15);
    } else if (p >= 32 && p <= 39) {
      wave1 = p >= 38 ? "sawtooth" : "triangle";
      wave2 = "sine";
      detune2 = p === 36 || p === 37 ? 15 : 0;
      cutoff = p >= 36 ? 1550 : 950;
      release = Math.max(0.14, durationSec * 1.1);
    } else if (p >= 40 && p <= 55) {
      wave1 = "sawtooth";
      wave2 = "triangle";
      detune2 = 7;
      cutoff = 2100;
      attack = 0.045;
      release = Math.max(0.22, durationSec * 1.35);
    } else if (p >= 56 && p <= 67) {
      wave1 = "sawtooth";
      wave2 = "square";
      detune2 = 5;
      cutoff = 2700;
      attack = 0.02;
      release = Math.max(0.14, durationSec * 1.1);
    } else if (p >= 68 && p <= 79) {
      wave1 = "sine";
      wave2 = "triangle";
      detune2 = 2;
      cutoff = 3500;
      attack = 0.025;
      release = Math.max(0.15, durationSec * 1.15);
    } else if (p >= 80 && p <= 95) {
      wave1 = p < 88 ? "sawtooth" : "triangle";
      wave2 = "square";
      detune2 = 8;
      cutoff = 3100;
      attack = p >= 88 ? 0.05 : 0.012;
      release = Math.max(0.18, durationSec * 1.25);
    } else {
      wave1 = "triangle";
      wave2 = "square";
      detune2 = 10;
      cutoff = 2600;
      release = Math.max(0.12, durationSec);
    }

    osc1.type = wave1;
    osc2.type = wave2;
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq, now);
    osc2.detune.setValueAtTime(detune2, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(cutoff, now);

    const peak = vel * 0.34;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + attack);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + attack + release);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(bus);

    osc1.start(now);
    osc2.start(now);
    const stopAt = now + attack + release + 0.03;
    osc1.stop(stopAt);
    osc2.stop(stopAt);
  }
}

window.AudioEngine = AudioEngine;
