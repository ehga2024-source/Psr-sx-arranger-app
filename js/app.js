(function () {
  if (!window.AudioEngine || !window.StyEngine) return;

  const audio = new window.AudioEngine();
  const sty = new window.StyEngine();

  if (typeof audio.setOtsSilentOnAssign === "function") audio.setOtsSilentOnAssign(true);
  if (typeof sty.setOtsSilentOnAssign === "function") sty.setOtsSilentOnAssign(true);

  (function injectIosSafeStyles() {
    let styleEl = document.getElementById("iosSafeCreatorFix");
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = "iosSafeCreatorFix";
      document.head.appendChild(styleEl);
    }

    styleEl.textContent = `
      :root {
        /* Colores de LED y bordes (personalizables en un solo lugar) */
        --led-idle: #334155;
        --led-idle-glow: rgba(51, 65, 85, 0.25);

        /* En reposo cuando tiene sample/asignación activa */
        --led-assigned: #22c55e;
        --led-assigned-glow: rgba(34, 197, 94, 0.75);
        --pad-assigned-border: #22c55e;
        --pad-assigned-bg: linear-gradient(145deg, #142b23, #0d1c26);

        /* Al pulsar / disparado / activo en OTS, HOME y menús */
        --led-triggered: #ff3b30;
        --led-triggered-glow: rgba(255, 59, 48, 0.95);
        --pad-triggered-border: #ff3b30;
        --pad-triggered-bg: linear-gradient(145deg, #33151d, #181024);
      }

      /* Pantalla completa real para Style Creator */
      .workstation-shell.creator-fullscreen {
        position: fixed !important;
        inset: 0 !important;
        top: 0 !important;
        left: 0 !important;
        right: 0 !important;
        bottom: 0 !important;
        width: 100vw !important;
        max-width: 100vw !important;
        height: 100dvh !important;
        max-height: 100dvh !important;
        z-index: 950 !important;
        margin: 0 !important;
        border-radius: 0 !important;
        padding-top: max(12px, env(safe-area-inset-top, 12px)) !important;
        padding-bottom: max(12px, env(safe-area-inset-bottom, 12px)) !important;
        padding-left: max(10px, env(safe-area-inset-left, 10px)) !important;
        padding-right: max(10px, env(safe-area-inset-right, 10px)) !important;
        overflow-y: auto !important;
        overflow-x: hidden !important;
        display: flex !important;
        flex-direction: column !important;
      }

      .workstation-shell.creator-fullscreen .tft-panel,
      .workstation-shell.creator-fullscreen .tft-body,
      .workstation-shell.creator-fullscreen #tabContent,
      .workstation-shell.creator-fullscreen .tft-fixed-col {
        flex: 1 1 auto !important;
        width: 100% !important;
        max-width: 100% !important;
        height: auto !important;
        min-height: 0 !important;
        max-height: none !important;
      }

      .workstation-shell.creator-fullscreen .tft-scroll-col,
      .workstation-shell.creator-fullscreen .seq-grid-scroll {
        max-height: none !important;
        flex: 1 1 auto !important;
      }

      .tft-scroll-col,
      .tft-fixed-col {
        padding-top: 8px;
      }
      .creator-ch-pills {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
        margin-bottom: 6px;
        background: #0d131f;
        padding: 5px;
        border-radius: 6px;
        border: 1px solid #26344d;
      }
      .creator-ch-pills .hw-btn.small {
        padding: 5px 7px;
        font-size: 11px;
        font-weight: 700;
      }
      .creator-melodic-keys {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
        margin-bottom: 6px;
        padding: 5px;
        background: #101827;
        border-radius: 6px;
        border: 1px solid #2a3a57;
      }
      .spd-controls-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 6px;
        margin-top: 6px;
      }
      .spd-control-item {
        display: flex;
        flex-direction: column;
        gap: 2px;
        font-size: 11px;
        color: #cfe0ff;
      }
      .app-toast-banner {
        position: fixed;
        bottom: max(16px, env(safe-area-inset-bottom, 16px));
        left: 50%;
        transform: translateX(-50%);
        z-index: 9999;
        background: #132036;
        color: #eef5ff;
        border: 1px solid #3c5d8f;
        border-radius: 8px;
        padding: 8px 14px;
        font-size: 12px;
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.45);
        max-width: 92vw;
        text-align: center;
      }

      /* Resalte y LEDs en OTS, HOME, SOUNDS y MULTI PAD CONTROL */
      .tft-pads-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
        margin: 6px 0 10px;
      }
      .tft-pad-card {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        padding: 8px 10px;
        border-radius: 9px;
        background: linear-gradient(145deg, #152136, #0e1626) !important;
        border: 1.5px solid #2b3f63 !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06), 0 3px 8px rgba(0, 0, 0, 0.35);
        transition: transform 0.12s ease, border-color 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
      }
      .tft-pad-card.has-sound {
        border-color: var(--pad-assigned-border) !important;
        background: var(--pad-assigned-bg) !important;
        box-shadow: 0 0 10px rgba(34, 197, 94, 0.25);
      }
      .tft-pad-card.is-editing {
        border-color: #4da3ff !important;
        box-shadow: 0 0 0 1px rgba(77, 163, 255, 0.55), 0 0 14px rgba(59, 130, 246, 0.4);
      }
      .tft-pad-card.is-triggered {
        transform: translateY(-1px) scale(1.01);
        border-color: var(--pad-triggered-border) !important;
        background: var(--pad-triggered-bg) !important;
        box-shadow: 0 0 0 1px var(--led-triggered-glow), 0 0 18px var(--led-triggered-glow) !important;
      }

      .pad-led-dot {
        display: inline-block;
        width: 9px;
        height: 9px;
        min-width: 9px;
        border-radius: 50%;
        flex-shrink: 0;
        background: var(--led-idle);
        border: 1px solid rgba(255, 255, 255, 0.28);
        transition: all 0.12s ease;
      }

      .tft-pad-card.has-sound .pad-led-dot,
      .pad-btn.has-sound .pad-led-dot,
      .hw-btn.pad-slot-led.has-sound .pad-led-dot,
      .ots-btn.has-sound .pad-led-dot {
        background: var(--led-assigned) !important;
        box-shadow: 0 0 8px var(--led-assigned), 0 0 15px var(--led-assigned-glow) !important;
      }

      .tft-pad-card.is-triggered .pad-led-dot,
      .pad-btn.active .pad-led-dot,
      .pad-btn.is-triggered .pad-led-dot,
      .hw-btn.pad-slot-led.active .pad-led-dot,
      .hw-btn.pad-slot-led.is-triggered .pad-led-dot,
      .ots-btn.active .pad-led-dot,
      .ots-btn.is-triggered .pad-led-dot {
        background: var(--led-triggered) !important;
        box-shadow: 0 0 10px var(--led-triggered), 0 0 20px var(--led-triggered-glow) !important;
      }

      .tft-pad-info {
        display: flex;
        align-items: center;
        gap: 8px;
        flex: 1;
        min-width: 0;
        background: transparent;
        border: none;
        padding: 0;
        text-align: left;
        color: #f1f5f9;
        cursor: pointer;
      }
      .tft-pad-text {
        min-width: 0;
        flex: 1;
      }
      .tft-pad-title {
        font-size: 12px;
        font-weight: 800;
        letter-spacing: 0.03em;
        color: #ffffff;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .tft-pad-sub {
        font-size: 10.5px;
        color: #9fb4d8;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .tft-pad-card.has-sound .tft-pad-sub {
        color: #dcfce7;
      }

      .pad-btn,
      .hw-btn.pad-slot-led,
      .ots-btn {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        border: 1.5px solid #33486b !important;
        background: linear-gradient(150deg, #172338, #0f1726) !important;
        color: #e2e8f0 !important;
        font-weight: 700;
        transition: all 0.12s ease;
      }
      .pad-btn.has-sound,
      .hw-btn.pad-slot-led.has-sound,
      .ots-btn.has-sound {
        border-color: var(--pad-assigned-border) !important;
        box-shadow: 0 0 10px var(--led-assigned-glow);
      }
      .pad-btn.active,
      .pad-btn.is-triggered,
      .hw-btn.pad-slot-led.active,
      .hw-btn.pad-slot-led.is-triggered,
      .ots-btn.active,
      .ots-btn.is-triggered {
        border-color: var(--pad-triggered-border) !important;
        background: var(--pad-triggered-bg) !important;
        color: #ffffff !important;
        box-shadow: 0 0 15px var(--led-triggered-glow) !important;
      }
    `;
  })();

  let toastTimer = null;
  function notifyUser(message) {
    if (!message) return;
    let toast = document.getElementById("appToastBanner");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "appToastBanner";
      toast.className = "app-toast-banner";
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.style.display = "block";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.style.display = "none";
    }, 2800);
  }

  function formatVoiceLabel(prog, entry) {
    const p = Number(prog) || 0;
    if (typeof entry === "string" && entry.trim()) return entry;
    if (entry && typeof entry === "object" && entry.name) {
      return `${String(p + 1).padStart(3, "0")}: ${entry.name}`;
    }
    if (typeof window.getInstrumentInfo === "function") {
      const info = window.getInstrumentInfo(p);
      return `${String(p + 1).padStart(3, "0")}: ${info.name}`;
    }
    return `${String(p + 1).padStart(3, "0")}: Program ${p}`;
  }

  let isPlaying = false;
  let stepTimer = null;
  let currentStep = 0;
  let activeTab = "main";
  let creatorChannel = 10;
  let creatorBarView = 0;
  let isRecording = false;
  let tapTimes = [];
  let libraryFilter = "ALL";
  let activeSoundFolder = "roland_xp10";
  let soundSearchQuery = "";
  let targetPadForAssign = 0;
  let padQuickAssignOpen = false;
  let padAssignMode = false;
  let externalSampleEditorOpen = true;
  let selectedExternalEditKey = "";
  let creatorStyleFolder = "Mis Styles";
  let selectedSpdDrumNote = 36;
  let selectedConverterMode = "";
  let midiMappingChannel = 10;
  let midiMappingSlot = 0;
  let midiLearnActive = false;

  // Modo menor explícito (desactivado por defecto para que los pads no se queden pegados en menor)
  let forceMinorFromMajor = false;
  let multiKeyChordCapture = false;
  let lastExtractedNotes = [];

  const BANK_COUNT = 15;
  const STORAGE_BANKS_KEY = "psr_sx_memory_banks_15_v1_cmaj";
  const STORAGE_CREATED_STYLES_KEY = "psr_sx_created_styles_v2";
  const STORAGE_WORK_DRAFT_KEY = "psr_sx_active_work_draft_v1";
  const STORAGE_FULL_BACKUP_KEY = "psr_sx_personal_full_backup_v1";
  const STORAGE_SAMPLE_MIX_SPLIT_KEY = "psr_sx_sample_mix_split_v1";

  const FALLBACK_VOICES = {
    0: "001: Acoustic Grand Piano",
    4: "005: Electric Piano 1",
    21: "022: Accordion",
    23: "024: Tango Accordion",
    24: "025: Acoustic Guitar (Nylon)",
    25: "026: Acoustic Guitar (Steel)",
    27: "028: Electric Guitar (Clean)",
    28: "029: Electric Guitar (Muted)",
    32: "033: Acoustic Bass",
    33: "034: Electric Bass (Finger)",
    34: "035: Electric Bass (Pick)",
    36: "037: Slap Bass 1",
    48: "049: String Ensemble 1",
    49: "050: String Ensemble 2",
    56: "057: Trumpet",
    61: "062: Brass Section",
    73: "074: Flute",
    81: "082: Lead 2 (Sawtooth)"
  };

  const FALLBACK_DRUMS = [
    { note: 36, short: "Kick (36)" },
    { note: 38, short: "Snare (38)" },
    { note: 37, short: "Side Stick (37)" },
    { note: 42, short: "HH Closed (42)" },
    { note: 44, short: "HH Pedal (44)" },
    { note: 46, short: "HH Open (46)" },
    { note: 49, short: "Crash (49)" },
    { note: 51, short: "Ride (51)" },
    { note: 50, short: "Hi Tom (50)" },
    { note: 47, short: "Mid Tom (47)" },
    { note: 43, short: "Low Tom (43)" },
    { note: 41, short: "Floor Tom (41)" },
    { note: 56, short: "Cowbell (56)" },
    { note: 60, short: "Hi Bongo (60)" },
    { note: 61, short: "Low Bongo (61)" },
    { note: 62, short: "Conga Mute (62)" },
    { note: 63, short: "Conga Open (63)" },
    { note: 64, short: "Low Conga (64)" },
    { note: 73, short: "Güiro Short (73)" },
    { note: 74, short: "Güiro Long (74)" },
    { note: 75, short: "Claves (75)" }
  ];

  const CHANNEL_SHORT_BUTTONS = [
    { ch: 10, label: "BAT 1" },
    { ch: 9, label: "BAT 2" },
    { ch: 11, label: "BASS" },
    { ch: 12, label: "GUITAR" },
    { ch: 13, label: "KEYS" },
    { ch: 14, label: "STRINGS" },
    { ch: 15, label: "BRASS" },
    { ch: 16, label: "ACCORD" }
  ];

  const CHANNEL_ROLE_LABELS = {
    9: "BAT 2 (PERC)",
    10: "BAT 1 (DRUM)",
    11: "BASS",
    12: "GUITAR",
    13: "PIANO / KEYS",
    14: "STRINGS / PAD",
    15: "BRASS / LEAD",
    16: "ACCORDION / PHR"
  };

  const PSR_SX_CONVERTER_MODES = {
    xg_live: {
      label: "XG Live! / Sweet",
      programs: { 11: 33, 12: 27, 13: 0, 14: 48, 15: 61, 16: 21 }
    },
    gm_band: {
      label: "GM Standard Band",
      programs: { 11: 34, 12: 25, 13: 4, 14: 49, 15: 62, 16: 81 }
    },
    bachata_sx: {
      label: "Guitar & Bass SX",
      programs: { 11: 33, 12: 24, 13: 27, 14: 48, 15: 25, 16: 49 }
    },
    band_keys_sx: {
      label: "Keys, Brass & Acc SX",
      programs: { 11: 33, 12: 27, 13: 0, 14: 61, 15: 21, 16: 56 }
    }
  };

  sty.currentChord = "C";
  if (!sty.channelPrograms) {
    sty.channelPrograms = { 11: 33, 12: 27, 13: 0, 14: 48, 15: 61, 16: 21 };
  }
  if (!sty.channelBanks) {
    sty.channelBanks = {};
  }

  const el = {
    btnStartStop: document.getElementById("btnStartStop"),
    btnTapTempo: document.getElementById("btnTapTempo"),
    inputTempo: document.getElementById("inputTempo"),
    chordDisplay: document.getElementById("chordDisplay"),
    lcdStyleName: document.getElementById("lcdStyleName"),
    lcdSectionBadge: document.getElementById("lcdSectionBadge"),
    tabContent: document.getElementById("tabContent"),
    keyboard: document.getElementById("keyboard"),
    midiStatus: document.getElementById("midiStatus"),
    transposeVal: document.getElementById("transposeVal"),
    masterVolume: document.getElementById("masterVolume")
  };

  function applyMajorToMinorNote(midiNote, anchorNote = null) {
    const n = Math.max(0, Math.min(127, Number(midiNote) || 60));
    if (!forceMinorFromMajor) return n;
    const base = anchorNote !== null ? Number(anchorNote) : Math.floor(n / 12) * 12;
    const semitoneFromRoot = (((n - base) % 12) + 12) % 12;
    if (semitoneFromRoot === 4) {
      return Math.max(0, n - 1);
    }
    return n;
  }

  function renderStyleNoteForChord(rawNote, chordSymbol) {
    const transposeFn = typeof sty.transposeNote === "function" ? sty.transposeNote.bind(sty) : (n) => n;
    const transposed = Number(transposeFn(rawNote, chordSymbol)) || Number(rawNote) || 60;
    return applyMajorToMinorNote(transposed);
  }

  function getPadBaseNotes(padCfg) {
    const root = Number(padCfg?.customSoundNote ?? 60);
    const rawChord = [root, root + 4, root + 7];
    if (forceMinorFromMajor) {
      return rawChord.map((note, idx) => (idx === 1 ? note - 1 : note));
    }
    return rawChord;
  }

  function extractNotesToSty(notesArray, stepTarget = currentStep) {
    if (!Array.isArray(notesArray) || notesArray.length === 0) return [];
    const sec = sty.currentSection || "MAIN A";
    const totalSteps = typeof sty.getSectionLength === "function" ? sty.getSectionLength(sec) : 32;
    const step = ((Number(stepTarget) || 0) % totalSteps + totalSteps) % totalSteps;
    const ch = creatorChannel >= 11 ? creatorChannel : 13;

    if (!sty.patterns) sty.patterns = {};
    if (!sty.patterns[sec]) sty.patterns[sec] = {};
    if (!Array.isArray(sty.patterns[sec][ch])) {
      sty.patterns[sec][ch] = Array.from({ length: totalSteps }, () => []);
    }

    const added = [];
    notesArray.forEach((rawNote) => {
      const n = Math.max(0, Math.min(127, Number(rawNote)));
      if (!sty.patterns[sec][ch][step].includes(n)) {
        sty.patterns[sec][ch][step].push(n);
      }
      added.push(n);
    });
    lastExtractedNotes = added;
    saveWorkDraft();
    return added;
  }

  function loadSampleMixSplitStore() {
    try {
      const raw = localStorage.getItem(STORAGE_SAMPLE_MIX_SPLIT_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  let sampleMixSplitStore = loadSampleMixSplitStore();

  function saveSampleMixSplitStore() {
    try {
      localStorage.setItem(STORAGE_SAMPLE_MIX_SPLIT_KEY, JSON.stringify(sampleMixSplitStore));
    } catch (_) {}
  }

  function getMixSplitConfig(editKey) {
    const key = editKey || "gm:0";
    const cur = sampleMixSplitStore[key] || {};
    return {
      mixSamples: [
        { key: cur.mixSamples?.[0]?.key || key, level: Number(cur.mixSamples?.[0]?.level ?? 1.0) },
        { key: cur.mixSamples?.[1]?.key || "", level: Number(cur.mixSamples?.[1]?.level ?? 0.65) },
        { key: cur.mixSamples?.[2]?.key || "", level: Number(cur.mixSamples?.[2]?.level ?? 0.5) }
      ],
      splitEnabled: Boolean(cur.splitEnabled),
      splitPoint: Math.max(24, Math.min(91, Number(cur.splitPoint ?? 54))),
      splitLowerKey: cur.splitLowerKey || "gm:33",
      splitLowerLevel: Number(cur.splitLowerLevel ?? 0.9)
    };
  }

  function setMixSplitConfig(editKey, patch) {
    const key = editKey || "gm:0";
    const prev = getMixSplitConfig(key);
    const next = {
      mixSamples: patch.mixSamples
        ? patch.mixSamples.map((m, idx) => ({
            key: m?.key ?? prev.mixSamples[idx]?.key ?? "",
            level: Math.max(0, Math.min(1.5, Number(m?.level ?? prev.mixSamples[idx]?.level ?? 0.8)))
          }))
        : prev.mixSamples,
      splitEnabled: patch.splitEnabled !== undefined ? Boolean(patch.splitEnabled) : prev.splitEnabled,
      splitPoint:
        patch.splitPoint !== undefined
          ? Math.max(24, Math.min(91, Number(patch.splitPoint)))
          : prev.splitPoint,
      splitLowerKey: patch.splitLowerKey !== undefined ? patch.splitLowerKey : prev.splitLowerKey,
      splitLowerLevel:
        patch.splitLowerLevel !== undefined
          ? Math.max(0, Math.min(1.5, Number(patch.splitLowerLevel)))
          : prev.splitLowerLevel
    };
    sampleMixSplitStore[key] = next;
    saveSampleMixSplitStore();
    saveWorkDraft();
    return next;
  }

  function midiNoteToName(midi) {
    const names = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
    const n = Math.max(0, Math.min(127, Number(midi) || 60));
    const oct = Math.floor(n / 12) - 1;
    return `${names[n % 12]}${oct} (${n})`;
  }

  function playSingleSampleKey(sampleKey, midiNote, duration = 0.45, level = 0.9, voiceId = null) {
    if (!sampleKey || level <= 0.005) return false;
    if (typeof audio.ensureContext === "function") audio.ensureContext();
    const editCfg = typeof audio.getSampleEditConfig === "function" ? audio.getSampleEditConfig(sampleKey) : {};
    const pitchShift = Number(editCfg.pitchSemis || 0);
    const rootKey = Number(editCfg.rootKey ?? 60);
    const finalNote = Math.max(0, Math.min(127, Number(midiNote) + pitchShift));
    const scaledVel = Math.max(0.02, Math.min(1.0, level));
    const midiVel = Math.max(1, Math.min(127, Math.round(scaledVel * 127)));

    if (sampleKey.startsWith("wav:")) {
      const wavId = sampleKey.slice(4);
      const wavEntry = (audio.channelWavSamples || []).find((w) => w.id === wavId);
      if (wavEntry?.buffer && typeof audio.playEditedSampleBuffer === "function") {
        audio.playEditedSampleBuffer(wavEntry.buffer, finalNote, duration, midiVel, {
          ...editCfg,
          rootKey,
          pitchSemis: 0
        });
        return true;
      }
    }

    if (sampleKey.startsWith("gm:")) {
      const prog = Number(sampleKey.slice(3)) || 0;
      if (typeof audio.playSynthInstrument === "function") {
        audio.playSynthInstrument(prog, finalNote, duration, midiVel, "lead", 1, voiceId);
        return true;
      }
      if (typeof audio.playNote === "function") {
        audio.playNote(finalNote, duration, scaledVel, prog, "r1", voiceId);
        return true;
      }
    }

    if (typeof audio.playSampleLibraryItem === "function") {
      return Boolean(audio.playSampleLibraryItem(sampleKey, finalNote, duration, scaledVel));
    }
    return false;
  }

  function playThreeSampleMix(editKey, midiNote, duration = 0.45, baseVel = 0.9, voiceId = null) {
    const cfg = getMixSplitConfig(editKey);
    let anyPlayed = false;
    cfg.mixSamples.forEach((slot, idx) => {
      if (!slot.key || slot.level <= 0.005) return;
      const ok = playSingleSampleKey(
        slot.key,
        midiNote,
        duration,
        baseVel * slot.level,
        voiceId ? `${voiceId}:m${idx}` : null
      );
      if (ok) anyPlayed = true;
    });
    return anyPlayed;
  }

  function getActiveSplitConfig() {
    const bank = getActiveBank();
    const padCfg = bank?.pads?.[targetPadForAssign] || bank?.pads?.[0];
    const editKey = resolveExternalEditKey(padCfg);
    const cfg = getMixSplitConfig(editKey);
    if (cfg.splitEnabled) {
      return { editKey, cfg };
    }
    for (const b of state.memoryBanks || []) {
      for (const p of b.pads || []) {
        const k = p.sampleUid || (p.customSoundProgram !== null && p.customSoundProgram !== undefined ? `gm:${p.customSoundProgram}` : "");
        if (!k) continue;
        const c = getMixSplitConfig(k);
        if (c.splitEnabled) return { editKey: k, cfg: c };
      }
    }
    return { editKey, cfg };
  }

  function getMidiMappingSnapshot() {
    return {
      midiOctaveShift: sty.midiOctaveShift || 0,
      midiChannelOctaves: JSON.parse(JSON.stringify(sty.midiChannelOctaves || {})),
      midiChannelNotes: JSON.parse(JSON.stringify(sty.midiChannelNotes || {}))
    };
  }

  function applyMidiMappingSnapshot(snap) {
    if (!snap || typeof snap !== "object") return;
    if (typeof snap.midiOctaveShift === "number") {
      sty.midiOctaveShift = snap.midiOctaveShift;
      if (typeof audio.setMidiOctaveShift === "function") {
        audio.setMidiOctaveShift(sty.midiOctaveShift);
      }
    }
    if (snap.midiChannelOctaves && typeof snap.midiChannelOctaves === "object") {
      sty.midiChannelOctaves = JSON.parse(JSON.stringify(snap.midiChannelOctaves));
      Object.entries(sty.midiChannelOctaves).forEach(([ch, oct]) => {
        if (typeof audio.setMidiChannelOctave === "function") {
          audio.setMidiChannelOctave(Number(ch), Number(oct));
        }
      });
    }
    if (snap.midiChannelNotes && typeof snap.midiChannelNotes === "object") {
      sty.midiChannelNotes = JSON.parse(JSON.stringify(snap.midiChannelNotes));
      Object.entries(sty.midiChannelNotes).forEach(([ch, list]) => {
        if (Array.isArray(list) && typeof audio.assignMidiKeyNote === "function") {
          list.forEach((item, idx) => {
            audio.assignMidiKeyNote(Number(ch), idx, item.note, item.label);
          });
        }
      });
    }
  }

  function assignSf2PresetToOtsAndSave(otsIndex, bankId, presetIndex, presetName = "") {
    const bank = getActiveBank();
    if (!bank || !Array.isArray(bank.pads)) return;
    const slot = bank.pads[otsIndex] || bank.pads[0];
    if (!slot) return;

    const uid = `sf2:${bankId}:${presetIndex}`;
    slot.sourceType = "sf2";
    slot.sampleUid = uid;
    slot.customSoundProgram = null;
    slot.customSoundName = presetName ? `[SF2] ${presetName}` : `Preset SF2 ${presetIndex + 1}`;
    slot.customSoundNote = 60;
    slot.customIsDrum = false;

    if (audio.sf2Assignments) {
      audio.sf2Assignments.r1 = presetIndex;
    }
    audio.sf2Enabled = true;
    state.activeOts = otsIndex;
    state.parts.r1.on = true;

    saveMemoryBanks();
    saveWorkDraft();
    syncOtsBankUi();
  }

  function isDrumKeyboardActive() {
    return activeTab === "creator" && (creatorChannel === 9 || creatorChannel === 10);
  }

  function syncActiveDrumKitFromEngine() {
    if (typeof audio.setActiveDrumKitBank !== "function") return;
    const drumBank =
      sty.channelBanks?.[10] ||
      sty.channelBanks?.[9] || { msb: 127, lsb: 0, program: 1 };
    audio.setActiveDrumKitBank(drumBank);
  }

  function syncCreatorStartStopUi() {
    const btn = document.getElementById("btnCreatorStartStop");
    if (!btn) return;
    btn.classList.toggle("active", isPlaying);
    btn.classList.toggle("led-red", isPlaying);
    btn.classList.toggle("led-green", !isPlaying);
    btn.textContent = isPlaying ? "⏹ STOP" : "▶ START";
  }

  function saveWorkDraft() {
    try {
      const payload = {
        styleName: sty.styleName,
        tempo: Number(el.inputTempo?.value) || sty.tempo || 100,
        currentSection: sty.currentSection,
        creatorChannel,
        selectedSpdDrumNote,
        patterns: sty.patterns,
        channelPrograms: sty.channelPrograms,
        channelBanks: sty.channelBanks,
        channelSampleMap: audio.channelSampleMap || {},
        channelInstrumentMap: audio.channelInstrumentMap || {},
        spd20Settings: sty.spd20Settings,
        channelEditSettings: sty.channelEditSettings || {},
        sampleMixSplitStore,
        bassEditConfig: typeof audio.getBassEditConfig === "function" ? audio.getBassEditConfig() : audio.bassEditConfig,
        guitarEditConfig: typeof audio.getGuitarEditConfig === "function" ? audio.getGuitarEditConfig() : audio.guitarEditConfig,
        ...getMidiMappingSnapshot()
      };
      localStorage.setItem(STORAGE_WORK_DRAFT_KEY, JSON.stringify(payload));
      if (typeof audio.persistEngineState === "function") {
        audio.persistEngineState();
      }
    } catch (_) {}
  }

  function restoreWorkDraft() {
    try {
      const raw = localStorage.getItem(STORAGE_WORK_DRAFT_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (data.styleName) sty.styleName = data.styleName;
      if (data.tempo) sty.tempo = data.tempo;
      if (data.currentSection) sty.currentSection = data.currentSection;
      if (data.creatorChannel) creatorChannel = Number(data.creatorChannel);
      if (data.selectedSpdDrumNote) selectedSpdDrumNote = Number(data.selectedSpdDrumNote);
      if (data.patterns) sty.patterns = data.patterns;
      if (data.channelPrograms) sty.channelPrograms = { ...sty.channelPrograms, ...data.channelPrograms };
      if (data.channelBanks) sty.channelBanks = { ...sty.channelBanks, ...data.channelBanks };
      if (data.channelSampleMap && typeof data.channelSampleMap === "object") {
        audio.channelSampleMap = { ...audio.channelSampleMap, ...data.channelSampleMap };
      }
      if (data.channelInstrumentMap && typeof data.channelInstrumentMap === "object") {
        audio.channelInstrumentMap = { ...audio.channelInstrumentMap, ...data.channelInstrumentMap };
      }
      if (data.sampleMixSplitStore && typeof data.sampleMixSplitStore === "object") {
        sampleMixSplitStore = { ...sampleMixSplitStore, ...data.sampleMixSplitStore };
      }
      if (data.spd20Settings) {
        sty.spd20Settings = data.spd20Settings;
        if (typeof sty.applySpd20ConfigToAudio === "function") {
          sty.applySpd20ConfigToAudio(audio);
        }
      }
      if (data.channelEditSettings && typeof data.channelEditSettings === "object") {
        sty.channelEditSettings = JSON.parse(JSON.stringify(data.channelEditSettings));
      }
      if (data.bassEditConfig && typeof audio.setBassEditConfig === "function") {
        audio.setBassEditConfig(data.bassEditConfig);
      }
      if (data.guitarEditConfig && typeof audio.setGuitarEditConfig === "function") {
        audio.setGuitarEditConfig(data.guitarEditConfig);
      }
      applyMidiMappingSnapshot(data);
      syncActiveDrumKitFromEngine();
    } catch (_) {}
  }

  async function buildFullPersonalBackup() {
    const channelWavSamplesData =
      typeof audio.exportChannelWavSamplesSerializable === "function"
        ? await audio.exportChannelWavSamplesSerializable()
        : [];

    return {
      version: 1,
      savedAt: new Date().toISOString(),
      styleName: sty.styleName || "Nuevo Style",
      bpm: Number(el.inputTempo?.value) || sty.tempo || 100,
      currentSection: sty.currentSection || "MAIN A",
      activeMemoryBank: state.activeMemoryBank,
      memoryBanks: JSON.parse(JSON.stringify(state.memoryBanks || [])),
      patterns: JSON.parse(JSON.stringify(sty.patterns || {})),
      channelPrograms: sanitizeStyleChannelPrograms(sty.channelPrograms),
      channelBanks: JSON.parse(JSON.stringify(sty.channelBanks || {})),
      channelSampleMap: JSON.parse(JSON.stringify(audio.channelSampleMap || {})),
      channelInstrumentMap: JSON.parse(JSON.stringify(audio.channelInstrumentMap || {})),
      sampleMixSplitStore: JSON.parse(JSON.stringify(sampleMixSplitStore || {})),
      channelWavSamplesData,
      casmConfig: { ...(sty.casmConfig || {}) },
      spd20Settings: JSON.parse(JSON.stringify(sty.spd20Settings || {})),
      channelEditSettings: JSON.parse(JSON.stringify(sty.channelEditSettings || {})),
      bassEditConfig:
        typeof audio.getBassEditConfig === "function"
          ? audio.getBassEditConfig()
          : audio.bassEditConfig,
      guitarEditConfig:
        typeof audio.getGuitarEditConfig === "function"
          ? audio.getGuitarEditConfig()
          : audio.guitarEditConfig,
      ...getMidiMappingSnapshot()
    };
  }

  async function downloadPersonalBackup() {
    const payload = await buildFullPersonalBackup();
    try {
      localStorage.setItem(STORAGE_FULL_BACKUP_KEY, JSON.stringify(payload));
    } catch (_) {}

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const safeName = (sty.styleName || "estilo").toLowerCase().replace(/[^a-z0-9]+/gi, "_");
    const a = document.createElement("a");
    a.href = url;
    a.download = `${safeName}_respaldo_sty_midi_instr.json`;
    a.click();
    URL.revokeObjectURL(url);
    notifyUser("Respaldo completo descargado.");
  }

  async function restorePersonalBackupFromFile(file) {
    if (!file) return;
    const text = await file.text();
    const data = JSON.parse(text);

    if (
      Array.isArray(data.channelWavSamplesData) &&
      typeof audio.importChannelWavSamplesSerializable === "function"
    ) {
      await audio.importChannelWavSamplesSerializable(data.channelWavSamplesData);
    }

    if (data.styleName) {
      sty.styleName = data.styleName;
      if (el.lcdStyleName) el.lcdStyleName.textContent = sty.styleName;
    }
    if (data.bpm) {
      sty.tempo = Number(data.bpm) || 100;
      if (el.inputTempo) el.inputTempo.value = sty.tempo;
    }
    if (data.patterns) sty.patterns = JSON.parse(JSON.stringify(data.patterns));
    if (data.channelPrograms) {
      sty.channelPrograms = sanitizeStyleChannelPrograms(data.channelPrograms);
    }
    if (data.channelBanks) {
      sty.channelBanks = JSON.parse(JSON.stringify(data.channelBanks));
    }
    if (data.channelSampleMap) {
      audio.channelSampleMap = JSON.parse(JSON.stringify(data.channelSampleMap));
    }
    if (data.channelInstrumentMap) {
      audio.channelInstrumentMap = JSON.parse(JSON.stringify(data.channelInstrumentMap));
    }
    if (data.sampleMixSplitStore && typeof data.sampleMixSplitStore === "object") {
      sampleMixSplitStore = { ...sampleMixSplitStore, ...data.sampleMixSplitStore };
      saveSampleMixSplitStore();
    }
    if (data.casmConfig) sty.casmConfig = { ...data.casmConfig };
    if (data.spd20Settings) {
      sty.spd20Settings = data.spd20Settings;
      if (typeof sty.applySpd20ConfigToAudio === "function") {
        sty.applySpd20ConfigToAudio(audio);
      }
    }
    if (data.channelEditSettings && typeof data.channelEditSettings === "object") {
      sty.channelEditSettings = JSON.parse(JSON.stringify(data.channelEditSettings));
    }
    if (data.bassEditConfig && typeof audio.setBassEditConfig === "function") {
      audio.setBassEditConfig(data.bassEditConfig);
    }
    if (data.guitarEditConfig && typeof audio.setGuitarEditConfig === "function") {
      audio.setGuitarEditConfig(data.guitarEditConfig);
    }
    if (Array.isArray(data.memoryBanks) && data.memoryBanks.length > 0) {
      state.memoryBanks = normalizeBanks(data.memoryBanks);
      saveMemoryBanks();
    }
    if (typeof data.activeMemoryBank === "number") {
      state.activeMemoryBank = data.activeMemoryBank;
    }

    applyMidiMappingSnapshot(data);
    saveCurrentStyleToFolder(creatorStyleFolder, "Respaldo restaurado");
    saveWorkDraft();

    if (data.currentSection) setSection(data.currentSection, true);
    syncActiveDrumKitFromEngine();
    syncOtsBankUi();
    buildFsb61Keyboard();
    renderTab();
  }

  function getVoiceMap() {
    return window.GM_XG_MAP && Object.keys(window.GM_XG_MAP).length > 0
      ? window.GM_XG_MAP
      : FALLBACK_VOICES;
  }

  function getDrumList() {
    return Array.isArray(window.GM_PERCUSSION_NOTES) && window.GM_PERCUSSION_NOTES.length > 0
      ? window.GM_PERCUSSION_NOTES
      : FALLBACK_DRUMS;
  }

  function buildUnifiedChannelOptions(ch, selectedProg) {
    const voices = getVoiceMap();
    const xgAll = window.SoundLibrary && typeof window.SoundLibrary.getSoundsInFolder === "function"
      ? window.SoundLibrary.getSoundsInFolder("gm_xg", "")
      : [];

    const gmMap = new Map();
    Object.entries(voices).forEach(([prog, entry]) => {
      gmMap.set(Number(prog), formatVoiceLabel(prog, entry));
    });
    xgAll.forEach((item) => {
      const p = Number(item.program);
      if (!Number.isNaN(p) && !gmMap.has(p)) {
        gmMap.set(p, `${item.code ? item.code + ": " : ""}${item.name}`);
      }
    });

    const gmList = Array.from(gmMap.entries())
      .sort((a, b) => a[0] - b[0])
      .map(([program, label]) => ({ program, label }));

    const assigned = typeof audio.getChannelSample === "function" ? audio.getChannelSample(ch) : null;
    const options = typeof audio.getChannelSoundOptions === "function"
      ? audio.getChannelSoundOptions(ch, gmList)
      : gmList.map((g) => ({ value: `gm:${g.program}`, label: g.label, kind: "gm", program: g.program }));

    let activeVal = `gm:${Number(selectedProg) || 0}`;
    if (assigned?.type === "sf2") {
      activeVal = `sf2:${assigned.bankId}:${assigned.presetIndex}`;
    } else if (assigned?.type === "wav") {
      activeVal = `wav:${assigned.wavId}`;
    }

    return options
      .map((opt) => `<option value="${opt.value}" ${opt.value === activeVal ? "selected" : ""}>${opt.label}</option>`)
      .join("");
  }

  function sanitizeStyleChannelPrograms(programsObj = {}) {
    const clean = {
      11: 33,
      12: 27,
      13: 0,
      14: 48,
      15: 61,
      16: 21
    };
    [11, 12, 13, 14, 15, 16].forEach((ch) => {
      const raw = Number(programsObj[ch]);
      if (!Number.isNaN(raw) && raw >= 0 && raw <= 127) {
        clean[ch] = Math.round(raw);
      }
    });
    return clean;
  }

  function loadCreatedStyles() {
    try {
      const raw = localStorage.getItem(STORAGE_CREATED_STYLES_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveCreatedStyles(list) {
    try {
      localStorage.setItem(STORAGE_CREATED_STYLES_KEY, JSON.stringify(list));
    } catch (_) {}
  }

  let createdStyles = loadCreatedStyles();

  function deleteCreatedStyle(styleId) {
    if (!styleId) return false;
    const exists = createdStyles.some((s) => s.id === styleId);
    if (!exists) return false;

    createdStyles = createdStyles.filter((s) => s.id !== styleId);
    saveCreatedStyles(createdStyles);

    if (sty.activePresetId === styleId) {
      sty.activePresetId = "";
    }

    let banksChanged = false;
    state.memoryBanks.forEach((b) => {
      if (b.styleId === styleId) {
        b.styleId = "";
        banksChanged = true;
      }
      if (Array.isArray(b.pads)) {
        b.pads.forEach((p) => {
          if (p.styleId === styleId) {
            p.styleId = "";
            banksChanged = true;
          }
        });
      }
    });
    if (banksChanged) saveMemoryBanks();
    return true;
  }

  function getAllAvailableStyles() {
    const baseList = Array.isArray(sty.library) ? sty.library : [];
    const mappedCreated = createdStyles.map((item) => ({
      ...item,
      folder: item.folder || item.category || "Mis Styles",
      category: item.category || item.folder || "Mis Styles"
    }));
    return [...mappedCreated, ...baseList];
  }

  function getStyleFolders() {
    const set = new Set([
      "ALL",
      "Mis Styles",
      "Archivos .STY",
      "SPD-20 / Toms",
      "User .STY"
    ]);
    getAllAvailableStyles().forEach((st) => {
      if (st.folder) set.add(st.folder);
      if (st.category) set.add(st.category);
    });
    return Array.from(set);
  }

  function getFilteredStyles() {
    const all = getAllAvailableStyles();
    if (!libraryFilter || libraryFilter === "ALL") return all;
    return all.filter(
      (s) => s.folder === libraryFilter || s.category === libraryFilter
    );
  }

  function makeEmptyPads() {
    return [
      { label: "PAD 1", sourceType: "gm", sampleUid: "", styleId: "", section: "MAIN A", customSoundProgram: null, customSoundName: "", customSoundNote: 60, customIsDrum: false },
      { label: "PAD 2", sourceType: "gm", sampleUid: "", styleId: "", section: "MAIN A", customSoundProgram: null, customSoundName: "", customSoundNote: 60, customIsDrum: false },
      { label: "PAD 3", sourceType: "gm", sampleUid: "", styleId: "", section: "MAIN A", customSoundProgram: null, customSoundName: "", customSoundNote: 60, customIsDrum: false },
      { label: "PAD 4", sourceType: "gm", sampleUid: "", styleId: "", section: "MAIN A", customSoundProgram: null, customSoundName: "", customSoundNote: 60, customIsDrum: false }
    ];
  }

  function defaultMemoryBanks() {
    const banks = [];
    for (let i = 0; i < BANK_COUNT; i++) {
      const code = `B${String(i + 1).padStart(2, "0")}`;
      banks.push({
        id: code,
        name: i === 0 ? "XP-10 / N364" : `BANK ${String(i + 1).padStart(2, "0")}`,
        styleId: "",
        section: "MAIN A",
        pads: makeEmptyPads()
      });
    }
    return banks;
  }

  function normalizeBanks(rawBanks) {
    const fallback = defaultMemoryBanks();
    if (!Array.isArray(rawBanks) || rawBanks.length === 0) return fallback;
    return fallback.map((base, i) => {
      const item = rawBanks[i];
      if (item && typeof item === "object") {
        const pads = Array.isArray(item.pads) && item.pads.length === 4 ? item.pads : base.pads;
        return {
          id: base.id,
          name: (item.name || base.name).toString().slice(0, 18),
          styleId: item.styleId || "",
          section: item.section || "MAIN A",
          pads
        };
      }
      return base;
    });
  }

  function loadSavedMemoryBanks() {
    try {
      const raw = localStorage.getItem(STORAGE_BANKS_KEY);
      if (raw) return normalizeBanks(JSON.parse(raw));
    } catch (_) {}
    return defaultMemoryBanks();
  }

  const state = {
    acmp: true,
    autoFill: true,
    syncStart: true,
    syncStop: false,
    leftHold: false,
    harmony: false,
    transpose: 0,
    pitchBendSemis: 0,
    activeMemoryBank: 0,
    memoryBanks: loadSavedMemoryBanks(),
    parts: {
      r1: { on: true, program: 21 },
      r2: { on: false, program: 61 },
      left: { on: true, program: 33 }
    },
    otsPresets: [
      { r1: 21, r2: 61, r2On: false, label: "OTS 1: Accordion" },
      { r1: 61, r2: 56, r2On: true, label: "OTS 2: Brass" },
      { r1: 0, r2: 48, r2On: true, label: "OTS 3: Piano + Strings" },
      { r1: 27, r2: 33, r2On: false, label: "OTS 4: Clean Gtr + Bass" }
    ],
    activeOts: 0,
    channelVolumes: {
      9: 108, 10: 116, 11: 112, 12: 88, 13: 84, 14: 78, 15: 88, 16: 88
    },
    channelMuted: {
      9: false, 10: false, 11: false, 12: false, 13: false, 14: false, 15: false, 16: false
    },
    channelSolo: {
      9: false, 10: false, 11: false, 12: false, 13: false, 14: false, 15: false, 16: false
    },
    eq: {
      low: 2,
      mid: 0,
      high: 2
    }
  };

  restoreWorkDraft();

  if (el.chordDisplay) el.chordDisplay.textContent = sty.currentChord || "C";
  if (el.lcdStyleName) el.lcdStyleName.textContent = sty.styleName || "Nuevo Style";
  if (el.inputTempo) el.inputTempo.value = sty.tempo || 100;

  function saveMemoryBanks() {
    try {
      localStorage.setItem(STORAGE_BANKS_KEY, JSON.stringify(state.memoryBanks));
    } catch (_) {}
  }

  function syncCreatorFullScreenLayout() {
    const shell = document.querySelector(".workstation-shell");
    const shouldFullScreen = activeTab === "creator" && Boolean(sty.creatorFullScreen);
    if (shell) {
      shell.classList.toggle("creator-fullscreen", shouldFullScreen);
    }
  }

  function findNextFreeSpdDrumNote(currentNote) {
    const list = getDrumList();
    if (!list.length) return currentNote;
    const startIdx = Math.max(0, list.findIndex((d) => Number(d.note) === Number(currentNote)));
    for (let offset = 1; offset <= list.length; offset++) {
      const candidate = Number(list[(startIdx + offset) % list.length].note);
      if (!audio.drumWavMap?.[candidate]) {
        return candidate;
      }
    }
    return Number(list[(startIdx + 1) % list.length].note);
  }

  function findNextFreePadSlot(bank, startIdx = 0) {
    if (!bank || !Array.isArray(bank.pads)) return startIdx;
    for (let offset = 0; offset < bank.pads.length; offset++) {
      const idx = (startIdx + offset) % bank.pads.length;
      const p = bank.pads[idx];
      if (!p.sampleUid && !p.customSoundName && !audio.padBuffers?.[idx]) {
        return idx;
      }
    }
    return startIdx;
  }

  function playProDrumNote(note, velocity = 0.85, stepIndex = 0, channel = 10) {
    if (typeof audio.ensureContext === "function") audio.ensureContext();
    const isDownbeat = stepIndex % 4 === 0;
    const isBackbeat = stepIndex % 8 === 4;
    const dynamicVel = Math.min(
      1.0,
      velocity * (isDownbeat ? 1.0 : isBackbeat ? 0.95 : 0.85)
    );
    const midiVel = Math.max(1, Math.min(127, Math.round(dynamicVel * 127)));

    if (typeof audio.playAssignedDrumWav === "function" && audio.playAssignedDrumWav(note, midiVel, channel)) {
      return;
    }
    if (typeof audio.playDrum === "function") {
      audio.playDrum(note, midiVel, channel);
    }
  }

  function play61KeyDrumNote(keyNote, velocity = 0.88, stepIndex = 0, channel = 10) {
    if (typeof audio.ensureContext === "function") audio.ensureContext();
    const midiVel = Math.max(1, Math.min(127, Math.round(velocity * 127)));
    if (typeof audio.play61KeyDrum === "function") {
      return audio.play61KeyDrum(keyNote, midiVel, channel);
    }
    playProDrumNote(keyNote, velocity, stepIndex, channel);
  }

  function playStyleMelodicNote(midiNote, duration, velocity, program, channel = 11, voiceId = null) {
    if (typeof audio.ensureContext === "function") audio.ensureContext();
    const ch = Number(channel);
    const prog = Number(program) || 0;
    const isOtherCh = ch >= 13 && typeof sty.getChannelEditConfig === "function";
    const chCfg = isOtherCh ? sty.getChannelEditConfig(ch) : null;

    const shiftedNote = isOtherCh
      ? Math.max(0, Math.min(127, Number(midiNote) + (chCfg.octave || 0) * 12 + (chCfg.pitchSemis || 0)))
      : Number(midiNote);
    const finalDuration = isOtherCh
      ? Math.max(0.05, Number(duration || 0.35) + (chCfg.release || 0.25) * 0.6)
      : Number(duration || 0.35);
    const scaledVel = isOtherCh
      ? Math.max(0, Math.min(1.2, (Number(velocity) || 0.85) * (chCfg.volume ?? 1)))
      : Number(velocity) || 0.85;
    const midiVel = Math.max(1, Math.min(127, Math.round(scaledVel * 127)));
    const busType = "accompaniment";

    if (audio.channelSampleMap?.[ch] && typeof audio.playChannelSample === "function") {
      const played = audio.playChannelSample(ch, shiftedNote, finalDuration, midiVel, prog, busType, voiceId);
      if (played) return;
    }

    if (typeof audio.playSynthInstrument === "function") {
      audio.playSynthInstrument(prog, shiftedNote, finalDuration, midiVel, busType, ch, voiceId);
    } else if (typeof audio.playNote === "function") {
      audio.playNote(shiftedNote, finalDuration, scaledVel, prog, ch === 11 ? "left" : "r1", voiceId);
    }
  }

  function saveCurrentStyleToFolder(folderName = creatorStyleFolder, extraDesc = "") {
    const cleanFolder = (folderName || "Mis Styles").trim() || "Mis Styles";
    creatorStyleFolder = cleanFolder;
    const bpm = Number(el.inputTempo?.value) || sty.tempo || 100;
    const id = sty.activePresetId && createdStyles.some((s) => s.id === sty.activePresetId)
      ? sty.activePresetId
      : `sty_${Date.now()}`;

    const record = {
      id,
      name: sty.styleName || "Style Creado",
      folder: cleanFolder,
      category: cleanFolder,
      bpm,
      description: extraDesc || `Carpeta ${cleanFolder}`,
      patterns: JSON.parse(JSON.stringify(sty.patterns || {})),
      channelPrograms: sanitizeStyleChannelPrograms(sty.channelPrograms),
      channelBanks: JSON.parse(JSON.stringify(sty.channelBanks || {})),
      channelSampleMap: JSON.parse(JSON.stringify(audio.channelSampleMap || {})),
      channelInstrumentMap: JSON.parse(JSON.stringify(audio.channelInstrumentMap || {})),
      channelEditSettings: JSON.parse(JSON.stringify(sty.channelEditSettings || {})),
      sampleMixSplitStore: JSON.parse(JSON.stringify(sampleMixSplitStore || {})),
      casmConfig: { ...(sty.casmConfig || {}) },
      bassEditConfig: typeof audio.getBassEditConfig === "function" ? audio.getBassEditConfig() : audio.bassEditConfig,
      guitarEditConfig: typeof audio.getGuitarEditConfig === "function" ? audio.getGuitarEditConfig() : audio.guitarEditConfig,
      ...getMidiMappingSnapshot()
    };

    createdStyles = [record, ...createdStyles.filter((s) => s.id !== id)];
    sty.activePresetId = id;
    saveCreatedStyles(createdStyles);
    saveWorkDraft();

    if (typeof audio.saveStyleDocumentWithBackup === "function") {
      audio.saveStyleDocumentWithBackup(record, { includeFullMediaBackup: true }).catch(() => {});
    }

    return record;
  }

  function applyPsrSxConverterPreset(modeKey) {
    const preset = PSR_SX_CONVERTER_MODES[modeKey];
    if (!preset) return;
    selectedConverterMode = modeKey;
    sty.channelPrograms = sanitizeStyleChannelPrograms({
      ...(sty.channelPrograms || {}),
      ...preset.programs
    });
    if (el.lcdStyleName && sty.styleName) {
      el.lcdStyleName.textContent = `${sty.styleName} • ${preset.label}`;
    }
    saveCurrentStyleToFolder(creatorStyleFolder, preset.label);
  }

  function isChannelAudible(ch) {
    const anySolo = Object.values(state.channelSolo).some(Boolean);
    if (anySolo) {
      return Boolean(state.channelSolo[ch]);
    }
    return !state.channelMuted[ch];
  }

  function toggleChannelMute(ch) {
    state.channelMuted[ch] = !state.channelMuted[ch];
    if (state.channelMuted[ch]) state.channelSolo[ch] = false;
  }

  function toggleChannelSolo(ch) {
    const next = !state.channelSolo[ch];
    [9, 10, 11, 12, 13, 14, 15, 16].forEach((c) => {
      state.channelSolo[c] = false;
    });
    state.channelSolo[ch] = next;
    if (next) state.channelMuted[ch] = false;
  }

  function previewStyleChannelSound(ch) {
    if (typeof audio.ensureContext === "function") audio.ensureContext();
    if (ch === 9 || ch === 10) {
      play61KeyDrumNote(48, 0.92, 0, ch);
      setTimeout(() => play61KeyDrumNote(50, 0.88, 4, ch), 140);
      setTimeout(() => play61KeyDrumNote(54, 0.84, 2, ch), 260);
      return;
    }
    const prog = (sty.channelPrograms && sty.channelPrograms[ch]) ?? (ch === 11 ? 33 : 27);
    const note = ch === 11 ? 36 + state.transpose : 48 + state.transpose;
    playStyleMelodicNote(note, 0.45, 0.9, prog, ch);
  }

  function getActiveBank() {
    return state.memoryBanks[state.activeMemoryBank] || state.memoryBanks[0];
  }

  function getSampleNameByUid(uid, padCfg = null) {
    if (uid && Array.isArray(audio.sampleLibrary)) {
      const found = audio.sampleLibrary.find((s) => s.uid === uid);
      if (found) return found.name;
      if (padCfg && padCfg.customSoundName) return padCfg.customSoundName;
      return "Sample SF2/WAV Guardado";
    }
    if (padCfg && padCfg.customSoundName) {
      return padCfg.customSoundName;
    }
    return "Sin Asignar";
  }

  function getStyleNameById(styleId) {
    if (!styleId) return "Sin Style";
    const found = getAllAvailableStyles().find((st) => st.id === styleId);
    return found ? found.name : sty.styleName;
  }

  function padHasAssignedSound(pCfg, slotIndex) {
    return Boolean(
      pCfg &&
        (pCfg.sampleUid ||
          pCfg.customSoundName ||
          (pCfg.customSoundProgram !== null && pCfg.customSoundProgram !== undefined) ||
          audio.padBuffers?.[slotIndex])
    );
  }

  function ensurePadLedDot(btn) {
    if (!btn) return null;
    let led = btn.querySelector(".pad-led-dot");
    if (!led) {
      led = document.createElement("span");
      led.className = "pad-led-dot";
      btn.prepend(led);
    }
    return led;
  }

  function refreshPadLedsAndHighlights(activeIdx = null) {
    const bank = getActiveBank();

    document.querySelectorAll(".pad-btn").forEach((btn, idx) => {
      const slotIndex = btn.dataset.pad !== undefined ? Number(btn.dataset.pad) : idx;
      const pCfg = bank?.pads?.[slotIndex];
      const hasSound = padHasAssignedSound(pCfg, slotIndex);
      ensurePadLedDot(btn);

      const isTriggered = activeIdx !== null && slotIndex === Number(activeIdx);
      btn.classList.toggle("has-sound", hasSound);
      btn.classList.toggle("is-triggered", isTriggered);
      btn.classList.toggle("active", isTriggered || btn.classList.contains("active"));
    });

    document.querySelectorAll(".hw-btn.pad-slot-led").forEach((btn) => {
      const slotIndex = Number(btn.dataset.sndPadSlot);
      const pCfg = bank?.pads?.[slotIndex];
      const hasSound = padHasAssignedSound(pCfg, slotIndex);
      ensurePadLedDot(btn);

      const isTriggered = activeIdx !== null && slotIndex === Number(activeIdx);
      btn.classList.toggle("has-sound", hasSound);
      btn.classList.toggle("is-triggered", isTriggered);
    });

    document.querySelectorAll(".ots-btn").forEach((btn, idx) => {
      const slotIndex = btn.dataset.ots !== undefined ? Number(btn.dataset.ots) : idx;
      const pCfg = bank?.pads?.[slotIndex];
      const preset = state.otsPresets?.[slotIndex];
      const hasSound = padHasAssignedSound(pCfg, slotIndex) || Boolean(preset);
      ensurePadLedDot(btn);

      const isCurrentOts = slotIndex === Number(state.activeOts);
      const isTriggered = activeIdx !== null && slotIndex === Number(activeIdx);
      btn.classList.toggle("has-sound", hasSound);
      btn.classList.toggle("is-triggered", isTriggered);
      btn.classList.toggle("active", isCurrentOts || isTriggered);
    });

    document.querySelectorAll(".tft-pad-card").forEach((card) => {
      const playBtn = card.querySelector("[data-lcd-pad]");
      const pIdx = playBtn ? Number(playBtn.dataset.lcdPad) : -1;
      const pCfg = bank?.pads?.[pIdx];
      const hasSound = padHasAssignedSound(pCfg, pIdx);
      const infoBtn = card.querySelector(".tft-pad-info");
      if (infoBtn) ensurePadLedDot(infoBtn);
      card.classList.toggle("has-sound", hasSound);

      const isTriggered = activeIdx !== null && pIdx === Number(activeIdx);
      card.classList.toggle("is-triggered", isTriggered);
      if (isTriggered) {
        setTimeout(() => card.classList.remove("is-triggered"), 360);
      }
    });
  }

  function syncOtsBankUi() {
    const bank = getActiveBank();
    const screen = document.getElementById("otsBankScreen");
    if (screen && bank) {
      screen.textContent = `${bank.id} • ${bank.name}`;
    }

    document.querySelectorAll(".ots-btn").forEach((btn, idx) => {
      const slotIndex = btn.dataset.ots !== undefined ? Number(btn.dataset.ots) : idx;
      const padCfg = bank?.pads?.[slotIndex];
      const soundLabel = padCfg ? getSampleNameByUid(padCfg.sampleUid, padCfg) : "";
      if (soundLabel && soundLabel !== "Sin Asignar") {
        btn.title = `OTS ${slotIndex + 1}: ${soundLabel}`;
      }
      btn.classList.toggle("active", slotIndex === state.activeOts);
    });

    refreshPadLedsAndHighlights(null);
  }

  async function stepMemoryBank(delta) {
    const total = state.memoryBanks.length;
    state.activeMemoryBank = (state.activeMemoryBank + delta + total) % total;
    const bank = getActiveBank();
    if (bank?.styleId) {
      applyLibraryStyle(bank.styleId, bank.section || "MAIN A");
    }
    syncActiveDrumKitFromEngine();
    syncOtsBankUi();
    buildFsb61Keyboard();
    if (activeTab === "main" || activeTab === "sounds" || activeTab === "files") {
      renderTab();
    }
  }

  function getStepIntervalMs() {
    const bpm = Math.max(40, Math.min(280, Number(el.inputTempo?.value) || sty.tempo || 100));
    return (60000 / bpm) / 4;
  }

  function updateBeatLeds(stepIndex) {
    const stepInBar = stepIndex % 16;
    const beat = Math.floor(stepInBar / 4);
    const isBeatStart = stepInBar % 4 === 0;
    document.querySelectorAll(".beat-dot").forEach((dot, idx) => {
      dot.classList.remove("on", "on-first");
      if (isPlaying && isBeatStart && idx === beat) {
        dot.classList.add(idx === 0 ? "on-first" : "on");
      }
    });
  }

  function playStep(stepIndex) {
    updateBeatLeds(stepIndex);

    if (stepIndex === 0 && sty.currentSection === "FILL A" && state.autoFill) {
      setSection("MAIN B", true);
    }

    const sec = sty.currentSection;
    const secData = sty.patterns?.[sec];
    if (!secData) return;

    [9, 10].forEach((ch) => {
      if (!isChannelAudible(ch)) return;
      const vol = (state.channelVolumes[ch] ?? 112) / 127;
      (secData[ch]?.[stepIndex] || []).forEach((n) => playProDrumNote(n, vol * 0.85, stepIndex, ch));
    });

    if (!state.acmp) {
      highlightCreatorStep(stepIndex);
      return;
    }

    if (isChannelAudible(11)) {
      const bassVol = (state.channelVolumes[11] ?? 112) / 127;
      const bassProg = (sty.channelPrograms && sty.channelPrograms[11]) ?? 33;
      (secData[11]?.[stepIndex] || []).forEach((n) => {
        let transposed = renderStyleNoteForChord(n, sty.currentChord) + state.transpose;
        while (transposed > 52) transposed -= 12;
        while (transposed < 28) transposed += 12;
        playStyleMelodicNote(transposed, 0.28, bassVol * 0.88, bassProg, 11);
      });
    }

    [12, 13, 14, 15, 16].forEach((ch) => {
      if (!isChannelAudible(ch)) return;
      const vol = (state.channelVolumes[ch] ?? 86) / 127;
      const prog = (sty.channelPrograms && sty.channelPrograms[ch]) ?? 27;
      (secData[ch]?.[stepIndex] || []).forEach((n) => {
        let transposed = renderStyleNoteForChord(n, sty.currentChord) + state.transpose;
        while (transposed < 48) transposed += 12;
        while (transposed > 79) transposed -= 12;
        playStyleMelodicNote(transposed, 0.24, vol * 0.68, prog, ch);
      });
    });

    highlightCreatorStep(stepIndex);
  }

  function startPlayback() {
    if (isPlaying) return;
    if (typeof audio.ensureContext === "function") audio.ensureContext();
    syncActiveDrumKitFromEngine();
    isPlaying = true;
    currentStep = 0;
    el.btnStartStop?.classList.add("active");
    syncCreatorStartStopUi();

    const tick = () => {
      if (!isPlaying) return;
      const totalSteps = typeof sty.getSectionLength === "function" ? sty.getSectionLength(sty.currentSection) : 32;
      if (currentStep >= totalSteps) currentStep = 0;
      playStep(currentStep);
      currentStep = (currentStep + 1) % totalSteps;
      stepTimer = setTimeout(tick, getStepIntervalMs());
    };
    tick();
  }

  function stopPlayback() {
    isPlaying = false;
    isRecording = false;
    if (stepTimer) {
      clearTimeout(stepTimer);
      stepTimer = null;
    }
    if (typeof audio.allNotesOff === "function") audio.allNotesOff();
    el.btnStartStop?.classList.remove("active");
    syncCreatorStartStopUi();
    updateBeatLeds(-1);
    highlightCreatorStep(-1);
  }

  function setChord(chordSymbol) {
    sty.currentChord = chordSymbol;
    if (el.chordDisplay) el.chordDisplay.textContent = chordSymbol;
    document.querySelectorAll(".chord-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.chord === chordSymbol);
    });
    if (activeTab === "main") renderMainTab();
  }

  function ensureSectionBars(secName, targetBars) {
    const bars = Math.max(1, Math.min(8, Number(targetBars) || 1));
    if (typeof sty.setSectionBars === "function") {
      sty.setSectionBars(secName, bars);
    }
    const desiredSteps = bars * 16;
    if (sty.patterns && sty.patterns[secName]) {
      [9, 10, 11, 12, 13, 14, 15, 16].forEach((ch) => {
        if (!Array.isArray(sty.patterns[secName][ch])) {
          sty.patterns[secName][ch] = Array.from({ length: desiredSteps }, () => []);
        } else if (sty.patterns[secName][ch].length < desiredSteps) {
          const prevLen = sty.patterns[secName][ch].length;
          for (let s = prevLen; s < desiredSteps; s++) {
            const src = sty.patterns[secName][ch][s % Math.max(1, prevLen)] || [];
            sty.patterns[secName][ch].push([...src]);
          }
        }
      });
    }
  }

  function setSection(sectionName, skipAutoFill = false) {
    const sections = Array.isArray(sty.sections) ? sty.sections : ["INTRO A", "MAIN A", "MAIN B", "FILL A", "BREAK", "ENDING A"];
    if (!sections.includes(sectionName)) return;

    if (!skipAutoFill && state.autoFill && isPlaying && sectionName === "MAIN B" && sty.currentSection === "MAIN A") {
      sty.currentSection = "FILL A";
    } else {
      sty.currentSection = sectionName;
    }

    const totalSteps = typeof sty.getSectionLength === "function" ? sty.getSectionLength(sty.currentSection) : 32;
    const maxBars = Math.max(1, Math.floor(totalSteps / 16));
    if (creatorBarView >= maxBars) creatorBarView = 0;

    if (el.lcdSectionBadge) el.lcdSectionBadge.textContent = `${sty.currentSection} (${maxBars}B)`;
    document.querySelectorAll(".style-sec").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.section === sty.currentSection);
    });
    saveWorkDraft();
    if (activeTab === "main" || activeTab === "creator") renderTab();
  }

  function applyLibraryStyle(styleId, section = null) {
    if (!styleId) return;
    const savedCustom = createdStyles.find((s) => s.id === styleId);
    if (savedCustom) {
      sty.styleName = savedCustom.name;
      sty.tempo = savedCustom.bpm || 100;
      if (savedCustom.patterns) sty.patterns = JSON.parse(JSON.stringify(savedCustom.patterns));
      sty.channelPrograms = sanitizeStyleChannelPrograms(savedCustom.channelPrograms);
      if (savedCustom.channelBanks) sty.channelBanks = JSON.parse(JSON.stringify(savedCustom.channelBanks));
      if (savedCustom.channelSampleMap && typeof savedCustom.channelSampleMap === "object") {
        audio.channelSampleMap = { ...savedCustom.channelSampleMap };
      }
      if (savedCustom.channelInstrumentMap && typeof savedCustom.channelInstrumentMap === "object") {
        audio.channelInstrumentMap = { ...savedCustom.channelInstrumentMap };
      }
      if (savedCustom.sampleMixSplitStore && typeof savedCustom.sampleMixSplitStore === "object") {
        sampleMixSplitStore = { ...sampleMixSplitStore, ...savedCustom.sampleMixSplitStore };
        saveSampleMixSplitStore();
      }
      if (savedCustom.channelEditSettings && typeof savedCustom.channelEditSettings === "object") {
        sty.channelEditSettings = JSON.parse(JSON.stringify(savedCustom.channelEditSettings));
      }
      if (savedCustom.casmConfig) sty.casmConfig = { ...savedCustom.casmConfig };
      if (savedCustom.bassEditConfig && typeof audio.setBassEditConfig === "function") {
        audio.setBassEditConfig(savedCustom.bassEditConfig);
      }
      if (savedCustom.guitarEditConfig && typeof audio.setGuitarEditConfig === "function") {
        audio.setGuitarEditConfig(savedCustom.guitarEditConfig);
      }
      applyMidiMappingSnapshot(savedCustom);
      sty.activePresetId = savedCustom.id;
      saveWorkDraft();
      syncActiveDrumKitFromEngine();
      buildFsb61Keyboard();
      if (el.inputTempo) el.inputTempo.value = sty.tempo;
      if (el.lcdStyleName) el.lcdStyleName.textContent = sty.styleName;
      setSection(section || "MAIN A", true);
      return;
    }

    const item = typeof sty.selectLibraryStyle === "function" ? sty.selectLibraryStyle(styleId) : null;
    if (!item) return;
    sty.channelPrograms = sanitizeStyleChannelPrograms(sty.channelPrograms);
    saveWorkDraft();
    syncActiveDrumKitFromEngine();
    buildFsb61Keyboard();
    if (el.inputTempo) el.inputTempo.value = item.bpm || sty.tempo;
    if (el.lcdStyleName) el.lcdStyleName.textContent = item.name;
    setSection(section || "MAIN A", true);
  }

  async function handleImportedStyFile(file, options = {}) {
    if (!file) return null;
    if (typeof audio.ensureContext === "function") audio.ensureContext();
    if (typeof sty.loadStyFile === "function") await sty.loadStyFile(file, audio);
    sty.channelPrograms = sanitizeStyleChannelPrograms(sty.channelPrograms);
    syncActiveDrumKitFromEngine();
    buildFsb61Keyboard();

    const folderTarget = options.folder || creatorStyleFolder || "Archivos .STY";
    creatorStyleFolder = folderTarget;
    if (libraryFilter !== "ALL") {
      libraryFilter = folderTarget;
    }

    const bpm = sty.tempo || Number(el.inputTempo?.value) || 100;
    if (el.inputTempo) el.inputTempo.value = bpm;

    const cleanBase = file.name.replace(/\.[^/.]+$/, "") || "Style";
    const id = `sty_file_${cleanBase.toLowerCase().replace(/[^a-z0-9]+/gi, "_")}`;

    const importedRecord = {
      id,
      name: sty.styleName || cleanBase,
      folder: folderTarget,
      category: folderTarget,
      bpm,
      description: `Archivo .STY (${file.name})`,
      patterns: JSON.parse(JSON.stringify(sty.patterns || {})),
      channelPrograms: { ...sty.channelPrograms },
      channelBanks: JSON.parse(JSON.stringify(sty.channelBanks || {})),
      channelSampleMap: JSON.parse(JSON.stringify(audio.channelSampleMap || {})),
      channelInstrumentMap: JSON.parse(JSON.stringify(audio.channelInstrumentMap || {})),
      channelEditSettings: JSON.parse(JSON.stringify(sty.channelEditSettings || {})),
      sampleMixSplitStore: JSON.parse(JSON.stringify(sampleMixSplitStore || {})),
      casmConfig: { ...(sty.casmConfig || {}) },
      bassEditConfig: typeof audio.getBassEditConfig === "function" ? audio.getBassEditConfig() : audio.bassEditConfig,
      guitarEditConfig: typeof audio.getGuitarEditConfig === "function" ? audio.getGuitarEditConfig() : audio.guitarEditConfig,
      ...getMidiMappingSnapshot()
    };

    createdStyles = [importedRecord, ...createdStyles.filter((s) => s.id !== id)];
    sty.activePresetId = id;
    saveCreatedStyles(createdStyles);
    saveWorkDraft();

    const bank = getActiveBank();
    if (bank) {
      bank.styleId = id;
      bank.section = sty.currentSection || "MAIN A";
      saveMemoryBanks();
    }

    if (el.lcdStyleName) el.lcdStyleName.textContent = importedRecord.name;
    setSection(sty.currentSection || "MAIN A", true);
    syncOtsBankUi();
    return importedRecord;
  }

  function openPadSampleSelector(padIdx) {
    targetPadForAssign = padIdx;
    padQuickAssignOpen = true;
    activeTab = "main";
    if (typeof sty.exitCreatorToNormal === "function") sty.exitCreatorToNormal();
    syncCreatorFullScreenLayout();
    document.querySelectorAll(".tft-tab").forEach((b) =>
      b.classList.toggle("active", b.dataset.tab === "main")
    );
    buildFsb61Keyboard();
    renderMainTab();
  }

  function getQuantizeStateSafe() {
    if (typeof audio.getQuantizeConfig === "function") {
      return audio.getQuantizeConfig();
    }
    return { enabled: false, resolution: "1/8", strength: 1.0, quantizeLiveInput: true };
  }

  function getQuantizeButtonText() {
    const q = getQuantizeStateSafe();
    if (!q.enabled || q.resolution === "off") return "Q OFF";
    return `Q ${q.resolution}`;
  }

  function cycleQuantizeMode() {
    const q = getQuantizeStateSafe();
    const order = ["off", "1/4", "1/8", "1/12", "1/16"];
    const currentMode = !q.enabled ? "off" : q.resolution || "1/8";
    const nextMode = order[(order.indexOf(currentMode) + 1) % order.length];

    if (typeof audio.setQuantizeConfig === "function") {
      if (nextMode === "off") {
        audio.setQuantizeConfig({ enabled: false, resolution: "1/8", quantizeLiveInput: false });
        notifyUser("Quantize: OFF (paso libre)");
      } else {
        audio.setQuantizeConfig({
          enabled: true,
          resolution: nextMode,
          quantizeLiveInput: nextMode !== "1/16"
        });
        notifyUser(`Quantize: ${nextMode}${nextMode === "1/12" ? " (Tresillo)" : ""}`);
      }
    }
    saveWorkDraft();
  }

  function getQuantizedLiveStep(rawStep, secName = sty.currentSection) {
    const totalSteps = typeof sty.getSectionLength === "function" ? sty.getSectionLength(secName) : 32;
    const q = getQuantizeStateSafe();
    if (!q.enabled || q.resolution === "off" || q.resolution === "1/16" || !q.quantizeLiveInput || typeof audio.quantizeStepIndex !== "function") {
      return rawStep;
    }
    return audio.quantizeStepIndex(rawStep, totalSteps, q);
  }

  function recordLiveNoteQuantized(secName, ch, rawStep, note) {
    const adjustedNote = applyMajorToMinorNote(note);
    if (typeof sty.recordLiveNote === "function") {
      const qStep = getQuantizedLiveStep(rawStep, secName);
      sty.recordLiveNote(secName, ch, qStep, adjustedNote);
      if (!lastExtractedNotes.includes(adjustedNote)) {
        lastExtractedNotes.push(adjustedNote);
      }
      saveWorkDraft();
    }
  }

  function playPadWithMultiLayers(padIdx, midiNote = 60, velocity = 105) {
    if (typeof audio.getPadLayers !== "function" || typeof audio.triggerMultiSamplePad !== "function") {
      return false;
    }
    const layers = audio.getPadLayers(padIdx);
    if (!Array.isArray(layers) || layers.length === 0) return false;
    return audio.triggerMultiSamplePad(padIdx, midiNote, velocity);
  }

  function getExternalSampleCandidates() {
    const candidates = [];
    const wavList = Array.isArray(audio.channelWavSamples) ? audio.channelWavSamples : [];
    const sampleLib = Array.isArray(audio.sampleLibrary) ? audio.sampleLibrary : [];
    const voices = getVoiceMap();

    wavList.forEach((w) => {
      candidates.push({
        editKey: `wav:${w.id}`,
        sourceType: "wav",
        sampleUid: `wav:${w.id}`,
        wavId: w.id,
        name: `[WAV] ${w.name || w.id}`,
        note: w.rootKey ?? 60
      });
    });

    sampleLib.forEach((s) => {
      candidates.push({
        editKey: s.uid,
        sourceType: s.uid?.startsWith("sf2:") ? "sf2" : "wav",
        sampleUid: s.uid,
        name: s.name,
        note: 60
      });
    });

    Object.entries(voices).slice(0, 24).forEach(([prog, entry]) => {
      const p = Number(prog);
      candidates.push({
        editKey: `gm:${p}`,
        sourceType: "gm",
        sampleUid: "",
        program: p,
        name: formatVoiceLabel(p, entry),
        note: p >= 32 && p <= 39 ? 36 : 60
      });
    });

    return candidates;
  }

  function resolveExternalEditKey(padCfg) {
    if (selectedExternalEditKey) return selectedExternalEditKey;
    if (padCfg?.sampleUid) return padCfg.sampleUid;
    if (padCfg?.customSoundProgram !== null && padCfg?.customSoundProgram !== undefined) {
      return `gm:${Number(padCfg.customSoundProgram)}`;
    }
    const firstWav = Array.isArray(audio.channelWavSamples) ? audio.channelWavSamples[0] : null;
    if (firstWav) return `wav:${firstWav.id}`;
    return "gm:0";
  }

  function buildExternalKorgSampleEditorHTML(padIdx = targetPadForAssign) {
    if (typeof audio.getSampleEditConfig !== "function") return "";
    const bank = getActiveBank();
    const pIdx = Math.max(0, Math.min(3, Number(padIdx) || 0));
    const padCfg = bank.pads[pIdx] || bank.pads[0];
    const editKey = resolveExternalEditKey(padCfg);
    const editCfg = audio.getSampleEditConfig(editKey);
    const mixSplitCfg = getMixSplitConfig(editKey);
    const candidates = getExternalSampleCandidates();

    const makeSampleOpts = (selectedVal, allowNone = false) =>
      (allowNone ? `<option value="" ${!selectedVal ? "selected" : ""}>-- Sin sample --</option>` : "") +
      candidates
        .map(
          (c) => `<option value="${c.editKey}" ${c.editKey === selectedVal ? "selected" : ""}>${c.name}</option>`
        )
        .join("");

    const splitPointOptions = Array.from({ length: 68 }, (_, i) => i + 24)
      .map(
        (n) => `<option value="${n}" ${n === mixSplitCfg.splitPoint ? "selected" : ""}>${midiNoteToName(n)}</option>`
      )
      .join("");

    if (!externalSampleEditorOpen) {
      return `
        <div id="externalKorgEditorBox" class="sx-tile" style="margin-bottom:6px;padding:6px;" data-edit-key="${editKey}" data-pad-idx="${pIdx}">
          <div class="sx-tile-header">
            <span class="tft-ellipsis">KORG SAMPLE EDIT • ${bank.id} (${editKey})${mixSplitCfg.splitEnabled ? ` • SPLIT ${midiNoteToName(mixSplitCfg.splitPoint)}` : ""}</span>
            <button type="button" id="btnToggleExternalKorgEditor" class="hw-btn small led-blue active">▼ EDITAR SAMPLE</button>
          </div>
        </div>
      `;
    }

    return `
      <div id="externalKorgEditorBox" class="sx-tile" style="margin-bottom:6px;padding:6px;" data-edit-key="${editKey}" data-pad-idx="${pIdx}">
        <div class="sx-tile-header">
          <span class="tft-ellipsis">KORG SAMPLE EDIT • ${bank.id} / ${padCfg?.label || `PAD ${pIdx + 1}`}</span>
          <div class="tft-inline-group">
            <button type="button" id="btnSaveEditedSampleToBank" class="hw-btn small led-amber active">💾 GUARDAR EN ${bank.id}</button>
            <button type="button" id="btnKorgExternalTest" class="hw-btn small led-blue active">▶ TEST</button>
            <button type="button" id="btnToggleExternalKorgEditor" class="hw-btn small">▲</button>
          </div>
        </div>

        <div class="tft-style-row" style="margin-top:4px;">
          <span class="tft-row-label">BASE:</span>
          <select id="korgExternalSampleSel" class="tft-select">${makeSampleOpts(editKey, false)}</select>
        </div>

        <div class="sx-tile" style="margin-top:6px;padding:6px;background:#0d1422;">
          <div class="sx-tile-header"><span>MEZCLA 3 SAMPLES (CAPAS)</span><span>S1 + S2 + S3</span></div>
          <div class="spd-controls-grid">
            <label class="spd-control-item">
              <span>SAMPLE 1</span>
              <select id="korgMixSel1" class="tft-select-sm">${makeSampleOpts(mixSplitCfg.mixSamples[0]?.key || editKey, false)}</select>
            </label>
            <label class="spd-control-item">
              <span>NIVEL S1 <strong id="lblKorgMixLvl1">${Math.round((mixSplitCfg.mixSamples[0]?.level ?? 1) * 100)}%</strong></span>
              <input type="range" id="korgMixLvl1" min="0" max="1.4" step="0.02" value="${mixSplitCfg.mixSamples[0]?.level ?? 1}" />
            </label>
            <label class="spd-control-item">
              <span>SAMPLE 2</span>
              <select id="korgMixSel2" class="tft-select-sm">${makeSampleOpts(mixSplitCfg.mixSamples[1]?.key || "", true)}</select>
            </label>
            <label class="spd-control-item">
              <span>NIVEL S2 <strong id="lblKorgMixLvl2">${Math.round((mixSplitCfg.mixSamples[1]?.level ?? 0.65) * 100)}%</strong></span>
              <input type="range" id="korgMixLvl2" min="0" max="1.4" step="0.02" value="${mixSplitCfg.mixSamples[1]?.level ?? 0.65}" />
            </label>
            <label class="spd-control-item">
              <span>SAMPLE 3</span>
              <select id="korgMixSel3" class="tft-select-sm">${makeSampleOpts(mixSplitCfg.mixSamples[2]?.key || "", true)}</select>
            </label>
            <label class="spd-control-item">
              <span>NIVEL S3 <strong id="lblKorgMixLvl3">${Math.round((mixSplitCfg.mixSamples[2]?.level ?? 0.5) * 100)}%</strong></span>
              <input type="range" id="korgMixLvl3" min="0" max="1.4" step="0.02" value="${mixSplitCfg.mixSamples[2]?.level ?? 0.5}" />
            </label>
          </div>
        </div>

        <div class="sx-tile" style="margin-top:6px;padding:6px;background:#0d1422;">
          <div class="sx-tile-header">
            <span>SPLIT TOTAL TECLADO</span>
            <button type="button" id="btnKorgSplitToggle" class="hw-btn small ${mixSplitCfg.splitEnabled ? "led-green active" : ""}">${mixSplitCfg.splitEnabled ? "SPLIT: ON" : "SPLIT: OFF"}</button>
          </div>
          <div class="spd-controls-grid">
            <label class="spd-control-item">
              <span>PUNTO SPLIT</span>
              <select id="korgSplitPointSel" class="tft-select-sm">${splitPointOptions}</select>
            </label>
            <label class="spd-control-item">
              <span>NIVEL ZONA BAJA <strong id="lblKorgSplitLvl">${Math.round((mixSplitCfg.splitLowerLevel ?? 0.9) * 100)}%</strong></span>
              <input type="range" id="korgSplitLowerLvl" min="0" max="1.4" step="0.02" value="${mixSplitCfg.splitLowerLevel ?? 0.9}" />
            </label>
            <label class="spd-control-item" style="grid-column:span 2;">
              <span>SAMPLE / SONIDO ZONA BAJA (MENOR AL PUNTO SPLIT)</span>
              <select id="korgSplitLowerSel" class="tft-select-sm">${makeSampleOpts(mixSplitCfg.splitLowerKey || "gm:33", false)}</select>
            </label>
          </div>
        </div>

        <div class="spd-controls-grid">
          <label class="spd-control-item">
            <span>ATTACK <strong id="lblKorgAtk">${Math.round((editCfg.attack ?? 0.005) * 1000)} ms</strong></span>
            <input type="range" id="korgAtkSlider" min="0.001" max="1.5" step="0.005" value="${editCfg.attack ?? 0.005}" />
          </label>
          <label class="spd-control-item">
            <span>DECAY <strong id="lblKorgDec">${Math.round((editCfg.decay ?? 0.25) * 1000)} ms</strong></span>
            <input type="range" id="korgDecSlider" min="0.01" max="2.0" step="0.01" value="${editCfg.decay ?? 0.25}" />
          </label>
          <label class="spd-control-item">
            <span>SUSTAIN <strong id="lblKorgSus">${Math.round((editCfg.sustain ?? 0.85) * 100)}%</strong></span>
            <input type="range" id="korgSusSlider" min="0" max="1" step="0.02" value="${editCfg.sustain ?? 0.85}" />
          </label>
          <label class="spd-control-item">
            <span>RELEASE <strong id="lblKorgRel">${Math.round((editCfg.release ?? 0.22) * 1000)} ms</strong></span>
            <input type="range" id="korgRelSlider" min="0.01" max="2.5" step="0.01" value="${editCfg.release ?? 0.22}" />
          </label>
          <label class="spd-control-item">
            <span>FILTER CUT <strong id="lblKorgCut">${Math.round(editCfg.cutoffHz ?? 14000)} Hz</strong></span>
            <input type="range" id="korgCutSlider" min="120" max="20000" step="50" value="${editCfg.cutoffHz ?? 14000}" />
          </label>
          <label class="spd-control-item">
            <span>RESONANCE <strong id="lblKorgRes">${Number(editCfg.resonance ?? 1.2).toFixed(1)}</strong></span>
            <input type="range" id="korgResSlider" min="0.5" max="12" step="0.1" value="${editCfg.resonance ?? 1.2}" />
          </label>
          <label class="spd-control-item">
            <span>PITCH <strong id="lblKorgPitch">${(editCfg.pitchSemis ?? 0) > 0 ? "+" : ""}${editCfg.pitchSemis ?? 0} st</strong></span>
            <input type="range" id="korgPitchSlider" min="-24" max="24" step="1" value="${editCfg.pitchSemis ?? 0}" />
          </label>
          <label class="spd-control-item">
            <span>ROOT KEY <strong id="lblKorgRoot">${editCfg.rootKey ?? 60}</strong></span>
            <input type="number" id="korgRootInput" min="0" max="127" value="${editCfg.rootKey ?? 60}" />
          </label>
          <label class="spd-control-item">
            <span>TRIM IN <strong id="lblKorgTrimS">${Math.round((editCfg.trimStart ?? 0) * 100)}%</strong></span>
            <input type="range" id="korgTrimStartSlider" min="0" max="0.9" step="0.01" value="${editCfg.trimStart ?? 0}" />
          </label>
          <label class="spd-control-item">
            <span>TRIM OUT <strong id="lblKorgTrimE">${Math.round((editCfg.trimEnd ?? 1) * 100)}%</strong></span>
            <input type="range" id="korgTrimEndSlider" min="0.1" max="1" step="0.01" value="${editCfg.trimEnd ?? 1}" />
          </label>
          <label class="spd-control-item">
            <span>PAN <strong id="lblKorgPan">${Number(editCfg.pan ?? 0).toFixed(2)}</strong></span>
            <input type="range" id="korgPanSlider" min="-1" max="1" step="0.05" value="${editCfg.pan ?? 0}" />
          </label>
          <label class="spd-control-item" style="justify-content:center;">
            <span>LOOP SAMPLE</span>
            <input type="checkbox" id="korgLoopToggle" ${editCfg.loopEnabled ? "checked" : ""} />
          </label>
        </div>
      </div>
    `;
  }

  function bindExternalKorgSampleEditorEvents(rerenderCallback) {
    const box = document.getElementById("externalKorgEditorBox");
    if (!box || typeof audio.setSampleEditConfig !== "function") return;

    const editKey = box.dataset.editKey || resolveExternalEditKey(getActiveBank()?.pads?.[targetPadForAssign]);
    const pIdx = Math.max(0, Math.min(3, Number(box.dataset.padIdx || targetPadForAssign || 0)));

    document.getElementById("btnToggleExternalKorgEditor")?.addEventListener("click", () => {
      externalSampleEditorOpen = !externalSampleEditorOpen;
      if (typeof rerenderCallback === "function") rerenderCallback();
    });

    document.getElementById("korgExternalSampleSel")?.addEventListener("change", (e) => {
      const nextKey = String(e.target.value || "");
      selectedExternalEditKey = nextKey;
      const prevMix = getMixSplitConfig(nextKey);
      if (!prevMix.mixSamples?.[0]?.key) {
        setMixSplitConfig(nextKey, {
          mixSamples: [
            { key: nextKey, level: 1.0 },
            prevMix.mixSamples[1],
            prevMix.mixSamples[2]
          ]
        });
      }
      if (typeof rerenderCallback === "function") rerenderCallback();
    });

    const syncMixSplitFromUi = (auditionNote = null) => {
      const m1Key = document.getElementById("korgMixSel1")?.value || editKey;
      const m1Lvl = Number(document.getElementById("korgMixLvl1")?.value ?? 1);
      const m2Key = document.getElementById("korgMixSel2")?.value || "";
      const m2Lvl = Number(document.getElementById("korgMixLvl2")?.value ?? 0.65);
      const m3Key = document.getElementById("korgMixSel3")?.value || "";
      const m3Lvl = Number(document.getElementById("korgMixLvl3")?.value ?? 0.5);

      const splitPoint = Number(document.getElementById("korgSplitPointSel")?.value ?? 54);
      const splitLowerKey = document.getElementById("korgSplitLowerSel")?.value || "gm:33";
      const splitLowerLevel = Number(document.getElementById("korgSplitLowerLvl")?.value ?? 0.9);
      const currentSplitEnabled = getMixSplitConfig(editKey).splitEnabled;

      const updatedMix = setMixSplitConfig(editKey, {
        mixSamples: [
          { key: m1Key, level: m1Lvl },
          { key: m2Key, level: m2Lvl },
          { key: m3Key, level: m3Lvl }
        ],
        splitEnabled: currentSplitEnabled,
        splitPoint,
        splitLowerKey,
        splitLowerLevel
      });

      const setText = (id, txt) => {
        const elTxt = document.getElementById(id);
        if (elTxt) elTxt.textContent = txt;
      };
      setText("lblKorgMixLvl1", `${Math.round((updatedMix.mixSamples[0]?.level ?? 1) * 100)}%`);
      setText("lblKorgMixLvl2", `${Math.round((updatedMix.mixSamples[1]?.level ?? 0.65) * 100)}%`);
      setText("lblKorgMixLvl3", `${Math.round((updatedMix.mixSamples[2]?.level ?? 0.5) * 100)}%`);
      setText("lblKorgSplitLvl", `${Math.round((updatedMix.splitLowerLevel ?? 0.9) * 100)}%`);

      if (typeof audio.setPadLayers === "function") {
        const layers = updatedMix.mixSamples
          .filter((m) => m.key && m.level > 0.005)
          .map((m) => ({ key: m.key, gain: m.level }));
        audio.setPadLayers(pIdx, layers);
      }

      if (auditionNote !== null) {
        if (updatedMix.splitEnabled && auditionNote < updatedMix.splitPoint) {
          playSingleSampleKey(updatedMix.splitLowerKey, auditionNote, 0.45, updatedMix.splitLowerLevel);
        } else {
          playThreeSampleMix(editKey, auditionNote, 0.45, 0.9);
        }
      }
    };

    [
      "korgMixSel1",
      "korgMixLvl1",
      "korgMixSel2",
      "korgMixLvl2",
      "korgMixSel3",
      "korgMixLvl3",
      "korgSplitPointSel",
      "korgSplitLowerSel",
      "korgSplitLowerLvl"
    ].forEach((id) => {
      const ctrl = document.getElementById(id);
      if (!ctrl) return;
      ctrl.addEventListener("input", () => {
        const note = id.includes("SplitLower") || id === "korgSplitPointSel" ? 48 : 60;
        syncMixSplitFromUi(id.startsWith("korgMixLvl") || id.startsWith("korgSplitLowerLvl") ? note : null);
      });
      ctrl.addEventListener("change", () => {
        const note = id.includes("SplitLower") || id === "korgSplitPointSel" ? 48 : 60;
        syncMixSplitFromUi(note);
      });
    });

    document.getElementById("btnKorgSplitToggle")?.addEventListener("click", () => {
      const cur = getMixSplitConfig(editKey);
      setMixSplitConfig(editKey, { splitEnabled: !cur.splitEnabled });
      buildFsb61Keyboard();
      if (typeof rerenderCallback === "function") rerenderCallback();
    });

    const syncKorgValues = (audition = false) => {
      const atk = Number(document.getElementById("korgAtkSlider")?.value ?? 0.005);
      const dec = Number(document.getElementById("korgDecSlider")?.value ?? 0.25);
      const sus = Number(document.getElementById("korgSusSlider")?.value ?? 0.85);
      const rel = Number(document.getElementById("korgRelSlider")?.value ?? 0.22);
      const cut = Number(document.getElementById("korgCutSlider")?.value ?? 14000);
      const res = Number(document.getElementById("korgResSlider")?.value ?? 1.2);
      const pitch = Number(document.getElementById("korgPitchSlider")?.value ?? 0);
      const root = Number(document.getElementById("korgRootInput")?.value ?? 60);
      const trimS = Number(document.getElementById("korgTrimStartSlider")?.value ?? 0);
      const trimE = Number(document.getElementById("korgTrimEndSlider")?.value ?? 1);
      const pan = Number(document.getElementById("korgPanSlider")?.value ?? 0);
      const loopEn = Boolean(document.getElementById("korgLoopToggle")?.checked);

      const updated = audio.setSampleEditConfig(editKey, {
        attack: atk,
        decay: dec,
        sustain: sus,
        release: rel,
        cutoffHz: cut,
        resonance: res,
        pitchSemis: pitch,
        rootKey: root,
        trimStart: trimS,
        trimEnd: trimE,
        pan,
        loopEnabled: loopEn
      });

      const setText = (id, txt) => {
        const elTxt = document.getElementById(id);
        if (elTxt) elTxt.textContent = txt;
      };
      setText("lblKorgAtk", `${Math.round((updated.attack ?? 0.005) * 1000)} ms`);
      setText("lblKorgDec", `${Math.round((updated.decay ?? 0.25) * 1000)} ms`);
      setText("lblKorgSus", `${Math.round((updated.sustain ?? 0.85) * 100)}%`);
      setText("lblKorgRel", `${Math.round((updated.release ?? 0.22) * 1000)} ms`);
      setText("lblKorgCut", `${Math.round(updated.cutoffHz ?? 14000)} Hz`);
      setText("lblKorgRes", Number(updated.resonance ?? 1.2).toFixed(1));
      setText("lblKorgPitch", `${(updated.pitchSemis ?? 0) > 0 ? "+" : ""}${updated.pitchSemis ?? 0} st`);
      setText("lblKorgRoot", String(updated.rootKey ?? 60));
      setText("lblKorgTrimS", `${Math.round((updated.trimStart ?? 0) * 100)}%`);
      setText("lblKorgTrimE", `${Math.round((updated.trimEnd ?? 1) * 100)}%`);
      setText("lblKorgPan", Number(updated.pan ?? 0).toFixed(2));

      saveWorkDraft();

      if (audition) {
        if (typeof audio.ensureContext === "function") audio.ensureContext();
        const playedMix = playThreeSampleMix(editKey, root, 0.45, 0.9);
        if (!playedMix) {
          const wavId = editKey.startsWith("wav:") ? editKey.slice(4) : null;
          const wavEntry = wavId
            ? (audio.channelWavSamples || []).find((w) => w.id === wavId)
            : null;
          if (wavEntry?.buffer && typeof audio.playEditedSampleBuffer === "function") {
            audio.playEditedSampleBuffer(wavEntry.buffer, root, 0.45, 100, updated);
          } else if (editKey.startsWith("gm:")) {
            const prog = Number(editKey.slice(3)) || 0;
            playStyleMelodicNote(root, 0.4, 0.9, prog, 13);
          } else if (typeof audio.playSampleLibraryItem === "function") {
            audio.playSampleLibraryItem(editKey, root, 0.45, 0.9);
          }
        }
      }
    };

    [
      "korgAtkSlider",
      "korgDecSlider",
      "korgSusSlider",
      "korgRelSlider",
      "korgCutSlider",
      "korgResSlider",
      "korgPitchSlider",
      "korgRootInput",
      "korgTrimStartSlider",
      "korgTrimEndSlider",
      "korgPanSlider",
      "korgLoopToggle"
    ].forEach((id) => {
      const elCtrl = document.getElementById(id);
      if (!elCtrl) return;
      elCtrl.addEventListener("input", () => syncKorgValues(id !== "korgTrimStartSlider" && id !== "korgTrimEndSlider"));
      elCtrl.addEventListener("change", () => syncKorgValues(true));
    });

    document.getElementById("btnKorgExternalTest")?.addEventListener("click", () => {
      syncKorgValues(true);
    });

    document.getElementById("btnSaveEditedSampleToBank")?.addEventListener("click", () => {
      const bank = getActiveBank();
      const padCfg = bank?.pads?.[pIdx];
      if (!bank || !padCfg) return;

      const candidate = getExternalSampleCandidates().find((c) => c.editKey === editKey);
      const cfgNow = audio.getSampleEditConfig(editKey);
      const mixSplitNow = getMixSplitConfig(editKey);
      const activeLayersCount = mixSplitNow.mixSamples.filter((m) => m.key && m.level > 0.005).length;

      if (editKey.startsWith("gm:")) {
        const prog = Number(editKey.slice(3)) || 0;
        padCfg.sourceType = "gm";
        padCfg.sampleUid = "";
        padCfg.customSoundProgram = prog;
        padCfg.customSoundName = candidate?.name || formatVoiceLabel(prog, getVoiceMap()[prog]);
        padCfg.customSoundNote = cfgNow.rootKey ?? 60;
        padCfg.customIsDrum = false;
      } else {
        padCfg.sourceType = editKey.startsWith("sf2:") ? "sf2" : "wav";
        padCfg.sampleUid = editKey;
        padCfg.customSoundProgram = null;
        padCfg.customSoundName = candidate?.name || editKey;
        padCfg.customSoundNote = cfgNow.rootKey ?? 60;
        padCfg.customIsDrum = false;
      }

      padCfg.mixSplitKey = editKey;
      saveMemoryBanks();
      saveSampleMixSplitStore();
      saveWorkDraft();
      syncOtsBankUi();
      buildFsb61Keyboard();
      notifyUser(
        `Guardado en ${bank.id} (${padCfg.label}) • ${activeLayersCount} capas${mixSplitNow.splitEnabled ? ` • Split ${midiNoteToName(mixSplitNow.splitPoint)}` : ""}.`
      );
      if (typeof rerenderCallback === "function") rerenderCallback();
    });
  }

  function triggerMemoryPad(padIdx) {
    if (typeof audio.ensureContext === "function") audio.ensureContext();
    const bank = getActiveBank();
    const padCfg = bank?.pads?.[padIdx];
    if (!padCfg) return;

    const chosenStyle = padCfg.styleId || bank.styleId;
    if (chosenStyle) {
      applyLibraryStyle(chosenStyle, padCfg.section || bank.section || "MAIN A");
    }

    const baseNote = (padCfg.customSoundNote || 60) + state.transpose;
    const note = applyMajorToMinorNote(baseNote, baseNote);

    if (forceMinorFromMajor || isRecording) {
      const padNotes = getPadBaseNotes(padCfg).map((n) => n + state.transpose);
      extractNotesToSty(padNotes, currentStep);
    }

    const mixKey =
      padCfg.mixSplitKey ||
      padCfg.sampleUid ||
      (padCfg.customSoundProgram !== null && padCfg.customSoundProgram !== undefined
        ? `gm:${Number(padCfg.customSoundProgram)}`
        : "");
    const mixCfg = mixKey ? getMixSplitConfig(mixKey) : null;
    const activeMixCount = mixCfg ? mixCfg.mixSamples.filter((m) => m.key && m.level > 0.005).length : 0;

    if (activeMixCount > 1 && playThreeSampleMix(mixKey, note, 0.5, 0.92)) {
      document.querySelectorAll(".pad-btn").forEach((btn, i) => {
        btn.classList.toggle("active", i === padIdx);
      });
      refreshPadLedsAndHighlights(padIdx);
      if (activeTab === "main") renderMainTab();
      return;
    }

    if (playPadWithMultiLayers(padIdx, note, 105)) {
      document.querySelectorAll(".pad-btn").forEach((btn, i) => {
        btn.classList.toggle("active", i === padIdx);
      });
      refreshPadLedsAndHighlights(padIdx);
      if (activeTab === "main") renderMainTab();
      return;
    }

    if (padCfg.sampleUid && typeof audio.playSampleLibraryItem === "function") {
      const ok = audio.playSampleLibraryItem(padCfg.sampleUid, note, 0.5, 0.9);
      if (!ok && padCfg.customSoundProgram !== null && padCfg.customSoundProgram !== undefined) {
        playStyleMelodicNote(note, 0.45, 0.88, padCfg.customSoundProgram, 13);
      }
    } else if (audio.padBuffers?.[padIdx] && typeof audio.playSampleLibraryItem === "function") {
      audio.playSampleLibraryItem(`pad:${padIdx}`, note, 0.5, 0.9);
    } else if (padCfg.customSoundProgram !== null && padCfg.customSoundProgram !== undefined) {
      if (padCfg.customIsDrum) play61KeyDrumNote(padCfg.customSoundNote || 48, 0.9, currentStep, 10);
      else playStyleMelodicNote(note, 0.45, 0.88, padCfg.customSoundProgram, 13);
    }

    document.querySelectorAll(".pad-btn").forEach((btn, i) => {
      btn.classList.toggle("active", i === padIdx);
    });
    refreshPadLedsAndHighlights(padIdx);
    if (activeTab === "main") renderMainTab();
  }

  function applyPadConfigToVoice(padCfg) {
    if (!padCfg) return false;

    if (padCfg.sampleUid) {
      if (padCfg.sampleUid.startsWith("sf2:") && Array.isArray(audio.sf2Banks)) {
        const parts = padCfg.sampleUid.split(":");
        const bankId = parts[1];
        const pIdx = Number(parts[2]);
        const bank = audio.sf2Banks.find((b) => b.id === bankId);
        if (bank && typeof audio.activateSf2Bank === "function") {
          audio.sf2Banks = [bank, ...audio.sf2Banks.filter((b) => b.id !== bankId)];
          audio.activateSf2Bank(bank.id, true);
          if (audio.sf2Assignments) audio.sf2Assignments.r1 = pIdx;
        }
      } else {
        audio.sf2Enabled = false;
        if (audio.sf2Assignments) audio.sf2Assignments.r1 = -1;
      }

      state.parts.r1.on = true;
      document.getElementById("btnPartR1")?.classList.add("active");
      if (typeof sty.assignOts === "function") sty.assignOts(state.activeOts, { ...padCfg, silent: true });
      return true;
    }

    const padSlotMatch = padCfg.sampleUid?.startsWith("pad:")
      ? Number(padCfg.sampleUid.split(":")[1])
      : -1;
    if (padSlotMatch >= 0 && audio.padBuffers?.[padSlotMatch]) {
      audio.sf2Enabled = false;
      if (audio.sf2Assignments) audio.sf2Assignments.r1 = -1;
      state.parts.r1.on = true;
      document.getElementById("btnPartR1")?.classList.add("active");
      if (typeof sty.assignOts === "function") sty.assignOts(state.activeOts, { ...padCfg, silent: true });
      return true;
    }

    if (padCfg.customSoundProgram !== null && padCfg.customSoundProgram !== undefined) {
      const prog = Number(padCfg.customSoundProgram);
      if (typeof audio.selectGmXgProgram === "function") audio.selectGmXgProgram(prog, "r1");
      state.parts.r1.program = prog;
      state.parts.r1.on = true;
      document.getElementById("btnPartR1")?.classList.add("active");
      if (typeof sty.assignOts === "function") sty.assignOts(state.activeOts, { ...padCfg, silent: true });
      return true;
    }

    return false;
  }

  function applyOts(index) {
    const bank = getActiveBank();
    const padCfg = bank?.pads?.[index];
    state.activeOts = index;

    const hasAssignedPad = applyPadConfigToVoice(padCfg);

    if (!hasAssignedPad) {
      const preset = state.otsPresets[index];
      if (!preset) return;
      audio.sf2Enabled = false;
      if (audio.sf2Assignments) {
        audio.sf2Assignments.r1 = -1;
        audio.sf2Assignments.r2 = -1;
      }
      state.parts.r1.program = preset.r1;
      state.parts.r1.on = true;
      state.parts.r2.program = preset.r2;
      state.parts.r2.on = preset.r2On;
      document.getElementById("btnPartR1")?.classList.toggle("active", state.parts.r1.on);
      document.getElementById("btnPartR2")?.classList.toggle("active", state.parts.r2.on);
      if (typeof sty.assignOts === "function") sty.assignOts(index, { ...preset, silent: true });
    }

    syncOtsBankUi();
    refreshPadLedsAndHighlights(index);
    buildFsb61Keyboard();
    if (activeTab === "main") renderMainTab();
  }

  function getChordFromC1ToF2(midiNote) {
    const chordByNote = {
      24: "C", 25: "Db", 26: "D", 27: "Eb", 28: "E", 29: "F",
      30: "F#", 31: "G", 32: "Ab", 33: "Am", 34: "Bb", 35: "Bdim",
      36: "C", 37: "Db", 38: "Dm", 39: "Eb", 40: "Em", 41: "F"
    };
    if (chordByNote[midiNote]) return chordByNote[midiNote];
    const pitchClassNames = ["C", "Db", "D", "Eb", "E", "F", "F#", "G", "Ab", "Am", "Bb", "Bdim"];
    return pitchClassNames[((midiNote % 12) + 12) % 12] || "C";
  }

  function resolveIncomingMidiNote(midiChannel, rawNote) {
    const ch = Number(midiChannel);
    const note = Number(rawNote);
    const mappedList = typeof sty.getMappedNotesForChannel === "function"
      ? sty.getMappedNotesForChannel(ch)
      : [];
    const exactMatch = mappedList.find((item) => Number(item.note) === note);
    if (exactMatch && typeof exactMatch.mappedNote === "number") {
      return exactMatch.mappedNote;
    }
    const chOctOffset = (sty.midiChannelOctaves?.[ch] || 0) * 12;
    const globalOctOffset = sty.midiOctaveShift || 0;
    return Math.max(0, Math.min(127, note + chOctOffset + globalOctOffset));
  }

  function playLeadOrLeftNote(midiNote, velocity = 0.85, midiChannel = null, voiceId = null) {
    if (typeof audio.ensureContext === "function") audio.ensureContext();
    const isExternalMidi = midiChannel !== null && midiChannel !== undefined;
    const baseResolved = isExternalMidi
      ? resolveIncomingMidiNote(midiChannel, midiNote)
      : midiNote + (sty.midiOctaveShift || 0);
    const rawFinalNote = Math.max(0, Math.min(127, baseResolved + state.transpose + state.pitchBendSemis));
    const finalNote = applyMajorToMinorNote(rawFinalNote);

    if (midiChannel === 9 || midiChannel === 10 || (!isExternalMidi && isDrumKeyboardActive())) {
      const drumCh = midiChannel === 9 || midiChannel === 10 ? midiChannel : creatorChannel;
      play61KeyDrumNote(finalNote, velocity, currentStep, drumCh);
      return;
    }

    if (isExternalMidi && midiChannel >= 11 && midiChannel <= 16) {
      const prog = (sty.channelPrograms && sty.channelPrograms[midiChannel]) ?? state.parts.r1.program ?? 0;
      playStyleMelodicNote(finalNote, 0.45, velocity, prog, midiChannel, voiceId);
      return;
    }

    const { editKey, cfg: splitCfg } = getActiveSplitConfig();
    if (splitCfg.splitEnabled) {
      if (finalNote < splitCfg.splitPoint) {
        playSingleSampleKey(
          splitCfg.splitLowerKey || "gm:33",
          finalNote,
          0.45,
          velocity * (splitCfg.splitLowerLevel ?? 0.9),
          voiceId ? `${voiceId}:low` : null
        );
      } else {
        const playedMix = playThreeSampleMix(editKey, finalNote, 0.45, velocity, voiceId);
        if (!playedMix && state.parts.r1.on && typeof audio.playNote === "function") {
          audio.playNote(finalNote, 0.45, velocity * 0.85, state.parts.r1.program, "r1", voiceId);
        }
      }
      return;
    }

    if (midiNote >= 24 && midiNote <= 41) {
      setChord(getChordFromC1ToF2(midiNote));
      if (state.syncStart && !isPlaying && state.acmp) startPlayback();
      if (state.parts.left.on && typeof audio.playNote === "function") {
        audio.playNote(finalNote, state.leftHold ? 0.9 : 0.4, velocity * 0.8, state.parts.left.program, "left", voiceId);
      }
      return;
    }

    if (state.parts.r1.on && typeof audio.playNote === "function") {
      audio.playNote(finalNote, 0.45, velocity * 0.85, state.parts.r1.program, "r1", voiceId ? `${voiceId}:r1` : null);
    }
    if (state.parts.r2.on && typeof audio.playNote === "function") {
      audio.playNote(finalNote, 0.48, velocity * 0.6, state.parts.r2.program, "r2", voiceId ? `${voiceId}:r2` : null);
    }
    if (state.harmony && typeof audio.playNote === "function") {
      audio.playNote(finalNote - 5, 0.4, velocity * 0.5, state.parts.r1.program, "r1", voiceId ? `${voiceId}:harm` : null);
    }
  }

  function releaseLeadOrLeftNote(midiNote, midiChannel = null, voiceId = null) {
    if (typeof audio.releaseVoice !== "function") return;
    if (voiceId) {
      audio.releaseVoice(`${voiceId}:r1`, 0.14);
      audio.releaseVoice(`${voiceId}:r2`, 0.14);
      audio.releaseVoice(`${voiceId}:harm`, 0.14);
      audio.releaseVoice(`${voiceId}:low`, 0.14);
      audio.releaseVoice(`${voiceId}:m0`, 0.14);
      audio.releaseVoice(`${voiceId}:m1`, 0.14);
      audio.releaseVoice(`${voiceId}:m2`, 0.14);
      audio.releaseVoice(voiceId, 0.14);
    }
    const ch = midiChannel || (isDrumKeyboardActive() ? creatorChannel : 1);
    const resolved = resolveIncomingMidiNote(ch, midiNote);
    audio.releaseVoice(`${ch}:${resolved}`, 0.14);
  }

  function buildVoiceOptions(selectedProg) {
    const voices = getVoiceMap();
    return Object.entries(voices)
      .map(
        ([prog, entry]) =>
          `<option value="${prog}" ${Number(prog) === Number(selectedProg) ? "selected" : ""}>${formatVoiceLabel(prog, entry)}</option>`
      )
      .join("");
  }

  function buildSf2PresetOptions(selectedIdx) {
    const presets = Array.isArray(audio.sf2Presets) ? audio.sf2Presets : [];
    const base = `<option value="-1" ${selectedIdx < 0 ? "selected" : ""}>Internal GM/XG Engine</option>`;
    const list = presets
      .map(
        (p, idx) =>
          `<option value="${idx}" ${idx === selectedIdx ? "selected" : ""}>[SF2] ${p.name}</option>`
      )
      .join("");
    return base + list;
  }

  function renderMainTab() {
    syncOtsBankUi();
    const bank = getActiveBank();
    const sf2Presets = Array.isArray(audio.sf2Presets) ? audio.sf2Presets : [];
    const sampleLibrary = Array.isArray(audio.sampleLibrary) ? audio.sampleLibrary : [];
    const hasSf2 = sf2Presets.length > 0;
    const editingPad = bank.pads[targetPadForAssign] || bank.pads[0];
    const allStyles = getAllAvailableStyles();
    const voices = getVoiceMap();

    const bankButtons = state.memoryBanks
      .map(
        (b, idx) =>
          `<button type="button" class="hw-btn small ${
            idx === state.activeMemoryBank ? "led-amber active" : ""
          }" data-mem-bank="${idx}">${b.id}</button>`
      )
      .join("");

    const styleSelectOptions =
      `<option value="">-- Sin style --</option>` +
      allStyles
        .map(
          (st) =>
            `<option value="${st.id}" ${st.id === bank.styleId ? "selected" : ""}>[${st.folder || st.category || "Style"}] ${st.name} (${st.bpm})</option>`
        )
        .join("");

    const padSlotsHtml = bank.pads
      .map((p, idx) => {
        const sName = getSampleNameByUid(p.sampleUid, p);
        const hasSound = padHasAssignedSound(p, idx);
        const tag = p.sampleUid?.startsWith("sf2:")
          ? "SF2"
          : p.sampleUid?.startsWith("pad:")
          ? "WAV"
          : "GM/XG";
        const isEditing = padQuickAssignOpen && targetPadForAssign === idx;
        return `
          <div class="tft-pad-card ${hasSound ? "has-sound" : ""} ${isEditing ? "is-editing" : ""}">
            <button type="button" class="tft-pad-info" data-open-pad-samples="${idx}">
              <span class="pad-led-dot"></span>
              <span class="tft-pad-text">
                <div class="tft-pad-title">${p.label} <span class="tft-tag">[${tag}]</span></div>
                <div class="tft-pad-sub">${sName}</div>
              </span>
            </button>
            <div class="tft-pad-actions">
              <button type="button" class="hw-btn small" data-open-pad-samples="${idx}">SMP</button>
              <button type="button" class="hw-btn small led-red active" data-lcd-pad="${idx}">▶</button>
            </div>
          </div>
        `;
      })
      .join("");

    const sampleChoicesHtml = [
      `<optgroup label="GM / XG / XP-10 / N364">`,
      ...Object.entries(voices).map(
        ([prog, entry]) => `<option value="gm:${prog}">${formatVoiceLabel(prog, entry)}</option>`
      ),
      `</optgroup>`,
      ...(sampleLibrary.length > 0
        ? [
            `<optgroup label="SF2 / WAV Cargados">`,
            ...sampleLibrary.map(
              (item) => `<option value="lib:${item.uid}">${item.name}</option>`
            ),
            `</optgroup>`
          ]
        : [])
    ].join("");

    const quickAssignBox = padQuickAssignOpen
      ? `
        <div class="tft-quick-box">
          <div class="tft-quick-head">
            <span>ASIGNAR → ${bank.id} / ${editingPad.label} (SILENCIOSO)</span>
            <button type="button" id="btnClosePadQuick" class="hw-btn small">✕</button>
          </div>
          <div class="tft-quick-row">
            <select id="quickPadSampleSel" class="tft-select">
              <option value="">Selecciona sample...</option>
              ${sampleChoicesHtml}
            </select>
            <label class="file-chip">SF2<input type="file" id="quickSf2File" accept=".sf2" /></label>
            <label class="file-chip">WAV<input type="file" id="quickWavFile" accept=".wav,audio/wav,audio/x-wav,audio/*" /></label>
          </div>
        </div>
      `
      : "";

    const r1Name =
      audio.sf2Enabled && hasSf2 && audio.sf2Assignments?.r1 >= 0 && sf2Presets[audio.sf2Assignments.r1]
        ? `[SF2] ${sf2Presets[audio.sf2Assignments.r1].name}`
        : formatVoiceLabel(state.parts.r1.program, voices[state.parts.r1.program]);

    const activeOtsPad = bank.pads[state.activeOts];
    const activeOtsLabel = activeOtsPad
      ? `OTS ${state.activeOts + 1} ← ${activeOtsPad.label}: ${getSampleNameByUid(activeOtsPad.sampleUid, activeOtsPad)}`
      : state.otsPresets[state.activeOts].label;

    el.tabContent.innerHTML = `
      <div class="tft-scroll-col">
        <div class="tft-bank-bar">
          <div class="tft-bank-pills">
            <span class="tft-bank-label">${bank.id}: ${bank.name}</span>
            ${bankButtons}
          </div>
          <div class="tft-bank-actions">
            <button type="button" id="btnTogglePadAssignMode" class="hw-btn small ${padAssignMode ? "led-blue active" : ""}">✎ EDIT</button>
            <button type="button" id="btnSaveMemBank" class="hw-btn small led-amber active">💾</button>
          </div>
        </div>

        <div class="tft-style-row">
          <span class="tft-row-label">STYLE ${bank.id}:</span>
          <select id="bankStyleSelect" class="tft-select">${styleSelectOptions}</select>
          <button type="button" id="btnApplyBankStyleNow" class="hw-btn small">▶ USAR</button>
          <label class="file-chip">.STY<input type="file" id="mainTabStyFile" accept="*/*" /></label>
        </div>

        ${quickAssignBox}

        <div class="tft-pads-grid">${padSlotsHtml}</div>

        ${buildExternalKorgSampleEditorHTML(targetPadForAssign)}

        <div class="sx-home-grid">
          <div class="sx-tile">
            <div class="sx-tile-header"><span>R1 / VOICE</span><span class="tft-ellipsis">${activeOtsLabel}</span></div>
            <div class="voice-slot">
              <span class="tft-ellipsis"><strong>R1:</strong> ${r1Name}</span>
              ${
                hasSf2
                  ? `<select id="selSf2R1" class="tft-select-sm">${buildSf2PresetOptions(audio.sf2Enabled ? (audio.sf2Assignments?.r1 ?? -1) : -1)}</select>`
                  : `<select id="selVoiceR1" class="tft-select-sm">${buildVoiceOptions(state.parts.r1.program)}</select>`
              }
            </div>
            <div class="sx-tile-sub tft-ellipsis">Style Bank: <strong>${getStyleNameById(bank.styleId)}</strong></div>
          </div>

          <div class="sx-tile">
            <div class="sx-tile-header"><span>AUDIO SONG</span><span>WAV / MP3</span></div>
            <div class="sx-tile-title tft-ellipsis">${audio.songBuffer ? audio.songBuffer.name : "Sin canción cargada"}</div>
            <div class="tft-btn-row">
              <button type="button" id="btnPlaySong" class="hw-btn small">▶ PLAY</button>
              <button type="button" id="btnLoopSong" class="hw-btn small">🔁 LOOP</button>
              <button type="button" id="btnStopSong" class="hw-btn small">⏹ STOP</button>
            </div>
          </div>
        </div>
      </div>
    `;

    refreshPadLedsAndHighlights(null);
    bindExternalKorgSampleEditorEvents(() => renderMainTab());

    document.getElementById("mainTabStyFile")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file) return;
      await handleImportedStyFile(file);
      notifyUser(`Style cargado: ${sty.styleName}`);
      renderMainTab();
    });

    document.querySelectorAll("[data-mem-bank]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeMemoryBank = Number(btn.dataset.memBank);
        const b = getActiveBank();
        if (b.styleId) applyLibraryStyle(b.styleId, b.section || "MAIN A");
        syncOtsBankUi();
        buildFsb61Keyboard();
        renderMainTab();
      });
    });

    document.getElementById("bankStyleSelect")?.addEventListener("change", (e) => {
      const b = getActiveBank();
      b.styleId = e.target.value;
      saveMemoryBanks();
      renderMainTab();
    });

    document.getElementById("btnApplyBankStyleNow")?.addEventListener("click", () => {
      const b = getActiveBank();
      if (b.styleId) applyLibraryStyle(b.styleId, b.section || "MAIN A");
    });

    document.getElementById("btnTogglePadAssignMode")?.addEventListener("click", () => {
      padAssignMode = !padAssignMode;
      externalSampleEditorOpen = true;
      renderMainTab();
    });

    document.getElementById("btnSaveMemBank")?.addEventListener("click", () => {
      const bankObj = getActiveBank();
      const customName = prompt(`Nombre para ${bankObj.id} (1–15):`, bankObj.name);
      if (customName && customName.trim()) {
        bankObj.name = customName.trim().toUpperCase().slice(0, 18);
      }
      saveMemoryBanks();
      saveWorkDraft();
      syncOtsBankUi();
      notifyUser(`Banco ${bankObj.id} guardado.`);
      renderMainTab();
    });

    document.querySelectorAll("[data-open-pad-samples]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openPadSampleSelector(Number(btn.dataset.openPadSamples));
      });
    });

    document.querySelectorAll("[data-lcd-pad]").forEach((btn) => {
      btn.addEventListener("click", () => triggerMemoryPad(Number(btn.dataset.lcdPad)));
    });

    document.getElementById("btnClosePadQuick")?.addEventListener("click", () => {
      padQuickAssignOpen = false;
      renderMainTab();
    });

    document.getElementById("quickPadSampleSel")?.addEventListener("change", (e) => {
      const val = e.target.value;
      const b = getActiveBank();
      const padCfg = b.pads[targetPadForAssign];
      if (!val || !padCfg) return;

      if (val.startsWith("gm:")) {
        const prog = Number(val.slice(3));
        padCfg.sourceType = "gm";
        padCfg.sampleUid = "";
        padCfg.customSoundProgram = prog;
        padCfg.customSoundName = formatVoiceLabel(prog, voices[prog]);
        padCfg.customSoundNote = prog >= 32 && prog <= 39 ? 36 : 60;
        padCfg.customIsDrum = false;
        selectedExternalEditKey = `gm:${prog}`;
      } else if (val.startsWith("lib:")) {
        const uid = val.slice(4);
        const item = sampleLibrary.find((s) => s.uid === uid);
        padCfg.sourceType = uid.startsWith("sf2:") ? "sf2" : "wav";
        padCfg.sampleUid = uid;
        padCfg.customSoundProgram = null;
        padCfg.customSoundName = item ? item.name : "Sample";
        padCfg.customSoundNote = 60;
        padCfg.customIsDrum = false;
        selectedExternalEditKey = uid;
      }
      saveMemoryBanks();
      saveWorkDraft();
      syncOtsBankUi();
      renderMainTab();
    });

    document.getElementById("quickSf2File")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file || typeof audio.loadSf2File !== "function") return;
      try {
        const bank = await audio.loadSf2File(file);
        assignSf2PresetToOtsAndSave(
          state.activeOts,
          bank.id,
          0,
          bank.presets?.[0]?.name || ""
        );
        const lib = Array.isArray(audio.sampleLibrary) ? audio.sampleLibrary : [];
        const firstSf2 = lib.find((s) => s.kind === "sf2_preset");
        const b = getActiveBank();
        const padCfg = b.pads[targetPadForAssign];
        if (firstSf2 && padCfg) {
          padCfg.sourceType = "sf2";
          padCfg.sampleUid = firstSf2.uid;
          padCfg.customSoundProgram = null;
          padCfg.customSoundName = `[SF2] ${firstSf2.name}`;
          padCfg.customSoundNote = 60;
          padCfg.customIsDrum = false;
          selectedExternalEditKey = firstSf2.uid;
          saveMemoryBanks();
          syncOtsBankUi();
        }
        buildFsb61Keyboard();
        notifyUser(`SF2 cargado: ${bank.name}`);
        renderMainTab();
      } catch (err) {
        notifyUser(err.message);
      }
    });

    document.getElementById("quickWavFile")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file || typeof audio.loadAudioFile !== "function") return;
      try {
        const b = getActiveBank();
        const slotIdx = findNextFreePadSlot(b, targetPadForAssign);
        targetPadForAssign = slotIdx;
        const res = await audio.loadAudioFile(file, "pad", slotIdx);
        const padCfg = b.pads[slotIdx];
        if (padCfg) {
          padCfg.sourceType = "wav";
          padCfg.sampleUid = `pad:${slotIdx}`;
          padCfg.customSoundName = `[WAV] ${res.name}`;
          selectedExternalEditKey = `pad:${slotIdx}`;
          saveMemoryBanks();
          saveWorkDraft();
          syncOtsBankUi();
        }
        targetPadForAssign = findNextFreePadSlot(b, (slotIdx + 1) % b.pads.length);
        notifyUser(`WAV asignado a PAD ${slotIdx + 1}`);
        renderMainTab();
      } catch (err) {
        notifyUser("No se pudo cargar el WAV: " + err.message);
      }
    });

    document.getElementById("selSf2R1")?.addEventListener("change", (e) => {
      const val = Number(e.target.value);
      if (audio.sf2Assignments) audio.sf2Assignments.r1 = val;
      audio.sf2Enabled = val >= 0;
      if (val >= 0 && audio.activeSf2BankId) {
        const presetName = audio.sf2Presets?.[val]?.name || "";
        assignSf2PresetToOtsAndSave(state.activeOts, audio.activeSf2BankId, val, presetName);
      }
      buildFsb61Keyboard();
      renderMainTab();
    });

    document.getElementById("selVoiceR1")?.addEventListener("change", (e) => {
      const prog = Number(e.target.value);
      if (typeof audio.selectGmXgProgram === "function") audio.selectGmXgProgram(prog, "r1");
      state.parts.r1.program = prog;
      buildFsb61Keyboard();
      renderMainTab();
    });

    document.getElementById("btnPlaySong")?.addEventListener("click", () => {
      if (typeof audio.playSong !== "function" || !audio.playSong(false)) {
        notifyUser("Carga un .WAV o .MP3 en FILES.");
      }
    });
    document.getElementById("btnLoopSong")?.addEventListener("click", () => {
      if (typeof audio.playSong !== "function" || !audio.playSong(true)) {
        notifyUser("Carga un .WAV o .MP3 en FILES.");
      }
    });
    document.getElementById("btnStopSong")?.addEventListener("click", () => {
      if (typeof audio.stopSong === "function") audio.stopSong();
    });
  }

  function renderSoundsTab() {
    syncOtsBankUi();
    const folders = window.SoundLibrary
      ? window.SoundLibrary.getSoundFolders()
      : [{ id: "roland_xp10", label: "XP-10 / N364" }, { id: "gm_xg", label: "GM / XG" }];
    const items = window.SoundLibrary
      ? window.SoundLibrary.getSoundsInFolder(activeSoundFolder, soundSearchQuery)
      : Object.entries(getVoiceMap()).map(([prog, entry], idx) => ({
          code: String(idx + 1).padStart(3, "0"),
          name: formatVoiceLabel(prog, entry),
          subLabel: "GM/XG Voice",
          program: Number(prog),
          previewNote: 60,
          isDrum: false
        }));
    const bank = getActiveBank();
    const activePad = bank.pads[targetPadForAssign] || bank.pads[0];
    const sampleLibrary = Array.isArray(audio.sampleLibrary) ? audio.sampleLibrary : [];

    const sf2SampleItems = sampleLibrary.filter((s) => s.kind === "sf2_preset");
    const sf2Options = sf2SampleItems
      .map((item) => `<option value="${item.uid}">${item.name}</option>`)
      .join("");

    const bankSelectOptions = state.memoryBanks
      .map(
        (b, idx) =>
          `<option value="${idx}" ${idx === state.activeMemoryBank ? "selected" : ""}>${b.id}: ${b.name}</option>`
      )
      .join("");

    const padPills = bank.pads
      .map((p, idx) => {
        const hasSound = padHasAssignedSound(p, idx);
        const isSelected = idx === targetPadForAssign;
        return `
          <button type="button" class="hw-btn small pad-slot-led ${hasSound ? "has-sound" : ""} ${
            isSelected ? "led-blue active" : ""
          }" data-snd-pad-slot="${idx}">
            <span class="pad-led-dot"></span>
            <span>${p.label}</span>
          </button>`;
      })
      .join("");

    el.tabContent.innerHTML = `
      <div class="tft-fixed-col">
        <div class="sx-tile-header">
          <span class="tft-ellipsis">PAD &amp; VOICE — ${bank.id}</span>
          <div class="tft-inline-group">
            <select id="sndBankSelect" class="tft-select-sm">${bankSelectOptions}</select>
            <button type="button" id="btnSaveSoundsBank" class="hw-btn small led-amber active">💾</button>
          </div>
        </div>

        <div class="tft-pad-bar">
          <div class="tft-btn-row">${padPills}</div>
          <div class="tft-pad-current tft-ellipsis">${activePad.label}: ${getSampleNameByUid(activePad.sampleUid, activePad)}</div>
        </div>

        <div class="tft-load-bar">
          <label class="file-chip">SF2<input type="file" id="soundsTabSf2" accept=".sf2" /></label>
          <label class="file-chip">WAV<input type="file" id="soundsTabWav" accept=".wav,audio/wav,audio/x-wav,audio/*" /></label>
          <label class="file-chip">.STY<input type="file" id="soundsTabSty" accept="*/*" /></label>
          ${
            sf2Options
              ? `<select id="soundsTabSf2Preset" class="tft-select-sm">
                  <option value="">Preset .SF2...</option>
                  ${sf2Options}
                </select>
                <button type="button" id="btnAssignSf2ToPad" class="hw-btn small led-blue active">→${activePad.label}</button>`
              : ""
          }
        </div>

        <div class="tft-scroll-col">
          ${buildExternalKorgSampleEditorHTML(targetPadForAssign)}

          <div class="tft-sounds-split">
            <div class="tft-folder-col">
              ${folders
                .map(
                  (f) => `
                  <button type="button" class="hw-btn small tft-folder-btn ${
                    f.id === activeSoundFolder ? "led-blue active" : ""
                  }" data-snd-folder="${f.id}">
                    ${f.label}
                  </button>`
                )
                .join("")}
            </div>

            <div class="tft-sound-list-col">
              <input id="soundFilterInput" type="text" class="tft-search-input" value="${soundSearchQuery}" placeholder="Buscar sonido..." />

              <div class="tft-sound-list">
                ${items
                  .map(
                    (snd) => `
                    <div class="tft-sound-row">
                      <div class="tft-sound-meta">
                        <div class="tft-sound-name tft-ellipsis">
                          <span class="tft-code">${snd.code}</span> ${snd.name}
                        </div>
                        <div class="tft-sound-sub tft-ellipsis">${snd.subLabel}</div>
                      </div>
                      <div class="tft-sound-actions">
                        <button type="button" class="hw-btn small" data-preview-prog="${snd.program}" data-preview-note="${snd.previewNote}" data-preview-drum="${snd.isDrum ? 1 : 0}">▶</button>
                        <button type="button" class="hw-btn small led-amber active" data-use-r1="${snd.program}">R1</button>
                        <button type="button" class="hw-btn small" data-use-left="${snd.program}">L</button>
                        <button type="button" class="hw-btn small led-blue active" data-assign-pad="${snd.program}" data-assign-name="${snd.name}" data-assign-note="${snd.previewNote}" data-assign-drum="${snd.isDrum ? 1 : 0}">→${activePad.label}</button>
                      </div>
                    </div>`
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    refreshPadLedsAndHighlights(null);
    bindExternalKorgSampleEditorEvents(() => renderSoundsTab());

    document.getElementById("soundsTabSty")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file) return;
      await handleImportedStyFile(file);
      notifyUser(`Style cargado: ${sty.styleName}`);
      renderSoundsTab();
    });

    document.getElementById("sndBankSelect")?.addEventListener("change", (e) => {
      state.activeMemoryBank = Number(e.target.value);
      syncOtsBankUi();
      renderSoundsTab();
    });

    document.querySelectorAll("[data-snd-pad-slot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        targetPadForAssign = Number(btn.dataset.sndPadSlot);
        renderSoundsTab();
      });
    });

    document.getElementById("btnSaveSoundsBank")?.addEventListener("click", () => {
      const bankObj = getActiveBank();
      const customName = prompt(`Guardar ${bankObj.id} con nombre:`, bankObj.name);
      if (customName && customName.trim()) {
        bankObj.name = customName.trim().toUpperCase().slice(0, 18);
      }
      saveMemoryBanks();
      saveWorkDraft();
      syncOtsBankUi();
      notifyUser(`Banco ${bankObj.id} guardado.`);
      renderSoundsTab();
    });

    document.getElementById("soundsTabSf2")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file || typeof audio.loadSf2File !== "function") return;
      try {
        const bank = await audio.loadSf2File(file);
        assignSf2PresetToOtsAndSave(
          state.activeOts,
          bank.id,
          0,
          bank.presets?.[0]?.name || ""
        );
        buildFsb61Keyboard();
        notifyUser(`SF2 cargado: ${bank.name}`);
        renderSoundsTab();
      } catch (err) {
        notifyUser(err.message);
      }
    });

    document.getElementById("soundsTabWav")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file || typeof audio.loadAudioFile !== "function") return;
      try {
        const b = getActiveBank();
        const slotIdx = findNextFreePadSlot(b, targetPadForAssign);
        targetPadForAssign = slotIdx;
        const res = await audio.loadAudioFile(file, "pad", slotIdx);
        if (b.pads[slotIdx]) {
          b.pads[slotIdx].sourceType = "wav";
          b.pads[slotIdx].sampleUid = `pad:${slotIdx}`;
          b.pads[slotIdx].customSoundName = `[WAV] ${res.name}`;
          selectedExternalEditKey = `pad:${slotIdx}`;
          saveMemoryBanks();
          saveWorkDraft();
          syncOtsBankUi();
        }
        targetPadForAssign = findNextFreePadSlot(b, (slotIdx + 1) % b.pads.length);
        notifyUser(`WAV asignado a PAD ${slotIdx + 1}`);
        renderSoundsTab();
      } catch (err) {
        notifyUser("No se pudo cargar el WAV: " + err.message);
      }
    });

    document.getElementById("soundsTabSf2Preset")?.addEventListener("change", (e) => {
      const uid = e.target.value;
      if (uid) selectedExternalEditKey = uid;
      if (uid && typeof audio.playSampleLibraryItem === "function") {
        if (typeof audio.ensureContext === "function") audio.ensureContext();
        audio.playSampleLibraryItem(uid, 60, 0.5, 0.95);
      }
    });

    document.getElementById("btnAssignSf2ToPad")?.addEventListener("click", () => {
      const sel = document.getElementById("soundsTabSf2Preset");
      const uid = sel?.value;
      if (!uid) {
        notifyUser("Selecciona primero un preset .SF2 de la lista.");
        return;
      }
      const item = sampleLibrary.find((s) => s.uid === uid);
      const b = getActiveBank();
      if (b.pads[targetPadForAssign]) {
        b.pads[targetPadForAssign].sourceType = "sf2";
        b.pads[targetPadForAssign].sampleUid = uid;
        b.pads[targetPadForAssign].customSoundProgram = null;
        b.pads[targetPadForAssign].customSoundName = item ? `[SF2] ${item.name}` : "Preset SF2";
        b.pads[targetPadForAssign].customSoundNote = 60;
        b.pads[targetPadForAssign].customIsDrum = false;
        selectedExternalEditKey = uid;
        saveMemoryBanks();
        saveWorkDraft();
        syncOtsBankUi();
        notifyUser(`Preset asignado a ${b.pads[targetPadForAssign].label}`);
        renderSoundsTab();
      }
    });

    document.querySelectorAll("[data-snd-folder]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSoundFolder = btn.dataset.sndFolder;
        renderSoundsTab();
      });
    });

    document.getElementById("soundFilterInput")?.addEventListener("input", (e) => {
      soundSearchQuery = e.target.value;
      const selStart = e.target.selectionStart;
      renderSoundsTab();
      const nextInput = document.getElementById("soundFilterInput");
      if (nextInput) {
        nextInput.focus();
        if (typeof selStart === "number") nextInput.setSelectionRange(selStart, selStart);
      }
    });

    document.querySelectorAll("[data-preview-prog]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (typeof audio.ensureContext === "function") audio.ensureContext();
        const prog = Number(btn.dataset.previewProg);
        const note = Number(btn.dataset.previewNote) || 60;
        const isDrum = btn.dataset.previewDrum === "1";
        if (isDrum) {
          play61KeyDrumNote(note, 0.92, currentStep, 10);
        } else if (typeof audio.playSynthInstrument === "function") {
          audio.playSynthInstrument(prog, note, 0.45, 110, "lead", 1, null);
        } else {
          playStyleMelodicNote(note, 0.45, 0.92, prog, 13);
        }
      });
    });

    document.querySelectorAll("[data-use-r1]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const prog = Number(btn.dataset.useR1);
        audio.sf2Enabled = false;
        if (audio.sf2Assignments) audio.sf2Assignments.r1 = -1;
        if (typeof audio.selectGmXgProgram === "function") audio.selectGmXgProgram(prog, "r1");
        state.parts.r1.program = prog;
        state.parts.r1.on = true;
        document.getElementById("btnPartR1")?.classList.add("active");
        buildFsb61Keyboard();
        if (typeof audio.playSynthInstrument === "function") {
          audio.playSynthInstrument(prog, 60, 0.4, 105, "lead", 1, null);
        }
      });
    });

    document.querySelectorAll("[data-use-left]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const prog = Number(btn.dataset.useLeft);
        if (typeof audio.selectGmXgProgram === "function") audio.selectGmXgProgram(prog, "left");
        state.parts.left.program = prog;
        state.parts.left.on = true;
        document.getElementById("btnPartLeft")?.classList.add("active");
        buildFsb61Keyboard();
        if (typeof audio.playSynthInstrument === "function") {
          audio.playSynthInstrument(prog, 48, 0.4, 100, "accompaniment", 3, null);
        }
      });
    });

    document.querySelectorAll("[data-assign-pad]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const prog = Number(btn.dataset.assignPad);
        const labelName = btn.dataset.assignName;
        const note = Number(btn.dataset.assignNote) || 60;
        const isDrum = btn.dataset.assignDrum === "1";
        const b = getActiveBank();
        if (b.pads[targetPadForAssign]) {
          b.pads[targetPadForAssign].sourceType = "gm";
          b.pads[targetPadForAssign].sampleUid = "";
          b.pads[targetPadForAssign].customSoundProgram = prog;
          b.pads[targetPadForAssign].customSoundName = labelName;
          b.pads[targetPadForAssign].customSoundNote = note;
          b.pads[targetPadForAssign].customIsDrum = isDrum;
          selectedExternalEditKey = `gm:${prog}`;
          saveMemoryBanks();
          saveWorkDraft();
          syncOtsBankUi();
          renderSoundsTab();
        }
      });
    });
  }

  function renderMixerTab() {
    syncOtsBankUi();
    const labels = {
      9: "BAT 2", 10: "BAT 1", 11: "BASS", 12: "GUITAR",
      13: "KEYS", 14: "STRINGS", 15: "BRASS", 16: "ACCORD"
    };
    const strips = [10, 9, 11, 12, 13, 14, 15, 16]
      .map((ch) => {
        const isMuted = Boolean(state.channelMuted[ch]);
        const isSolo = Boolean(state.channelSolo[ch]);
        return `
        <div class="mixer-strip">
          <span class="mixer-ch-name">${labels[ch]}</span>
          <input type="range" min="0" max="127" value="${state.channelVolumes[ch]}" data-mix-ch="${ch}" />
          <span class="mixer-val" id="mixVal_${ch}">${state.channelVolumes[ch]}</span>
          <div style="display:flex;gap:3px;margin-top:3px;">
            <button type="button" class="hw-btn small ${isMuted ? "led-red active" : ""}" data-mix-mute="${ch}" title="Mute CH ${ch}">M</button>
            <button type="button" class="hw-btn small ${isSolo ? "led-amber active" : ""}" data-mix-solo="${ch}" title="Solo CH ${ch}">S</button>
          </div>
        </div>`;
      })
      .join("");

    el.tabContent.innerHTML = `
      <div class="tft-scroll-col">
        <div class="sx-tile-header">
          <span>CONSOLA STYLE MIXER &amp; MASTER EQ</span>
          <button type="button" id="btnResetMixEq" class="hw-btn small">RESET</button>
        </div>

        <div class="sx-tile" style="margin-bottom:6px;">
          <div class="sx-tile-header"><span>ECUALIZADOR STYLE (3 BANDAS)</span><span>LOW / MID / HIGH</span></div>
          <div class="tft-btn-row" style="justify-content:space-between;gap:8px;">
            <label style="flex:1;font-size:11px;">LOW (${state.eq.low > 0 ? "+" : ""}${state.eq.low} dB)
              <input type="range" min="-12" max="12" step="1" value="${state.eq.low}" data-eq-band="low" style="width:100%;" />
            </label>
            <label style="flex:1;font-size:11px;">MID (${state.eq.mid > 0 ? "+" : ""}${state.eq.mid} dB)
              <input type="range" min="-12" max="12" step="1" value="${state.eq.mid}" data-eq-band="mid" style="width:100%;" />
            </label>
            <label style="flex:1;font-size:11px;">HIGH (${state.eq.high > 0 ? "+" : ""}${state.eq.high} dB)
              <input type="range" min="-12" max="12" step="1" value="${state.eq.high}" data-eq-band="high" style="width:100%;" />
            </label>
          </div>
        </div>

        <div class="mixer-grid">${strips}</div>
      </div>
    `;

    document.querySelectorAll("[data-eq-band]").forEach((slider) => {
      slider.addEventListener("input", (e) => {
        const band = e.target.dataset.eqBand;
        const val = Number(e.target.value);
        state.eq[band] = val;
        if (typeof audio.setStyleEq === "function") audio.setStyleEq(band, val);
        renderMixerTab();
      });
    });

    document.querySelectorAll("[data-mix-ch]").forEach((slider) => {
      slider.addEventListener("input", (e) => {
        const ch = Number(e.target.dataset.mixCh);
        const val = Number(e.target.value);
        state.channelVolumes[ch] = val;
        const lbl = document.getElementById(`mixVal_${ch}`);
        if (lbl) lbl.textContent = val;
      });
    });

    document.querySelectorAll("[data-mix-mute]").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleChannelMute(Number(btn.dataset.mixMute));
        renderMixerTab();
      });
    });

    document.querySelectorAll("[data-mix-solo]").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleChannelSolo(Number(btn.dataset.mixSolo));
        renderMixerTab();
      });
    });

    document.getElementById("btnResetMixEq")?.addEventListener("click", () => {
      state.eq = { low: 0, mid: 0, high: 0 };
      if (typeof audio.setStyleEq === "function") {
        audio.setStyleEq("low", 0);
        audio.setStyleEq("mid", 0);
        audio.setStyleEq("high", 0);
      }
      [9, 10, 11, 12, 13, 14, 15, 16].forEach((ch) => {
        state.channelMuted[ch] = false;
        state.channelSolo[ch] = false;
      });
      renderMixerTab();
    });
  }

  function renderFilesTab() {
    syncOtsBankUi();
    const bank = getActiveBank();
    const folders = getStyleFolders();
    const filteredStyles = getFilteredStyles();
    const allStyles = getAllAvailableStyles();
    const voices = getVoiceMap();
    const sampleLibrary = Array.isArray(audio.sampleLibrary) ? audio.sampleLibrary : [];
    const sf2Banks = Array.isArray(audio.sf2Banks) ? audio.sf2Banks : [];
    const customIds = new Set(createdStyles.map((s) => s.id));

    const unifiedOptions = [
      `<option value="">-- Mantener actual --</option>`,
      `<optgroup label="GM / XG / XP-10 / N364">`,
      ...Object.entries(voices).map(
        ([prog, entry]) => `<option value="gm:${prog}">${formatVoiceLabel(prog, entry)}</option>`
      ),
      `</optgroup>`,
      ...(sampleLibrary.length > 0
        ? [
            `<optgroup label="SF2 / WAV Cargados">`,
            ...sampleLibrary.map(
              (item) => `<option value="lib:${item.uid}">${item.name}</option>`
            ),
            `</optgroup>`
          ]
        : [])
    ].join("");

    const bankOptions = state.memoryBanks
      .map(
        (b, i) =>
          `<option value="${i}" ${i === state.activeMemoryBank ? "selected" : ""}>${b.id}: ${b.name}</option>`
      )
      .join("");

    const styleSelectForBank =
      `<option value="">-- Sin style --</option>` +
      allStyles
        .map(
          (st) =>
            `<option value="${st.id}" ${st.id === bank.styleId ? "selected" : ""}>[${st.folder || st.category || "Style"}] ${st.name} (${st.bpm})</option>`
        )
        .join("");

    const sf2BanksOptions =
      sf2Banks.length > 0
        ? sf2Banks
            .map(
              (b) =>
                `<option value="${b.id}" ${b.id === audio.activeSf2BankId ? "selected" : ""}>${b.name} (${
                  b.presets.length
                } presets • ${b.sizeMB} MB)</option>`
            )
            .join("")
        : `<option value="">Sin bancos .SF2 guardados aún</option>`;

    const styleLibraryRows =
      filteredStyles.length > 0
        ? filteredStyles
            .map((st) => {
              const canDelete = customIds.has(st.id);
              return `
              <div class="tft-lib-row ${st.id === sty.activePresetId ? "is-active" : ""}">
                <div class="tft-lib-info">
                  <div class="tft-lib-title tft-ellipsis">${st.name} <span class="tft-bpm">(${st.bpm} BPM)</span></div>
                  <div class="tft-lib-sub tft-ellipsis">[${st.folder || st.category || "Style"}] ${st.description || ""}</div>
                </div>
                <div class="tft-inline-group">
                  <button type="button" class="hw-btn small ${
                    st.id === sty.activePresetId ? "led-blue active" : ""
                  }" data-load-lib-style="${st.id}">USAR</button>
                  ${
                    canDelete
                      ? `<button type="button" class="hw-btn small led-red" data-delete-lib-style="${st.id}" title="Eliminar style">🗑</button>`
                      : ""
                  }
                </div>
              </div>`;
            })
            .join("")
        : `<div class="tft-lib-sub" style="padding:6px;">Sin estilos guardados en esta carpeta. Carga un .STY o créalo en STYLE CREATOR.</div>`;

    el.tabContent.innerHTML = `
      <div class="tft-fixed-col">
        <div class="sx-tile-header">
          <span class="tft-ellipsis">CARPETA: ${libraryFilter} • ${filteredStyles.length} STYLES</span>
          <span class="tft-ellipsis">${bank.id}: ${bank.name}</span>
        </div>

        <div class="tft-scroll-col">
          <div class="tft-style-row">
            <span class="tft-row-label">CARPETA:</span>
            <select id="filesStyleFolderSel" class="tft-select">
              ${folders
                .map(
                  (f) => `<option value="${f}" ${libraryFilter === f ? "selected" : ""}>📁 ${f}</option>`
                )
                .join("")}
            </select>
            <button type="button" id="btnCreateFolderFiles" class="hw-btn small">+Carpeta</button>
          </div>

          <div class="tft-btn-row">
            ${folders
              .map(
                (cat) =>
                  `<button type="button" class="hw-btn small ${
                    libraryFilter === cat ? "led-amber active" : ""
                  }" data-lib-cat="${cat}">${cat}</button>`
              )
              .join("")}
          </div>

          <div class="tft-lib-list">${styleLibraryRows}</div>

          <div class="tft-load-bar">
            <label class="file-chip">SF2<input type="file" id="fileSf2" accept=".sf2" /></label>
            <label class="file-chip">ABRIR .STY<input type="file" id="fileSty" accept="*/*" /></label>
            <label class="file-chip">WAV<input type="file" id="filePad" accept=".wav,audio/wav,audio/x-wav,audio/*" /></label>
            <label class="file-chip">SONG<input type="file" id="fileSong" accept="audio/*" /></label>
            <button type="button" id="btnDownloadBackup" class="hw-btn small led-amber active">⬇ RESPALDO</button>
            <label class="file-chip">⬆ RESTAURAR<input type="file" id="fileRestoreBackup" accept=".json,application/json" /></label>
          </div>

          <div class="tft-style-row">
            <span class="tft-row-label">SF2:</span>
            <select id="selActiveSf2Bank" class="tft-select">${sf2BanksOptions}</select>
          </div>

          <div class="tft-bank-editor">
            <div class="tft-quick-head">
              <select id="filesBankSelect" class="tft-select-sm">${bankOptions}</select>
              <div class="tft-inline-group">
                <button type="button" id="btnRenameBankFiles" class="hw-btn small">NOMBRE</button>
                <button type="button" id="btnSavePadAssign" class="hw-btn small led-blue active">💾</button>
              </div>
            </div>

            <div class="tft-style-row">
              <span class="tft-row-label">STYLE:</span>
              <select id="filesBankStyleSel" class="tft-select">${styleSelectForBank}</select>
            </div>

            ${bank.pads
              .map(
                (p, idx) => `
                <div class="tft-pad-assign-row">
                  <div class="tft-pad-assign-head">
                    <span>${p.label}</span>
                    <span class="tft-pad-assign-val tft-ellipsis">${getSampleNameByUid(p.sampleUid, p)}</span>
                  </div>
                  <select data-pad-unified-sel="${idx}" class="tft-select-full">${unifiedOptions}</select>
                </div>`
              )
              .join("")}
          </div>
        </div>
      </div>
    `;

    document.getElementById("fileSong")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file || typeof audio.loadAudioFile !== "function") return;
      try {
        const res = await audio.loadAudioFile(file, "song", 0);
        notifyUser(`Canción cargada: ${res.name}`);
        renderFilesTab();
      } catch (err) {
        notifyUser("Error cargando canción: " + err.message);
      }
    });

    document.getElementById("btnDownloadBackup")?.addEventListener("click", async () => {
      await downloadPersonalBackup();
    });

    document.getElementById("fileRestoreBackup")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file) return;
      try {
        await restorePersonalBackupFromFile(file);
        notifyUser("Respaldo restaurado: .STY, instrumentos (.WAV/.SF2) y mapeo MIDI.");
      } catch (err) {
        notifyUser("Error al restaurar respaldo: " + err.message);
      }
    });

    document.getElementById("filesStyleFolderSel")?.addEventListener("change", (e) => {
      libraryFilter = e.target.value;
      if (libraryFilter !== "ALL") creatorStyleFolder = libraryFilter;
      renderFilesTab();
    });

    document.getElementById("btnCreateFolderFiles")?.addEventListener("click", () => {
      const folderName = prompt("Nombre de la carpeta de styles:", creatorStyleFolder);
      if (folderName && folderName.trim()) {
        creatorStyleFolder = folderName.trim().slice(0, 24);
        libraryFilter = creatorStyleFolder;
        saveCurrentStyleToFolder(creatorStyleFolder);
        renderFilesTab();
      }
    });

    document.getElementById("filesBankSelect")?.addEventListener("change", (e) => {
      state.activeMemoryBank = Number(e.target.value);
      syncOtsBankUi();
      renderFilesTab();
    });

    document.getElementById("filesBankStyleSel")?.addEventListener("change", (e) => {
      getActiveBank().styleId = e.target.value;
      saveMemoryBanks();
      renderFilesTab();
    });

    document.getElementById("btnRenameBankFiles")?.addEventListener("click", () => {
      const b = getActiveBank();
      const customName = prompt(`Nombre para ${b.id}:`, b.name);
      if (customName && customName.trim()) {
        b.name = customName.trim().toUpperCase().slice(0, 18);
        saveMemoryBanks();
        saveWorkDraft();
        syncOtsBankUi();
        renderFilesTab();
      }
    });

    document.querySelectorAll("[data-lib-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        libraryFilter = btn.dataset.libCat;
        if (libraryFilter !== "ALL") creatorStyleFolder = libraryFilter;
        renderFilesTab();
      });
    });

    document.querySelectorAll("[data-load-lib-style]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLibraryStyle(btn.dataset.loadLibStyle, "MAIN A");
        notifyUser(`Style aplicado: ${sty.styleName}`);
        renderFilesTab();
      });
    });

    document.querySelectorAll("[data-delete-lib-style]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const stId = btn.dataset.deleteLibStyle;
        deleteCreatedStyle(stId);
        notifyUser("Style eliminado.");
        renderFilesTab();
      });
    });

    document.getElementById("selActiveSf2Bank")?.addEventListener("change", (e) => {
      if (e.target.value && typeof audio.activateSf2Bank === "function") {
        audio.activateSf2Bank(e.target.value, true);
        assignSf2PresetToOtsAndSave(
          state.activeOts,
          e.target.value,
          0,
          audio.sf2Presets?.[0]?.name || ""
        );
        buildFsb61Keyboard();
        renderFilesTab();
      }
    });

    document.getElementById("fileSf2")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file || typeof audio.loadSf2File !== "function") return;
      try {
        const bank = await audio.loadSf2File(file);
        assignSf2PresetToOtsAndSave(
          state.activeOts,
          bank.id,
          0,
          bank.presets?.[0]?.name || ""
        );
        buildFsb61Keyboard();
        notifyUser(`SF2 cargado: ${bank.name}`);
        renderFilesTab();
      } catch (err) {
        notifyUser(err.message);
      }
    });

    document.getElementById("fileSty")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file) return;
      await handleImportedStyFile(file);
      notifyUser(`Style cargado: ${sty.styleName}`);
      renderFilesTab();
    });

    document.getElementById("filePad")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file || typeof audio.loadAudioFile !== "function") return;
      try {
        const b = getActiveBank();
        const slotIdx = findNextFreePadSlot(b, 0);
        await audio.loadAudioFile(file, "pad", slotIdx);
        if (b.pads[slotIdx]) {
          b.pads[slotIdx].sourceType = "wav";
          b.pads[slotIdx].sampleUid = `pad:${slotIdx}`;
          b.pads[slotIdx].customSoundName = `[WAV] ${file.name}`;
          saveMemoryBanks();
          saveWorkDraft();
          syncOtsBankUi();
        }
        notifyUser(`WAV cargado en PAD ${slotIdx + 1}`);
        renderFilesTab();
      } catch (err) {
        notifyUser("No se pudo cargar el WAV: " + err.message);
      }
    });

    document.querySelectorAll("[data-pad-unified-sel]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const idx = Number(sel.dataset.padUnifiedSel);
        const val = sel.value;
        const b = getActiveBank();
        if (!val || !b.pads[idx]) return;

        if (val.startsWith("gm:")) {
          const prog = Number(val.slice(3));
          b.pads[idx].sourceType = "gm";
          b.pads[idx].sampleUid = "";
          b.pads[idx].customSoundProgram = prog;
          b.pads[idx].customSoundName = formatVoiceLabel(prog, voices[prog]);
          b.pads[idx].customSoundNote = prog >= 32 && prog <= 39 ? 36 : 60;
          b.pads[idx].customIsDrum = false;
        } else if (val.startsWith("lib:")) {
          const uid = val.slice(4);
          const item = sampleLibrary.find((s) => s.uid === uid);
          b.pads[idx].sourceType = uid.startsWith("sf2:") ? "sf2" : "wav";
          b.pads[idx].sampleUid = uid;
          b.pads[idx].customSoundProgram = null;
          b.pads[idx].customSoundName = item ? item.name : "Sample";
          b.pads[idx].customSoundNote = 60;
          b.pads[idx].customIsDrum = false;
        }
        saveMemoryBanks();
        saveWorkDraft();
        syncOtsBankUi();
        renderFilesTab();
      });
    });

    document.getElementById("btnSavePadAssign")?.addEventListener("click", () => {
      saveMemoryBanks();
      saveWorkDraft();
      syncOtsBankUi();
      notifyUser(`Guardado en ${getActiveBank().id} (${getActiveBank().name}).`);
    });
  }

  function getRowsForChannel(ch) {
    if (ch === 9 || ch === 10) {
      return getDrumList().map((item) => {
        const customWav = audio.drumWavNames?.[item.note];
        return {
          label: customWav ? `${item.short} [WAV]` : item.short,
          note: item.note
        };
      });
    }
    if (ch === 11) {
      return [
        { label: "C3 (48)", note: 48 },
        { label: "B2 (47)", note: 47 },
        { label: "A2 (45)", note: 45 },
        { label: "G2 (43)", note: 43 },
        { label: "F2 (41)", note: 41 },
        { label: "E2 (40)", note: 40 },
        { label: "D2 (38)", note: 38 },
        { label: "C2 (36)", note: 36 },
        { label: "G1 (31)", note: 31 },
        { label: "C1 (24)", note: 24 }
      ];
    }
    return [
      { label: "C4 (60)", note: 60 },
      { label: "B3 (59)", note: 59 },
      { label: "A3 (57)", note: 57 },
      { label: "G3 (55)", note: 55 },
      { label: "F3 (53)", note: 53 },
      { label: "E3 (52)", note: 52 },
      { label: "D3 (50)", note: 50 },
      { label: "C3 (48)", note: 48 },
      { label: "G2 (43)", note: 43 },
      { label: "C2 (36)", note: 36 }
    ];
  }

  function highlightCreatorStep(stepIndex) {
    const startStep = creatorBarView * 16;
    const endStep = startStep + 16;
    document.querySelectorAll("[data-step-col]").forEach((cell) => {
      const col = Number(cell.dataset.stepCol);
      const active = stepIndex >= startStep && stepIndex < endStep && col === stepIndex;
      cell.classList.toggle("step-playhead", active);
    });
  }

  function renderCreatorTab() {
    syncOtsBankUi();
    syncCreatorFullScreenLayout();
    const sec = sty.currentSection || "MAIN A";
    const totalSteps = typeof sty.getSectionLength === "function" ? sty.getSectionLength(sec) : 32;
    const totalBars = Math.max(1, Math.floor(totalSteps / 16));
    if (creatorBarView >= totalBars) creatorBarView = 0;

    const rows = getRowsForChannel(creatorChannel);
    const startStep = creatorBarView * 16;
    const folders = getStyleFolders().filter((f) => f !== "ALL");
    const stylesInFolder = getAllAvailableStyles().filter(
      (s) => s.folder === creatorStyleFolder || s.category === creatorStyleFolder
    );

    const isChMuted = Boolean(state.channelMuted[creatorChannel]);
    const isChSolo = Boolean(state.channelSolo[creatorChannel]);

    const spdCfg = typeof sty.getSpd20NoteConfig === "function"
      ? sty.getSpd20NoteConfig(selectedSpdDrumNote)
      : { volume: 1, pitchSemis: 0, trimStart: 0, trimEnd: 1, delayMix: 0, reverbMix: 0.12 };
    const spdWavName = audio.drumWavNames?.[selectedSpdDrumNote] || "Sin WAV";

    const bassCfg = typeof audio.getBassEditConfig === "function" ? audio.getBassEditConfig() : audio.bassEditConfig;
    const guitarCfg = typeof audio.getGuitarEditConfig === "function" ? audio.getGuitarEditConfig() : audio.guitarEditConfig;

    const chEditCfg =
      creatorChannel >= 13 && typeof sty.getChannelEditConfig === "function"
        ? sty.getChannelEditConfig(creatorChannel)
        : {
            octave: 0,
            pitchSemis: 0,
            volume: 1,
            attack: 0.01,
            release: 0.25,
            chorusMix: 0.15,
            reverbMix: 0.20,
            delayMix: 0.0,
            driveAmount: 0.0,
            lowDb: 0,
            midDb: 0,
            highDb: 1
          };

    const quickChannelButtonsHtml = CHANNEL_SHORT_BUTTONS.map(
      (item) => `
        <button type="button" class="hw-btn small ${
          creatorChannel === item.ch ? "led-blue active" : ""
        }" data-quick-creator-ch="${item.ch}">
          ${item.label}
        </button>`
    ).join("");

    const drumNoteOptions = getDrumList()
      .map(
        (d) =>
          `<option value="${d.note}" ${Number(d.note) === Number(selectedSpdDrumNote) ? "selected" : ""}>${d.short}${
            audio.drumWavNames?.[d.note] ? ` ✓ ${audio.drumWavNames[d.note]}` : ""
          }</option>`
      )
      .join("");

    const activeChProg = (sty.channelPrograms && sty.channelPrograms[creatorChannel]) ?? (creatorChannel === 11 ? 33 : 27);
    const activeChSample = typeof audio.getChannelSample === "function" ? audio.getChannelSample(creatorChannel) : null;

    const chVoiceOrSpdBar =
      creatorChannel >= 11
        ? `<select id="creatorChVoice" class="tft-select-sm">${buildUnifiedChannelOptions(creatorChannel, activeChProg)}</select>
           <label class="file-chip">+ SF2<input type="file" id="creatorChSf2File" accept=".sf2" /></label>
           <label class="file-chip">+ WAV<input type="file" id="creatorChWavFile" accept=".wav,audio/wav,audio/x-wav,audio/*" /></label>`
        : `<select id="spdTargetDrumNote" class="tft-select-sm">${drumNoteOptions}</select>
           <label class="file-chip">+ WAV<input type="file" id="creatorSpdWavFile" accept=".wav,audio/wav,audio/x-wav,audio/*" /></label>`;

    const melodicTestKeyboardHtml =
      creatorChannel >= 11
        ? `
        <div class="creator-melodic-keys">
          ${rows
            .slice()
            .reverse()
            .map(
              (r) => `
              <button type="button" class="hw-btn small" data-melodic-pad-note="${r.note}">
                ${midiNoteToName(renderStyleNoteForChord(r.note, sty.currentChord)).split(" ")[0]}
              </button>`
            )
            .join("")}
          <button type="button" id="btnToggleMajorToMinor" class="hw-btn small ${forceMinorFromMajor ? "led-amber active" : ""}" title="Ajusta 3ª mayor a menor al tocar">
            ${forceMinorFromMajor ? "3ª MEN: ON" : "3ª MEN: OFF"}
          </button>
          <button type="button" id="btnToggleMultiKeyCapture" class="hw-btn small ${multiKeyChordCapture ? "led-blue active" : ""}" title="Al apretar teclas en el teclado saca las notas al .STY">
            ${multiKeyChordCapture ? "SACAR TECLAS: ON" : "SACAR TECLAS"}
          </button>
          <button type="button" id="btnExtractPadToSty" class="hw-btn small led-green active" title="Extrae las notas del pad seleccionado al paso actual del .STY">
            + PAD → .STY
          </button>
        </div>`
        : "";

    const bassEditBox =
      creatorChannel === 11
        ? `
        <div class="sx-tile" style="margin-bottom:6px;padding:6px;">
          <div class="sx-tile-header">
            <span class="tft-ellipsis">BASS EDIT • OCT ${bassCfg.octave >= 0 ? `+${bassCfg.octave}` : bassCfg.octave} • COMP ${Math.round((bassCfg.compAmount ?? 0) * 100)}% • SUST ${Math.round((bassCfg.sustainAmount ?? 0.65) * 100)}%</span>
            <div class="tft-inline-group">
              <button type="button" id="btnBassOctDown" class="hw-btn small">OCT -</button>
              <button type="button" id="btnBassOctUp" class="hw-btn small led-blue active">OCT +</button>
              <button type="button" id="btnBassReset" class="hw-btn small">RESET</button>
            </div>
          </div>
          <div class="spd-controls-grid">
            <label class="spd-control-item">
              <span>VOLUMEN <strong id="lblBassVol">${Math.round((bassCfg.volume ?? 1) * 100)}%</strong></span>
              <input type="range" id="bassVolSlider" min="0" max="1.5" step="0.02" value="${bassCfg.volume ?? 1}" />
            </label>
            <label class="spd-control-item">
              <span>SUSTAIN / COLA <strong id="lblBassSustain">${Math.round((bassCfg.sustainAmount ?? 0.65) * 100)}%</strong></span>
              <input type="range" id="bassSustainSlider" min="0" max="1" step="0.02" value="${bassCfg.sustainAmount ?? 0.65}" />
            </label>
            <label class="spd-control-item">
              <span>COMPRESOR <strong id="lblBassComp">${Math.round((bassCfg.compAmount ?? 0) * 100)}%</strong></span>
              <input type="range" id="bassCompSlider" min="0" max="1" step="0.02" value="${bassCfg.compAmount ?? 0.45}" />
            </label>
            <label class="spd-control-item">
              <span>EQ LOW <strong id="lblBassLow">${bassCfg.lowDb > 0 ? "+" : ""}${bassCfg.lowDb ?? 0} dB</strong></span>
              <input type="range" id="bassLowSlider" min="-12" max="12" step="0.5" value="${bassCfg.lowDb ?? 2.5}" />
            </label>
            <label class="spd-control-item">
              <span>EQ MID <strong id="lblBassMid">${bassCfg.midDb > 0 ? "+" : ""}${bassCfg.midDb ?? 0} dB</strong></span>
              <input type="range" id="bassMidSlider" min="-12" max="12" step="0.5" value="${bassCfg.midDb ?? 0.5}" />
            </label>
            <label class="spd-control-item">
              <span>EQ HIGH <strong id="lblBassHigh">${bassCfg.highDb > 0 ? "+" : ""}${bassCfg.highDb ?? 0} dB</strong></span>
              <input type="range" id="bassHighSlider" min="-12" max="12" step="0.5" value="${bassCfg.highDb ?? 1.5}" />
            </label>
          </div>
        </div>`
        : "";

    const guitarEditBox =
      creatorChannel === 12
        ? `
        <div class="sx-tile" style="margin-bottom:6px;padding:6px;">
          <div class="sx-tile-header">
            <span class="tft-ellipsis">GUITAR EDIT • OCT ${guitarCfg.octave >= 0 ? `+${guitarCfg.octave}` : guitarCfg.octave} • SUST ${Math.round((guitarCfg.sustainAmount ?? 0.65) * 100)}% • CHORUS ${Math.round((guitarCfg.chorusMix ?? 0) * 100)}%</span>
            <div class="tft-inline-group">
              <button type="button" id="btnGuitarOctDown" class="hw-btn small">OCT -</button>
              <button type="button" id="btnGuitarOctUp" class="hw-btn small led-blue active">OCT +</button>
              <button type="button" id="btnGuitarReset" class="hw-btn small">RESET</button>
            </div>
          </div>
          <div class="spd-controls-grid">
            <label class="spd-control-item">
              <span>VOLUMEN <strong id="lblGuitarVol">${Math.round((guitarCfg.volume ?? 1) * 100)}%</strong></span>
              <input type="range" id="guitarVolSlider" min="0" max="1.5" step="0.02" value="${guitarCfg.volume ?? 1}" />
            </label>
            <label class="spd-control-item">
              <span>SUSTAIN / COLA <strong id="lblGuitarSustain">${Math.round((guitarCfg.sustainAmount ?? 0.65) * 100)}%</strong></span>
              <input type="range" id="guitarSustainSlider" min="0" max="1" step="0.02" value="${guitarCfg.sustainAmount ?? 0.65}" />
            </label>
            <label class="spd-control-item">
              <span>CHORUS <strong id="lblGuitarChorus">${Math.round((guitarCfg.chorusMix ?? 0) * 100)}%</strong></span>
              <input type="range" id="guitarChorusSlider" min="0" max="1" step="0.02" value="${guitarCfg.chorusMix ?? 0.25}" />
            </label>
            <label class="spd-control-item">
              <span>REVERB <strong id="lblGuitarReverb">${Math.round((guitarCfg.reverbMix ?? 0) * 100)}%</strong></span>
              <input type="range" id="guitarReverbSlider" min="0" max="1" step="0.02" value="${guitarCfg.reverbMix ?? 0.24}" />
            </label>
            <label class="spd-control-item">
              <span>DELAY <strong id="lblGuitarDelay">${Math.round((guitarCfg.delayMix ?? 0) * 100)}%</strong></span>
              <input type="range" id="guitarDelaySlider" min="0" max="1" step="0.02" value="${guitarCfg.delayMix ?? 0.14}" />
            </label>
            <label class="spd-control-item">
              <span>DRIVE / OVERDRIVE <strong id="lblGuitarDrive">${Math.round((guitarCfg.driveAmount ?? 0) * 100)}%</strong></span>
              <input type="range" id="guitarDriveSlider" min="0" max="1" step="0.02" value="${guitarCfg.driveAmount ?? 0.12}" />
            </label>
            <label class="spd-control-item">
              <span>EQ LOW <strong id="lblGuitarLow">${guitarCfg.lowDb > 0 ? "+" : ""}${guitarCfg.lowDb ?? 0} dB</strong></span>
              <input type="range" id="guitarLowSlider" min="-12" max="12" step="0.5" value="${guitarCfg.lowDb ?? 1}" />
            </label>
            <label class="spd-control-item">
              <span>EQ MID <strong id="lblGuitarMid">${guitarCfg.midDb > 0 ? "+" : ""}${guitarCfg.midDb ?? 0} dB</strong></span>
              <input type="range" id="guitarMidSlider" min="-12" max="12" step="0.5" value="${guitarCfg.midDb ?? 2}" />
            </label>
            <label class="spd-control-item" style="grid-column:span 2;">
              <span>EQ HIGH <strong id="lblGuitarHigh">${guitarCfg.highDb > 0 ? "+" : ""}${guitarCfg.highDb ?? 0} dB</strong></span>
              <input type="range" id="guitarHighSlider" min="-12" max="12" step="0.5" value="${guitarCfg.highDb ?? 2.5}" />
            </label>
          </div>
        </div>`
        : "";

    const otherChannelsEditBox =
      creatorChannel >= 13
        ? `
        <div class="sx-tile" style="margin-bottom:6px;padding:6px;">
          <div class="sx-tile-header">
            <span class="tft-ellipsis">${CHANNEL_ROLE_LABELS[creatorChannel] || `CH ${creatorChannel}`} EDIT • OCT ${chEditCfg.octave >= 0 ? `+${chEditCfg.octave}` : chEditCfg.octave} • PITCH ${chEditCfg.pitchSemis >= 0 ? `+${chEditCfg.pitchSemis}` : chEditCfg.pitchSemis} st</span>
            <div class="tft-inline-group">
              <button type="button" id="btnChOctDown" class="hw-btn small">OCT -</button>
              <button type="button" id="btnChOctUp" class="hw-btn small led-blue active">OCT +</button>
              <button type="button" id="btnChEditReset" class="hw-btn small">RESET</button>
            </div>
          </div>
          <div class="spd-controls-grid">
            <label class="spd-control-item">
              <span>VOLUMEN <strong id="lblChVol">${Math.round((chEditCfg.volume ?? 1) * 100)}%</strong></span>
              <input type="range" id="chVolSlider" min="0" max="1.5" step="0.02" value="${chEditCfg.volume ?? 1}" />
            </label>
            <label class="spd-control-item">
              <span>PITCH +- <strong id="lblChPitch">${chEditCfg.pitchSemis > 0 ? "+" : ""}${chEditCfg.pitchSemis || 0} st</strong></span>
              <div class="tft-inline-group">
                <button type="button" id="btnChPitchDown" class="hw-btn small">-</button>
                <input type="range" id="chPitchSlider" min="-24" max="24" step="1" value="${chEditCfg.pitchSemis || 0}" style="flex:1;min-width:45px;" />
                <button type="button" id="btnChPitchUp" class="hw-btn small">+</button>
              </div>
            </label>
            <label class="spd-control-item">
              <span>ATTACK <strong id="lblChAttack">${Math.round((chEditCfg.attack ?? 0.01) * 1000)} ms</strong></span>
              <input type="range" id="chAttackSlider" min="0.001" max="1.5" step="0.005" value="${chEditCfg.attack ?? 0.01}" />
            </label>
            <label class="spd-control-item">
              <span>RELEASE <strong id="lblChRelease">${Math.round((chEditCfg.release ?? 0.25) * 1000)} ms</strong></span>
              <input type="range" id="chReleaseSlider" min="0.02" max="3.0" step="0.02" value="${chEditCfg.release ?? 0.25}" />
            </label>
            <label class="spd-control-item">
              <span>CHORUS <strong id="lblChChorus">${Math.round((chEditCfg.chorusMix ?? 0) * 100)}%</strong></span>
              <input type="range" id="chChorusSlider" min="0" max="1" step="0.02" value="${chEditCfg.chorusMix ?? 0.15}" />
            </label>
            <label class="spd-control-item">
              <span>REVERB <strong id="lblChReverb">${Math.round((chEditCfg.reverbMix ?? 0) * 100)}%</strong></span>
              <input type="range" id="chReverbSlider" min="0" max="1" step="0.02" value="${chEditCfg.reverbMix ?? 0.20}" />
            </label>
            <label class="spd-control-item">
              <span>DELAY <strong id="lblChDelay">${Math.round((chEditCfg.delayMix ?? 0) * 100)}%</strong></span>
              <input type="range" id="chDelaySlider" min="0" max="1" step="0.02" value="${chEditCfg.delayMix ?? 0}" />
            </label>
            <label class="spd-control-item">
              <span>DRIVE / FX <strong id="lblChDrive">${Math.round((chEditCfg.driveAmount ?? 0) * 100)}%</strong></span>
              <input type="range" id="chDriveSlider" min="0" max="1" step="0.02" value="${chEditCfg.driveAmount ?? 0}" />
            </label>
            <label class="spd-control-item">
              <span>EQ LOW <strong id="lblChLow">${chEditCfg.lowDb > 0 ? "+" : ""}${chEditCfg.lowDb ?? 0} dB</strong></span>
              <input type="range" id="chLowSlider" min="-12" max="12" step="0.5" value="${chEditCfg.lowDb ?? 0}" />
            </label>
            <label class="spd-control-item">
              <span>EQ MID <strong id="lblChMid">${chEditCfg.midDb > 0 ? "+" : ""}${chEditCfg.midDb ?? 0} dB</strong></span>
              <input type="range" id="chMidSlider" min="-12" max="12" step="0.5" value="${chEditCfg.midDb ?? 0}" />
            </label>
            <label class="spd-control-item" style="grid-column:span 2;">
              <span>EQ HIGH <strong id="lblChHigh">${chEditCfg.highDb > 0 ? "+" : ""}${chEditCfg.highDb ?? 0} dB</strong></span>
              <input type="range" id="chHighSlider" min="-12" max="12" step="0.5" value="${chEditCfg.highDb ?? 1}" />
            </label>
          </div>
        </div>`
        : "";

    const spdEditorBox =
      creatorChannel === 9 || creatorChannel === 10
        ? `
        <div class="sx-tile" style="margin-bottom:6px;padding:6px;">
          <div class="sx-tile-header">
            <span class="tft-ellipsis">SPD-20 • Nota ${selectedSpdDrumNote} (${spdWavName})</span>
            <div class="tft-inline-group">
              <label class="file-chip">+ WAV<input type="file" id="creatorSpdWavFileInline" accept=".wav,audio/wav,audio/x-wav,audio/*" /></label>
              <button type="button" id="btnSpdTrimSilence" class="hw-btn small led-amber active">✂ SILENCIO</button>
              <button type="button" id="btnSpdTestSlice" class="hw-btn small led-blue active">▶ PROBAR</button>
            </div>
          </div>
          <div class="spd-controls-grid">
            <label class="spd-control-item">
              <span>VOL <strong id="lblSpdVol">${Math.round((spdCfg.volume ?? 1) * 100)}%</strong></span>
              <input type="range" id="spdVolSlider" min="0" max="1.5" step="0.02" value="${spdCfg.volume ?? 1}" />
            </label>
            <label class="spd-control-item">
              <span>PITCH <strong id="lblSpdPitch">${spdCfg.pitchSemis > 0 ? "+" : ""}${spdCfg.pitchSemis || 0} st</strong></span>
              <div class="tft-inline-group">
                <button type="button" id="btnSpdPitchDown" class="hw-btn small">-</button>
                <input type="range" id="spdPitchSlider" min="-24" max="24" step="1" value="${spdCfg.pitchSemis || 0}" style="flex:1;min-width:45px;" />
                <button type="button" id="btnSpdPitchUp" class="hw-btn small">+</button>
              </div>
            </label>
            <label class="spd-control-item">
              <span>INICIO <strong id="lblSpdStart">${Math.round((spdCfg.trimStart || 0) * 100)}%</strong></span>
              <input type="range" id="spdTrimStartSlider" min="0" max="0.9" step="0.01" value="${spdCfg.trimStart || 0}" />
            </label>
            <label class="spd-control-item">
              <span>FIN <strong id="lblSpdEnd">${Math.round((spdCfg.trimEnd || 1) * 100)}%</strong></span>
              <input type="range" id="spdTrimEndSlider" min="0.1" max="1" step="0.01" value="${spdCfg.trimEnd ?? 1}" />
            </label>
            <label class="spd-control-item">
              <span>DELAY <strong id="lblSpdDelay">${Math.round((spdCfg.delayMix || 0) * 100)}%</strong></span>
              <input type="range" id="spdDelaySlider" min="0" max="1" step="0.02" value="${spdCfg.delayMix || 0}" />
            </label>
            <label class="spd-control-item">
              <span>REVERB <strong id="lblSpdReverb">${Math.round((spdCfg.reverbMix || 0) * 100)}%</strong></span>
              <input type="range" id="spdReverbSlider" min="0" max="1" step="0.02" value="${spdCfg.reverbMix ?? 0.12}" />
            </label>
          </div>
        </div>`
        : "";

    const totalOctaves = Math.round(((sty.midiOctaveShift || 0) + ((sty.midiChannelOctaves && sty.midiChannelOctaves[midiMappingChannel]) || 0) * 12) / 12);
    const mappedChannelSlots = typeof sty.getMappedNotesForChannel === "function"
      ? sty.getMappedNotesForChannel(midiMappingChannel).slice(0, 16)
      : Array.from({ length: 8 }, (_, i) => ({ note: 36 + i, mappedNote: 36 + i }));

    const midiChannelSelect = Array.from({ length: 16 }, (_, idx) => {
      const ch = idx + 1;
      return `<option value="${ch}" ${ch === midiMappingChannel ? "selected" : ""}>MIDI CH ${ch}</option>`;
    }).join("");

    const midiSlotSelect = mappedChannelSlots
      .map(
        (slot, idx) =>
          `<option value="${idx}" ${idx === midiMappingSlot ? "selected" : ""}>Tecla ${idx + 1}: Base ${slot.note} → Act ${slot.mappedNote}</option>`
      )
      .join("");

    const midiQuickPadsHtml = mappedChannelSlots
      .map(
        (slot, idx) => `
        <button type="button" class="hw-btn small ${idx === midiMappingSlot ? "led-blue active" : ""}" data-midi-fire-slot="${idx}">
          K${idx + 1}:${slot.mappedNote}
        </button>`
      )
      .join("");

    const midiMappingBox = `
      <div class="sx-tile" style="margin-bottom:6px;padding:6px;">
        <div class="sx-tile-header">
          <span class="tft-ellipsis">MAPEO MIDI • CH ${midiMappingChannel} • OCT ${totalOctaves >= 0 ? `+${totalOctaves}` : totalOctaves}</span>
          <div class="tft-inline-group">
            <button type="button" id="btnMidiLearn" class="hw-btn small ${midiLearnActive ? "led-red active" : ""}">${midiLearnActive ? "● ESCUCHANDO..." : "LEARN"}</button>
            <button type="button" id="btnMidiOctDown" class="hw-btn small">OCT -</button>
            <button type="button" id="btnMidiOctUp" class="hw-btn small led-blue active">OCT +</button>
          </div>
        </div>
        <div class="tft-btn-row" style="margin-bottom:4px;">
          <select id="midiMapChSel" class="tft-select-sm">${midiChannelSelect}</select>
          <select id="midiMapSlotSel" class="tft-select-sm">${midiSlotSelect}</select>
          <input id="midiMapNoteInput" type="number" min="0" max="127" value="${mappedChannelSlots[midiMappingSlot]?.note ?? 60}" style="width:58px;" />
          <button type="button" id="btnMidiAssignNote" class="hw-btn small led-amber active">ASIGNAR</button>
        </div>
        <div class="tft-btn-row" style="flex-wrap:wrap;gap:3px;">${midiQuickPadsHtml}</div>
      </div>
    `;

    const barTabs = Array.from({ length: totalBars }, (_, b) => {
      return `<button type="button" class="hw-btn small ${b === creatorBarView ? "led-blue active" : ""}" data-bar-idx="${b}">C${b + 1}</button>`;
    }).join("");

    const gridRowsHtml = rows
      .map((r) => {
        const cells = Array.from({ length: 16 }, (_, localStep) => {
          const absStep = startStep + localStep;
          const hasNote = (sty.patterns?.[sec]?.[creatorChannel]?.[absStep] || []).includes(r.note);
          const isBeat = localStep % 4 === 0;
          return `<button
            type="button"
            class="seq-cell ${hasNote ? "has-note" : ""} ${isBeat ? "is-beat" : ""}"
            data-step-col="${absStep}"
            data-grid-step="${absStep}"
            data-grid-note="${r.note}"
            title="Paso ${absStep + 1} - ${r.label}"
          ></button>`;
        }).join("");

        return `
          <div class="seq-row">
            <span class="seq-row-label tft-ellipsis" data-audition-note="${r.note}">${r.label}</span>
            ${cells}
          </div>
        `;
      })
      .join("");

    el.tabContent.innerHTML = `
      <div class="tft-fixed-col">
        <div class="sx-tile-header">
          <span class="tft-ellipsis">CANAL ACTIVO: ${CHANNEL_ROLE_LABELS[creatorChannel] || `CH ${creatorChannel}`}${activeChSample?.label ? ` • ${activeChSample.label}` : ""} • ${sty.styleName || "Nuevo Style"} (${sec}, Acorde ${sty.currentChord || "C"})${lastExtractedNotes.length ? ` • Notas: ${lastExtractedNotes.join(",")}` : ""}</span>
          <div class="tft-inline-group">
            <span>${totalBars}C</span>
            <button type="button" id="btnCreatorNormalView" class="hw-btn small led-amber active">SALIR / NORMAL</button>
          </div>
        </div>

        <div class="creator-ch-pills">
          ${quickChannelButtonsHtml}
        </div>

        <div class="tft-scroll-col">
          <div class="tft-btn-row">
            ${chVoiceOrSpdBar}
            <button type="button" id="btnCreatorAudition" class="hw-btn small led-blue active">🔊 PROBAR</button>
            <button type="button" id="btnCreatorMute" class="hw-btn small ${isChMuted ? "led-red active" : ""}">MUTE</button>
            <button type="button" id="btnCreatorSolo" class="hw-btn small ${isChSolo ? "led-amber active" : ""}">SOLO</button>
          </div>

          ${melodicTestKeyboardHtml}
          ${bassEditBox}
          ${guitarEditBox}
          ${otherChannelsEditBox}
          ${spdEditorBox}

          <div class="tft-toolbar-strip">
            <select id="creatorBarsLen" class="tft-select-sm">
              <option value="1" ${totalBars === 1 ? "selected" : ""}>1C</option>
              <option value="2" ${totalBars === 2 ? "selected" : ""}>2C</option>
              <option value="4" ${totalBars === 4 ? "selected" : ""}>4C</option>
            </select>
            <button type="button" id="btnAddBarPlus1" class="hw-btn small led-blue active" title="Añadir un compás más">+1C</button>
            ${barTabs}
            <button type="button" id="btnRecLive" class="hw-btn led-red small ${isRecording ? "active" : ""}">● REC</button>
            <button type="button" id="btnDupBar" class="hw-btn small">Dup C1</button>
            <button type="button" id="btnCopyCh" class="hw-btn small">Copiar</button>
            <button type="button" id="btnPasteCh" class="hw-btn small">Pegar</button>
            <button type="button" id="btnQuantize" class="hw-btn small ${getQuantizeStateSafe().enabled ? "led-blue active" : ""}">${getQuantizeButtonText()}</button>
            <button type="button" id="btnClearBar" class="hw-btn small">Borrar</button>
            <button type="button" id="btnExportSty" class="hw-btn led-amber small active">⬇ .STY</button>
          </div>

          <div class="seq-grid-scroll">${gridRowsHtml}</div>

          <div class="tft-btn-row" style="margin-top:6px;">
            <select id="creatorFolderSel" class="tft-select-sm">
              ${folders
                .map(
                  (f) => `<option value="${f}" ${f === creatorStyleFolder ? "selected" : ""}>📁 ${f}</option>`
                )
                .join("")}
            </select>
            <button type="button" id="btnNewStyleFolder" class="hw-btn small">+Carpeta</button>
            <select id="creatorStyleInFolderSel" class="tft-select-sm">
              <option value="">Styles en carpeta...</option>
              ${stylesInFolder
                .map(
                  (st) => `<option value="${st.id}" ${st.id === sty.activePresetId ? "selected" : ""}>${st.name} (${st.bpm})</option>`
                )
                .join("")}
            </select>
            <label class="file-chip">.STY<input type="file" id="creatorStyFile" accept="*/*" /></label>
            <button type="button" id="btnSaveStyleFolder" class="hw-btn led-blue small active">💾 GUARDAR</button>
            <button type="button" id="btnCreatorStartStop" class="hw-btn small ${isPlaying ? "led-red active" : "led-green"}">${isPlaying ? "⏹ STOP" : "▶ START"}</button>
          </div>

          <div class="tft-btn-row" style="margin-top:4px;">
            <select id="creatorConverterPreset" class="tft-select-sm">
              <option value="" ${selectedConverterMode === "" ? "selected" : ""}>PSR-SX Conv...</option>
              ${Object.entries(PSR_SX_CONVERTER_MODES)
                .map(
                  ([k, v]) =>
                    `<option value="${k}" ${selectedConverterMode === k ? "selected" : ""}>${v.label}</option>`
                )
                .join("")}
            </select>
          </div>

          ${midiMappingBox}
        </div>
      </div>
    `;

    document.querySelectorAll("[data-quick-creator-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        creatorChannel = Number(btn.dataset.quickCreatorCh);
        saveWorkDraft();
        buildFsb61Keyboard();
        renderCreatorTab();
      });
    });

    document.querySelectorAll("[data-melodic-pad-note]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const rawNote = Number(btn.dataset.melodicPadNote);
        const note = renderStyleNoteForChord(rawNote, sty.currentChord);
        const prog = (sty.channelPrograms && sty.channelPrograms[creatorChannel]) ?? (creatorChannel === 11 ? 33 : 27);
        playStyleMelodicNote(note, 0.35, 0.9, prog, creatorChannel);
        if (isRecording || multiKeyChordCapture) {
          extractNotesToSty([note], currentStep);
          renderCreatorTab();
        }
      });
    });

    document.getElementById("btnToggleMajorToMinor")?.addEventListener("click", () => {
      forceMinorFromMajor = !forceMinorFromMajor;
      buildFsb61Keyboard();
      notifyUser(
        forceMinorFromMajor
          ? "3ª MEN activada: ajusta 3ª mayor a menor sin alterar el acorde del style."
          : "3ª MEN desactivada."
      );
      renderCreatorTab();
    });

    document.getElementById("btnToggleMultiKeyCapture")?.addEventListener("click", () => {
      multiKeyChordCapture = !multiKeyChordCapture;
      notifyUser(
        multiKeyChordCapture
          ? "SACAR TECLAS activo: cada tecla que aprietes en el teclado se añade al .STY."
          : "SACAR TECLAS desactivado."
      );
      renderCreatorTab();
    });

    document.getElementById("btnExtractPadToSty")?.addEventListener("click", () => {
      const bank = getActiveBank();
      const padCfg = bank?.pads?.[targetPadForAssign] || bank?.pads?.[0];
      const notes = getPadBaseNotes(padCfg).map((n) => renderStyleNoteForChord(n + state.transpose, sty.currentChord));
      const added = extractNotesToSty(notes, currentStep);
      notifyUser(`Extraídas al .STY (${sec}, paso ${currentStep + 1}): ${added.join(", ")}`);
      renderCreatorTab();
    });

    document.getElementById("btnCreatorNormalView")?.addEventListener("click", () => {
      midiLearnActive = false;
      if (typeof sty.exitCreatorToNormal === "function") sty.exitCreatorToNormal();
      activeTab = "main";
      syncCreatorFullScreenLayout();
      document.querySelectorAll(".tft-tab").forEach((b) =>
        b.classList.toggle("active", b.dataset.tab === "main")
      );
      buildFsb61Keyboard();
      renderTab();
    });

    const applyBassLivePatch = (patch, auditionNote = 36) => {
      if (typeof audio.setBassEditConfig === "function") {
        const updated = audio.setBassEditConfig(patch);
        const lblVol = document.getElementById("lblBassVol");
        const lblSustain = document.getElementById("lblBassSustain");
        const lblComp = document.getElementById("lblBassComp");
        const lblLow = document.getElementById("lblBassLow");
        const lblMid = document.getElementById("lblBassMid");
        const lblHigh = document.getElementById("lblBassHigh");
        if (lblVol) lblVol.textContent = `${Math.round((updated.volume ?? 1) * 100)}%`;
        if (lblSustain) lblSustain.textContent = `${Math.round((updated.sustainAmount ?? 0.65) * 100)}%`;
        if (lblComp) lblComp.textContent = `${Math.round((updated.compAmount ?? 0) * 100)}%`;
        if (lblLow) lblLow.textContent = `${updated.lowDb > 0 ? "+" : ""}${updated.lowDb ?? 0} dB`;
        if (lblMid) lblMid.textContent = `${updated.midDb > 0 ? "+" : ""}${updated.midDb ?? 0} dB`;
        if (lblHigh) lblHigh.textContent = `${updated.highDb > 0 ? "+" : ""}${updated.highDb ?? 0} dB`;
        saveWorkDraft();
        if (auditionNote) {
          const prog = (sty.channelPrograms && sty.channelPrograms[11]) ?? 33;
          playStyleMelodicNote(auditionNote, 0.45, 0.9, prog, 11);
        }
      }
    };

    document.getElementById("btnBassOctDown")?.addEventListener("click", () => {
      const cur = (typeof audio.getBassEditConfig === "function" ? audio.getBassEditConfig().octave : 0) || 0;
      applyBassLivePatch({ octave: Math.max(-2, cur - 1) }, 36);
      renderCreatorTab();
    });
    document.getElementById("btnBassOctUp")?.addEventListener("click", () => {
      const cur = (typeof audio.getBassEditConfig === "function" ? audio.getBassEditConfig().octave : 0) || 0;
      applyBassLivePatch({ octave: Math.min(2, cur + 1) }, 36);
      renderCreatorTab();
    });
    document.getElementById("btnBassReset")?.addEventListener("click", () => {
      if (typeof audio.resetBassEditConfig === "function") audio.resetBassEditConfig();
      saveWorkDraft();
      renderCreatorTab();
    });
    document.getElementById("bassVolSlider")?.addEventListener("input", (e) => {
      applyBassLivePatch({ volume: Number(e.target.value) }, null);
    });
    document.getElementById("bassSustainSlider")?.addEventListener("input", (e) => {
      applyBassLivePatch({ sustainAmount: Number(e.target.value) }, 36);
    });
    document.getElementById("bassCompSlider")?.addEventListener("input", (e) => {
      applyBassLivePatch({ compAmount: Number(e.target.value) }, 36);
    });
    document.getElementById("bassLowSlider")?.addEventListener("input", (e) => {
      applyBassLivePatch({ lowDb: Number(e.target.value) }, 36);
    });
    document.getElementById("bassMidSlider")?.addEventListener("input", (e) => {
      applyBassLivePatch({ midDb: Number(e.target.value) }, 36);
    });
    document.getElementById("bassHighSlider")?.addEventListener("input", (e) => {
      applyBassLivePatch({ highDb: Number(e.target.value) }, 36);
    });

    const applyGuitarLivePatch = (patch, auditionNote = 60) => {
      if (typeof audio.setGuitarEditConfig === "function") {
        const updated = audio.setGuitarEditConfig(patch);
        const lblVol = document.getElementById("lblGuitarVol");
        const lblSustain = document.getElementById("lblGuitarSustain");
        const lblChorus = document.getElementById("lblGuitarChorus");
        const lblReverb = document.getElementById("lblGuitarReverb");
        const lblDelay = document.getElementById("lblGuitarDelay");
        const lblDrive = document.getElementById("lblGuitarDrive");
        const lblLow = document.getElementById("lblGuitarLow");
        const lblMid = document.getElementById("lblGuitarMid");
        const lblHigh = document.getElementById("lblGuitarHigh");
        if (lblVol) lblVol.textContent = `${Math.round((updated.volume ?? 1) * 100)}%`;
        if (lblSustain) lblSustain.textContent = `${Math.round((updated.sustainAmount ?? 0.65) * 100)}%`;
        if (lblChorus) lblChorus.textContent = `${Math.round((updated.chorusMix ?? 0) * 100)}%`;
        if (lblReverb) lblReverb.textContent = `${Math.round((updated.reverbMix ?? 0) * 100)}%`;
        if (lblDelay) lblDelay.textContent = `${Math.round((updated.delayMix ?? 0) * 100)}%`;
        if (lblDrive) lblDrive.textContent = `${Math.round((updated.driveAmount ?? 0) * 100)}%`;
        if (lblLow) lblLow.textContent = `${updated.lowDb > 0 ? "+" : ""}${updated.lowDb ?? 0} dB`;
        if (lblMid) lblMid.textContent = `${updated.midDb > 0 ? "+" : ""}${updated.midDb ?? 0} dB`;
        if (lblHigh) lblHigh.textContent = `${updated.highDb > 0 ? "+" : ""}${updated.highDb ?? 0} dB`;
        saveWorkDraft();
        if (auditionNote) {
          const prog = (sty.channelPrograms && sty.channelPrograms[12]) ?? 27;
          playStyleMelodicNote(auditionNote, 0.55, 0.9, prog, 12);
        }
      }
    };

    document.getElementById("btnGuitarOctDown")?.addEventListener("click", () => {
      const cur = (typeof audio.getGuitarEditConfig === "function" ? audio.getGuitarEditConfig().octave : 0) || 0;
      applyGuitarLivePatch({ octave: Math.max(-2, cur - 1) }, 60);
      renderCreatorTab();
    });
    document.getElementById("btnGuitarOctUp")?.addEventListener("click", () => {
      const cur = (typeof audio.getGuitarEditConfig === "function" ? audio.getGuitarEditConfig().octave : 0) || 0;
      applyGuitarLivePatch({ octave: Math.min(2, cur + 1) }, 60);
      renderCreatorTab();
    });
    document.getElementById("btnGuitarReset")?.addEventListener("click", () => {
      if (typeof audio.resetGuitarEditConfig === "function") audio.resetGuitarEditConfig();
      saveWorkDraft();
      renderCreatorTab();
    });
    document.getElementById("guitarVolSlider")?.addEventListener("input", (e) => {
      applyGuitarLivePatch({ volume: Number(e.target.value) }, null);
    });
    document.getElementById("guitarSustainSlider")?.addEventListener("input", (e) => {
      applyGuitarLivePatch({ sustainAmount: Number(e.target.value) }, 60);
    });
    document.getElementById("guitarChorusSlider")?.addEventListener("input", (e) => {
      applyGuitarLivePatch({ chorusMix: Number(e.target.value) }, 60);
    });
    document.getElementById("guitarReverbSlider")?.addEventListener("input", (e) => {
      applyGuitarLivePatch({ reverbMix: Number(e.target.value) }, 60);
    });
    document.getElementById("guitarDelaySlider")?.addEventListener("input", (e) => {
      applyGuitarLivePatch({ delayMix: Number(e.target.value) }, 60);
    });
    document.getElementById("guitarDriveSlider")?.addEventListener("input", (e) => {
      applyGuitarLivePatch({ driveAmount: Number(e.target.value) }, 60);
    });
    document.getElementById("guitarLowSlider")?.addEventListener("input", (e) => {
      applyGuitarLivePatch({ lowDb: Number(e.target.value) }, 60);
    });
    document.getElementById("guitarMidSlider")?.addEventListener("input", (e) => {
      applyGuitarLivePatch({ midDb: Number(e.target.value) }, 60);
    });
    document.getElementById("guitarHighSlider")?.addEventListener("input", (e) => {
      applyGuitarLivePatch({ highDb: Number(e.target.value) }, 60);
    });

    const applyOtherChannelLivePatch = (patch, audition = true) => {
      if (creatorChannel < 13 || typeof sty.updateChannelEditConfig !== "function") return;
      const updated = sty.updateChannelEditConfig(creatorChannel, patch, audio);

      const lblVol = document.getElementById("lblChVol");
      const lblPitch = document.getElementById("lblChPitch");
      const lblAttack = document.getElementById("lblChAttack");
      const lblRelease = document.getElementById("lblChRelease");
      const lblChorus = document.getElementById("lblChChorus");
      const lblReverb = document.getElementById("lblChReverb");
      const lblDelay = document.getElementById("lblChDelay");
      const lblDrive = document.getElementById("lblChDrive");
      const lblLow = document.getElementById("lblChLow");
      const lblMid = document.getElementById("lblChMid");
      const lblHigh = document.getElementById("lblChHigh");

      if (lblVol) lblVol.textContent = `${Math.round((updated.volume ?? 1) * 100)}%`;
      if (lblPitch) lblPitch.textContent = `${updated.pitchSemis > 0 ? "+" : ""}${updated.pitchSemis || 0} st`;
      if (lblAttack) lblAttack.textContent = `${Math.round((updated.attack ?? 0.01) * 1000)} ms`;
      if (lblRelease) lblRelease.textContent = `${Math.round((updated.release ?? 0.25) * 1000)} ms`;
      if (lblChorus) lblChorus.textContent = `${Math.round((updated.chorusMix ?? 0) * 100)}%`;
      if (lblReverb) lblReverb.textContent = `${Math.round((updated.reverbMix ?? 0) * 100)}%`;
      if (lblDelay) lblDelay.textContent = `${Math.round((updated.delayMix ?? 0) * 100)}%`;
      if (lblDrive) lblDrive.textContent = `${Math.round((updated.driveAmount ?? 0) * 100)}%`;
      if (lblLow) lblLow.textContent = `${updated.lowDb > 0 ? "+" : ""}${updated.lowDb ?? 0} dB`;
      if (lblMid) lblMid.textContent = `${updated.midDb > 0 ? "+" : ""}${updated.midDb ?? 0} dB`;
      if (lblHigh) lblHigh.textContent = `${updated.highDb > 0 ? "+" : ""}${updated.highDb ?? 0} dB`;

      saveWorkDraft();
      if (audition) {
        const prog = (sty.channelPrograms && sty.channelPrograms[creatorChannel]) ?? 0;
        playStyleMelodicNote(60, 0.45, 0.9, prog, creatorChannel);
      }
    };

    document.getElementById("btnChOctDown")?.addEventListener("click", () => {
      const cur = sty.getChannelEditConfig(creatorChannel).octave || 0;
      applyOtherChannelLivePatch({ octave: Math.max(-3, cur - 1) }, true);
      renderCreatorTab();
    });
    document.getElementById("btnChOctUp")?.addEventListener("click", () => {
      const cur = sty.getChannelEditConfig(creatorChannel).octave || 0;
      applyOtherChannelLivePatch({ octave: Math.min(3, cur + 1) }, true);
      renderCreatorTab();
    });
    document.getElementById("btnChEditReset")?.addEventListener("click", () => {
      if (typeof sty.resetChannelEditConfig === "function") {
        sty.resetChannelEditConfig(creatorChannel, audio);
      }
      saveWorkDraft();
      renderCreatorTab();
    });
    document.getElementById("chVolSlider")?.addEventListener("input", (e) => {
      applyOtherChannelLivePatch({ volume: Number(e.target.value) }, false);
    });
    document.getElementById("chPitchSlider")?.addEventListener("input", (e) => {
      applyOtherChannelLivePatch({ pitchSemis: Number(e.target.value) }, true);
    });
    document.getElementById("btnChPitchDown")?.addEventListener("click", () => {
      const cur = sty.getChannelEditConfig(creatorChannel).pitchSemis || 0;
      const next = Math.max(-24, cur - 1);
      const slider = document.getElementById("chPitchSlider");
      if (slider) slider.value = next;
      applyOtherChannelLivePatch({ pitchSemis: next }, true);
      renderCreatorTab();
    });
    document.getElementById("btnChPitchUp")?.addEventListener("click", () => {
      const cur = sty.getChannelEditConfig(creatorChannel).pitchSemis || 0;
      const next = Math.min(24, cur + 1);
      const slider = document.getElementById("chPitchSlider");
      if (slider) slider.value = next;
      applyOtherChannelLivePatch({ pitchSemis: next }, true);
      renderCreatorTab();
    });
    document.getElementById("chAttackSlider")?.addEventListener("input", (e) => {
      applyOtherChannelLivePatch({ attack: Number(e.target.value) }, true);
    });
    document.getElementById("chReleaseSlider")?.addEventListener("input", (e) => {
      applyOtherChannelLivePatch({ release: Number(e.target.value) }, true);
    });
    document.getElementById("chChorusSlider")?.addEventListener("input", (e) => {
      applyOtherChannelLivePatch({ chorusMix: Number(e.target.value) }, true);
    });
    document.getElementById("chReverbSlider")?.addEventListener("input", (e) => {
      applyOtherChannelLivePatch({ reverbMix: Number(e.target.value) }, true);
    });
    document.getElementById("chDelaySlider")?.addEventListener("input", (e) => {
      applyOtherChannelLivePatch({ delayMix: Number(e.target.value) }, true);
    });
    document.getElementById("chDriveSlider")?.addEventListener("input", (e) => {
      applyOtherChannelLivePatch({ driveAmount: Number(e.target.value) }, true);
    });
    document.getElementById("chLowSlider")?.addEventListener("input", (e) => {
      applyOtherChannelLivePatch({ lowDb: Number(e.target.value) }, true);
    });
    document.getElementById("chMidSlider")?.addEventListener("input", (e) => {
      applyOtherChannelLivePatch({ midDb: Number(e.target.value) }, true);
    });
    document.getElementById("chHighSlider")?.addEventListener("input", (e) => {
      applyOtherChannelLivePatch({ highDb: Number(e.target.value) }, true);
    });

    const applySpdLivePatch = (patch) => {
      if (typeof audio.setDrumWavParams === "function") {
        audio.setDrumWavParams(selectedSpdDrumNote, patch);
      }
      if (typeof sty.updateSpd20NoteConfig === "function") {
        const updated = sty.updateSpd20NoteConfig(selectedSpdDrumNote, patch, audio);
        const lblVol = document.getElementById("lblSpdVol");
        const lblPitch = document.getElementById("lblSpdPitch");
        const lblStart = document.getElementById("lblSpdStart");
        const lblEnd = document.getElementById("lblSpdEnd");
        const lblDelay = document.getElementById("lblSpdDelay");
        const lblReverb = document.getElementById("lblSpdReverb");

        if (lblVol) lblVol.textContent = `${Math.round((updated.volume ?? 1) * 100)}%`;
        if (lblPitch) lblPitch.textContent = `${updated.pitchSemis > 0 ? "+" : ""}${updated.pitchSemis || 0} st`;
        if (lblStart) lblStart.textContent = `${Math.round((updated.trimStart || 0) * 100)}%`;
        if (lblEnd) lblEnd.textContent = `${Math.round((updated.trimEnd || 1) * 100)}%`;
        if (lblDelay) lblDelay.textContent = `${Math.round((updated.delayMix || 0) * 100)}%`;
        if (lblReverb) lblReverb.textContent = `${Math.round((updated.reverbMix ?? 0.12) * 100)}%`;
        saveWorkDraft();
      }
    };

    document.getElementById("spdVolSlider")?.addEventListener("input", (e) => {
      applySpdLivePatch({ volume: Number(e.target.value) });
    });
    document.getElementById("spdPitchSlider")?.addEventListener("input", (e) => {
      applySpdLivePatch({ pitchSemis: Number(e.target.value) });
    });
    document.getElementById("btnSpdPitchDown")?.addEventListener("click", () => {
      const cur = (typeof sty.getSpd20NoteConfig === "function" ? sty.getSpd20NoteConfig(selectedSpdDrumNote).pitchSemis : 0) || 0;
      const next = Math.max(-24, cur - 1);
      const slider = document.getElementById("spdPitchSlider");
      if (slider) slider.value = next;
      applySpdLivePatch({ pitchSemis: next });
      playProDrumNote(selectedSpdDrumNote, 0.95, 0, creatorChannel);
    });
    document.getElementById("btnSpdPitchUp")?.addEventListener("click", () => {
      const cur = (typeof sty.getSpd20NoteConfig === "function" ? sty.getSpd20NoteConfig(selectedSpdDrumNote).pitchSemis : 0) || 0;
      const next = Math.min(24, cur + 1);
      const slider = document.getElementById("spdPitchSlider");
      if (slider) slider.value = next;
      applySpdLivePatch({ pitchSemis: next });
      playProDrumNote(selectedSpdDrumNote, 0.95, 0, creatorChannel);
    });
    document.getElementById("spdTrimStartSlider")?.addEventListener("input", (e) => {
      applySpdLivePatch({ trimStart: Number(e.target.value) });
    });
    document.getElementById("spdTrimEndSlider")?.addEventListener("input", (e) => {
      applySpdLivePatch({ trimEnd: Number(e.target.value) });
    });
    document.getElementById("spdDelaySlider")?.addEventListener("input", (e) => {
      applySpdLivePatch({ delayMix: Number(e.target.value) });
    });
    document.getElementById("spdReverbSlider")?.addEventListener("input", (e) => {
      applySpdLivePatch({ reverbMix: Number(e.target.value) });
    });

    document.getElementById("btnSpdTrimSilence")?.addEventListener("click", () => {
      const trimmed = typeof audio.trimDrumWavSilence === "function" ? audio.trimDrumWavSilence(selectedSpdDrumNote) : null;
      if (trimmed) {
        applySpdLivePatch(trimmed);
        const sStart = document.getElementById("spdTrimStartSlider");
        const sEnd = document.getElementById("spdTrimEndSlider");
        if (sStart) sStart.value = trimmed.trimStart;
        if (sEnd) sEnd.value = trimmed.trimEnd;
        playProDrumNote(selectedSpdDrumNote, 0.95, 0, creatorChannel);
      } else {
        notifyUser("Carga primero un WAV en esta nota SPD-20 para recortar silencios.");
      }
    });
    document.getElementById("btnSpdTestSlice")?.addEventListener("click", () => {
      playProDrumNote(selectedSpdDrumNote, 0.95, 0, creatorChannel);
    });

    document.getElementById("btnMidiLearn")?.addEventListener("click", () => {
      midiLearnActive = !midiLearnActive;
      renderCreatorTab();
    });
    document.getElementById("btnMidiOctDown")?.addEventListener("click", () => {
      if (typeof sty.stepMidiOctave === "function") sty.stepMidiOctave(-1, audio);
      saveWorkDraft();
      renderCreatorTab();
    });
    document.getElementById("btnMidiOctUp")?.addEventListener("click", () => {
      if (typeof sty.stepMidiOctave === "function") sty.stepMidiOctave(1, audio);
      saveWorkDraft();
      renderCreatorTab();
    });
    document.getElementById("midiMapChSel")?.addEventListener("change", (e) => {
      midiMappingChannel = Number(e.target.value);
      midiMappingSlot = 0;
      renderCreatorTab();
    });
    document.getElementById("midiMapSlotSel")?.addEventListener("change", (e) => {
      midiMappingSlot = Number(e.target.value);
      renderCreatorTab();
    });
    document.getElementById("btnMidiAssignNote")?.addEventListener("click", () => {
      const noteInput = document.getElementById("midiMapNoteInput");
      const newNote = Number(noteInput?.value ?? 60);
      if (typeof sty.setChannelKeyNote === "function") sty.setChannelKeyNote(midiMappingChannel, midiMappingSlot, newNote, audio);
      saveWorkDraft();
      renderCreatorTab();
    });
    document.querySelectorAll("[data-midi-fire-slot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const slotIdx = Number(btn.dataset.midiFireSlot);
        midiMappingSlot = slotIdx;
        const list = typeof sty.getMappedNotesForChannel === "function" ? sty.getMappedNotesForChannel(midiMappingChannel) : [];
        const item = list[slotIdx];
        if (item) {
          if (midiMappingChannel === 9 || midiMappingChannel === 10) {
            play61KeyDrumNote(item.mappedNote, 0.92, 0, midiMappingChannel);
          } else {
            const prog = (sty.channelPrograms && sty.channelPrograms[midiMappingChannel]) ?? state.parts.r1.program ?? 0;
            playStyleMelodicNote(item.mappedNote, 0.35, 0.9, prog, midiMappingChannel);
          }
        }
        renderCreatorTab();
      });
    });

    document.getElementById("creatorConverterPreset")?.addEventListener("change", (e) => {
      if (!e.target.value) return;
      applyPsrSxConverterPreset(e.target.value);
      renderCreatorTab();
    });

    document.getElementById("creatorStyFile")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file) return;
      await handleImportedStyFile(file);
      saveWorkDraft();
      notifyUser(`Style importado: ${sty.styleName}`);
      renderCreatorTab();
    });

    document.getElementById("spdTargetDrumNote")?.addEventListener("change", (e) => {
      selectedSpdDrumNote = Number(e.target.value);
      playProDrumNote(selectedSpdDrumNote, 0.92, 0, creatorChannel);
      saveWorkDraft();
      renderCreatorTab();
    });

    document.getElementById("creatorChSf2File")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file || typeof audio.loadSf2File !== "function") return;
      try {
        const bank = await audio.loadSf2File(file, creatorChannel);
        assignSf2PresetToOtsAndSave(
          state.activeOts,
          bank.id,
          0,
          bank.presets?.[0]?.name || ""
        );
        saveWorkDraft();
        previewStyleChannelSound(creatorChannel);
        renderCreatorTab();
      } catch (err) {
        notifyUser("No se pudo cargar el .SF2: " + err.message);
      }
    });

    document.getElementById("creatorChWavFile")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file || typeof audio.loadChannelWavFile !== "function") return;
      try {
        const defaultRoot = creatorChannel === 11 ? 36 : 60;
        await audio.loadChannelWavFile(creatorChannel, file, defaultRoot);
        saveWorkDraft();
        previewStyleChannelSound(creatorChannel);
        renderCreatorTab();
      } catch (err) {
        notifyUser("No se pudo cargar el .WAV en el canal: " + err.message);
      }
    });

    const handleSpdWavChange = async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file || typeof audio.loadDrumWavFile !== "function") return;
      const targetNote = selectedSpdDrumNote;
      try {
        const cfg = typeof sty.getSpd20NoteConfig === "function" ? sty.getSpd20NoteConfig(targetNote) : {};
        await audio.loadDrumWavFile(targetNote, file);
        if (typeof audio.setDrumWavParams === "function") {
          audio.setDrumWavParams(targetNote, cfg);
        }
        playProDrumNote(targetNote, 0.95, 0, creatorChannel);
        selectedSpdDrumNote = findNextFreeSpdDrumNote(targetNote);
        saveWorkDraft();
        renderCreatorTab();
      } catch (err) {
        notifyUser("No se pudo decodificar el WAV: " + err.message);
      }
    };

    document.getElementById("creatorSpdWavFile")?.addEventListener("change", handleSpdWavChange);
    document.getElementById("creatorSpdWavFileInline")?.addEventListener("change", handleSpdWavChange);

    document.getElementById("btnCreatorAudition")?.addEventListener("click", () => {
      if (creatorChannel === 9 || creatorChannel === 10) {
        play61KeyDrumNote(selectedSpdDrumNote, 0.95, 0, creatorChannel);
      } else {
        previewStyleChannelSound(creatorChannel);
      }
    });

    document.getElementById("btnCreatorMute")?.addEventListener("click", () => {
      toggleChannelMute(creatorChannel);
      renderCreatorTab();
    });

    document.getElementById("btnCreatorSolo")?.addEventListener("click", () => {
      toggleChannelSolo(creatorChannel);
      renderCreatorTab();
    });

    document.querySelectorAll("[data-audition-note]").forEach((lbl) => {
      lbl.addEventListener("click", () => {
        const note = Number(lbl.dataset.auditionNote);
        if (creatorChannel === 9 || creatorChannel === 10) {
          selectedSpdDrumNote = note;
          playProDrumNote(note, 0.95, 0, creatorChannel);
          renderCreatorTab();
        } else {
          const prog = (sty.channelPrograms && sty.channelPrograms[creatorChannel]) ?? 27;
          playStyleMelodicNote(renderStyleNoteForChord(note, sty.currentChord), 0.35, 0.9, prog, creatorChannel);
        }
      });
    });

    document.getElementById("creatorFolderSel")?.addEventListener("change", (e) => {
      creatorStyleFolder = e.target.value;
      libraryFilter = creatorStyleFolder;
      renderCreatorTab();
    });

    document.getElementById("btnNewStyleFolder")?.addEventListener("click", () => {
      const folderName = prompt("Nombre de carpeta para tus styles:", creatorStyleFolder);
      if (folderName && folderName.trim()) {
        creatorStyleFolder = folderName.trim().slice(0, 24);
        libraryFilter = creatorStyleFolder;
        saveCurrentStyleToFolder(creatorStyleFolder);
        renderCreatorTab();
      }
    });

    document.getElementById("creatorStyleInFolderSel")?.addEventListener("change", (e) => {
      if (e.target.value) {
        applyLibraryStyle(e.target.value, "MAIN A");
        renderCreatorTab();
      }
    });

    document.getElementById("btnSaveStyleFolder")?.addEventListener("click", () => {
      const customName = prompt("Nombre del style:", sty.styleName || "Style Creado");
      if (customName && customName.trim()) {
        sty.styleName = customName.trim().slice(0, 32);
        if (el.lcdStyleName) el.lcdStyleName.textContent = sty.styleName;
      }
      const saved = saveCurrentStyleToFolder(creatorStyleFolder);
      notifyUser(`Guardado "${saved.name}" en "${saved.folder}".`);
      renderCreatorTab();
    });

    document.getElementById("btnCreatorStartStop")?.addEventListener("click", () => {
      if (isPlaying) stopPlayback();
      else startPlayback();
      syncCreatorStartStopUi();
    });

    document.getElementById("creatorChVoice")?.addEventListener("change", (e) => {
      const val = String(e.target.value || "");
      if (val.startsWith("gm:")) {
        const prog = Number(val.slice(3)) || 0;
        sty.channelPrograms[creatorChannel] = prog;
        if (typeof audio.clearChannelSample === "function") audio.clearChannelSample(creatorChannel);
      } else if (val.startsWith("sf2:")) {
        const parts = val.split(":");
        const bankId = parts[1];
        const pIdx = Number(parts[2]);
        const bank = (audio.sf2Banks || []).find((b) => b.id === bankId);
        const preset = bank?.presets?.[pIdx];
        if (typeof audio.assignChannelSample === "function") {
          audio.assignChannelSample(creatorChannel, {
            type: "sf2",
            bankId,
            presetIndex: pIdx,
            label: `[SF2] ${bank?.name || "SF2"} - ${preset?.name || `Preset ${pIdx + 1}`}`
          });
        }
      } else if (val.startsWith("wav:")) {
        const wavId = val.slice(4);
        const wavEntry = (audio.channelWavSamples || []).find((w) => w.id === wavId);
        if (wavEntry && typeof audio.assignChannelSample === "function") {
          audio.assignChannelSample(creatorChannel, {
            type: "wav",
            wavId: wavEntry.id,
            name: wavEntry.name,
            rootKey: wavEntry.rootKey ?? 60,
            label: `[WAV] ${wavEntry.name}`
          });
        }
      }
      saveWorkDraft();
      previewStyleChannelSound(creatorChannel);
      renderCreatorTab();
    });

    document.getElementById("creatorBarsLen")?.addEventListener("change", (e) => {
      const nextBars = Number(e.target.value);
      ensureSectionBars(sec, nextBars);
      creatorBarView = 0;
      setSection(sec, true);
      renderCreatorTab();
    });

    document.getElementById("btnAddBarPlus1")?.addEventListener("click", () => {
      const nextBars = Math.min(8, totalBars + 1);
      ensureSectionBars(sec, nextBars);
      creatorBarView = nextBars - 1;
      saveWorkDraft();
      if (el.lcdSectionBadge) el.lcdSectionBadge.textContent = `${sec} (${nextBars}B)`;
      notifyUser(`Compás añadido: ahora ${sec} tiene ${nextBars}C (editando C${nextBars}).`);
      renderCreatorTab();
    });

    document.querySelectorAll("[data-bar-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        creatorBarView = Number(btn.dataset.barIdx);
        renderCreatorTab();
      });
    });

    document.getElementById("btnDupBar")?.addEventListener("click", () => {
      if (typeof sty.duplicateBar1ToAll === "function") sty.duplicateBar1ToAll(sec, creatorChannel);
      saveWorkDraft();
      renderCreatorTab();
    });

    document.getElementById("btnCopyCh")?.addEventListener("click", () => {
      if (typeof sty.copyChannel === "function") sty.copyChannel(sec, creatorChannel);
      notifyUser(`Canal ${CHANNEL_ROLE_LABELS[creatorChannel] || `CH ${creatorChannel}`} (${sec}) copiado.`);
    });

    document.getElementById("btnPasteCh")?.addEventListener("click", () => {
      if (typeof sty.pasteChannel !== "function" || !sty.pasteChannel(sec, creatorChannel)) {
        notifyUser("Primero copia un canal con 'Copiar'.");
        return;
      }
      saveWorkDraft();
      renderCreatorTab();
    });

    document.getElementById("btnQuantize")?.addEventListener("click", () => {
      cycleQuantizeMode();
      const q = getQuantizeStateSafe();
      if (q.enabled && q.resolution !== "off") {
        const divisor =
          q.resolution === "1/4"
            ? 4
            : q.resolution === "1/8"
            ? 2
            : q.resolution === "1/12"
            ? 4 / 3
            : 1;
        if (typeof sty.quantizeChannel === "function") {
          sty.quantizeChannel(sec, creatorChannel, divisor);
        }
      }
      saveWorkDraft();
      renderCreatorTab();
    });

    document.getElementById("btnClearBar")?.addEventListener("click", () => {
      if (typeof sty.clearChannel === "function") sty.clearChannel(sec, creatorChannel, creatorBarView);
      saveWorkDraft();
      renderCreatorTab();
    });

    document.getElementById("btnRecLive")?.addEventListener("click", () => {
      isRecording = !isRecording;
      if (isRecording && !isPlaying) startPlayback();
      renderCreatorTab();
    });

    document.getElementById("btnExportSty")?.addEventListener("click", () => {
      saveCurrentStyleToFolder(creatorStyleFolder);
      if (typeof sty.exportStyBlob === "function") {
        const blob = sty.exportStyBlob(Number(el.inputTempo?.value) || 100);
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${(sty.styleName || "style_c_major").toLowerCase().replace(/[^a-z0-9]+/gi, "_")}.sty`;
        a.click();
        URL.revokeObjectURL(url);
        notifyUser("Archivo .STY exportado.");
      }
    });

    document.querySelectorAll("[data-grid-step]").forEach((cell) => {
      cell.addEventListener("click", () => {
        const s = Number(cell.dataset.gridStep);
        const note = Number(cell.dataset.gridNote);
        if (typeof sty.toggleStepNote === "function") sty.toggleStepNote(sec, creatorChannel, s, note);
        saveWorkDraft();
        if (creatorChannel === 9 || creatorChannel === 10) {
          selectedSpdDrumNote = note;
          playProDrumNote(note, 0.95, s, creatorChannel);
          cell.classList.toggle("has-note");
        } else {
          const prog = (sty.channelPrograms && sty.channelPrograms[creatorChannel]) ?? 27;
          playStyleMelodicNote(renderStyleNoteForChord(note, sty.currentChord), 0.25, 0.88, prog, creatorChannel);
          cell.classList.toggle("has-note");
        }
      });
    });
  }

  function renderLatencyTab() {
    syncOtsBankUi();
    const m = typeof audio.getLatencyMetrics === "function"
      ? audio.getLatencyMetrics()
      : { sampleRate: 44100, outputMs: "5.8", totalWiredMs: "12", estimatedBluetoothMs: "120" };
    el.tabContent.innerHTML = `
      <div class="sx-tile-header"><span>UTILITY — AUDIO BUFFER</span><span>${m.sampleRate} Hz</span></div>
      <div class="sx-tile">
        <div>
          <label>Buffer Size:
            <select id="bufferSelect" class="tft-select-sm">
              ${[128, 256, 512, 1024]
                .map((sz) => `<option value="${sz}" ${sz === audio.bufferSize ? "selected" : ""}>${sz} samples</option>`)
                .join("")}
            </select>
          </label>
        </div>
        <div class="sx-tile-sub">Salida buffer: <strong>${m.outputMs} ms</strong> | USB OTG: <strong>~${m.totalWiredMs} ms</strong> | Bluetooth: <strong>~${m.estimatedBluetoothMs} ms</strong></div>
      </div>
    `;

    document.getElementById("bufferSelect")?.addEventListener("change", (e) => {
      if (typeof audio.setBufferSize === "function") audio.setBufferSize(Number(e.target.value));
      renderLatencyTab();
    });
  }

  function renderTab() {
    syncCreatorFullScreenLayout();
    if (activeTab === "mixer") return renderMixerTab();
    if (activeTab === "sounds") return renderSoundsTab();
    if (activeTab === "files") return renderFilesTab();
    if (activeTab === "creator") return renderCreatorTab();
    if (activeTab === "latency") return renderLatencyTab();
    return renderMainTab();
  }

  function buildFsb61Keyboard() {
    if (!el.keyboard) return;
    const whiteNotes = [0, 2, 4, 5, 7, 9, 11];
    const whiteNames = ["C", "D", "E", "F", "G", "A", "B"];
    const blackMap = { 0: 1, 2: 3, 5: 6, 7: 8, 9: 10 };
    const drumModeNow = isDrumKeyboardActive();
    const { cfg: activeSplit } = getActiveSplitConfig();
    const drumTable =
      drumModeNow && typeof window.get61KeyDrumTable === "function"
        ? window.get61KeyDrumTable(36, audio.activeDrumKitBank || { msb: 127, lsb: 0, program: 1 })
        : [];
    const drumByKey = new Map(drumTable.map((row) => [Number(row.keyNote), row]));

    el.keyboard.innerHTML = "";

    let whiteIndex = 0;
    const totalWhites = 39;

    for (let oct = 1; oct <= 6; oct++) {
      for (let i = 0; i < 7; i++) {
        const midi = (oct + 1) * 12 + whiteNotes[i];
        if (midi > 91) break;
        const isSplitLower = !drumModeNow && activeSplit.splitEnabled && midi < activeSplit.splitPoint;
        const isChordSplit = !drumModeNow && !activeSplit.splitEnabled && midi >= 24 && midi <= 41;
        const drumInfo = drumByKey.get(midi);
        const wKey = document.createElement("div");
        wKey.className = `key-white ${isChordSplit || isSplitLower ? "split-zone" : ""}`;
        wKey.style.left = `${(whiteIndex / totalWhites) * 100}%`;
        wKey.style.width = `${100 / totalWhites}%`;
        wKey.dataset.note = midi;
        if (drumModeNow) {
          const shortDrum = (drumInfo?.name || `N${midi}`).replace(/\s*\(\d+\)/, "");
          wKey.innerHTML = `<span style="font-size:8px;line-height:1.05;display:block;padding:0 1px;overflow:hidden;text-overflow:ellipsis;">${shortDrum}</span><span>${whiteNames[i]}${oct}</span>`;
        } else {
          wKey.textContent = `${whiteNames[i]}${oct}`;
        }

        const onPress = (e) => {
          e.preventDefault();
          wKey.classList.add("pressed");
          const voiceId = `kb:${midi}`;
          playLeadOrLeftNote(midi, 0.88, null, voiceId);
          if (!drumModeNow && activeTab === "creator" && creatorChannel >= 11 && (isRecording || multiKeyChordCapture)) {
            const noteToAdd = renderStyleNoteForChord(midi, sty.currentChord);
            extractNotesToSty([noteToAdd], currentStep);
            renderCreatorTab();
          } else if (drumModeNow && isRecording) {
            const drumNote = drumInfo?.drumNote ?? midi;
            recordLiveNoteQuantized(sty.currentSection, creatorChannel, currentStep, drumNote);
          }
        };
        const onRelease = () => {
          wKey.classList.remove("pressed");
          releaseLeadOrLeftNote(midi, null, `kb:${midi}`);
        };

        wKey.addEventListener("pointerdown", onPress);
        wKey.addEventListener("pointerup", onRelease);
        wKey.addEventListener("pointerleave", onRelease);
        wKey.addEventListener("pointercancel", onRelease);

        el.keyboard.appendChild(wKey);

        if (blackMap[i] !== undefined && midi + 1 <= 91) {
          const bMidi = midi + 1;
          const bIsSplitLower = !drumModeNow && activeSplit.splitEnabled && bMidi < activeSplit.splitPoint;
          const bIsChordSplit = !drumModeNow && !activeSplit.splitEnabled && bMidi >= 24 && bMidi <= 41;
          const bDrumInfo = drumByKey.get(bMidi);
          const bKey = document.createElement("div");
          bKey.className = `key-black ${bIsChordSplit || bIsSplitLower ? "split-zone" : ""}`;
          bKey.style.left = `${((whiteIndex + 0.68) / totalWhites) * 100}%`;
          bKey.style.width = `${(100 / totalWhites) * 0.64}%`;
          bKey.dataset.note = bMidi;
          if (drumModeNow) {
            const shortBlack = (bDrumInfo?.name || `#${bMidi}`).split(" ")[0];
            bKey.innerHTML = `<span style="font-size:7.5px;line-height:1;">${shortBlack}</span>`;
          }

          const onBPress = (e) => {
            e.preventDefault();
            e.stopPropagation();
            bKey.classList.add("pressed");
            const voiceId = `kb:${bMidi}`;
            playLeadOrLeftNote(bMidi, 0.88, null, voiceId);
            if (!drumModeNow && activeTab === "creator" && creatorChannel >= 11 && (isRecording || multiKeyChordCapture)) {
              const noteToAdd = renderStyleNoteForChord(bMidi, sty.currentChord);
              extractNotesToSty([noteToAdd], currentStep);
              renderCreatorTab();
            } else if (drumModeNow && isRecording) {
              const drumNote = bDrumInfo?.drumNote ?? bMidi;
              recordLiveNoteQuantized(sty.currentSection, creatorChannel, currentStep, drumNote);
            }
          };
          const onBRelease = () => {
            bKey.classList.remove("pressed");
            releaseLeadOrLeftNote(bMidi, null, `kb:${bMidi}`);
          };

          bKey.addEventListener("pointerdown", onBPress);
          bKey.addEventListener("pointerup", onBRelease);
          bKey.addEventListener("pointerleave", onBRelease);
          bKey.addEventListener("pointercancel", onBRelease);

          el.keyboard.appendChild(bKey);
        }

        whiteIndex++;
      }
    }
  }

  function initMidi() {
    if (!navigator.requestMIDIAccess) {
      if (el.midiStatus) el.midiStatus.textContent = "MIDI: No soportado";
      return;
    }

    navigator.requestMIDIAccess().then(
      (access) => {
        const updateDevices = () => {
          const inputs = Array.from(access.inputs.values());
          if (el.midiStatus) {
            el.midiStatus.textContent =
              inputs.length > 0 ? `MIDI: ${inputs[0].name}` : "MIDI: Listo (USB/BT)";
          }
          inputs.forEach((inp) => {
            inp.onmidimessage = (msg) => {
              const [status, d1, d2] = msg.data;
              const cmd = status & 0xf0;
              const ch = (status & 0x0f) + 1;

              if (cmd === 0x90 && d2 > 0) {
                if (activeTab === "creator" && midiLearnActive) {
                  midiMappingChannel = ch;
                  if (typeof sty.setChannelKeyNote === "function") {
                    sty.setChannelKeyNote(ch, midiMappingSlot, d1, audio);
                  }
                  midiLearnActive = false;
                  saveWorkDraft();
                  renderCreatorTab();
                }

                const voiceId = `midi:${ch}:${d1}`;
                playLeadOrLeftNote(d1, d2 / 127, ch, voiceId);
                if (isRecording) {
                  const sec = sty.currentSection;
                  const targetCh = ch >= 9 && ch <= 16 ? ch : creatorChannel;
                  const noteToRec =
                    targetCh === 9 || targetCh === 10
                      ? d1
                      : renderStyleNoteForChord(d1, sty.currentChord);
                  recordLiveNoteQuantized(sec, targetCh, currentStep, noteToRec);
                } else if (activeTab === "creator" && creatorChannel >= 11 && multiKeyChordCapture) {
                  const noteToRec = renderStyleNoteForChord(d1, sty.currentChord);
                  extractNotesToSty([noteToRec], currentStep);
                  renderCreatorTab();
                }
              } else if (cmd === 0x80 || (cmd === 0x90 && d2 === 0)) {
                releaseLeadOrLeftNote(d1, ch, `midi:${ch}:${d1}`);
              } else if (cmd === 0xe0) {
                const bend14 = ((d2 & 0x7f) << 7) | (d1 & 0x7f);
                const norm = (bend14 - 8192) / 8192;
                state.pitchBendSemis = Math.round(norm * 2);
                if (typeof audio.setPitchBend === "function") audio.setPitchBend(norm);
              }
            };
          });
        };

        updateDevices();
        access.onstatechange = updateDevices;
      },
      () => {
        if (el.midiStatus) el.midiStatus.textContent = "MIDI: Permiso denegado";
      }
    );
  }

  function bindHardwareEvents() {
    el.btnStartStop?.addEventListener("click", () => {
      if (isPlaying) stopPlayback();
      else startPlayback();
    });

    el.btnTapTempo?.addEventListener("click", () => {
      const now = performance.now();
      tapTimes = tapTimes.filter((t) => now - t < 2500);
      tapTimes.push(now);
      if (tapTimes.length >= 2) {
        const intervals = [];
        for (let i = 1; i < tapTimes.length; i++) intervals.push(tapTimes[i] - tapTimes[i - 1]);
        const avgMs = intervals.reduce((a, b) => a + b, 0) / intervals.length;
        const bpm = Math.max(40, Math.min(280, Math.round(60000 / avgMs)));
        sty.tempo = bpm;
        if (el.inputTempo) el.inputTempo.value = bpm;
        saveWorkDraft();
      }
    });

    el.inputTempo?.addEventListener("change", (e) => {
      const bpm = Math.max(40, Math.min(280, Number(e.target.value) || 100));
      sty.tempo = bpm;
      e.target.value = bpm;
      saveWorkDraft();
    });

    document.getElementById("btnAcmp")?.addEventListener("click", (e) => {
      state.acmp = !state.acmp;
      e.currentTarget.classList.toggle("active", state.acmp);
    });

    document.getElementById("btnAutoFill")?.addEventListener("click", (e) => {
      state.autoFill = !state.autoFill;
      e.currentTarget.classList.toggle("active", state.autoFill);
    });

    document.getElementById("btnSyncStart")?.addEventListener("click", (e) => {
      state.syncStart = !state.syncStart;
      e.currentTarget.classList.toggle("active", state.syncStart);
    });

    document.getElementById("btnSyncStop")?.addEventListener("click", (e) => {
      state.syncStop = !state.syncStop;
      e.currentTarget.classList.toggle("active", state.syncStop);
    });

    document.getElementById("btnLeftHold")?.addEventListener("click", (e) => {
      state.leftHold = !state.leftHold;
      e.currentTarget.classList.toggle("active", state.leftHold);
    });

    document.getElementById("btnHarmony")?.addEventListener("click", (e) => {
      state.harmony = !state.harmony;
      e.currentTarget.classList.toggle("active", state.harmony);
    });

    document.getElementById("btnPartR1")?.addEventListener("click", (e) => {
      state.parts.r1.on = !state.parts.r1.on;
      e.currentTarget.classList.toggle("active", state.parts.r1.on);
    });

    document.getElementById("btnPartR2")?.addEventListener("click", (e) => {
      state.parts.r2.on = !state.parts.r2.on;
      e.currentTarget.classList.toggle("active", state.parts.r2.on);
    });

    document.getElementById("btnPartLeft")?.addEventListener("click", (e) => {
      state.parts.left.on = !state.parts.left.on;
      e.currentTarget.classList.toggle("active", state.parts.left.on);
    });

    document.getElementById("btnBankPrev")?.addEventListener("click", () => stepMemoryBank(-1));
    document.getElementById("btnBankNext")?.addEventListener("click", () => stepMemoryBank(1));

    document.getElementById("btnOpenCreatorMode")?.addEventListener("click", () => {
      if (typeof audio.ensureContext === "function") audio.ensureContext();
      if (typeof sty.enterCreatorMode === "function") sty.enterCreatorMode();
      activeTab = "creator";
      syncCreatorFullScreenLayout();
      document.querySelectorAll(".tft-tab").forEach((b) =>
        b.classList.toggle("active", b.dataset.tab === "creator")
      );
      buildFsb61Keyboard();
      renderCreatorTab();
    });

    document.querySelectorAll(".style-sec").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sec = btn.dataset.section;
        if (state.syncStart && !isPlaying && (sec.startsWith("MAIN") || sec.startsWith("INTRO"))) {
          setSection(sec, true);
          startPlayback();
        } else {
          setSection(sec, false);
        }
      });
    });

    document.querySelectorAll(".ots-btn").forEach((btn, idx) => {
      const slotIndex = btn.dataset.ots !== undefined ? Number(btn.dataset.ots) : idx;
      btn.addEventListener("click", () => applyOts(slotIndex));
    });

    document.querySelectorAll(".pad-btn").forEach((btn, idx) => {
      const slotIndex = btn.dataset.pad !== undefined ? Number(btn.dataset.pad) : idx;
      btn.addEventListener("click", () => {
        if (padAssignMode) openPadSampleSelector(slotIndex);
        else triggerMemoryPad(slotIndex);
      });
    });

    document.querySelectorAll(".chord-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sym = btn.dataset.chord;
        setChord(sym);
        if (state.syncStart && !isPlaying && state.acmp) startPlayback();
      });
    });

    document.querySelectorAll(".tft-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.dataset.tab;
        if (activeTab === "creator" && typeof sty.enterCreatorMode === "function") {
          sty.enterCreatorMode();
        } else if (activeTab !== "creator" && typeof sty.exitCreatorToNormal === "function") {
          sty.exitCreatorToNormal();
        }
        syncCreatorFullScreenLayout();
        document.querySelectorAll(".tft-tab").forEach((b) => b.classList.toggle("active", b === btn));
        buildFsb61Keyboard();
        renderTab();
      });
    });

    document.getElementById("btnTransDown")?.addEventListener("click", () => {
      state.transpose = Math.max(-12, state.transpose - 1);
      if (el.transposeVal) el.transposeVal.textContent = state.transpose > 0 ? `+${state.transpose}` : `${state.transpose}`;
    });

    document.getElementById("btnTransUp")?.addEventListener("click", () => {
      state.transpose = Math.min(12, state.transpose + 1);
      if (el.transposeVal) el.transposeVal.textContent = state.transpose > 0 ? `+${state.transpose}` : `${state.transpose}`;
    });

    el.masterVolume?.addEventListener("input", (e) => {
      if (typeof audio.setMasterVolume === "function") audio.setMasterVolume(Number(e.target.value));
    });
  }

  window.addEventListener("beforeunload", () => {
    saveWorkDraft();
    saveMemoryBanks();
  });

  bindHardwareEvents();
  syncActiveDrumKitFromEngine();
  syncOtsBankUi();
  buildFsb61Keyboard();
  renderTab();
  initMidi();
})();
