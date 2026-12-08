(function () {
  const SECTIONS = ["INTRO A", "MAIN A", "MAIN B", "FILL A", "BREAK", "ENDING A"];
  const CHANNELS = [9, 10, 11, 12, 13, 14, 15, 16];

  const CHORD_ROOT_SEMITONES = {
    C: 0, "C#": 1, Db: 1, D: 2, "D#": 3, Eb: 3,
    E: 4, F: 5, "F#": 6, Gb: 6, G: 7, "G#": 8,
    Ab: 8, A: 9, "A#": 10, Bb: 10, B: 11
  };

  const clampNum = (val, min, max, fallback = min) => {
    const n = Number(val);
    return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : fallback;
  };

  const cloneData = (obj) => {
    if (typeof structuredClone === "function") {
      try { return structuredClone(obj); } catch (_) {}
    }
    return JSON.parse(JSON.stringify(obj));
  };

  function chordToSemitoneOffset(chordSymbol = "C") {
    const clean = String(chordSymbol || "C").trim();
    if (CHORD_ROOT_SEMITONES[clean] !== undefined) return CHORD_ROOT_SEMITONES[clean];
    const match = clean.match(/^([A-G][#b]?)/);
    return match && CHORD_ROOT_SEMITONES[match[1]] !== undefined ? CHORD_ROOT_SEMITONES[match[1]] : 0;
  }

  function createEmptySectionPatterns(bars = 2) {
    const steps = Math.max(16, Math.round(clampNum(bars, 1, 8, 2)) * 16);
    const secObj = {};
    CHANNELS.forEach((ch) => {
      secObj[ch] = Array.from({ length: steps }, () => []);
    });
    return secObj;
  }

  function cloneSectionPatterns(secObj, targetBars = null) {
    const source = secObj && typeof secObj === "object" ? secObj : createEmptySectionPatterns(2);
    const currentSteps = Math.max(
      16,
      ...CHANNELS.map((ch) => (Array.isArray(source[ch]) ? source[ch].length : 0))
    );
    const steps = targetBars
      ? Math.max(16, Math.round(clampNum(targetBars, 1, 8, 2)) * 16)
      : currentSteps;

    const out = {};
    CHANNELS.forEach((ch) => {
      const srcArr = Array.isArray(source[ch]) ? source[ch] : [];
      out[ch] = Array.from({ length: steps }, (_, i) =>
        Array.isArray(srcArr[i])
          ? srcArr[i].map((n) => Math.round(clampNum(n, 0, 127, -1))).filter((n) => n >= 0)
          : []
      );
    });
    return out;
  }

  function normalizePatterns(rawPatterns) {
    const base = buildDefaultPatterns();
    if (!rawPatterns || typeof rawPatterns !== "object") return base;
    const normalized = {};
    const names = Array.from(new Set([...SECTIONS, ...Object.keys(rawPatterns)]));
    names.forEach((secName) => {
      normalized[secName] = cloneSectionPatterns(rawPatterns[secName] || base[secName] || createEmptySectionPatterns(2));
    });
    return normalized;
  }

  function buildDefaultPatterns() {
    const patterns = {};
    SECTIONS.forEach((sec) => {
      patterns[sec] = createEmptySectionPatterns(2);
    });

    const mainA = patterns["MAIN A"];
    for (let bar = 0; bar < 2; bar++) {
      const b = bar * 16;
      mainA[10][b].push(36); mainA[10][b + 8].push(36);
      mainA[10][b + 4].push(38); mainA[10][b + 12].push(38);
      for (let s = 0; s < 16; s += 2) mainA[10][b + s].push(42);
      mainA[11][b].push(36); mainA[11][b + 6].push(36);
      mainA[11][b + 8].push(43); mainA[11][b + 14].push(36);
      mainA[12][b].push(48, 52, 55);
      mainA[13][b + 8].push(48, 52, 55);
    }

    const mainB = patterns["MAIN B"];
    for (let bar = 0; bar < 2; bar++) {
      const b = bar * 16;
      mainB[10][b].push(36); mainB[10][b + 6].push(36); mainB[10][b + 10].push(36);
      mainB[10][b + 4].push(38); mainB[10][b + 12].push(38);
      for (let s = 0; s < 16; s += 2) mainB[10][b + s].push(s === 14 ? 46 : 42);
      mainB[11][b].push(36); mainB[11][b + 4].push(40);
      mainB[11][b + 8].push(43); mainB[11][b + 12].push(45);
      mainB[12][b].push(48, 52, 55); mainB[12][b + 8].push(48, 52, 55);
    }

    const fillA = patterns["FILL A"];
    for (let bar = 0; bar < 2; bar++) {
      const b = bar * 16;
      fillA[10][b].push(36); fillA[10][b + 8].push(38);
      [12, 13, 14, 15].forEach((off, idx) => fillA[10][b + off].push(idx < 2 ? 50 : 38));
      fillA[11][b].push(36); fillA[11][b + 8].push(43);
    }

    const introA = patterns["INTRO A"];
    introA[10][0].push(36, 49); introA[10][8].push(38);
    introA[11][0].push(36); introA[13][0].push(48, 52, 55); introA[14][16].push(48, 52, 55);

    const brk = patterns["BREAK"];
    brk[10][0].push(37); brk[10][8].push(38); brk[11][0].push(36);

    const endingA = patterns["ENDING A"];
    endingA[10][0].push(36); endingA[10][8].push(38); endingA[10][14].push(36, 49);
    endingA[11][0].push(36); endingA[11][14].push(36);
    endingA[12][0].push(48, 52, 55); endingA[13][14].push(48, 52, 55);

    return patterns;
  }

  class StyEngine {
    constructor() {
      this.sections = [...SECTIONS];
      this.channels = [...CHANNELS];
      this.currentSection = "MAIN A";
      this.currentChord = "C";
      this.styleName = "Estilo Base C";
      this.tempo = 100;
      this.activePresetId = "";
      this.creatorFullScreen = false;
      this.otsSilentOnAssign = true;

      this.patterns = buildDefaultPatterns();
      this.channelPrograms = { 11: 33, 12: 27, 13: 0, 14: 48, 15: 61, 16: 21 };
      this.channelBanks = { 9: { msb: 127, lsb: 0, program: 2 }, 10: { msb: 127, lsb: 0, program: 1 } };
      this.casmConfig = { sourceChord: "C", retMode: "root", bassRange: [28, 52], chdRange: [48, 79] };

      this.spd20Settings = {};
      this.channelEditSettings = {};
      this.copiedChannelData = null;

      this.midiOctaveShift = 0;
      this.midiChannelOctaves = {};
      this.midiChannelNotes = {};

      this.library = [
        { id: "preset_cumbia_pro", name: "Cumbia Tropical Pro", folder: "Archivos .STY", category: "Archivos .STY", bpm: 98, description: "Base tropical con bajo sincopado y acorde limpio" },
        { id: "preset_balada_sx", name: "Balada Pop SX", folder: "Archivos .STY", category: "Archivos .STY", bpm: 74, description: "Acompañamiento suave con piano y cuerdas" },
        { id: "preset_spd_toms", name: "SPD-20 Toms & Perc", folder: "SPD-20 / Toms", category: "SPD-20 / Toms", bpm: 112, description: "Patrón de percusión y redobles de toms" }
      ];
    }

    _ensureChannelArray(sectionName, channel) {
      const sec = sectionName || this.currentSection;
      const ch = Number(channel);
      if (!this.patterns[sec]) this.patterns[sec] = createEmptySectionPatterns(2);
      if (!Array.isArray(this.patterns[sec][ch])) {
        this.patterns[sec][ch] = Array.from({ length: Math.max(16, this.getSectionLength(sec)) }, () => []);
      }
      return this.patterns[sec][ch];
    }

    syncToAudioEngine(audioEngine = null) {
      if (!audioEngine) return;
      audioEngine.allNotesOff?.();
      if (typeof audioEngine.setChannelGmXgProgram === "function") {
        Object.entries(this.channelPrograms || {}).forEach(([chStr, prog]) => {
          const ch = Number(chStr);
          const bank = this.channelBanks?.[ch] || {};
          audioEngine.setChannelGmXgProgram(ch, prog, {
            msb: bank.msb ?? 0,
            lsb: bank.lsb ?? 0,
            xgMode: bank.xgMode,
            clearSample: false,
            persist: false
          });
        });
      }
      if (this.channelBanks?.[10]) audioEngine.setActiveDrumKitBank?.(this.channelBanks[10]);
      audioEngine.setMidiOctaveShift?.(this.midiOctaveShift || 0);
      this.applySpd20ConfigToAudio(audioEngine);
      Object.entries(this.channelEditSettings || {}).forEach(([chStr, cfg]) => {
        audioEngine.setChannelEditConfig?.(Number(chStr), cfg);
      });
      audioEngine.persistEngineState?.();
    }

    setSection(sectionName, audioEngine = null) {
      if (typeof sectionName === "string" && sectionName.trim()) {
        this.currentSection = sectionName.trim();
        if (!this.patterns[this.currentSection]) {
          this.patterns[this.currentSection] = createEmptySectionPatterns(2);
        }
      }
      audioEngine?.allNotesOff?.();
      return this.currentSection;
    }

    setChord(chordSymbol = "C") {
      this.currentChord = String(chordSymbol || "C").trim() || "C";
      return this.currentChord;
    }

    setOtsSilentOnAssign(flag) { this.otsSilentOnAssign = Boolean(flag); }
    setCreatorFullScreen(flag) { this.creatorFullScreen = Boolean(flag); }
    enterCreatorFullScreen() { this.creatorFullScreen = true; }
    exitCreatorToNormal() { this.creatorFullScreen = false; }

    selectLibraryStyle(styleId, audioEngine = null) {
      const found = this.library.find((s) => s.id === styleId);
      if (!found) return null;
      this.activePresetId = found.id;
      this.styleName = found.name;
      this.tempo = Math.round(clampNum(found.bpm || 100, 30, 300, 100));
      this.patterns = buildDefaultPatterns();
      this.syncToAudioEngine(audioEngine);
      return found;
    }

    assignOts(otsIndex, cfg = {}) {
      if (!cfg.silent && !this.otsSilentOnAssign) {
        this.activePresetId = cfg.styleId || this.activePresetId;
      }
      return { index: Number(otsIndex), ...cfg };
    }

    getSectionLength(sectionName = this.currentSection) {
      const sec = this.patterns?.[sectionName];
      if (!sec) return 32;
      return Math.max(16, ...CHANNELS.map((ch) => (Array.isArray(sec[ch]) ? sec[ch].length : 0)));
    }

    setSectionBars(sectionName, bars = 2) {
      const sec = sectionName || this.currentSection;
      const cleanBars = Math.round(clampNum(bars, 1, 8, 2));
      this.patterns[sec] = this.patterns[sec]
        ? cloneSectionPatterns(this.patterns[sec], cleanBars)
        : createEmptySectionPatterns(cleanBars);
      return this.patterns[sec];
    }

    toggleStepNote(sectionName, channel, stepIndex, midiNote) {
      const step = Math.round(Number(stepIndex));
      const note = Math.round(clampNum(midiNote, 0, 127, -1));
      if (note < 0) return;
      const arr = this._ensureChannelArray(sectionName, channel);
      if (step < 0 || step >= arr.length) return;
      const idx = arr[step].indexOf(note);
      if (idx >= 0) arr[step].splice(idx, 1);
      else { arr[step].push(note); arr[step].sort((a, b) => a - b); }
    }

    recordLiveNote(sectionName, channel, stepIndex, midiNote) {
      const step = Math.round(Number(stepIndex));
      const note = Math.round(clampNum(midiNote, 0, 127, -1));
      if (note < 0) return;
      const arr = this._ensureChannelArray(sectionName, channel);
      if (step < 0 || step >= arr.length) return;
      if (!arr[step].includes(note)) {
        arr[step].push(note);
        arr[step].sort((a, b) => a - b);
      }
    }

    duplicateBar1ToAll(sectionName, channel) {
      const arr = this._ensureChannelArray(sectionName, channel);
      if (arr.length < 16) return;
      const bar1 = arr.slice(0, 16).map((c) => [...c]);
      for (let i = 0; i < arr.length; i++) arr[i] = [...bar1[i % 16]];
    }

    copyChannel(sectionName, channel) {
      const arr = this.patterns?.[sectionName || this.currentSection]?.[Number(channel)];
      if (!Array.isArray(arr)) return false;
      this.copiedChannelData = arr.map((c) => (Array.isArray(c) ? [...c] : []));
      return true;
    }

    pasteChannel(sectionName, channel) {
      if (!Array.isArray(this.copiedChannelData) || !this.copiedChannelData.length) return false;
      const sec = sectionName || this.currentSection;
      const ch = Number(channel);
      this._ensureChannelArray(sec, ch);
      const len = Math.max(16, this.getSectionLength(sec));
      this.patterns[sec][ch] = Array.from({ length: len }, (_, i) => {
        const src = this.copiedChannelData[i % this.copiedChannelData.length];
        return Array.isArray(src) ? [...src] : [];
      });
      return true;
    }

    quantizeChannel(sectionName, channel, gridStepSize = 2) {
      const sec = sectionName || this.currentSection;
      const ch = Number(channel);
      const q = Math.max(1, Math.round(Number(gridStepSize) || 2));
      const arr = this.patterns?.[sec]?.[ch];
      if (!Array.isArray(arr)) return;
      const next = Array.from({ length: arr.length }, () => []);
      arr.forEach((cell, idx) => {
        if (!Array.isArray(cell) || !cell.length) return;
        const target = Math.min(arr.length - 1, Math.round(idx / q) * q);
        cell.forEach((n) => { if (!next[target].includes(n)) next[target].push(n); });
      });
      next.forEach((c) => c.sort((a, b) => a - b));
      this.patterns[sec][ch] = next;
    }

    clearChannel(sectionName, channel, barIndex = null) {
      const arr = this.patterns?.[sectionName || this.currentSection]?.[Number(channel)];
      if (!Array.isArray(arr)) return;
      const start = barIndex === null || barIndex === undefined ? 0 : Math.max(0, Math.round(Number(barIndex)) * 16);
      const end = barIndex === null || barIndex === undefined ? arr.length : Math.min(arr.length, start + 16);
      for (let i = start; i < end; i++) arr[i] = [];
    }

    transposeNote(midiNote, chordSymbol = this.currentChord) {
      return Math.round(clampNum(Number(midiNote) + chordToSemitoneOffset(chordSymbol), 0, 127, 60));
    }

    getSpd20NoteConfig(note) {
      const n = Number(note);
      if (!this.spd20Settings[n]) {
        this.spd20Settings[n] = { volume: 1.0, pitchSemis: 0, trimStart: 0, trimEnd: 1.0, delayMix: 0, reverbMix: 0.12 };
      }
      return { ...this.spd20Settings[n] };
    }

    updateSpd20NoteConfig(note, patch = {}, audioEngine = null) {
      const n = Number(note);
      const next = { ...this.getSpd20NoteConfig(n), ...patch };
      this.spd20Settings[n] = next;
      audioEngine?.setDrumWavParams?.(n, next);
      return { ...next };
    }

    applySpd20ConfigToAudio(audioEngine) {
      if (typeof audioEngine?.setDrumWavParams !== "function") return;
      Object.entries(this.spd20Settings).forEach(([note, cfg]) => audioEngine.setDrumWavParams(Number(note), cfg));
    }

    getChannelEditConfig(ch) {
      const c = Number(ch);
      if (!this.channelEditSettings[c]) {
        this.channelEditSettings[c] = {
          octave: 0, pitchSemis: 0, volume: 1.0, attack: 0.01, release: 0.25,
          chorusMix: c === 14 ? 0.35 : 0.15, reverbMix: c === 14 ? 0.40 : 0.20,
          delayMix: 0.0, driveAmount: 0.0, lowDb: 0, midDb: 0, highDb: 1
        };
      }
      return { ...this.channelEditSettings[c] };
    }

    updateChannelEditConfig(ch, patch = {}, audioEngine = null) {
      const c = Number(ch);
      const next = { ...this.getChannelEditConfig(c), ...patch };
      this.channelEditSettings[c] = next;
      audioEngine?.setChannelEditConfig?.(c, next);
      return { ...next };
    }

    resetChannelEditConfig(ch, audioEngine = null) {
      const c = Number(ch);
      delete this.channelEditSettings[c];
      const fresh = this.getChannelEditConfig(c);
      audioEngine?.resetChannelEditConfig?.(c);
      return fresh;
    }

    stepMidiOctave(delta, audioEngine = null) {
      const next = Math.round(clampNum((this.midiOctaveShift || 0) + Number(delta) * 12, -36, 36, 0));
      this.midiOctaveShift = next;
      audioEngine?.setMidiOctaveShift?.(next);
      return next;
    }

    getMappedNotesForChannel(ch) {
      const c = Number(ch);
      const octOffset = ((this.midiChannelOctaves?.[c]) || 0) * 12 + (this.midiOctaveShift || 0);
      const stored = Array.isArray(this.midiChannelNotes?.[c]) ? this.midiChannelNotes[c] : [];
      const count = Math.max(8, stored.length);
      return Array.from({ length: count }, (_, i) => {
        const baseNote = typeof stored[i]?.note === "number" ? stored[i].note : 36 + i;
        return {
          slot: i,
          note: baseNote,
          mappedNote: Math.round(clampNum(baseNote + octOffset, 0, 127, 60)),
          label: stored[i]?.label || `Note ${baseNote}`
        };
      });
    }

    setChannelKeyNote(ch, slotIdx, midiNote, audioEngine = null) {
      const c = Number(ch);
      const idx = Math.max(0, Math.round(Number(slotIdx) || 0));
      const cleanNote = Math.round(clampNum(midiNote, 0, 127, 60));
      if (!Array.isArray(this.midiChannelNotes[c])) this.midiChannelNotes[c] = [];
      this.midiChannelNotes[c][idx] = { note: cleanNote, label: `MIDI ${cleanNote}` };
      audioEngine?.assignMidiKeyNote?.(c, idx, cleanNote, `MIDI ${cleanNote}`);
    }

    applyParsedStyleData(parsed = {}, audioEngine = null) {
      if (parsed.name) this.styleName = String(parsed.name);
      if (parsed.bpm || parsed.tempo) {
        this.tempo = Math.round(clampNum(parsed.bpm || parsed.tempo, 30, 300, 100));
      }
      if (typeof parsed.currentSection === "string" && parsed.currentSection.trim()) {
        this.currentSection = parsed.currentSection.trim();
      }
      this.patterns = parsed.patterns ? normalizePatterns(parsed.patterns) : buildDefaultPatterns();
      if (parsed.channelPrograms && typeof parsed.channelPrograms === "object") {
        this.channelPrograms = { ...this.channelPrograms, ...parsed.channelPrograms };
      }
      if (parsed.channelBanks && typeof parsed.channelBanks === "object") {
        this.channelBanks = { ...this.channelBanks, ...parsed.channelBanks };
      }
      if (parsed.channelEditSettings && typeof parsed.channelEditSettings === "object") {
        this.channelEditSettings = cloneData(parsed.channelEditSettings);
      }
      if (parsed.spd20Settings && typeof parsed.spd20Settings === "object") {
        this.spd20Settings = cloneData(parsed.spd20Settings);
      }
      this.syncToAudioEngine(audioEngine);
      return parsed;
    }

    async loadStyFile(file, audioEngine = null) {
      if (!file) return null;
      this.styleName = file.name.replace(/\.[^/.]+$/, "") || "Imported Style";
      try {
        const text = new TextDecoder("utf-8").decode(await file.arrayBuffer()).trim();
        if (text.startsWith("{")) {
          const parsed = JSON.parse(text);
          const doc = parsed.styleDocument || parsed;
          this.applyParsedStyleData(doc, audioEngine);
          if (audioEngine && typeof audioEngine.saveStyleDocumentWithBackup === "function") {
            await audioEngine.saveStyleDocumentWithBackup({ ...doc, name: this.styleName, tempo: this.tempo }, { includeFullMediaBackup: false });
          }
          return parsed;
        }
      } catch (_) {}
      this.patterns = buildDefaultPatterns();
      this.syncToAudioEngine(audioEngine);
      return { name: this.styleName, bpm: this.tempo };
    }

    exportStyBlob(bpm = this.tempo) {
      const payload = {
        format: "PSR_SX_WEB_STY_V1",
        name: this.styleName || "Style Exportado",
        bpm: Math.round(clampNum(bpm || this.tempo || 100, 30, 300, 100)),
        currentSection: this.currentSection,
        channelPrograms: cloneData(this.channelPrograms || {}),
        channelBanks: cloneData(this.channelBanks || {}),
        channelEditSettings: cloneData(this.channelEditSettings || {}),
        spd20Settings: cloneData(this.spd20Settings || {}),
        patterns: normalizePatterns(this.patterns)
      };
      return new Blob([JSON.stringify(payload, null, 2)], { type: "application/octet-stream" });
    }
  }

  window.StyEngine = StyEngine;
})();
