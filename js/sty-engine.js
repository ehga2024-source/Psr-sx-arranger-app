class StyEngine {
  constructor() {
    this.sections = [
      "INTRO A",
      "MAIN A",
      "MAIN B",
      "FILL A",
      "BREAK",
      "ENDING A"
    ];
    this.currentSection = "MAIN A";
    this.currentChord = "C";
    this.styleName = "Nuevo Style";
    this.activePresetId = "";
    this.tempo = 100;
    this.casmDetected = false;
    this.styleOctaveOffset = 0;

    // Estado de pantalla completa en Style Creator + botón Normal para volver al panel
    this.creatorFullScreen = true;

    // OTS silencioso al asignar sample / preset
    this.otsSilentOnAssign = true;
    this.otsAssignments = [null, null, null, null];

    // Configuración SPD-20 por nota MIDI (Volumen, Pitch, Recorte Inicio/Fin, Efectos)
    this.spd20Settings = {};

    // Mapeo MIDI extendido con octavas +- y más teclas en todos los canales (1..16)
    this.midiOctaveShift = 0; // en semitonos (-48..+48)
    this.midiChannelOctaves = {};
    this.midiChannelNotes = this.createDefaultMidiChannelNotes();

    this.casmConfig = {
      sourceRoot: 0,
      sourceType: 1,
      ntr: "ROOT_TRANS",
      ntt: "BASS"
    };

    // 2 canales de batería/percusión (9 y 10) + canales melódicos (Bajo, Guitarra, Teclado/Acordeón, etc.)
    this.channelRoles = {
      9: "PERC (2/2)",
      10: "DRUM (1/2)",
      11: "BASS",
      12: "GUITAR",
      13: "PIANO / KEYS",
      14: "STRINGS / PAD",
      15: "BRASS / LEAD",
      16: "ACCORDION / PHR"
    };

    this.channelPrograms = {
      11: 33, // Electric Bass (Finger)
      12: 27, // Electric Guitar (Clean)
      13: 0,  // Acoustic Grand Piano
      14: 48, // String Ensemble 1
      15: 61, // Brass Section
      16: 21  // Accordion
    };

    // Banco MSB / LSB / Program detectado por canal al cargar un .STY
    this.channelBanks = {};

    this.sectionLengths = {
      "INTRO A": 32,
      "MAIN A": 32,
      "MAIN B": 32,
      "FILL A": 16,
      "BREAK": 16,
      "ENDING A": 32
    };

    this.library = [];
    this.patterns = this.createEmptyMap();
    this.clipboard = null;
  }

  exportPersonalState() {
    return {
      styleName: this.styleName,
      activePresetId: this.activePresetId,
      tempo: this.tempo,
      currentSection: this.currentSection,
      currentChord: this.currentChord,
      sectionLengths: JSON.parse(JSON.stringify(this.sectionLengths || {})),
      patterns: JSON.parse(JSON.stringify(this.patterns || {})),
      channelPrograms: JSON.parse(JSON.stringify(this.channelPrograms || {})),
      channelBanks: JSON.parse(JSON.stringify(this.channelBanks || {})),
      casmConfig: JSON.parse(JSON.stringify(this.casmConfig || {})),
      spd20Settings: JSON.parse(JSON.stringify(this.spd20Settings || {})),
      midiOctaveShift: Number(this.midiOctaveShift) || 0,
      midiChannelOctaves: JSON.parse(JSON.stringify(this.midiChannelOctaves || {})),
      midiChannelNotes: JSON.parse(JSON.stringify(this.midiChannelNotes || {}))
    };
  }

  importPersonalState(data = {}, audioEngine = null) {
    if (!data || typeof data !== "object") return;
    if (typeof data.styleName === "string" && data.styleName.trim()) {
      this.styleName = data.styleName.trim();
    }
    if (typeof data.activePresetId === "string") {
      this.activePresetId = data.activePresetId;
    }
    if (data.tempo) {
      this.tempo = Math.max(40, Math.min(280, Number(data.tempo) || 100));
    }
    if (data.currentSection && this.sections.includes(data.currentSection)) {
      this.currentSection = data.currentSection;
    }
    if (typeof data.currentChord === "string" && data.currentChord.trim()) {
      this.currentChord = data.currentChord.trim();
    }
    if (data.sectionLengths && typeof data.sectionLengths === "object") {
      this.sectionLengths = { ...this.sectionLengths, ...data.sectionLengths };
    }
    if (data.patterns && typeof data.patterns === "object") {
      this.patterns = JSON.parse(JSON.stringify(data.patterns));
    }
    if (data.channelPrograms && typeof data.channelPrograms === "object") {
      this.channelPrograms = { ...this.channelPrograms, ...data.channelPrograms };
    }
    if (data.channelBanks && typeof data.channelBanks === "object") {
      this.channelBanks = JSON.parse(JSON.stringify(data.channelBanks));
    }
    if (data.casmConfig && typeof data.casmConfig === "object") {
      this.casmConfig = { ...this.casmConfig, ...data.casmConfig };
    }
    if (data.spd20Settings && typeof data.spd20Settings === "object") {
      this.spd20Settings = JSON.parse(JSON.stringify(data.spd20Settings));
      this.applySpd20ConfigToAudio(audioEngine);
    }

    if (typeof data.midiOctaveShift === "number") {
      this.midiOctaveShift = Math.max(-48, Math.min(48, Number(data.midiOctaveShift)));
      if (audioEngine && typeof audioEngine.setMidiOctaveShift === "function") {
        audioEngine.setMidiOctaveShift(this.midiOctaveShift);
      }
    }
    if (data.midiChannelOctaves && typeof data.midiChannelOctaves === "object") {
      this.midiChannelOctaves = { ...this.midiChannelOctaves, ...data.midiChannelOctaves };
      Object.entries(this.midiChannelOctaves).forEach(([ch, oct]) => {
        if (audioEngine && typeof audioEngine.setMidiChannelOctave === "function") {
          audioEngine.setMidiChannelOctave(Number(ch), Number(oct));
        }
      });
    }
    if (data.midiChannelNotes && typeof data.midiChannelNotes === "object") {
      this.midiChannelNotes = JSON.parse(JSON.stringify(data.midiChannelNotes));
      Object.entries(this.midiChannelNotes).forEach(([ch, list]) => {
        if (Array.isArray(list) && audioEngine && typeof audioEngine.assignMidiKeyNote === "function") {
          list.forEach((item, idx) => {
            audioEngine.assignMidiKeyNote(Number(ch), idx, item.note, item.label);
          });
        }
      });
    }
  }

  setCreatorFullScreen(enabled = true) {
    this.creatorFullScreen = Boolean(enabled);
    return this.creatorFullScreen;
  }

  exitCreatorToNormal() {
    this.creatorFullScreen = false;
    return this.creatorFullScreen;
  }

  getSpd20NoteConfig(midiNote) {
    const note = Number(midiNote);
    if (!this.spd20Settings[note]) {
      this.spd20Settings[note] = {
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
    return this.spd20Settings[note];
  }

  updateSpd20NoteConfig(midiNote, patch = {}, audioEngine = null) {
    const note = Number(midiNote);
    const prev = this.getSpd20NoteConfig(note);
    const nextStart =
      patch.trimStart !== undefined
        ? Math.max(0, Math.min(0.95, Number(patch.trimStart)))
        : prev.trimStart;
    const nextEnd =
      patch.trimEnd !== undefined
        ? Math.max(nextStart + 0.02, Math.min(1.0, Number(patch.trimEnd)))
        : prev.trimEnd;

    this.spd20Settings[note] = {
      ...prev,
      volume:
        patch.volume !== undefined
          ? Math.max(0, Math.min(1.6, Number(patch.volume)))
          : prev.volume,
      pitchSemis:
        patch.pitchSemis !== undefined
          ? Math.max(-24, Math.min(24, Number(patch.pitchSemis)))
          : prev.pitchSemis,
      trimStart: nextStart,
      trimEnd: nextEnd,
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

    if (audioEngine && typeof audioEngine.setDrumWavParams === "function") {
      audioEngine.setDrumWavParams(note, this.spd20Settings[note]);
    }
    return this.spd20Settings[note];
  }

  applySpd20ConfigToAudio(audioEngine) {
    if (!audioEngine || typeof audioEngine.setDrumWavParams !== "function") return;
    Object.entries(this.spd20Settings).forEach(([note, cfg]) => {
      audioEngine.setDrumWavParams(Number(note), cfg);
    });
  }

  setOtsSilentOnAssign(silent = true) {
    this.otsSilentOnAssign = Boolean(silent);
    return this.otsSilentOnAssign;
  }

  assignOts(otsIndex, assignment) {
    const idx = Math.max(0, Math.min(3, Number(otsIndex) || 0));
    this.otsAssignments[idx] = {
      ...(assignment || {}),
      silent: this.otsSilentOnAssign
    };
    return this.otsAssignments[idx];
  }

  createDefaultMidiChannelNotes() {
    const baseDrums = [
      36, 38, 37, 42, 46, 49, 51, 50, 47, 43, 41, 56, 73, 74, 62, 63, 64, 65, 66, 75, 82,
      35, 39, 40, 44, 45, 48, 52, 53, 54, 55, 57, 58, 59, 60, 61, 67, 68, 69, 70, 71, 72, 76, 77
    ];
    const baseMelodic = [
      24, 26, 28, 29, 31, 33, 35, 36, 38, 40, 41, 43, 45, 47, 48, 50, 52, 53, 55, 57, 59, 60,
      62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79, 81, 83, 84
    ];
    const map = {};
    for (let ch = 1; ch <= 16; ch++) {
      this.midiChannelOctaves[ch] = 0;
      const source = ch === 9 || ch === 10 ? baseDrums : baseMelodic;
      map[ch] = source.map((note, idx) => ({
        index: idx,
        note,
        label: `CH${ch} • PAD ${idx + 1} (${note})`
      }));
    }
    return map;
  }

  stepMidiOctave(deltaOctaves = 1, audioEngine = null) {
    this.midiOctaveShift = Math.max(
      -48,
      Math.min(48, this.midiOctaveShift + Number(deltaOctaves) * 12)
    );
    if (audioEngine && typeof audioEngine.setMidiOctaveShift === "function") {
      audioEngine.setMidiOctaveShift(this.midiOctaveShift);
    }
    return this.midiOctaveShift / 12;
  }

  setChannelOctave(channel, octaves, audioEngine = null) {
    const ch = Number(channel);
    const val = Math.max(-4, Math.min(4, Number(octaves) || 0));
    this.midiChannelOctaves[ch] = val;
    if (audioEngine && typeof audioEngine.setMidiChannelOctave === "function") {
      audioEngine.setMidiChannelOctave(ch, val);
    }
    return val;
  }

  getMappedNotesForChannel(channel) {
    const ch = Number(channel);
    const list = this.midiChannelNotes[ch] || [];
    const shift = this.midiOctaveShift + (this.midiChannelOctaves[ch] || 0) * 12;
    return list.map((item) => ({
      ...item,
      mappedNote: Math.max(0, Math.min(127, item.note + shift))
    }));
  }

  setChannelKeyNote(channel, slotIndex, midiNote, audioEngine = null) {
    const ch = Number(channel);
    const idx = Number(slotIndex);
    if (!this.midiChannelNotes[ch]) this.midiChannelNotes[ch] = [];
    const clamped = Math.max(0, Math.min(127, Number(midiNote) || 60));
    if (!this.midiChannelNotes[ch][idx]) {
      this.midiChannelNotes[ch][idx] = {
        index: idx,
        note: clamped,
        label: `CH${ch} • PAD ${idx + 1} (${clamped})`
      };
    } else {
      this.midiChannelNotes[ch][idx].note = clamped;
      this.midiChannelNotes[ch][idx].label = `CH${ch} • PAD ${idx + 1} (${clamped})`;
    }
    if (audioEngine && typeof audioEngine.assignMidiKeyNote === "function") {
      audioEngine.assignMidiKeyNote(ch, idx, clamped, this.midiChannelNotes[ch][idx].label);
    }
    return this.midiChannelNotes[ch][idx];
  }

  createEmptyMap() {
    const map = {};
    this.sections.forEach((sec) => {
      map[sec] = {};
      for (let ch = 9; ch <= 16; ch++) {
        map[sec][ch] = Array.from({ length: 64 }, () => []);
      }
    });
    return map;
  }

  selectLibraryStyle(presetId) {
    const item = this.library.find((x) => x.id === presetId);
    if (!item) return null;
    this.activePresetId = item.id;
    this.styleName = item.name;
    this.tempo = item.bpm || 100;
    this.patterns = item.patterns
      ? JSON.parse(JSON.stringify(item.patterns))
      : this.createEmptyMap();
    if (item.channelPrograms) {
      this.channelPrograms = { ...this.channelPrograms, ...item.channelPrograms };
    }
    if (item.channelBanks) {
      this.channelBanks = JSON.parse(JSON.stringify(item.channelBanks));
    }
    return item;
  }

  getSectionLength(section = this.currentSection) {
    return this.sectionLengths[section] || 16;
  }

  setSectionBars(section, bars) {
    const validBars = [1, 2, 4].includes(Number(bars)) ? Number(bars) : 2;
    this.sectionLengths[section] = validBars * 16;
  }

  duplicateBar1ToAll(section, channel) {
    const len = this.getSectionLength(section);
    const chData = this.patterns[section]?.[channel];
    if (!chData) return;
    for (let bar = 1; bar < len / 16; bar++) {
      for (let s = 0; s < 16; s++) {
        chData[bar * 16 + s] = [...chData[s]];
      }
    }
  }

  copyChannel(section, channel) {
    const chData = this.patterns[section]?.[channel];
    if (!chData) return false;
    this.clipboard = chData.map((stepNotes) => [...stepNotes]);
    return true;
  }

  pasteChannel(section, channel) {
    if (!this.clipboard || !this.patterns[section]?.[channel]) return false;
    for (let s = 0; s < 64; s++) {
      this.patterns[section][channel][s] = [...(this.clipboard[s] || [])];
    }
    return true;
  }

  clearChannel(section, channel, barIndex = null) {
    const chData = this.patterns[section]?.[channel];
    if (!chData) return;
    if (barIndex === null) {
      for (let s = 0; s < 64; s++) chData[s] = [];
    } else {
      const start = barIndex * 16;
      for (let s = start; s < start + 16; s++) chData[s] = [];
    }
  }

  transposeChannel(section, channel, semitones) {
    const chData = this.patterns[section]?.[channel];
    if (!chData) return;
    for (let s = 0; s < 64; s++) {
      chData[s] = chData[s].map((n) => Math.max(24, Math.min(108, n + semitones)));
    }
  }

  quantizeChannel(section, channel, gridStep = 2) {
    const chData = this.patterns[section]?.[channel];
    if (!chData) return;
    for (let s = 0; s < 64; s++) {
      if (s % gridStep !== 0 && chData[s].length > 0) {
        const target = Math.floor(s / gridStep) * gridStep;
        chData[s].forEach((n) => {
          if (!chData[target].includes(n)) chData[target].push(n);
        });
        chData[target].sort((a, b) => a - b);
        chData[s] = [];
      }
    }
  }

  parseChord(chordSymbol) {
    const roots = {
      C: 0, "C#": 1, Db: 1,
      D: 2, "D#": 3, Eb: 3,
      E: 4,
      F: 5, "F#": 6, Gb: 6,
      G: 7, "G#": 8, Ab: 8,
      A: 9, "A#": 10, Bb: 10,
      B: 11
    };

    const match = String(chordSymbol || "C").match(/^([A-G][#b]?)(.*)$/);
    const rootName = match ? match[1] : "C";
    const quality = match ? match[2] : "";
    const semitoneOffset = roots[rootName] ?? 0;
    const isMinor = /m(?!aj)/i.test(quality);

    return { rootName, quality, semitoneOffset, isMinor };
  }

  transposeNote(midiNote, chordSymbol = this.currentChord) {
    if (this.casmConfig.ntr === "ROOT_FIXED") {
      return midiNote;
    }
    const { semitoneOffset, isMinor } = this.parseChord(chordSymbol);
    let transposed = midiNote + semitoneOffset - (this.casmConfig.sourceRoot || 0);

    if (isMinor && ((midiNote - 60) % 12 + 12) % 12 === 4) {
      transposed -= 1;
    }
    return Math.max(24, Math.min(108, transposed));
  }

  toggleStepNote(section, channel, stepIndex, midiNote) {
    const list = this.patterns[section]?.[channel]?.[stepIndex];
    if (!list) return;
    const idx = list.indexOf(midiNote);
    if (idx >= 0) {
      list.splice(idx, 1);
    } else {
      list.push(midiNote);
      list.sort((a, b) => a - b);
    }
  }

  recordLiveNote(section, channel, stepIndex, midiNote) {
    const list = this.patterns[section]?.[channel]?.[stepIndex];
    if (!list) return;
    if (!list.includes(midiNote)) {
      list.push(midiNote);
      list.sort((a, b) => a - b);
    }
  }

  readVarLen(bytes, posRef) {
    let value = 0;
    while (posRef.idx < bytes.length) {
      const b = bytes[posRef.idx++];
      value = (value << 7) | (b & 0x7f);
      if ((b & 0x80) === 0) break;
    }
    return value;
  }

  mapMarkerToSection(text) {
    const upper = String(text || "").toUpperCase();
    for (const sec of this.sections) {
      if (upper.includes(sec)) return sec;
    }
    if (upper.includes("MAIN A") || upper.includes("MAINA")) return "MAIN A";
    if (upper.includes("MAIN B") || upper.includes("MAINB")) return "MAIN B";
    if (upper.includes("FILL")) return "FILL A";
    if (upper.includes("INTRO")) return "INTRO A";
    if (upper.includes("END")) return "ENDING A";
    if (upper.includes("BREAK")) return "BREAK";
    return null;
  }

  normalizeMidiChannelToStyleCh(rawCh, program = null, bank = null) {
    if (rawCh >= 9 && rawCh <= 16) return rawCh;
    if (rawCh === 10) return 10;
    if (rawCh === 9) return 9;
    if (bank && Number(bank.msb) === 127) return 10;
    if (typeof program === "number") {
      if (program >= 32 && program <= 39) return 11;
      if (program >= 24 && program <= 31) return 12;
      if (program >= 0 && program <= 15) return 13;
      if (program >= 40 && program <= 55) return 14;
      if (program >= 56 && program <= 67) return 15;
      if (program >= 21 && program <= 23) return 16;
    }
    const fallbackByCh = { 1: 13, 2: 11, 3: 12, 4: 14, 5: 15, 6: 16, 7: 13, 8: 14 };
    return fallbackByCh[rawCh] || 13;
  }

  parseCasmMetadata(asciiText) {
    const idx = asciiText.indexOf("CASM");
    if (idx === -1) return null;
    const slice = asciiText.slice(idx, Math.min(asciiText.length, idx + 512));
    const ctabIdx = slice.indexOf("Ctab");
    if (ctabIdx !== -1 && ctabIdx + 12 <= slice.length) {
      const rootByte = slice.charCodeAt(ctabIdx + 8) & 0x0f;
      const typeByte = slice.charCodeAt(ctabIdx + 9) & 0x1f;
      const ntrByte = slice.charCodeAt(ctabIdx + 10) & 0x03;
      const nttByte = slice.charCodeAt(ctabIdx + 11) & 0x03;
      this.casmConfig = {
        sourceRoot: rootByte,
        sourceType: typeByte,
        ntr: ntrByte === 1 ? "ROOT_FIXED" : "ROOT_TRANS",
        ntt: nttByte === 2 ? "BASS" : nttByte === 1 ? "CHORD" : "MELODY"
      };
    }
    return this.casmConfig;
  }

  parseSmfStyleData(bytes) {
    let division = 480;
    let parsedTempo = null;
    const parsedPrograms = {};
    const parsedBanks = {};
    const currentMsb = {};
    const currentLsb = {};
    const parsedMap = this.createEmptyMap();
    let noteCount = 0;

    let offset = 0;
    while (offset + 8 <= bytes.length) {
      const chunkId = String.fromCharCode(
        bytes[offset],
        bytes[offset + 1],
        bytes[offset + 2],
        bytes[offset + 3]
      );
      const chunkLen =
        ((bytes[offset + 4] << 24) >>> 0) |
        (bytes[offset + 5] << 16) |
        (bytes[offset + 6] << 8) |
        bytes[offset + 7];

      const dataStart = offset + 8;
      const dataEnd = Math.min(bytes.length, dataStart + chunkLen);

      if (chunkId === "MThd" && chunkLen >= 6) {
        division = ((bytes[dataStart + 4] << 8) | bytes[dataStart + 5]) || 480;
      } else if (chunkId === "MTrk") {
        const pos = { idx: dataStart };
        let absTick = 0;
        let runningStatus = 0;
        let activeSection = "MAIN A";

        while (pos.idx < dataEnd) {
          absTick += this.readVarLen(bytes, pos);
          if (pos.idx >= dataEnd) break;

          let status = bytes[pos.idx];
          if (status < 0x80) {
            status = runningStatus;
          } else {
            pos.idx++;
            if (status < 0xf0) runningStatus = status;
          }

          if (status === 0xff) {
            const metaType = bytes[pos.idx++] ?? 0;
            const metaLen = this.readVarLen(bytes, pos);
            const metaData = bytes.slice(pos.idx, Math.min(dataEnd, pos.idx + metaLen));
            pos.idx = Math.min(dataEnd, pos.idx + metaLen);

            if (metaType === 0x51 && metaLen === 3) {
              const usPerBeat = (metaData[0] << 16) | (metaData[1] << 8) | metaData[2];
              if (usPerBeat > 0) {
                parsedTempo = Math.max(40, Math.min(280, Math.round(60000000 / usPerBeat)));
              }
            } else if (metaType === 0x06 || metaType === 0x01 || metaType === 0x03) {
              const markerStr = new TextDecoder("latin1").decode(metaData);
              const matchedSec = this.mapMarkerToSection(markerStr);
              if (matchedSec) activeSection = matchedSec;
            }
          } else if (status === 0xf0 || status === 0xf7) {
            const sysexLen = this.readVarLen(bytes, pos);
            pos.idx = Math.min(dataEnd, pos.idx + sysexLen);
          } else {
            const msgType = status & 0xf0;
            const midiCh = status & 0x0f;
            const rawAppCh = midiCh + 1;
            const d1 = bytes[pos.idx++] ?? 0;
            const d2 = msgType === 0xc0 || msgType === 0xd0 ? 0 : (bytes[pos.idx++] ?? 0);

            if (msgType === 0xb0) {
              const ccNum = d1 & 0x7f;
              const ccVal = d2 & 0x7f;
              if (ccNum === 0) {
                currentMsb[rawAppCh] = ccVal;
              } else if (ccNum === 32) {
                currentLsb[rawAppCh] = ccVal;
              }
              if (ccNum === 0 || ccNum === 32) {
                const bankObj = {
                  msb: currentMsb[rawAppCh] ?? 0,
                  lsb: currentLsb[rawAppCh] ?? 0,
                  program: parsedPrograms[rawAppCh] ?? 0
                };
                const targetCh = this.normalizeMidiChannelToStyleCh(rawAppCh, null, bankObj);
                parsedBanks[targetCh] = bankObj;
              }
            } else if (msgType === 0xc0) {
              const prog = d1 & 0x7f;
              const bankObj = {
                msb: currentMsb[rawAppCh] ?? 0,
                lsb: currentLsb[rawAppCh] ?? 0,
                program: prog
              };
              const targetCh = this.normalizeMidiChannelToStyleCh(rawAppCh, prog, bankObj);
              parsedBanks[targetCh] = bankObj;
              if (targetCh >= 11 && targetCh <= 16) {
                parsedPrograms[targetCh] = prog;
              }
            } else if (msgType === 0x90 && d2 > 0) {
              const targetCh = this.normalizeMidiChannelToStyleCh(
                rawAppCh,
                parsedPrograms[rawAppCh] ?? null,
                parsedBanks[rawAppCh] ?? null
              );
              const stepTicks = Math.max(1, division / 4);
              const secLen = this.getSectionLength(activeSection);
              const step = Math.floor(absTick / stepTicks) % secLen;
              const list = parsedMap[activeSection]?.[targetCh]?.[step];
              const rawNote = d1 & 0x7f;
              if (list && !list.includes(rawNote)) {
                list.push(rawNote);
                list.sort((a, b) => a - b);
                noteCount++;
              }
            }
          }
        }
      }

      offset = dataEnd;
    }

    return { parsedTempo, parsedPrograms, parsedBanks, parsedMap, noteCount };
  }

  async loadStyFile(file) {
    const buffer = await file.arrayBuffer();
    const bytes = new Uint8Array(buffer);
    const asciiText = new TextDecoder("latin1").decode(bytes);

    this.casmDetected = asciiText.includes("CASM");
    if (this.casmDetected) {
      this.parseCasmMetadata(asciiText);
    }
    this.styleName = file.name.replace(/\.sty$/i, "") || "Imported Style";
    this.activePresetId = `custom_${Date.now()}`;

    const { parsedTempo, parsedPrograms, parsedBanks, parsedMap, noteCount } =
      this.parseSmfStyleData(bytes);

    if (parsedTempo) {
      this.tempo = parsedTempo;
    }

    if (Object.keys(parsedPrograms).length > 0) {
      this.channelPrograms = {
        ...this.channelPrograms,
        ...parsedPrograms
      };
    }

    if (Object.keys(parsedBanks).length > 0) {
      this.channelBanks = {
        ...this.channelBanks,
        ...parsedBanks
      };
    }

    if (noteCount > 0) {
      this.patterns = parsedMap;
    } else {
      this.patterns = this.createEmptyMap();
    }

    const foundSections = this.sections.filter((sec) =>
      asciiText.toUpperCase().includes(sec.toUpperCase())
    );
    this.currentSection = foundSections.includes("MAIN A")
      ? "MAIN A"
      : (foundSections[0] || "MAIN A");

    if (!this.library.some((x) => x.name === this.styleName)) {
      this.library.unshift({
        id: this.activePresetId,
        name: this.styleName,
        category: "User .STY",
        bpm: this.tempo,
        channelPrograms: { ...this.channelPrograms },
        channelBanks: { ...this.channelBanks },
        description: `Estilo cargado (${infoSizeOrDefault(file.size)} KB • ${noteCount} notas)`
      });
    }

    return {
      name: this.styleName,
      sizeKB: Number((file.size / 1024).toFixed(1)),
      casmDetected: this.casmDetected,
      noteCount,
      tempo: this.tempo,
      channelPrograms: this.channelPrograms,
      channelBanks: this.channelBanks,
      detectedSections: foundSections.length ? foundSections : ["MAIN A (Fallback)"]
    };
  }

  encodeVarLen(value) {
    let buffer = value & 0x7f;
    while ((value >>= 7) > 0) {
      buffer <<= 8;
      buffer |= (value & 0x7f) | 0x80;
    }
    const bytes = [];
    while (true) {
      bytes.push(buffer & 0xff);
      if (buffer & 0x80) buffer >>= 8;
      else break;
    }
    return bytes;
  }

  buildCasmChunk() {
    const ntrByte = this.casmConfig.ntr === "ROOT_FIXED" ? 0x01 : 0x00;
    const nttByte = this.casmConfig.ntt === "BASS" ? 0x02 : this.casmConfig.ntt === "CHORD" ? 0x01 : 0x00;
    const srcRoot = this.casmConfig.sourceRoot & 0x0f;
    const srcType = this.casmConfig.sourceType & 0x1f;

    const csegBody = [
      ...new TextEncoder().encode("Sdec"),
      0x00, 0x00, 0x00, 0x04,
      0x00, 0x01, 0x00, 0x00,
      ...new TextEncoder().encode("Ctab"),
      0x00, 0x00, 0x00, 0x06,
      0x00, srcRoot, srcType, ntrByte, nttByte, 0x01
    ];

    const csegHeader = [
      ...new TextEncoder().encode("CSEG"),
      (csegBody.length >>> 24) & 0xff,
      (csegBody.length >>> 16) & 0xff,
      (csegBody.length >>> 8) & 0xff,
      csegBody.length & 0xff
    ];

    const casmPayload = [...csegHeader, ...csegBody];
    return [
      ...new TextEncoder().encode("CASM"),
      (casmPayload.length >>> 24) & 0xff,
      (casmPayload.length >>> 16) & 0xff,
      (casmPayload.length >>> 8) & 0xff,
      casmPayload.length & 0xff,
      ...casmPayload
    ];
  }

  exportStyBlob(bpm = this.tempo) {
    const events = [];
    const stepTicks = 120;

    const usPerBeat = Math.round(60000000 / Math.max(40, Math.min(280, bpm || 120)));
    events.push({
      tick: 0,
      bytes: [
        0xff, 0x51, 0x03,
        (usPerBeat >>> 16) & 0xff,
        (usPerBeat >>> 8) & 0xff,
        usPerBeat & 0xff
      ]
    });

    Object.entries(this.channelPrograms).forEach(([ch, prog]) => {
      const midiCh = Number(ch) - 1;
      const bank = this.channelBanks?.[Number(ch)];
      if (bank) {
        events.push({ tick: 0, bytes: [0xb0 | midiCh, 0, (bank.msb ?? 0) & 0x7f] });
        events.push({ tick: 0, bytes: [0xb0 | midiCh, 32, (bank.lsb ?? 0) & 0x7f] });
      }
      events.push({ tick: 0, bytes: [0xc0 | midiCh, prog & 0x7f] });
    });

    let currentTick = 0;
    for (const sec of this.sections) {
      const secLen = this.getSectionLength(sec);
      const markerBytes = new TextEncoder().encode(sec);
      events.push({
        tick: currentTick,
        bytes: [0xff, 0x06, ...this.encodeVarLen(markerBytes.length), ...markerBytes]
      });

      for (let step = 0; step < secLen; step++) {
        const tick = currentTick + step * stepTicks;
        for (let ch = 9; ch <= 16; ch++) {
          const notes = this.patterns[sec][ch][step] || [];
          const midiCh = ch - 1;
          notes.forEach((n) => {
            events.push({ tick, bytes: [0x90 | midiCh, n, 100] });
            events.push({ tick: tick + stepTicks - 10, bytes: [0x80 | midiCh, n, 0] });
          });
        }
      }
      currentTick += secLen * stepTicks;
    }

    events.sort((a, b) => a.tick - b.tick);

    const trackData = [];
    let lastTick = 0;
    for (const ev of events) {
      const delta = Math.max(0, ev.tick - lastTick);
      lastTick = ev.tick;
      trackData.push(...this.encodeVarLen(delta), ...ev.bytes);
    }
    trackData.push(0x00, 0xff, 0x2f, 0x00);

    const headerChunk = [
      ...new TextEncoder().encode("MThd"),
      0x00, 0x00, 0x00, 0x06,
      0x00, 0x00,
      0x00, 0x01,
      0x01, 0xe0
    ];

    const trackChunk = [
      ...new TextEncoder().encode("MTrk"),
      (trackData.length >>> 24) & 0xff,
      (trackData.length >>> 16) & 0xff,
      (trackData.length >>> 8) & 0xff,
      trackData.length & 0xff,
      ...trackData
    ];

    const casmChunk = this.buildCasmChunk();
    const fullBytes = new Uint8Array([...headerChunk, ...trackChunk, ...casmChunk]);
    return new Blob([fullBytes], { type: "application/octet-stream" });
  }
}

function infoSizeOrDefault(bytes) {
  return ((bytes || 0) / 1024).toFixed(1);
}

window.StyEngine = StyEngine;
