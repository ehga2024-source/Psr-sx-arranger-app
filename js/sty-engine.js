(function () {
  const SECTIONS = [
    "INTRO A",
    "MAIN A",
    "MAIN B",
    "FILL A",
    "BREAK",
    "ENDING A"
  ];

  const CHANNELS = [9, 10, 11, 12, 13, 14, 15, 16];

  const CHORD_ROOT_SEMITONES = {
    C: 0,
    "C#": 1,
    Db: 1,
    D: 2,
    "D#": 3,
    Eb: 3,
    E: 4,
    F: 5,
    "F#": 6,
    Gb: 6,
    G: 7,
    "G#": 8,
    Ab: 8,
    A: 9,
    "A#": 10,
    Bb: 10,
    B: 11
  };

  function chordToSemitoneOffset(chordSymbol = "C") {
    const clean = String(chordSymbol || "C").trim();
    if (CHORD_ROOT_SEMITONES[clean] !== undefined) {
      return CHORD_ROOT_SEMITONES[clean];
    }
    const match = clean.match(/^([A-G][#b]?)/);
    if (match && CHORD_ROOT_SEMITONES[match[1]] !== undefined) {
      return CHORD_ROOT_SEMITONES[match[1]];
    }
    return 0;
  }

  function createEmptySectionPatterns(bars = 2) {
    const steps = Math.max(16, bars * 16);
    const secObj = {};
    CHANNELS.forEach((ch) => {
      secObj[ch] = Array.from({ length: steps }, () => []);
    });
    return secObj;
  }

  function cloneSectionPatterns(secObj, targetBars = null) {
    const source = secObj || createEmptySectionPatterns(2);
    const currentSteps = Math.max(
      16,
      ...(CHANNELS.map((ch) => (Array.isArray(source[ch]) ? source[ch].length : 0)))
    );
    const steps = targetBars ? Math.max(16, targetBars * 16) : currentSteps;
    const out = {};
    CHANNELS.forEach((ch) => {
      const srcArr = Array.isArray(source[ch]) ? source[ch] : [];
      out[ch] = Array.from({ length: steps }, (_, i) =>
        Array.isArray(srcArr[i]) ? [...srcArr[i]] : []
      );
    });
    return out;
  }

  function buildDefaultPatterns() {
    const patterns = {};
    SECTIONS.forEach((sec) => {
      patterns[sec] = createEmptySectionPatterns(2);
    });

    // MAIN A: ritmo base con batería, bajo y acompañamiento
    const mainA = patterns["MAIN A"];
    for (let bar = 0; bar < 2; bar++) {
      const base = bar * 16;
      mainA[10][base + 0].push(36);
      mainA[10][base + 8].push(36);
      mainA[10][base + 4].push(38);
      mainA[10][base + 12].push(38);
      for (let s = 0; s < 16; s += 2) {
        mainA[10][base + s].push(42);
      }

      // Bajo raíz-quinta (C2=36, G2=43)
      mainA[11][base + 0].push(36);
      mainA[11][base + 6].push(36);
      mainA[11][base + 8].push(43);
      mainA[11][base + 14].push(36);

      // Acorde C mayor en canales 12/13 (C3=48, E3=52, G3=55)
      mainA[12][base + 0].push(48, 52, 55);
      mainA[13][base + 8].push(48, 52, 55);
    }

    // MAIN B: variación más movida
    const mainB = patterns["MAIN B"];
    for (let bar = 0; bar < 2; bar++) {
      const base = bar * 16;
      mainB[10][base + 0].push(36);
      mainB[10][base + 6].push(36);
      mainB[10][base + 10].push(36);
      mainB[10][base + 4].push(38);
      mainB[10][base + 12].push(38);
      for (let s = 0; s < 16; s += 2) {
        mainB[10][base + s].push(s === 14 ? 46 : 42);
      }
      mainB[11][base + 0].push(36);
      mainB[11][base + 4].push(40);
      mainB[11][base + 8].push(43);
      mainB[11][base + 12].push(45);
      mainB[12][base + 0].push(48, 52, 55);
      mainB[12][base + 8].push(48, 52, 55);
    }

    // FILL A: redoble hacia MAIN B
    const fillA = patterns["FILL A"];
    for (let bar = 0; bar < 2; bar++) {
      const base = bar * 16;
      fillA[10][base + 0].push(36);
      fillA[10][base + 8].push(38);
      [12, 13, 14, 15].forEach((offset, idx) => {
        fillA[10][base + offset].push(idx < 2 ? 50 : 38);
      });
      fillA[11][base + 0].push(36);
      fillA[11][base + 8].push(43);
    }

    // INTRO A
    const introA = patterns["INTRO A"];
    introA[10][0].push(36, 49);
    introA[10][8].push(38);
    introA[11][0].push(36);
    introA[13][0].push(48, 52, 55);
    introA[14][16].push(48, 52, 55);

    // BREAK
    const brk = patterns["BREAK"];
    brk[10][0].push(37);
    brk[10][8].push(38);
    brk[11][0].push(36);

    // ENDING A
    const endingA = patterns["ENDING A"];
    endingA[10][0].push(36);
    endingA[10][8].push(38);
    endingA[10][14].push(36, 49);
    endingA[11][0].push(36);
    endingA[11][14].push(36);
    endingA[12][0].push(48, 52, 55);
    endingA[13][14].push(48, 52, 55);

    return patterns;
  }

  class StyEngine {
    constructor() {
      this.sections = [...SECTIONS];
      this.currentSection = "MAIN A";
      this.currentChord = "C";
      this.styleName = "Estilo Base C";
      this.tempo = 100;
      this.activePresetId = "";
      this.creatorFullScreen = false;
      this.otsSilentOnAssign = true;

      this.patterns = buildDefaultPatterns();
      this.channelPrograms = {
        11: 33,
        12: 27,
        13: 0,
        14: 48,
        15: 61,
        16: 21
      };
      this.channelBanks = {
        9: { msb: 127, lsb: 0, program: 2 },
        10: { msb: 127, lsb: 0, program: 1 }
      };
      this.casmConfig = {
        sourceChord: "C",
        retMode: "root",
        bassRange: [28, 52],
        chdRange: [48, 79]
      };

      this.spd20Settings = {};
      this.channelEditSettings = {};
      this.copiedChannelData = null;

      this.midiOctaveShift = 0;
      this.midiChannelOctaves = {};
      this.midiChannelNotes = {};

      this.library = [
        {
          id: "preset_cumbia_pro",
          name: "Cumbia Tropical Pro",
          folder: "Archivos .STY",
          category: "Archivos .STY",
          bpm: 98,
          description: "Base tropical con bajo sincopado y acorde limpio"
        },
        {
          id: "preset_balada_sx",
          name: "Balada Pop SX",
          folder: "Archivos .STY",
          category: "Archivos .STY",
          bpm: 74,
          description: "Acompañamiento suave con piano y cuerdas"
        },
        {
          id: "preset_spd_toms",
          name: "SPD-20 Toms & Perc",
          folder: "SPD-20 / Toms",
          category: "SPD-20 / Toms",
          bpm: 112,
          description: "Patrón de percusión y redobles de toms"
        }
      ];
    }

    setOtsSilentOnAssign(flag) {
      this.otsSilentOnAssign = Boolean(flag);
    }

    setCreatorFullScreen(flag) {
      this.creatorFullScreen = Boolean(flag);
    }

    exitCreatorToNormal() {
      this.creatorFullScreen = false;
    }

    selectLibraryStyle(styleId) {
      const found = this.library.find((s) => s.id === styleId);
      if (!found) return null;
      this.activePresetId = found.id;
      this.styleName = found.name;
      this.tempo = found.bpm || 100;
      this.patterns = buildDefaultPatterns();
      return found;
    }

    assignOts(otsIndex, cfg = {}) {
      if (!cfg.silent && !this.otsSilentOnAssign) {
        this.activePresetId = cfg.styleId || this.activePresetId;
      }
      return { index: otsIndex, ...cfg };
    }

    getSectionLength(sectionName = this.currentSection) {
      const sec = this.patterns?.[sectionName];
      if (!sec) return 32;
      const lens = CHANNELS.map((ch) => (Array.isArray(sec[ch]) ? sec[ch].length : 0));
      return Math.max(16, ...lens);
    }

    setSectionBars(sectionName, bars = 2) {
      const cleanBars = Math.max(1, Math.min(8, Number(bars) || 2));
      if (!this.patterns[sectionName]) {
        this.patterns[sectionName] = createEmptySectionPatterns(cleanBars);
        return;
      }
      this.patterns[sectionName] = cloneSectionPatterns(this.patterns[sectionName], cleanBars);
    }

    toggleStepNote(sectionName, channel, stepIndex, midiNote) {
      const sec = sectionName || this.currentSection;
      const ch = Number(channel);
      const step = Number(stepIndex);
      const note = Number(midiNote);
      if (!this.patterns[sec]) this.patterns[sec] = createEmptySectionPatterns(2);
      if (!Array.isArray(this.patterns[sec][ch])) {
        this.patterns[sec][ch] = Array.from({ length: 32 }, () => []);
      }
      if (step < 0 || step >= this.patterns[sec][ch].length) return;

      const list = this.patterns[sec][ch][step];
      const idx = list.indexOf(note);
      if (idx >= 0) {
        list.splice(idx, 1);
      } else {
        list.push(note);
        list.sort((a, b) => a - b);
      }
    }

    recordLiveNote(sectionName, channel, stepIndex, midiNote) {
      const sec = sectionName || this.currentSection;
      const ch = Number(channel);
      const step = Number(stepIndex);
      const note = Number(midiNote);
      if (!this.patterns[sec]) this.patterns[sec] = createEmptySectionPatterns(2);
      if (!Array.isArray(this.patterns[sec][ch])) {
        this.patterns[sec][ch] = Array.from({ length: 32 }, () => []);
      }
      if (step < 0 || step >= this.patterns[sec][ch].length) return;
      if (!this.patterns[sec][ch][step].includes(note)) {
        this.patterns[sec][ch][step].push(note);
      }
    }

    duplicateBar1ToAll(sectionName, channel) {
      const sec = sectionName || this.currentSection;
      const ch = Number(channel);
      const arr = this.patterns?.[sec]?.[ch];
      if (!Array.isArray(arr) || arr.length < 16) return;
      const bar1 = arr.slice(0, 16).map((cell) => (Array.isArray(cell) ? [...cell] : []));
      for (let i = 0; i < arr.length; i++) {
        arr[i] = [...bar1[i % 16]];
      }
    }

    copyChannel(sectionName, channel) {
      const sec = sectionName || this.currentSection;
      const ch = Number(channel);
      const arr = this.patterns?.[sec]?.[ch];
      if (!Array.isArray(arr)) return false;
      this.copiedChannelData = arr.map((cell) => (Array.isArray(cell) ? [...cell] : []));
      return true;
    }

    pasteChannel(sectionName, channel) {
      if (!Array.isArray(this.copiedChannelData) || this.copiedChannelData.length === 0) {
        return false;
      }
      const sec = sectionName || this.currentSection;
      const ch = Number(channel);
      if (!this.patterns[sec]) this.patterns[sec] = createEmptySectionPatterns(2);
      const len = Math.max(16, this.getSectionLength(sec));
      this.patterns[sec][ch] = Array.from({ length: len }, (_, i) =>
        Array.isArray(this.copiedChannelData[i % this.copiedChannelData.length])
          ? [...this.copiedChannelData[i % this.copiedChannelData.length]]
          : []
      );
      return true;
    }

    quantizeChannel(sectionName, channel, gridStepSize = 2) {
      const sec = sectionName || this.currentSection;
      const ch = Number(channel);
      const q = Math.max(1, Number(gridStepSize) || 2);
      const arr = this.patterns?.[sec]?.[ch];
      if (!Array.isArray(arr)) return;
      const next = Array.from({ length: arr.length }, () => []);
      arr.forEach((cell, idx) => {
        if (!Array.isArray(cell) || cell.length === 0) return;
        const target = Math.min(arr.length - 1, Math.round(idx / q) * q);
        cell.forEach((n) => {
          if (!next[target].includes(n)) next[target].push(n);
        });
      });
      this.patterns[sec][ch] = next;
    }

    clearChannel(sectionName, channel, barIndex = null) {
      const sec = sectionName || this.currentSection;
      const ch = Number(channel);
      const arr = this.patterns?.[sec]?.[ch];
      if (!Array.isArray(arr)) return;
      if (barIndex === null || barIndex === undefined) {
        for (let i = 0; i < arr.length; i++) arr[i] = [];
        return;
      }
      const start = Math.max(0, Number(barIndex) * 16);
      const end = Math.min(arr.length, start + 16);
      for (let i = start; i < end; i++) arr[i] = [];
    }

    transposeNote(midiNote, chordSymbol = this.currentChord) {
      const offset = chordToSemitoneOffset(chordSymbol);
      return Math.max(0, Math.min(127, Number(midiNote) + offset));
    }

    getSpd20NoteConfig(note) {
      const n = Number(note);
      if (!this.spd20Settings[n]) {
        this.spd20Settings[n] = {
          volume: 1.0,
          pitchSemis: 0,
          trimStart: 0,
          trimEnd: 1.0,
          delayMix: 0,
          reverbMix: 0.12
        };
      }
      return { ...this.spd20Settings[n] };
    }

    updateSpd20NoteConfig(note, patch = {}, audioEngine = null) {
      const n = Number(note);
      const prev = this.getSpd20NoteConfig(n);
      const next = { ...prev, ...patch };
      this.spd20Settings[n] = next;
      if (audioEngine && typeof audioEngine.setDrumWavParams === "function") {
        audioEngine.setDrumWavParams(n, next);
      }
      return { ...next };
    }

    applySpd20ConfigToAudio(audioEngine) {
      if (!audioEngine || typeof audioEngine.setDrumWavParams !== "function") return;
      Object.entries(this.spd20Settings).forEach(([note, cfg]) => {
        audioEngine.setDrumWavParams(Number(note), cfg);
      });
    }

    getChannelEditConfig(ch) {
      const c = Number(ch);
      if (!this.channelEditSettings[c]) {
        this.channelEditSettings[c] = {
          octave: 0,
          pitchSemis: 0,
          volume: 1.0,
          attack: 0.01,
          release: 0.25,
          chorusMix: c === 14 ? 0.35 : 0.15,
          reverbMix: c === 14 ? 0.40 : 0.20,
          delayMix: 0.0,
          driveAmount: 0.0,
          lowDb: 0,
          midDb: 0,
          highDb: 1
        };
      }
      return { ...this.channelEditSettings[c] };
    }

    updateChannelEditConfig(ch, patch = {}, audioEngine = null) {
      const c = Number(ch);
      const prev = this.getChannelEditConfig(c);
      const next = { ...prev, ...patch };
      this.channelEditSettings[c] = next;
      if (audioEngine && typeof audioEngine.setChannelEditConfig === "function") {
        audioEngine.setChannelEditConfig(c, next);
      }
      return { ...next };
    }

    resetChannelEditConfig(ch, audioEngine = null) {
      const c = Number(ch);
      delete this.channelEditSettings[c];
      const fresh = this.getChannelEditConfig(c);
      if (audioEngine && typeof audioEngine.resetChannelEditConfig === "function") {
        audioEngine.resetChannelEditConfig(c);
      }
      return fresh;
    }

    stepMidiOctave(delta, audioEngine = null) {
      const next = Math.max(-36, Math.min(36, (this.midiOctaveShift || 0) + Number(delta) * 12));
      this.midiOctaveShift = next;
      if (audioEngine && typeof audioEngine.setMidiOctaveShift === "function") {
        audioEngine.setMidiOctaveShift(next);
      }
      return next;
    }

    getMappedNotesForChannel(ch) {
      const c = Number(ch);
      const octOffset = ((this.midiChannelOctaves && this.midiChannelOctaves[c]) || 0) * 12 + (this.midiOctaveShift || 0);
      const stored = Array.isArray(this.midiChannelNotes?.[c]) ? this.midiChannelNotes[c] : [];
      const count = Math.max(8, stored.length);
      const list = [];
      for (let i = 0; i < count; i++) {
        const baseNote = stored[i] && typeof stored[i].note === "number" ? stored[i].note : 36 + i;
        const mappedNote = Math.max(0, Math.min(127, baseNote + octOffset));
        list.push({
          slot: i,
          note: baseNote,
          mappedNote,
          label: stored[i]?.label || `Note ${baseNote}`
        });
      }
      return list;
    }

    setChannelKeyNote(ch, slotIdx, midiNote, audioEngine = null) {
      const c = Number(ch);
      const idx = Math.max(0, Number(slotIdx) || 0);
      const cleanNote = Math.max(0, Math.min(127, Number(midiNote) || 60));
      if (!Array.isArray(this.midiChannelNotes[c])) {
        this.midiChannelNotes[c] = [];
      }
      this.midiChannelNotes[c][idx] = {
        note: cleanNote,
        label: `MIDI ${cleanNote}`
      };
      if (audioEngine && typeof audioEngine.assignMidiKeyNote === "function") {
        audioEngine.assignMidiKeyNote(c, idx, cleanNote, `MIDI ${cleanNote}`);
      }
    }

    async loadStyFile(file) {
      if (!file) return null;
      const cleanName = file.name.replace(/\.[^/.]+$/, "") || "Imported Style";
      this.styleName = cleanName;

      try {
        const buf = await file.arrayBuffer();
        const bytes = new Uint8Array(buf);
        let text = "";
        for (let i = 0; i < bytes.length; i++) {
          text += String.fromCharCode(bytes[i]);
        }
        const trimmed = text.trim();
        if (trimmed.startsWith("{")) {
          const parsed = JSON.parse(trimmed);
          if (parsed.name) this.styleName = parsed.name;
          if (parsed.bpm || parsed.tempo) this.tempo = Number(parsed.bpm || parsed.tempo) || 100;
          if (parsed.patterns) this.patterns = parsed.patterns;
          if (parsed.channelPrograms) {
            this.channelPrograms = { ...this.channelPrograms, ...parsed.channelPrograms };
          }
          if (parsed.channelEditSettings && typeof parsed.channelEditSettings === "object") {
            this.channelEditSettings = JSON.parse(JSON.stringify(parsed.channelEditSettings));
          }
          return parsed;
        }
      } catch (_) {}

      this.patterns = buildDefaultPatterns();
      return { name: this.styleName, bpm: this.tempo };
    }

    exportStyBlob(bpm = this.tempo) {
      const payload = {
        format: "PSR_SX_WEB_STY_V1",
        name: this.styleName || "Style Exportado",
        bpm: Number(bpm) || this.tempo || 100,
        currentSection: this.currentSection,
        channelPrograms: this.channelPrograms,
        channelBanks: this.channelBanks,
        channelEditSettings: this.channelEditSettings,
        spd20Settings: this.spd20Settings,
        patterns: this.patterns
      };
      return new Blob([JSON.stringify(payload, null, 2)], {
        type: "application/octet-stream"
      });
    }
  }

  window.StyEngine = StyEngine;
})();
