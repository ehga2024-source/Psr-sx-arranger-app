(function () {
  if (!window.AudioEngine || !window.StyEngine) return;

  const audio = new window.AudioEngine();
  const sty = new window.StyEngine();

  if (typeof audio.setOtsSilentOnAssign === "function") audio.setOtsSilentOnAssign(true);
  if (typeof sty.setOtsSilentOnAssign === "function") sty.setOtsSilentOnAssign(true);

  // ==================== CONSTANTES ====================
  const BANK_COUNT = 15;
  const STORAGE_BANKS_KEY = "psr_sx_memory_banks_15_v1_cmaj";
  const STORAGE_CREATED_STYLES_KEY = "psr_sx_created_styles_v2";
  const STORAGE_WORK_DRAFT_KEY = "psr_sx_active_work_draft_v1";
  const STORAGE_FULL_BACKUP_KEY = "psr_sx_personal_full_backup_v1";

  const PITCH_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  const BLACK_SEMITONES = new Set([1, 3, 6, 8, 10]);

  const MIDI_C2_TO_C3_NOTES = [
    { note: 36, label: "C2" }, { note: 37, label: "C#2" }, { note: 38, label: "D2" },
    { note: 39, label: "D#2" }, { note: 40, label: "E2" }, { note: 41, label: "F2" },
    { note: 42, label: "F#2" }, { note: 43, label: "G2" }, { note: 44, label: "G#2" },
    { note: 45, label: "A2" }, { note: 46, label: "A#2" }, { note: 47, label: "B2" },
    { note: 48, label: "C3" }
  ];

  const FALLBACK_VOICES = {
    0: "001: Acoustic Grand Piano", 4: "005: Electric Piano 1", 21: "022: Accordion",
    23: "024: Tango Accordion", 24: "025: Acoustic Guitar (Nylon)", 25: "026: Acoustic Guitar (Steel)",
    27: "028: Electric Guitar (Clean)", 28: "029: Electric Guitar (Muted)", 32: "033: Acoustic Bass",
    33: "034: Electric Bass (Finger)", 34: "035: Electric Bass (Pick)", 36: "037: Slap Bass 1",
    48: "049: String Ensemble 1", 49: "050: String Ensemble 2", 56: "057: Trumpet",
    61: "062: Brass Section", 73: "074: Flute", 81: "082: Lead 2 (Sawtooth)"
  };

  const FALLBACK_DRUMS = [
    { note: 36, short: "Kick (36)" }, { note: 38, short: "Snare (38)" }, { note: 37, short: "Side Stick (37)" },
    { note: 42, short: "HH Closed (42)" }, { note: 44, short: "HH Pedal (44)" }, { note: 46, short: "HH Open (46)" },
    { note: 49, short: "Crash (49)" }, { note: 51, short: "Ride (51)" }, { note: 50, short: "Hi Tom (50)" },
    { note: 47, short: "Mid Tom (47)" }, { note: 43, short: "Low Tom (43)" }, { note: 41, short: "Floor Tom (41)" },
    { note: 56, short: "Cowbell (56)" }, { note: 60, short: "Hi Bongo (60)" }, { note: 61, short: "Low Bongo (61)" },
    { note: 62, short: "Conga Mute (62)" }, { note: 63, short: "Conga Open (63)" }, { note: 64, short: "Low Conga (64)" },
    { note: 73, short: "Güiro Short (73)" }, { note: 74, short: "Güiro Long (74)" }, { note: 75, short: "Claves (75)" }
  ];

  const CHANNEL_SHORT_BUTTONS = [
    { ch: 10, label: "BAT 1" }, { ch: 9, label: "BAT 2" }, { ch: 11, label: "BASS" },
    { ch: 12, label: "GUITAR" }, { ch: 13, label: "KEYS" }, { ch: 14, label: "STRINGS" },
    { ch: 15, label: "BRASS" }, { ch: 16, label: "ACCORD" }
  ];

  const CHANNEL_ROLE_LABELS = {
    9: "BAT 2 (PERC)", 10: "BAT 1 (DRUM)", 11: "BASS", 12: "GUITAR",
    13: "PIANO / KEYS", 14: "STRINGS / PAD", 15: "BRASS / LEAD", 16: "ACCORDION / PHR"
  };

  const PSR_SX_CONVERTER_MODES = {
    xg_live: { label: "XG Live! / Sweet", programs: { 11: 33, 12: 27, 13: 0, 14: 48, 15: 61, 16: 21 } },
    gm_band: { label: "GM Standard Band", programs: { 11: 34, 12: 25, 13: 4, 14: 49, 15: 62, 16: 81 } },
    bachata_sx: { label: "Guitar & Bass SX", programs: { 11: 33, 12: 24, 13: 27, 14: 48, 15: 25, 16: 49 } },
    band_keys_sx: { label: "Keys, Brass & Acc SX", programs: { 11: 33, 12: 27, 13: 0, 14: 61, 15: 21, 16: 56 } }
  };

  // ==================== ESTADO ====================
  let isPlaying = false;
  let stepTimer = null;
  let currentStep = 0;
  let activeTab = "main";
  let creatorSubTab = "grid";
  let creatorLoopBar = false;
  let creatorDeleteOneMode = false;
  let copiedBarData = null;
  const creatorUndoStack = [];
  let korgEditExpanded = false;
  let creatorDrumEditExpanded = false;
  let creatorChannelEditOpen = true;
  let creatorChannel = 10;
  let creatorBarView = 0;
  let creatorZoomX = 1.0;
  let creatorZoomY = 1.0;
  let midiMappingZoom = 1.0;
  let isRecording = false;
  let tapTimes = [];
  let libraryFilter = "ALL";
  let editingStyleId = null;
  let activeSoundFolder = "roland_xp10";
  let soundSearchQuery = "";
  let targetPadForAssign = 0;
  let padQuickAssignOpen = false;
  let padAssignMode = false;
  let renamingBankIndex = null;
  let creatorStyleFolder = "Mis Styles";
  let selectedSpdDrumNote = 36;
  let selectedConverterMode = "";
  let midiMappingChannel = 10;
  let midiMappingSlot = 0;
  let midiLearnActive = false;
  let lastArmedScrollSnap = null;
  let barTripletMap = {};
  let sectionExtraBarsMap = {};
  let drumPieceEditMap = {};
  let creatorChannelOctaves = { 11: 0, 12: 0, 13: 0, 14: 0, 15: 0, 16: 0 };
  let creatorChannelFxMap = {};

  if (!audio.drumWavMap || typeof audio.drumWavMap !== "object") audio.drumWavMap = {};
  if (!audio.drumWavNames || typeof audio.drumWavNames !== "object") audio.drumWavNames = {};
  if (!audio.channelSampleMap || typeof audio.channelSampleMap !== "object") audio.channelSampleMap = {};
  if (!Array.isArray(audio.channelWavSamples)) audio.channelWavSamples = [];

  sty.currentChord = sty.currentChord || "C";
  if (!sty.channelPrograms) sty.channelPrograms = { 11: 33, 12: 27, 13: 0, 14: 48, 15: 61, 16: 21 };
  if (!sty.channelBanks) sty.channelBanks = {};
  if (!sty.channelEditSettings || typeof sty.channelEditSettings !== "object") sty.channelEditSettings = {};

  function makeEmptyPads() {
    return [0, 1, 2, 3].map((i) => ({
      label: `PAD ${i + 1}`,
      sourceType: "gm",
      sampleUid: "",
      styleId: "",
      section: "MAIN A",
      customSoundProgram: null,
      customSoundName: "",
      customSoundNote: 60,
      customIsDrum: false,
      sf2BankId: "",
      sf2PresetIndex: -1,
      sf2Enabled: false
    }));
  }

  function defaultMemoryBanks() {
    return Array.from({ length: BANK_COUNT }, (_, i) => {
      const code = `B${String(i + 1).padStart(2, "0")}`;
      return {
        id: code,
        name: i === 0 ? "EVER SAMPLES" : `BANK ${String(i + 1).padStart(2, "0")}`,
        styleId: "",
        section: "MAIN A",
        pads: makeEmptyPads()
      };
    });
  }

  function normalizeBanks(rawBanks) {
    const fallback = defaultMemoryBanks();
    if (!Array.isArray(rawBanks) || rawBanks.length === 0) return fallback;
    return fallback.map((base, i) => {
      const item = rawBanks[i];
      if (!item || typeof item !== "object") return base;
      const pads = Array.isArray(item.pads) && item.pads.length === 4
        ? item.pads.map((p, pIdx) => {
            const uid = p?.sampleUid || "";
            const parsedBankId = p?.sf2BankId || (uid.startsWith("sf2:") ? uid.split(":")[1] : "");
            const parsedPresetIdx =
              typeof p?.sf2PresetIndex === "number"
                ? p.sf2PresetIndex
                : uid.startsWith("sf2:")
                ? Number(uid.split(":")[2]) || 0
                : -1;
            const isSf2 = p?.sourceType === "sf2" || uid.startsWith("sf2:") || parsedPresetIdx >= 0;
            return {
              ...base.pads[pIdx],
              ...(p && typeof p === "object" ? p : {}),
              sourceType: isSf2 ? "sf2" : p?.sourceType || "gm",
              sampleUid: isSf2 && !uid && parsedBankId ? `sf2:${parsedBankId}:${Math.max(0, parsedPresetIdx)}` : uid,
              sf2BankId: parsedBankId,
              sf2PresetIndex: parsedPresetIdx,
              sf2Enabled: Boolean(isSf2 && (p?.sf2Enabled ?? true))
            };
          })
        : base.pads;

      return {
        id: base.id,
        name: String(item.name || base.name).slice(0, 18),
        styleId: item.styleId || "",
        section: item.section || "MAIN A",
        pads
      };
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
      r1: { on: true, program: 21, vol: 100, mute: false, solo: false },
      r2: { on: false, program: 61, vol: 90, mute: false, solo: false },
      left: { on: true, program: 33, vol: 95, mute: false, solo: false }
    },
    otsPresets: [
      { r1: 21, r2: 61, r2On: false, label: "OTS 1: Accordion" },
      { r1: 61, r2: 56, r2On: true, label: "OTS 2: Brass" },
      { r1: 0, r2: 48, r2On: true, label: "OTS 3: Piano + Strings" },
      { r1: 27, r2: 33, r2On: false, label: "OTS 4: Clean Gtr + Bass" }
    ],
    activeOts: 0,
    channelVolumes: { 9: 108, 10: 116, 11: 112, 12: 88, 13: 84, 14: 78, 15: 88, 16: 88 },
    channelMuted: { 9: false, 10: false, 11: false, 12: false, 13: false, 14: false, 15: false, 16: false },
    channelSolo: { 9: false, 10: false, 11: false, 12: false, 13: false, 14: false, 15: false, 16: false },
    eq: { low: 2, mid: 0, high: 2 }
  };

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

  // ==================== UTILIDADES COMPARTIDAS ====================
  const deepClone = (obj) => JSON.parse(JSON.stringify(obj));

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

  function unlockAudioContextSync() {
    if (typeof audio.ensureContext === "function") audio.ensureContext();
    const ctx = audio.ctx || audio.audioCtx || window.audioCtx || null;
    if (ctx && ctx.state === "suspended" && typeof ctx.resume === "function") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function removeMultiPadDomSections() {
    document.querySelectorAll("section, div, .control-block, .sx-tile").forEach((node) => {
      if (node.id === "tabContent" || node.classList.contains("workstation-shell")) return;
      const txt = (node.textContent || "").toUpperCase();
      if (txt.includes("MULTI PAD CONTROL") && !txt.includes("ONE TOUCH SETTING")) {
        node.remove();
      }
    });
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

  function formatVoiceLabel(prog, entry) {
    const p = Number(prog) || 0;
    if (typeof entry === "string" && entry.trim()) return entry;
    if (entry && typeof entry === "object" && entry.name) {
      return `${String(p + 1).padStart(3, "0")}: ${entry.name}`;
    }
    if (typeof window.getInstrumentInfo === "function") {
      return `${String(p + 1).padStart(3, "0")}: ${window.getInstrumentInfo(p).name}`;
    }
    return `${String(p + 1).padStart(3, "0")}: Program ${p}`;
  }

  function noteToName(midiNote) {
    const n = Number(midiNote) || 60;
    return `${PITCH_NAMES[((n % 12) + 12) % 12]}${Math.floor(n / 12) - 1}`;
  }

  function sanitizeStyleChannelPrograms(programsObj = {}) {
    const clean = { 11: 33, 12: 27, 13: 0, 14: 48, 15: 61, 16: 21 };
    [11, 12, 13, 14, 15, 16].forEach((ch) => {
      const raw = Number(programsObj[ch]);
      if (!Number.isNaN(raw) && raw >= 0 && raw <= 127) clean[ch] = Math.round(raw);
    });
    return clean;
  }

  function normalizeCreatorChannelOctaves(raw = {}) {
    const out = { 11: 0, 12: 0, 13: 0, 14: 0, 15: 0, 16: 0 };
    [11, 12, 13, 14, 15, 16].forEach((ch) => {
      const v = Number(raw?.[ch] ?? 0);
      out[ch] = Number.isFinite(v) ? Math.max(-3, Math.min(3, Math.round(v))) : 0;
    });
    return out;
  }

  function getCreatorChannelOctave(ch) {
    const c = Number(ch);
    if (c < 11 || c > 16) return 0;
    creatorChannelOctaves = normalizeCreatorChannelOctaves(creatorChannelOctaves);
    return creatorChannelOctaves[c] || 0;
  }

  function setCreatorChannelOctave(ch, nextOct) {
    const c = Number(ch);
    if (c < 11 || c > 16) return 0;
    creatorChannelOctaves = normalizeCreatorChannelOctaves(creatorChannelOctaves);
    const clamped = Math.max(-3, Math.min(3, Math.round(Number(nextOct) || 0)));
    creatorChannelOctaves[c] = clamped;
    return clamped;
  }

  // ==================== EDIT Y EFECTOS POR CANAL (11 BASS, 12 GUITAR, TODOS) ====================
  function getDefaultChannelFxConfig(ch) {
    const c = Number(ch);
    const vol01 = Math.max(0, Math.min(1.25, (state.channelVolumes[c] ?? 100) / 100));
    const base = {
      attack: 0.01,
      release: 0.25,
      gain: 1.0,
      reverb: 0.2,
      delay: 0.12,
      volume: vol01,
      bassDrive: 0.15,
      bassPunch: 0.35,
      bassSub: 0.3,
      guitarDrive: 0.2,
      guitarChorus: 0.15,
      guitarTone: 0.65
    };
    if (c === 11) {
      base.attack = 0.006;
      base.release = 0.22;
      base.reverb = 0.08;
      base.delay = 0.04;
    } else if (c === 12) {
      base.attack = 0.008;
      base.release = 0.32;
      base.reverb = 0.25;
      base.delay = 0.22;
    }
    return base;
  }

  function getCreatorChannelFxConfig(ch) {
    const c = Number(ch);
    const def = getDefaultChannelFxConfig(c);
    const cur = creatorChannelFxMap[c] || {};
    const merged = {
      attack: Math.max(0.001, Math.min(1.5, Number(cur.attack ?? def.attack))),
      release: Math.max(0.02, Math.min(2.5, Number(cur.release ?? def.release))),
      gain: Math.max(0, Math.min(2.0, Number(cur.gain ?? def.gain))),
      reverb: Math.max(0, Math.min(1.0, Number(cur.reverb ?? def.reverb))),
      delay: Math.max(0, Math.min(1.0, Number(cur.delay ?? def.delay))),
      volume: Math.max(0, Math.min(1.25, Number(cur.volume ?? def.volume))),
      bassDrive: Math.max(0, Math.min(1.0, Number(cur.bassDrive ?? def.bassDrive))),
      bassPunch: Math.max(0, Math.min(1.0, Number(cur.bassPunch ?? def.bassPunch))),
      bassSub: Math.max(0, Math.min(1.0, Number(cur.bassSub ?? def.bassSub))),
      guitarDrive: Math.max(0, Math.min(1.0, Number(cur.guitarDrive ?? def.guitarDrive))),
      guitarChorus: Math.max(0, Math.min(1.0, Number(cur.guitarChorus ?? def.guitarChorus))),
      guitarTone: Math.max(0, Math.min(1.0, Number(cur.guitarTone ?? def.guitarTone)))
    };
    creatorChannelFxMap[c] = merged;
    return merged;
  }

  function syncChannelFxToEngines(ch, cfg) {
    const c = Number(ch);
    const eqCfg = getChannelEqConfig(c);
    eqCfg.vol = cfg.gain * cfg.volume;
    state.channelVolumes[c] = Math.max(0, Math.min(127, Math.round(cfg.volume * 100)));

    if (typeof audio.setChannelFx === "function") {
      try { audio.setChannelFx(c, cfg); } catch (_) {}
    } else if (typeof audio.setChannelEffects === "function") {
      try { audio.setChannelEffects(c, cfg); } catch (_) {}
    }

    if (c === 11 && typeof audio.setBassEditConfig === "function") {
      const prev = typeof audio.getBassEditConfig === "function" ? audio.getBassEditConfig() : {};
      audio.setBassEditConfig({
        ...prev,
        drive: cfg.bassDrive,
        compression: cfg.bassPunch,
        subBoost: cfg.bassSub,
        reverbSend: cfg.reverb,
        delaySend: cfg.delay,
        gain: cfg.gain
      });
    } else if (c === 12 && typeof audio.setGuitarEditConfig === "function") {
      const prev = typeof audio.getGuitarEditConfig === "function" ? audio.getGuitarEditConfig() : {};
      audio.setGuitarEditConfig({
        ...prev,
        drive: cfg.guitarDrive,
        chorus: cfg.guitarChorus,
        tone: cfg.guitarTone,
        reverbSend: cfg.reverb,
        delaySend: cfg.delay,
        gain: cfg.gain
      });
    } else if (c >= 13 && typeof sty.setChannelEditConfig === "function") {
      const prev = typeof sty.getChannelEditConfig === "function" ? sty.getChannelEditConfig(c) : {};
      sty.setChannelEditConfig(c, {
        ...prev,
        attack: cfg.attack,
        release: cfg.release,
        reverbSend: cfg.reverb,
        delaySend: cfg.delay,
        volume: cfg.gain * cfg.volume
      });
    }
  }

  function setCreatorChannelFxConfig(ch, patch = {}) {
    const c = Number(ch);
    const cur = getCreatorChannelFxConfig(c);
    const next = { ...cur, ...patch };
    creatorChannelFxMap[c] = getCreatorChannelFxConfig(c);
    Object.assign(creatorChannelFxMap[c], {
      attack: Math.max(0.001, Math.min(1.5, Number(next.attack))),
      release: Math.max(0.02, Math.min(2.5, Number(next.release))),
      gain: Math.max(0, Math.min(2.0, Number(next.gain))),
      reverb: Math.max(0, Math.min(1.0, Number(next.reverb))),
      delay: Math.max(0, Math.min(1.0, Number(next.delay))),
      volume: Math.max(0, Math.min(1.25, Number(next.volume))),
      bassDrive: Math.max(0, Math.min(1.0, Number(next.bassDrive))),
      bassPunch: Math.max(0, Math.min(1.0, Number(next.bassPunch))),
      bassSub: Math.max(0, Math.min(1.0, Number(next.bassSub))),
      guitarDrive: Math.max(0, Math.min(1.0, Number(next.guitarDrive))),
      guitarChorus: Math.max(0, Math.min(1.0, Number(next.guitarChorus))),
      guitarTone: Math.max(0, Math.min(1.0, Number(next.guitarTone)))
    });
    syncChannelFxToEngines(c, creatorChannelFxMap[c]);
    return creatorChannelFxMap[c];
  }

  function resetCreatorChannelFxConfig(ch) {
    const c = Number(ch);
    delete creatorChannelFxMap[c];
    const fresh = getCreatorChannelFxConfig(c);
    syncChannelFxToEngines(c, fresh);
    return fresh;
  }

  function buildCreatorChannelEditFxHTML(ch) {
    const c = Number(ch);
    const cfg = getCreatorChannelFxConfig(c);
    const chLabel = CHANNEL_ROLE_LABELS[c] || `CH ${c}`;

    const instrumentSpecificHtml = c === 11
      ? `
        <div class="spd-controls-grid" style="margin-top:6px;padding-top:6px;border-top:1px dashed rgba(255,183,3,0.28);">
          <label class="spd-control-item"><span>BASS DRIVE <strong id="lblChFxBassDrive">${Math.round(cfg.bassDrive * 100)}%</strong></span><input type="range" id="chFxBassDrive" min="0" max="1" step="0.02" value="${cfg.bassDrive}" /></label>
          <label class="spd-control-item"><span>BASS COMP / PUNCH <strong id="lblChFxBassPunch">${Math.round(cfg.bassPunch * 100)}%</strong></span><input type="range" id="chFxBassPunch" min="0" max="1" step="0.02" value="${cfg.bassPunch}" /></label>
          <label class="spd-control-item" style="grid-column:1 / -1;"><span>BASS SUB BOOST <strong id="lblChFxBassSub">${Math.round(cfg.bassSub * 100)}%</strong></span><input type="range" id="chFxBassSub" min="0" max="1" step="0.02" value="${cfg.bassSub}" /></label>
        </div>
      `
      : c === 12
      ? `
        <div class="spd-controls-grid" style="margin-top:6px;padding-top:6px;border-top:1px dashed rgba(41,168,255,0.32);">
          <label class="spd-control-item"><span>GUITAR AMP / DRIVE <strong id="lblChFxGtrDrive">${Math.round(cfg.guitarDrive * 100)}%</strong></span><input type="range" id="chFxGtrDrive" min="0" max="1" step="0.02" value="${cfg.guitarDrive}" /></label>
          <label class="spd-control-item"><span>GUITAR CHORUS <strong id="lblChFxGtrChorus">${Math.round(cfg.guitarChorus * 100)}%</strong></span><input type="range" id="chFxGtrChorus" min="0" max="1" step="0.02" value="${cfg.guitarChorus}" /></label>
          <label class="spd-control-item" style="grid-column:1 / -1;"><span>GUITAR TONE <strong id="lblChFxGtrTone">${Math.round(cfg.guitarTone * 100)}%</strong></span><input type="range" id="chFxGtrTone" min="0" max="1" step="0.02" value="${cfg.guitarTone}" /></label>
        </div>
      `
      : "";

    const bodyHtml = creatorChannelEditOpen
      ? `
        <div class="spd-controls-grid" style="margin-top:6px;">
          <label class="spd-control-item"><span>ATTACK <strong id="lblChFxAttack">${Math.round(cfg.attack * 1000)} ms</strong></span><input type="range" id="chFxAttack" min="0.001" max="1.5" step="0.005" value="${cfg.attack}" /></label>
          <label class="spd-control-item"><span>RELEASE <strong id="lblChFxRelease">${Math.round(cfg.release * 1000)} ms</strong></span><input type="range" id="chFxRelease" min="0.02" max="2.5" step="0.01" value="${cfg.release}" /></label>
          <label class="spd-control-item"><span>GANANCIA (GAIN) <strong id="lblChFxGain">${Math.round(cfg.gain * 100)}%</strong></span><input type="range" id="chFxGain" min="0" max="2.0" step="0.02" value="${cfg.gain}" /></label>
          <label class="spd-control-item"><span>VOLUMEN CANAL <strong id="lblChFxVolume">${Math.round(cfg.volume * 100)}%</strong></span><input type="range" id="chFxVolume" min="0" max="1.25" step="0.01" value="${cfg.volume}" /></label>
          <label class="spd-control-item"><span>REVERB <strong id="lblChFxReverb">${Math.round(cfg.reverb * 100)}%</strong></span><input type="range" id="chFxReverb" min="0" max="1" step="0.02" value="${cfg.reverb}" /></label>
          <label class="spd-control-item"><span>DELAY <strong id="lblChFxDelay">${Math.round(cfg.delay * 100)}%</strong></span><input type="range" id="chFxDelay" min="0" max="1" step="0.02" value="${cfg.delay}" /></label>
        </div>
        ${instrumentSpecificHtml}
        <div class="tft-btn-row" style="margin-top:6px;justify-content:flex-end;">
          <button type="button" id="btnChFxReset" class="hw-btn small">RESET EDIT / FX</button>
        </div>
      `
      : "";

    return `
      <div class="creator-drum-dock" id="creatorChannelEditFxDock" style="margin-bottom:6px;">
        <div class="creator-drum-dock-head">
          <div class="creator-drum-piece-badge">
            <span class="led-indicator ${c === 11 ? "amber" : c === 12 ? "blue" : "green"} on"></span>
            <span>EDIT &amp; EFECTOS • ${chLabel}</span>
          </div>
          <button type="button" id="btnToggleCrChannelEditFx" class="hw-btn small ${creatorChannelEditOpen ? "led-blue active" : ""}">
            ${creatorChannelEditOpen ? "OCULTAR EDIT/FX" : "EDIT / FX"}
          </button>
        </div>
        ${bodyHtml}
      </div>
    `;
  }

  function bindCreatorChannelEditFxEvents(rerenderCallback) {
    const dock = document.getElementById("creatorChannelEditFxDock");
    if (!dock) return;

    document.getElementById("btnToggleCrChannelEditFx")?.addEventListener("click", () => {
      withScrollPreserved(() => {
        creatorChannelEditOpen = !creatorChannelEditOpen;
        rerenderCallback();
      });
    });

    if (!creatorChannelEditOpen) return;

    const syncFx = () => {
      const patch = {
        attack: Number(document.getElementById("chFxAttack")?.value ?? 0.01),
        release: Number(document.getElementById("chFxRelease")?.value ?? 0.25),
        gain: Number(document.getElementById("chFxGain")?.value ?? 1.0),
        volume: Number(document.getElementById("chFxVolume")?.value ?? 1.0),
        reverb: Number(document.getElementById("chFxReverb")?.value ?? 0.2),
        delay: Number(document.getElementById("chFxDelay")?.value ?? 0.12)
      };
      if (creatorChannel === 11) {
        patch.bassDrive = Number(document.getElementById("chFxBassDrive")?.value ?? 0.15);
        patch.bassPunch = Number(document.getElementById("chFxBassPunch")?.value ?? 0.35);
        patch.bassSub = Number(document.getElementById("chFxBassSub")?.value ?? 0.3);
      } else if (creatorChannel === 12) {
        patch.guitarDrive = Number(document.getElementById("chFxGtrDrive")?.value ?? 0.2);
        patch.guitarChorus = Number(document.getElementById("chFxGtrChorus")?.value ?? 0.15);
        patch.guitarTone = Number(document.getElementById("chFxGtrTone")?.value ?? 0.65);
      }

      const next = setCreatorChannelFxConfig(creatorChannel, patch);
      const setTxt = (id, val) => { const n = document.getElementById(id); if (n) n.textContent = val; };
      setTxt("lblChFxAttack", `${Math.round(next.attack * 1000)} ms`);
      setTxt("lblChFxRelease", `${Math.round(next.release * 1000)} ms`);
      setTxt("lblChFxGain", `${Math.round(next.gain * 100)}%`);
      setTxt("lblChFxVolume", `${Math.round(next.volume * 100)}%`);
      setTxt("lblChFxReverb", `${Math.round(next.reverb * 100)}%`);
      setTxt("lblChFxDelay", `${Math.round(next.delay * 100)}%`);
      if (creatorChannel === 11) {
        setTxt("lblChFxBassDrive", `${Math.round(next.bassDrive * 100)}%`);
        setTxt("lblChFxBassPunch", `${Math.round(next.bassPunch * 100)}%`);
        setTxt("lblChFxBassSub", `${Math.round(next.bassSub * 100)}%`);
      } else if (creatorChannel === 12) {
        setTxt("lblChFxGtrDrive", `${Math.round(next.guitarDrive * 100)}%`);
        setTxt("lblChFxGtrChorus", `${Math.round(next.guitarChorus * 100)}%`);
        setTxt("lblChFxGtrTone", `${Math.round(next.guitarTone * 100)}%`);
      }
      saveWorkDraft();
      syncOtsBankUi();
    };

    [
      "chFxAttack", "chFxRelease", "chFxGain", "chFxVolume", "chFxReverb", "chFxDelay",
      "chFxBassDrive", "chFxBassPunch", "chFxBassSub",
      "chFxGtrDrive", "chFxGtrChorus", "chFxGtrTone"
    ].forEach((id) => {
      const inp = document.getElementById(id);
      if (!inp) return;
      inp.addEventListener("input", syncFx);
      inp.addEventListener("change", syncFx);
    });

    document.getElementById("btnChFxReset")?.addEventListener("click", () => {
      withScrollPreserved(() => {
        resetCreatorChannelFxConfig(creatorChannel);
        saveWorkDraft();
        syncOtsBankUi();
        notifyUser(`Edit y efectos reseteados en CH ${creatorChannel}`);
        rerenderCallback();
      });
    });
  }

  // ==================== SCROLL GUARD ====================
  function captureScrollPositions(overrideSnap = null) {
    if (overrideSnap && Array.isArray(overrideSnap.cols)) {
      return {
        winY: overrideSnap.winY,
        tabTop: overrideSnap.tabTop,
        activeId: overrideSnap.activeId,
        cols: overrideSnap.cols.map((c) => ({ ...c })),
        grids: Array.isArray(overrideSnap.grids) ? overrideSnap.grids.map((g) => ({ ...g })) : []
      };
    }
    const tabEl = document.getElementById("tabContent") || el.tabContent;
    const activeEl = document.activeElement;
    return {
      winY: window.scrollY || window.pageYOffset || 0,
      tabTop: tabEl ? tabEl.scrollTop : 0,
      activeId: activeEl && activeEl.id ? activeEl.id : null,
      cols: tabEl
        ? Array.from(tabEl.querySelectorAll(".tft-scroll-col")).map((col, idx) => ({ idx, top: col.scrollTop }))
        : [],
      grids: tabEl
        ? Array.from(tabEl.querySelectorAll(".seq-grid-scroll")).map((g, idx) => ({
            idx, top: g.scrollTop, left: g.scrollLeft
          }))
        : []
    };
  }

  function restoreScrollPositions(snap) {
    if (!snap) return;
    const applyNow = () => {
      const tabEl = document.getElementById("tabContent") || el.tabContent;
      if (tabEl && typeof snap.tabTop === "number") {
        tabEl.style.scrollBehavior = "auto";
        tabEl.scrollTop = snap.tabTop;
      }
      let hasScrolledCol = false;
      if (tabEl && Array.isArray(snap.cols)) {
        const currentCols = tabEl.querySelectorAll(".tft-scroll-col");
        snap.cols.forEach((saved) => {
          const targetCol = currentCols[saved.idx];
          if (targetCol && typeof saved.top === "number") {
            targetCol.style.scrollBehavior = "auto";
            targetCol.scrollTop = saved.top;
            if (saved.top > 0) hasScrolledCol = true;
          }
        });
      }
      if (tabEl && Array.isArray(snap.grids)) {
        const currentGrids = tabEl.querySelectorAll(".seq-grid-scroll");
        snap.grids.forEach((saved) => {
          const gEl = currentGrids[saved.idx];
          if (gEl) {
            gEl.style.scrollBehavior = "auto";
            if (typeof saved.top === "number") gEl.scrollTop = saved.top;
            if (typeof saved.left === "number") gEl.scrollLeft = saved.left;
          }
        });
      }
      if (!hasScrolledCol && typeof snap.winY === "number" && snap.winY > 0) {
        window.scrollTo({ top: snap.winY, behavior: "instant" });
      }
      if (snap.activeId) {
        const focusTarget = document.getElementById(snap.activeId);
        if (focusTarget && typeof focusTarget.focus === "function") {
          try { focusTarget.focus({ preventScroll: true }); } catch (_) {}
        }
      }
    };
    applyNow();
    requestAnimationFrame(() => {
      applyNow();
      requestAnimationFrame(applyNow);
    });
  }

  function withScrollPreserved(fn, useArmedSnap = true) {
    const snap = captureScrollPositions(useArmedSnap ? lastArmedScrollSnap : null);
    const result = fn();
    restoreScrollPositions(snap);
    return result;
  }

  document.addEventListener("pointerdown", () => {
    lastArmedScrollSnap = captureScrollPositions();
  }, { capture: true, passive: true });
  document.addEventListener("focusin", () => {
    lastArmedScrollSnap = captureScrollPositions();
  }, { capture: true, passive: true });

  // ==================== ESTILOS CSS ====================
  (function injectIosSafeStyles() {
    if (document.getElementById("iosSafeCreatorFix")) return;
    const styleEl = document.createElement("style");
    styleEl.id = "iosSafeCreatorFix";
    styleEl.textContent = `
      @keyframes ledPulseGlow {
        0%, 100% { filter: brightness(1); box-shadow: 0 0 8px currentColor, 0 0 16px currentColor; }
        50% { filter: brightness(1.25); box-shadow: 0 0 12px currentColor, 0 0 24px currentColor; }
      }
      .multipad-section, .multi-pad-control, [data-section="multipad"],
      [id*="multiPad" i], [id*="multipad" i], [class*="multipad" i],
      #otsBankScreen, #btnBankPrev, #btnBankNext, .ots-bank-selector-legacy, .bank-nav-group {
        display: none !important;
      }
      .inline-transport-dock {
        display: grid; grid-template-columns: 1.25fr 1fr auto; gap: 6px; align-items: stretch;
        width: 100%; margin: 6px 0 8px; padding: 6px; border-radius: 10px;
        background: linear-gradient(180deg, #162033 0%, #0c121e 100%); border: 1px solid #354c73;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 4px 12px rgba(0, 0, 0, 0.45);
      }
      .inline-transport-btn {
        display: inline-flex; align-items: center; justify-content: center; gap: 6px;
        min-height: 40px; padding: 6px 10px; border-radius: 8px; border: 1px solid #3c5682;
        background: linear-gradient(165deg, #1b2840 0%, #0f1726 100%); color: #eaf2ff;
        font-size: 11px; font-weight: 900; letter-spacing: 0.4px; cursor: pointer;
        -webkit-tap-highlight-color: transparent;
      }
      .inline-transport-btn:active { transform: translateY(1px) scale(0.98); }
      .inline-transport-btn.is-playing {
        border-color: #ff3b5c; background: linear-gradient(165deg, #421420 0%, #210a10 100%);
      }
      .inline-tempo-pad {
        display: flex; align-items: center; gap: 4px; background: #090e17;
        border: 1px solid #263652; border-radius: 8px; padding: 3px 5px;
      }
      .inline-tempo-step {
        width: 34px; height: 34px; border-radius: 6px; border: 1px solid #3c5682;
        background: linear-gradient(165deg, #1b2840 0%, #0f1726 100%); color: #eaf2ff;
        font-size: 16px; font-weight: 900; cursor: pointer; display: flex; align-items: center; justify-content: center;
      }
      .inline-tempo-readout {
        min-width: 46px; text-align: center; font-size: 11px; font-weight: 900;
        color: #ffd166; line-height: 1.1; font-variant-numeric: tabular-nums;
      }
      .inline-tempo-readout small { display: block; font-size: 8.5px; color: #9cb4d8; font-weight: 700; }
      .ots-pro-console {
        display: grid; grid-template-columns: minmax(0, 1fr) 46px; gap: 8px; align-items: stretch;
        width: 100%; margin: 4px 0 10px;
      }
      .ots-lcd-bezel {
        position: relative; border-radius: 11px; padding: 4px;
        background: linear-gradient(180deg, #1b2434 0%, #0b1019 100%); border: 1px solid #3c5378;
      }
      .ots-yellow-lcd {
        position: relative; border-radius: 8px; padding: 9px 11px;
        background: radial-gradient(circle at 50% 0%, rgba(255, 255, 255, 0.55), transparent 65%),
          linear-gradient(180deg, #fff5b8 0%, #f7dc6f 55%, #ecc94b 100%);
        border: 1px solid #9c7212; color: #1c1503; user-select: none; pointer-events: none; overflow: hidden;
      }
      .ots-yellow-top {
        display: flex; align-items: center; justify-content: space-between; gap: 6px;
        padding-bottom: 6px; margin-bottom: 7px; border-bottom: 1px solid rgba(112, 81, 8, 0.32);
      }
      .ots-lcd-bank-badge {
        font-size: 10px; font-weight: 900; padding: 2px 6px; border-radius: 4px;
        background: #241b04; color: #ffe875;
      }
      .ots-yellow-style {
        flex: 1; min-width: 0; font-size: 12px; font-weight: 900; color: #171102;
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }
      .ots-yellow-bpm {
        font-size: 10.5px; font-weight: 900; padding: 2px 7px; border-radius: 4px;
        background: rgba(36, 27, 4, 0.12); border: 1px solid rgba(36, 27, 4, 0.32); color: #171102;
      }
      .ots-yellow-meters {
        display: grid; grid-template-columns: 1fr 1fr; gap: 7px; margin-bottom: 7px;
        font-size: 10px; font-weight: 900; color: #2e2204;
      }
      .ots-meter-pill {
        display: flex; align-items: center; justify-content: space-between; gap: 6px;
        padding: 3px 7px; border-radius: 5px; background: rgba(255, 253, 235, 0.58);
        border: 1px solid rgba(138, 101, 12, 0.34);
      }
      .ots-meter-bar { flex: 1; height: 6px; border-radius: 3px; background: rgba(36, 27, 4, 0.16); overflow: hidden; }
      .ots-meter-fill { height: 100%; background: linear-gradient(90deg, #b86b00 0%, #d97706 100%); }
      .ots-mini-samples { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 5px; }
      .ots-mini-chip {
        display: flex; align-items: center; gap: 5px; padding: 4px 7px; border-radius: 5px;
        background: rgba(255, 253, 235, 0.52); border: 1px solid rgba(138, 101, 12, 0.32);
        font-size: 10px; color: #241b04; min-width: 0;
      }
      .ots-mini-chip.is-active { background: #241b04; border-color: #241b04; color: #fff6bf; font-weight: 800; }
      .ots-mini-idx { font-weight: 900; color: #9e4700; flex-shrink: 0; }
      .ots-mini-chip.is-active .ots-mini-idx { color: #ffd166; }
      .ots-mini-name { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .ots-vertical-steppers { display: flex; flex-direction: column; justify-content: space-between; gap: 6px; }
      .ots-vpad-btn {
        flex: 1; min-height: 42px; border-radius: 9px; border: 1px solid #3c5682;
        background: linear-gradient(165deg, #1b2840 0%, #0f1726 100%); color: #eaf2ff;
        font-size: 16px; font-weight: 900; cursor: pointer; display: flex; flex-direction: column;
        align-items: center; justify-content: center; gap: 4px;
      }
      .ots-vpad-btn::after {
        content: ""; width: 16px; height: 4px; border-radius: 999px;
        background: #38f285; box-shadow: 0 0 8px #38f285;
      }
      .arranger-lcd-module {
        border-radius: 12px; padding: 8px; margin-bottom: 8px;
        background: linear-gradient(180deg, #1b2434 0%, #0b1019 100%); border: 1px solid #3c5378;
      }
      .arranger-lcd-bezel {
        border-radius: 9px; padding: 8px;
        background: radial-gradient(circle at 20% 0%, rgba(46, 196, 255, 0.14), transparent 55%),
          linear-gradient(180deg, #071926 0%, #05101a 100%);
        border: 1px solid #1b4b6b;
      }
      .arranger-lcd-topbar {
        display: flex; align-items: center; justify-content: space-between; gap: 8px;
        padding-bottom: 6px; margin-bottom: 7px; border-bottom: 1px solid rgba(68, 175, 235, 0.24);
      }
      .arranger-lcd-brand { display: flex; align-items: center; gap: 7px; min-width: 0; }
      .arranger-lcd-title { font-size: 10px; font-weight: 900; letter-spacing: 0.9px; text-transform: uppercase; color: #6ce5ff; }
      .arranger-lcd-active-readout {
        display: flex; align-items: baseline; gap: 6px; min-width: 0;
        background: rgba(9, 43, 66, 0.55); border: 1px solid rgba(92, 214, 255, 0.3);
        border-radius: 6px; padding: 3px 8px;
      }
      .arranger-lcd-bank-code { font-size: 11px; font-weight: 900; color: #ffd166; }
      .arranger-lcd-bank-name {
        font-size: 12px; font-weight: 800; color: #eef9ff;
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }
      .arranger-lcd-actions { display: flex; align-items: center; gap: 5px; flex-shrink: 0; }
      .arranger-rename-bar {
        display: flex; align-items: center; gap: 6px; margin-bottom: 7px; padding: 6px 8px;
        border-radius: 7px; background: rgba(13, 56, 84, 0.65); border: 1px solid #38bdf8;
      }
      .arranger-rename-input {
        flex: 1; min-width: 0; height: 30px; padding: 0 9px; border-radius: 6px;
        border: 1px solid #67e8f9; background: #04111c; color: #f0faff;
        font-size: 12px; font-weight: 800; text-transform: uppercase; outline: none;
      }
      .arranger-bank-list {
        display: flex; flex-direction: column; gap: 4px; max-height: 154px;
        overflow-y: auto; -webkit-overflow-scrolling: touch;
      }
      .arranger-bank-row {
        display: grid; grid-template-columns: 44px minmax(0, 1fr) auto auto; align-items: center; gap: 6px;
        width: 100%; padding: 6px 8px; border-radius: 7px; border: 1px solid rgba(64, 150, 204, 0.24);
        background: linear-gradient(90deg, rgba(11, 34, 52, 0.85) 0%, rgba(7, 21, 34, 0.92) 100%);
        color: #cbeaff; cursor: pointer; text-align: left;
      }
      .arranger-bank-row.is-selected {
        border-color: #38f285;
        background: linear-gradient(90deg, rgba(16, 66, 62, 0.92) 0%, rgba(8, 34, 42, 0.96) 100%);
        color: #f4fff9;
      }
      .arranger-bank-badge {
        display: inline-flex; align-items: center; justify-content: center; padding: 2px 5px;
        border-radius: 5px; font-size: 10px; font-weight: 900;
        background: rgba(255, 209, 102, 0.14); border: 1px solid rgba(255, 209, 102, 0.35); color: #ffd166;
      }
      .arranger-bank-row.is-selected .arranger-bank-badge {
        background: #38f285; border-color: #7effb2; color: #051810;
      }
      .arranger-bank-row-name { font-size: 11.5px; font-weight: 800; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .arranger-bank-meta {
        font-size: 9.5px; font-weight: 700; color: #7cc4ea; background: rgba(6, 24, 38, 0.75);
        border: 1px solid rgba(124, 196, 234, 0.22); border-radius: 5px; padding: 2px 6px; white-space: nowrap;
      }
      .arranger-row-rename-btn {
        display: inline-flex; align-items: center; justify-content: center; width: 24px; height: 24px;
        border-radius: 5px; border: 1px solid rgba(125, 211, 252, 0.35);
        background: rgba(12, 42, 66, 0.85); color: #bae6fd; font-size: 11px; cursor: pointer;
      }
      .mixer-parts-dock {
        display: grid; grid-template-columns: 1fr; gap: 6px; margin-bottom: 10px;
      }
      @media (min-width: 640px) { .mixer-parts-dock { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      .tft-sound-grid {
        display: grid; grid-template-columns: 1fr; gap: 6px;
      }
      @media (min-width: 560px) { .tft-sound-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
      .tft-sound-card {
        display: flex; flex-direction: column; justify-content: space-between; gap: 6px;
        padding: 8px; border-radius: 8px; background: #10192b; border: 1px solid #2b3f61;
      }
      .tft-sound-name { font-size: 12px; font-weight: 800; color: #eef5ff; }
      .tft-sound-meta { font-size: 10px; color: #9cb4d8; }
      .tft-sound-actions { display: flex; align-items: center; gap: 5px; flex-wrap: wrap; }
      .tft-sound-actions .hw-btn.small { padding: 4px 7px; font-size: 10px; min-height: 26px; white-space: nowrap; }
      #keyboard {
        position: relative; display: flex; align-items: stretch; width: 100%; height: 112px;
        overflow-x: auto; overflow-y: hidden; -webkit-overflow-scrolling: touch;
        background: #090e17; border-radius: 8px; border: 1px solid #263652;
        padding: 4px 2px 2px; user-select: none; touch-action: pan-x;
      }
      #keyboard .key-white {
        position: relative; flex: 0 0 36px; min-width: 36px; height: 100%;
        background: linear-gradient(180deg, #f7faff 0%, #dfe8f5 100%);
        border: 1px solid #1b2638; border-radius: 0 0 6px 6px; z-index: 1;
        display: flex; align-items: flex-end; justify-content: center; padding-bottom: 6px; cursor: pointer;
      }
      #keyboard .key-black {
        position: relative; flex: 0 0 22px; width: 22px; min-width: 22px; height: 62%;
        margin-left: -11px; margin-right: -11px;
        background: linear-gradient(180deg, #28364d 0%, #0d131f 100%);
        border: 1px solid #070b12; border-radius: 0 0 5px 5px; z-index: 2;
        display: flex; align-items: flex-end; justify-content: center; padding-bottom: 5px; cursor: pointer;
      }
      #keyboard .key-label {
        pointer-events: none; font-size: 8.5px; line-height: 1.05; font-weight: 700;
        writing-mode: vertical-rl; transform: rotate(180deg); max-height: 78px; overflow: hidden;
      }
      #keyboard .key-white .key-label { color: #1c2b45; }
      #keyboard .key-black .key-label { color: #b8d0f5; font-size: 7.5px; max-height: 52px; }
      #keyboard .key-white.active { background: linear-gradient(180deg, #ffffff 0%, #7ce8ff 100%) !important; }
      #keyboard .key-black.active { background: linear-gradient(180deg, #2d4366 0%, #00b4ff 100%) !important; }

      .workstation-shell.creator-fullscreen {
        position: fixed !important; inset: 0 !important; width: 100vw !important; height: 100dvh !important;
        max-width: none !important; max-height: none !important; margin: 0 !important; border-radius: 0 !important;
        z-index: 950 !important; display: flex !important; flex-direction: column !important; overflow: hidden !important;
        padding: max(6px, env(safe-area-inset-top, 6px)) max(6px, env(safe-area-inset-right, 6px))
          max(10px, env(safe-area-inset-bottom, 10px)) max(6px, env(safe-area-inset-left, 6px)) !important;
      }
      .workstation-shell.creator-fullscreen .top-transport,
      .workstation-shell.creator-fullscreen .tft-tabs,
      .workstation-shell.creator-fullscreen .tft-panel > .control-block,
      .workstation-shell.creator-fullscreen .keyboard-section { display: none !important; }
      .workstation-shell.creator-fullscreen .panel-grid,
      .workstation-shell.creator-fullscreen .center-panel,
      .workstation-shell.creator-fullscreen .tft-panel,
      .workstation-shell.creator-fullscreen .tft-screen,
      .workstation-shell.creator-fullscreen .tft-body,
      .workstation-shell.creator-fullscreen #tabContent,
      .workstation-shell.creator-fullscreen .tft-fixed-col {
        flex: 1 1 auto !important; min-height: 0 !important; height: 100% !important; max-height: none !important;
        display: flex !important; flex-direction: column !important; overflow: hidden !important;
      }
      .workstation-shell.creator-fullscreen .tft-scroll-col {
        flex: 1 1 auto !important; min-height: 0 !important; height: auto !important; max-height: none !important;
        overflow-y: auto !important; overflow-x: hidden !important; -webkit-overflow-scrolling: touch !important;
        touch-action: pan-y !important; padding-bottom: 56px !important;
      }
      .seq-grid-scroll {
        --creator-zoom: 1; --creator-zoom-x: var(--creator-zoom, 1); --creator-zoom-y: var(--creator-zoom, 1);
        position: relative; width: 100%; min-height: 220px; max-height: 56dvh;
        overflow: auto !important; -webkit-overflow-scrolling: touch !important; touch-action: pan-y pan-x !important;
        background: #090e17; border: 1px solid #263652; border-radius: 8px; margin-top: 6px; box-sizing: border-box;
      }
      .seq-grid-header, .seq-row {
        display: flex !important; flex-direction: row !important; align-items: stretch !important;
        width: max-content !important; min-width: 100% !important; box-sizing: border-box;
      }
      .seq-grid-header {
        position: sticky; top: 0; z-index: 4; height: 24px;
        background: #10192b; border-bottom: 1px solid #2c3e5e;
      }
      .seq-row {
        min-height: calc(30px * var(--creator-zoom-y, 1)) !important;
        height: calc(30px * var(--creator-zoom-y, 1)) !important;
        border-bottom: 1px solid rgba(38, 54, 82, 0.7);
      }
      .seq-row-label {
        position: sticky; left: 0; z-index: 3;
        flex: 0 0 calc(82px * var(--creator-zoom-x, 1)) !important;
        width: calc(82px * var(--creator-zoom-x, 1)) !important;
        min-width: calc(82px * var(--creator-zoom-x, 1)) !important;
        display: flex !important; align-items: center !important; padding: 0 6px !important;
        background: #0d1524; border-right: 1px solid #2a3b59; color: #cfe0ff;
        font-size: calc(10px * min(var(--creator-zoom-x, 1), var(--creator-zoom-y, 1))) !important;
        font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }
      .seq-row-cells { display: flex !important; flex-direction: row !important; align-items: stretch !important; }
      .seq-head-cell, .seq-cell {
        flex: 0 0 calc(26px * var(--creator-zoom-x, 1)) !important;
        width: calc(26px * var(--creator-zoom-x, 1)) !important;
        min-width: calc(26px * var(--creator-zoom-x, 1)) !important;
        height: 100% !important; box-sizing: border-box;
      }
      .seq-head-cell {
        display: flex !important; align-items: center !important; justify-content: center !important;
        font-size: 9px; color: #9cb4d8; border-right: 1px solid rgba(58, 82, 122, 0.45);
      }
      .seq-head-cell.is-beat-start { border-left: 1px solid rgba(108, 229, 255, 0.45); color: #ffd166; font-weight: 800; }
      .seq-cell {
        background: #0c1320; border-right: 1px solid rgba(42, 59, 89, 0.75);
        cursor: pointer; touch-action: manipulation !important; user-select: none !important;
      }
      .seq-cell.is-beat-start { border-left: 1px solid rgba(108, 229, 255, 0.32); background: #101a2c; }
      .seq-cell.has-note { background: linear-gradient(180deg, #ffb703 0%, #fb5607 100%) !important; border-color: #ffd166 !important; }
      .seq-cell.step-playhead { outline: 2px solid #38f285; outline-offset: -2px; }
      .creator-top-bar {
        display: flex; align-items: center; justify-content: space-between; gap: 4px;
        padding: 4px 2px 6px; border-bottom: 1px solid rgba(68, 175, 235, 0.2); margin-bottom: 6px; flex-wrap: wrap;
      }
      .creator-top-title { display: flex; align-items: center; gap: 5px; flex: 1 1 140px; font-size: 10.5px; font-weight: 800; color: #eef6ff; }
      .creator-top-actions { display: flex; align-items: center; gap: 3px; flex-wrap: wrap; }
      .creator-top-actions .hw-btn.small { padding: 3px 6px; font-size: 9.5px; min-height: 25px; }
      .creator-name-row {
        display: grid; grid-template-columns: auto minmax(0, 1fr) minmax(90px, 0.72fr) auto;
        align-items: center; gap: 5px; margin-bottom: 6px;
      }
      .creator-ch-pills {
        display: flex; flex-wrap: wrap; gap: 4px; margin-bottom: 6px;
        background: #0d131f; padding: 5px; border-radius: 6px; border: 1px solid #26344d;
      }
      .creator-ch-pills .hw-btn.small { padding: 5px 7px; font-size: 11px; font-weight: 700; }
      .creator-melodic-keys {
        --creator-zoom: 1; --creator-zoom-x: var(--creator-zoom, 1);
        display: flex; flex-wrap: nowrap; align-items: center; overflow-x: auto;
        -webkit-overflow-scrolling: touch; touch-action: pan-x !important; gap: 6px;
        margin-bottom: 6px; padding: 7px 6px; min-height: 48px;
        background: #101827; border-radius: 7px; border: 1px solid #2a3a57;
      }
      .creator-melodic-keys .hw-btn.small {
        flex: 0 0 auto; min-width: calc(52px * var(--creator-zoom-x, 1)); min-height: 36px;
        padding: 6px 10px; white-space: nowrap; font-size: 11px; font-weight: 800;
      }
      .creator-drum-dock {
        margin-bottom: 6px; padding: 7px 8px; border-radius: 8px;
        background: linear-gradient(180deg, #131d30 0%, #0b111d 100%); border: 1px solid #354c73;
      }
      .creator-drum-dock-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; flex-wrap: wrap; }
      .creator-drum-piece-badge { display: inline-flex; align-items: center; gap: 5px; font-size: 11px; font-weight: 900; color: #ffd166; flex-wrap: wrap; }
      .creator-drum-wav-tag {
        display: inline-block; padding: 2px 6px; border-radius: 4px; font-size: 9.5px; font-weight: 800;
        background: rgba(56, 242, 133, 0.14); border: 1px solid rgba(56, 242, 133, 0.45); color: #7effb2;
        max-width: 165px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      }
      .creator-drum-wav-list-row {
        display: flex; align-items: center; gap: 6px; margin-top: 6px; padding-top: 6px;
        border-top: 1px dashed rgba(68, 175, 235, 0.25); font-size: 10.5px; color: #b8d0f5;
      }
      .creator-drum-edit-drawer { margin-top: 7px; padding-top: 7px; border-top: 1px solid rgba(68, 175, 235, 0.24); }
      .midi-c2c3-pads {
        --midi-zoom: 1; display: flex; flex-wrap: nowrap; overflow-x: auto; gap: 4px; padding: 4px;
        background: #0b111c; border-radius: 6px; border: 1px solid #24334d;
      }
      .midi-c2c3-pads .hw-btn.small {
        flex: 0 0 auto; min-height: calc(28px * var(--midi-zoom, 1));
        padding: calc(4px * var(--midi-zoom, 1)) calc(7px * var(--midi-zoom, 1));
        font-size: calc(10.5px * var(--midi-zoom, 1));
      }
      .spd-controls-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 6px; }
      .spd-control-item { display: flex; flex-direction: column; gap: 2px; font-size: 11px; color: #cfe0ff; }
      .led-indicator {
        display: inline-block; width: 9px; height: 9px; border-radius: 50%;
        background: #2b3952; border: 1px solid rgba(255, 255, 255, 0.25); flex-shrink: 0;
      }
      .led-indicator.on { background: #28f07a; color: #28f07a; animation: ledPulseGlow 1.35s infinite ease-in-out; }
      .led-indicator.amber.on { background: #ffb703; color: #ffb703; }
      .led-indicator.red.on { background: #ff3b5c; color: #ff3b5c; }
      .led-indicator.blue.on { background: #29a8ff; color: #29a8ff; }
      .edit-led-switch-pad {
        display: inline-flex; align-items: center; gap: 7px; padding: 6px 12px; border-radius: 9px;
        border: 1px solid #3c547a; background: linear-gradient(160deg, #182338 0%, #0d1422 100%);
        color: #cfe0ff; font-size: 11px; font-weight: 800; cursor: pointer;
      }
      .edit-led-switch-pad.is-on {
        border-color: #29a8ff; background: linear-gradient(160deg, #143254 0%, #0a192b 100%); color: #eff8ff;
      }
      .console-mixer-rack { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; margin-top: 4px; }
      @media (min-width: 640px) { .console-mixer-rack { grid-template-columns: repeat(8, minmax(0, 1fr)); } }
      .console-channel-strip {
        display: flex; flex-direction: column; align-items: center; justify-content: space-between; gap: 6px;
        padding: 8px 5px; border-radius: 9px; background: linear-gradient(180deg, #162238 0%, #0c1320 100%);
        border: 1px solid #2b3e5e;
      }
      .console-channel-strip.is-solo { border-color: #ffb703; }
      .console-channel-strip.is-muted { border-color: #ff3b5c; opacity: 0.85; }
      .console-ch-title { display: inline-flex; align-items: center; gap: 4px; font-size: 10px; font-weight: 800; color: #e6f0ff; }
      .console-fader-well {
        height: 118px; width: 30px; display: flex; align-items: center; justify-content: center;
        padding: 6px 0; border-radius: 7px; background: #080d16; border: 1px solid #1e2d47;
      }
      .vertical-fader {
        writing-mode: vertical-lr; direction: rtl; appearance: slider-vertical; -webkit-appearance: slider-vertical;
        width: 18px; height: 104px; margin: 0; cursor: pointer; accent-color: #29a8ff;
      }
      .console-fader-val { font-size: 11px; font-weight: 700; color: #9ec2f5; font-variant-numeric: tabular-nums; }
      .console-sm-switches { display: flex; gap: 4px; width: 100%; }
      .console-sm-switches .hw-btn.small { flex: 1; min-width: 0; padding: 4px 0; font-size: 10px; font-weight: 800; }
      .tft-tab {
        position: relative !important; display: inline-flex !important; align-items: center !important;
        justify-content: center !important; gap: 7px !important; min-height: 36px; padding: 6px 12px !important;
        border-radius: 9px !important; background: linear-gradient(160deg, #1b2942 0%, #0e1624 100%) !important;
        border: 1px solid #354c73 !important; color: #dce8ff !important; font-weight: 700 !important;
      }
      .tft-tab::before {
        content: ""; width: 8px; height: 8px; border-radius: 50%;
        background: #2f405c; border: 1px solid rgba(255, 255, 255, 0.24); flex-shrink: 0;
      }
      .tft-tab.active {
        border-color: #38f285 !important; background: linear-gradient(160deg, #163b2d 0%, #0b1c15 100%) !important; color: #f2fff8 !important;
      }
      .tft-tab.active::before { background: #38f285; color: #38f285; animation: ledPulseGlow 1.35s infinite ease-in-out; }
      .tft-tab[data-tab="creator"].active { border-color: #ff9f1c !important; background: linear-gradient(160deg, #3b2610 0%, #1c1208 100%) !important; }
      .tft-tab[data-tab="creator"].active::before { background: #ff9f1c; color: #ff9f1c; }
      .ots-btn, [data-ots], #btnOts, .btn-ots {
        position: relative !important; display: inline-flex !important; align-items: center !important;
        justify-content: center !important; gap: 6px !important; min-height: 36px; padding: 6px 10px !important;
        border-radius: 8px !important; background: linear-gradient(165deg, #1b2840 0%, #0f1726 100%) !important;
        border: 1px solid #3c5682 !important; color: #eaf2ff !important; font-weight: 700 !important;
      }
      .ots-btn::before, [data-ots]::before {
        content: ""; width: 8px; height: 8px; border-radius: 50%;
        background: #334666; border: 1px solid rgba(255,255,255,0.22); flex-shrink: 0;
      }
      .ots-btn.active::before, [data-ots].active::before { background: #38f285; color: #38f285; box-shadow: 0 0 8px #38f285; }
      .ots-btn.active, [data-ots].active { border-color: #38f285 !important; background: linear-gradient(165deg, #16382b 0%, #0d1f19 100%) !important; }
      .tft-pad-card {
        position: relative; border-radius: 10px !important; border: 1px solid #426399 !important;
        background: linear-gradient(155deg, #1d2d4a 0%, #10192b 100%) !important;
      }
      .tft-pad-card.is-editing { border-color: #ff9f1c !important; background: linear-gradient(155deg, #3b2610 0%, #1d1309 100%) !important; }
      .tft-pad-card.is-editing .led-indicator { background: #ff9f1c !important; color: #ff9f1c !important; }
      .app-toast-banner {
        position: fixed; bottom: max(16px, env(safe-area-inset-bottom, 16px)); left: 50%; transform: translateX(-50%);
        z-index: 9999; background: #132036; color: #eef5ff; border: 1px solid #3c5d8f;
        border-radius: 8px; padding: 8px 14px; font-size: 12px; max-width: 92vw; text-align: center;
      }
    `;
    document.head.appendChild(styleEl);
  })();

  // ==================== WAV / DRUMS / CANALES ====================
  function getDrumPieceWavEntry(note) {
    const n = Number(note);
    if (!Number.isFinite(n)) return null;

    const directBuf =
      audio.drumWavMap?.[n] ||
      audio.drumWavMap?.[String(n)] ||
      audio.drumBuffers?.[n] ||
      audio.drumSamples?.[n]?.buffer ||
      audio.customDrumBuffers?.[n] ||
      null;

    const directName =
      audio.drumWavNames?.[n] ||
      audio.drumWavNames?.[String(n)] ||
      audio.drumSamples?.[n]?.name ||
      "";

    if (directBuf) return { note: n, buffer: directBuf, name: directName || `WAV_${n}.wav` };

    if (Array.isArray(audio.sampleLibrary)) {
      const libMatch = audio.sampleLibrary.find(
        (item) =>
          item &&
          (item.uid === `drum:${n}` ||
            Number(item.drumNote) === n ||
            Number(item.assignedDrumNote) === n)
      );
      if (libMatch) {
        return {
          note: n,
          buffer: libMatch.buffer || libMatch.audioBuffer || null,
          name: libMatch.name || `WAV_${n}.wav`,
          uid: libMatch.uid
        };
      }
    }
    return directName ? { note: n, buffer: null, name: directName } : null;
  }

  function getAllAssignedDrumWavs() {
    const map = new Map();
    const collect = (rawNote, buf, name) => {
      const n = Number(rawNote);
      if (!Number.isFinite(n) || n < 0 || n > 127 || (!buf && !name)) return;
      map.set(n, {
        note: n,
        buffer: buf || map.get(n)?.buffer || null,
        name: name || map.get(n)?.name || `WAV_${n}.wav`
      });
    };
    Object.entries(audio.drumWavMap || {}).forEach(([k, buf]) => collect(k, buf, audio.drumWavNames?.[k]));
    Object.entries(audio.drumWavNames || {}).forEach(([k, name]) => collect(k, audio.drumWavMap?.[k], name));
    Object.entries(audio.drumBuffers || {}).forEach(([k, buf]) => collect(k, buf, audio.drumWavNames?.[k]));
    Object.entries(audio.drumSamples || {}).forEach(([k, obj]) => collect(k, obj?.buffer, obj?.name));
    return Array.from(map.values()).sort((a, b) => a.note - b.note);
  }

  async function assignWavFileToDrumPiece(note, file) {
    const n = Number(note) || 36;
    if (!file) return null;
    const ctx = unlockAudioContextSync();

    if (typeof audio.loadDrumWavSample === "function") {
      try { await audio.loadDrumWavSample(n, file); } catch (_) {}
    }

    let decoded = audio.drumWavMap?.[n] || audio.drumBuffers?.[n] || audio.drumSamples?.[n]?.buffer || null;
    if (!decoded && ctx && typeof ctx.decodeAudioData === "function") {
      decoded = await ctx.decodeAudioData((await file.arrayBuffer()).slice(0));
    }
    if (decoded) {
      audio.drumWavMap[n] = decoded;
      if (audio.drumBuffers && typeof audio.drumBuffers === "object") audio.drumBuffers[n] = decoded;
      if (typeof audio.registerChannelWavBuffer === "function") {
        try { audio.registerChannelWavBuffer(`drum_${n}`, file.name, decoded); } catch (_) {}
      }
    }
    audio.drumWavNames[n] = file.name;
    return getDrumPieceWavEntry(n);
  }

  function playRawWebAudioBuffer(buffer, {
    playbackRate = 1, volume = 1, pan = 0, trimStart = 0, trimEnd = 1,
    decay = 0.5, cutoffHz = 18000, resonance = 1.0, duration = null
  } = {}) {
    if (!buffer || typeof buffer.getChannelData !== "function") return false;
    const ctx = unlockAudioContextSync();
    if (!ctx) return false;
    try {
      const now = ctx.currentTime;
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.playbackRate.setValueAtTime(Math.max(0.125, Math.min(8, playbackRate)), now);

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(Math.max(120, Math.min(20000, cutoffHz)), now);
      filter.Q.setValueAtTime(Math.max(0.5, Math.min(12, resonance)), now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(Math.max(0, Math.min(1.5, volume)), now + 0.004);

      const tStart = Math.max(0, Math.min(0.92, trimStart));
      const tEnd = Math.max(tStart + 0.04, Math.min(1.0, trimEnd));
      const offsetSec = buffer.duration * tStart;
      const sliceDur = Math.max(0.03, buffer.duration * (tEnd - tStart));
      const playDur = duration !== null ? Math.min(sliceDur, Math.max(0.06, duration)) : sliceDur;

      gain.gain.setTargetAtTime(0.0008, now + Math.max(0.02, playDur * 0.7), Math.max(0.02, decay * 0.35));

      src.connect(filter);
      if (typeof ctx.createStereoPanner === "function") {
        const panner = ctx.createStereoPanner();
        panner.pan.setValueAtTime(Math.max(-1, Math.min(1, pan)), now);
        filter.connect(panner);
        panner.connect(gain);
      } else {
        filter.connect(gain);
      }
      gain.connect(ctx.destination);
      src.start(now, offsetSec, sliceDur + 0.05);
      src.stop(now + playDur + 0.25);
      return true;
    } catch (_) {
      return false;
    }
  }

  function findChannelWavBufferById(wavId) {
    if (!wavId) return null;
    const fromList = (audio.channelWavSamples || []).find((w) => w.id === wavId);
    if (fromList?.buffer) return fromList.buffer;
    if (audio.wavBuffers?.[wavId]) return audio.wavBuffers[wavId];
    if (audio.sampleBuffers?.[wavId]) return audio.sampleBuffers[wavId];
    if (Array.isArray(audio.sampleLibrary)) {
      const lib = audio.sampleLibrary.find((s) => s.uid === wavId || s.uid === `wav:${wavId}`);
      if (lib?.buffer) return lib.buffer;
    }
    return null;
  }

  async function assignWavFileToMelodicChannel(ch, file) {
    const channel = Number(ch);
    if (!file) return null;
    const ctx = unlockAudioContextSync();

    if (typeof audio.loadChannelWavFile === "function") {
      try { await audio.loadChannelWavFile(channel, file, { persist: true }); } catch (_) {}
    }

    let assigned =
      typeof audio.getChannelSample === "function"
        ? audio.getChannelSample(channel)
        : audio.channelSampleMap?.[channel];

    if (!assigned || assigned.type !== "wav") {
      let decoded = null;
      if (ctx && typeof ctx.decodeAudioData === "function") {
        decoded = await ctx.decodeAudioData((await file.arrayBuffer()).slice(0));
      }
      const wavId = `ch${channel}_${Date.now()}`;
      if (decoded) {
        audio.channelWavSamples = [
          { id: wavId, name: file.name, buffer: decoded, rootKey: 60 },
          ...(audio.channelWavSamples || []).filter((w) => w.id !== wavId)
        ];
      }
      audio.channelSampleMap[channel] = { type: "wav", wavId, name: file.name, rootKey: 60 };
      assigned = audio.channelSampleMap[channel];
    }
    return assigned;
  }

  function audioBufferToBase64Wav(buffer) {
    if (!buffer || typeof buffer.getChannelData !== "function") return null;
    const numChannels = Math.min(2, buffer.numberOfChannels || 1);
    const sampleRate = buffer.sampleRate || 44100;
    const numSamples = buffer.length || 0;
    if (!numSamples) return null;

    const bytesPerSample = 2;
    const blockAlign = numChannels * bytesPerSample;
    const dataSize = numSamples * blockAlign;
    const out = new ArrayBuffer(44 + dataSize);
    const view = new DataView(out);

    const writeStr = (offset, str) => {
      for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
    };

    writeStr(0, "RIFF");
    view.setUint32(4, 36 + dataSize, true);
    writeStr(8, "WAVE");
    writeStr(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, numChannels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * blockAlign, true);
    view.setUint16(32, blockAlign, true);
    view.setUint16(34, 16, true);
    writeStr(36, "data");
    view.setUint32(40, dataSize, true);

    const channels = Array.from({ length: numChannels }, (_, c) => buffer.getChannelData(c));
    let offset = 44;
    for (let i = 0; i < numSamples; i++) {
      for (let c = 0; c < numChannels; c++) {
        const s = Math.max(-1, Math.min(1, channels[c][i] || 0));
        view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
        offset += 2;
      }
    }

    const bytes = new Uint8Array(out);
    let bin = "";
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return `data:audio/wav;base64,${btoa(bin)}`;
  }

  async function base64WavToAudioBuffer(dataUrl) {
    if (!dataUrl || typeof dataUrl !== "string") return null;
    const ctx = unlockAudioContextSync();
    if (!ctx || typeof ctx.decodeAudioData !== "function") return null;
    try {
      const base64 = dataUrl.includes(",") ? dataUrl.split(",")[1] : dataUrl;
      const bin = atob(base64);
      const arr = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      return await ctx.decodeAudioData(arr.buffer.slice(0));
    } catch (_) {
      return null;
    }
  }

  async function collectSerializableAudioAssets() {
    const channelWavs = [];
    const seenIds = new Set();
    for (const w of audio.channelWavSamples || []) {
      if (!w || !w.id || seenIds.has(w.id)) continue;
      seenIds.add(w.id);
      const b64 = audioBufferToBase64Wav(w.buffer);
      if (b64) {
        channelWavs.push({
          id: w.id,
          name: w.name || w.id,
          rootKey: Number(w.rootKey ?? 60),
          wavDataUrl: b64
        });
      }
    }

    const drumWavs = [];
    for (const item of getAllAssignedDrumWavs()) {
      const b64 = audioBufferToBase64Wav(item.buffer);
      if (b64) {
        drumWavs.push({
          note: item.note,
          name: item.name || `WAV_${item.note}.wav`,
          wavDataUrl: b64
        });
      }
    }

    const sampleEditConfigs = typeof audio.getAllSampleEditConfigs === "function"
      ? deepClone(audio.getAllSampleEditConfigs())
      : deepClone(audio.sampleEditConfigs || {});

    return {
      serializedChannelWavs: channelWavs,
      serializedDrumWavs: drumWavs,
      serializedSampleEditConfigs: sampleEditConfigs,
      sf2Assignments: deepClone(audio.sf2Assignments || {}),
      sf2Enabled: Boolean(audio.sf2Enabled)
    };
  }

  async function restoreSerializableAudioAssets(payload) {
    if (!payload || typeof payload !== "object") return;

    if (Array.isArray(payload.serializedChannelWavs) && payload.serializedChannelWavs.length > 0) {
      const restoredList = [];
      for (const item of payload.serializedChannelWavs) {
        const buf = await base64WavToAudioBuffer(item.wavDataUrl);
        if (buf) {
          restoredList.push({
            id: item.id,
            name: item.name || item.id,
            buffer: buf,
            rootKey: Number(item.rootKey ?? 60)
          });
          if (typeof audio.registerChannelWavBuffer === "function") {
            try { audio.registerChannelWavBuffer(item.id, item.name || item.id, buf); } catch (_) {}
          }
        }
      }
      if (restoredList.length > 0) {
        const existingById = new Map((audio.channelWavSamples || []).map((w) => [w.id, w]));
        restoredList.forEach((r) => existingById.set(r.id, r));
        audio.channelWavSamples = Array.from(existingById.values());
      }
    }

    if (Array.isArray(payload.serializedDrumWavs) && payload.serializedDrumWavs.length > 0) {
      for (const d of payload.serializedDrumWavs) {
        const n = Number(d.note);
        if (!Number.isFinite(n)) continue;
        const buf = await base64WavToAudioBuffer(d.wavDataUrl);
        if (buf) {
          audio.drumWavMap[n] = buf;
          if (audio.drumBuffers && typeof audio.drumBuffers === "object") audio.drumBuffers[n] = buf;
        }
        if (d.name) audio.drumWavNames[n] = d.name;
      }
    }

    if (payload.serializedSampleEditConfigs && typeof payload.serializedSampleEditConfigs === "object") {
      audio.sampleEditConfigs = {
        ...(audio.sampleEditConfigs || {}),
        ...deepClone(payload.serializedSampleEditConfigs)
      };
      if (typeof audio.setSampleEditConfig === "function") {
        Object.entries(payload.serializedSampleEditConfigs).forEach(([k, cfg]) => {
          if (cfg && typeof cfg === "object") audio.setSampleEditConfig(k, cfg);
        });
      }
    }

    if (payload.sf2Assignments && typeof payload.sf2Assignments === "object") {
      audio.sf2Assignments = { ...(audio.sf2Assignments || {}), ...payload.sf2Assignments };
    }
    if (typeof payload.sf2Enabled === "boolean") {
      audio.sf2Enabled = payload.sf2Enabled;
    }
  }

  function getChannelEqConfig(ch) {
    const channel = Number(ch);
    const existing = sty.channelEditSettings[channel] || {};
    const cfg = {
      low: typeof existing.low === "number" ? existing.low : 0,
      mid: typeof existing.mid === "number" ? existing.mid : 0,
      high: typeof existing.high === "number" ? existing.high : 0,
      vol: typeof existing.vol === "number" ? existing.vol : 1.0
    };
    sty.channelEditSettings[channel] = cfg;
    return cfg;
  }

  function getDrumPieceFullConfig(note) {
    const n = Number(note) || 36;
    const baseSpd = typeof sty.getSpd20NoteConfig === "function" ? sty.getSpd20NoteConfig(n) : {};
    const wavParams = typeof audio.getDrumWavParams === "function" ? audio.getDrumWavParams(n) : {};
    const extra = drumPieceEditMap[n] || {};
    const sampleCfg = typeof audio.getSampleEditConfig === "function" ? audio.getSampleEditConfig(`drum:${n}`) : {};

    return {
      volume: Number(extra.volume ?? baseSpd.volume ?? wavParams.volume ?? 1.0),
      pan: Number(extra.pan ?? baseSpd.pan ?? wavParams.pan ?? 0),
      pitchSemis: Number(extra.pitchSemis ?? baseSpd.pitchSemis ?? wavParams.pitchSemis ?? 0),
      decay: Number(extra.decay ?? baseSpd.decay ?? wavParams.decay ?? 0.4),
      trimStart: Number(extra.trimStart ?? wavParams.trimStart ?? sampleCfg.trimStart ?? 0),
      trimEnd: Number(extra.trimEnd ?? wavParams.trimEnd ?? sampleCfg.trimEnd ?? 1),
      cutoffHz: Number(extra.cutoffHz ?? wavParams.cutoffHz ?? sampleCfg.cutoffHz ?? 16000),
      resonance: Number(extra.resonance ?? wavParams.resonance ?? sampleCfg.resonance ?? 1.0),
      mute: Boolean(extra.mute ?? baseSpd.mute ?? wavParams.mute ?? false)
    };
  }

  function setDrumPieceFullConfig(note, patch = {}) {
    const n = Number(note) || 36;
    const cur = getDrumPieceFullConfig(n);
    const next = {
      volume: Math.max(0, Math.min(1.5, Number(patch.volume ?? cur.volume))),
      pan: Math.max(-1, Math.min(1, Number(patch.pan ?? cur.pan))),
      pitchSemis: Math.max(-24, Math.min(24, Math.round(Number(patch.pitchSemis ?? cur.pitchSemis)))),
      decay: Math.max(0.03, Math.min(3.0, Number(patch.decay ?? cur.decay))),
      trimStart: Math.max(0, Math.min(0.92, Number(patch.trimStart ?? cur.trimStart))),
      trimEnd: Math.max(0.08, Math.min(1.0, Number(patch.trimEnd ?? cur.trimEnd))),
      cutoffHz: Math.max(120, Math.min(20000, Number(patch.cutoffHz ?? cur.cutoffHz))),
      resonance: Math.max(0.5, Math.min(12, Number(patch.resonance ?? cur.resonance))),
      mute: Boolean(patch.mute ?? cur.mute)
    };
    if (next.trimEnd <= next.trimStart + 0.04) next.trimEnd = Math.min(1.0, next.trimStart + 0.05);

    drumPieceEditMap[n] = next;

    if (typeof sty.setSpd20NoteConfig === "function") {
      sty.setSpd20NoteConfig(n, {
        volume: next.volume, pan: next.pan, pitchSemis: next.pitchSemis, decay: next.decay, mute: next.mute
      });
      if (typeof sty.applySpd20ConfigToAudio === "function") sty.applySpd20ConfigToAudio(audio);
    }
    if (typeof audio.setDrumWavParams === "function") audio.setDrumWavParams(n, next);
    if (typeof audio.setSampleEditConfig === "function") {
      audio.setSampleEditConfig(`drum:${n}`, {
        decay: next.decay, release: next.decay, cutoffHz: next.cutoffHz, resonance: next.resonance,
        pitchSemis: next.pitchSemis, trimStart: next.trimStart, trimEnd: next.trimEnd, pan: next.pan, rootKey: n
      });
    }
    return next;
  }

  function applyDrumPieceMap(mapObj) {
    if (!mapObj || typeof mapObj !== "object") return;
    drumPieceEditMap = deepClone(mapObj);
    Object.entries(drumPieceEditMap).forEach(([n, cfg]) => setDrumPieceFullConfig(Number(n), cfg));
  }

  // ==================== COMPASES / TRESILLOS / UNDO ====================
  function isSectionInTripletMode(sec = sty.currentSection) {
    const mapForSec = barTripletMap?.[sec];
    return Boolean(mapForSec && typeof mapForSec === "object" && Object.values(mapForSec).some(Boolean));
  }

  function getEffectiveSectionBars(sec = sty.currentSection) {
    const extra = Math.max(0, Number(sectionExtraBarsMap?.[sec] || 0));
    if (isSectionInTripletMode(sec)) return 2 + extra;
    const baseSteps = typeof sty.getSectionLength === "function" ? sty.getSectionLength(sec) : 32;
    return Math.max(1, Math.floor(baseSteps / 16)) + extra;
  }

  function ensureSectionPatternChannel(sec, ch) {
    if (!sty.patterns || typeof sty.patterns !== "object") sty.patterns = {};
    if (!sty.patterns[sec] || typeof sty.patterns[sec] !== "object") sty.patterns[sec] = {};
    const requiredSteps = Math.max(
      typeof sty.getSectionLength === "function" ? sty.getSectionLength(sec) : 32,
      getEffectiveSectionBars(sec) * 16
    );
    if (!Array.isArray(sty.patterns[sec][ch])) {
      sty.patterns[sec][ch] = Array.from({ length: requiredSteps }, () => []);
    } else {
      while (sty.patterns[sec][ch].length < requiredSteps) sty.patterns[sec][ch].push([]);
    }
    return sty.patterns[sec][ch];
  }

  function ensurePatternCellArray(sec, ch, step) {
    const arr = ensureSectionPatternChannel(sec, ch);
    if (!Array.isArray(arr[step])) arr[step] = [];
    return arr[step];
  }

  function addExtraBarToSection(sec = sty.currentSection) {
    sectionExtraBarsMap[sec] = Math.max(0, Number(sectionExtraBarsMap?.[sec] || 0)) + 1;
    const newTotalBars = getEffectiveSectionBars(sec);
    [9, 10, 11, 12, 13, 14, 15, 16].forEach((ch) => ensureSectionPatternChannel(sec, ch));
    if (isSectionInTripletMode(sec)) setBarTriplet(sec, newTotalBars - 1, true);
    creatorBarView = newTotalBars - 1;
    saveWorkDraft();
    notifyUser(`Compás extra C${newTotalBars} agregado a ${sec}.`);
    return newTotalBars;
  }

  function isBarTriplet(sec = sty.currentSection, barIdx = creatorBarView) {
    return Boolean(barTripletMap?.[sec]?.[Number(barIdx) || 0]);
  }

  function setBarTriplet(sec, barIdx, enabled) {
    if (!barTripletMap[sec] || typeof barTripletMap[sec] !== "object") barTripletMap[sec] = {};
    barTripletMap[sec][Number(barIdx) || 0] = Boolean(enabled);
  }

  function toggleTripletModeForSection(sec = sty.currentSection) {
    if (!isSectionInTripletMode(sec)) {
      barTripletMap[sec] = { 0: true, 1: true };
      const extraBars = Math.max(0, Number(sectionExtraBarsMap?.[sec] || 0));
      for (let i = 2; i < 2 + extraBars; i++) barTripletMap[sec][i] = true;
      if (creatorBarView >= 2 + extraBars) creatorBarView = 0;
      notifyUser("Tresillo ON: C1 y C2 (12 pasos) + botón 1+.");
    } else {
      barTripletMap[sec] = {};
      notifyUser("Tresillo OFF: 4/4 (16 pasos).");
    }
  }

  function getNotesAtTripletSubStep(sec, ch, barIdx, subIdx) {
    const chArr = sty.patterns?.[sec]?.[ch];
    if (!Array.isArray(chArr)) return [];
    const targetSub = Number(subIdx);
    const result = [];
    chArr.forEach((cell) => {
      if (!Array.isArray(cell)) return;
      cell.forEach((entry) => {
        if (entry && typeof entry === "object" && Number(entry.triplet) === targetSub && typeof entry.note === "number") {
          result.push(entry.note);
        }
      });
    });
    return result;
  }

  function mutateTripletSubStep(cellEl, sec, ch, barIdx, subIdx, note, forceDelete = false) {
    unlockAudioContextSync();
    return withScrollPreserved(() => {
      ensureSectionPatternChannel(sec, ch);
      const totalSteps = sty.patterns[sec][ch].length;
      const anchorStep = Math.min(totalSteps - 1, (Number(barIdx) || 0) * 16 + Math.floor((Number(subIdx) || 0) * (16 / 12)));
      const arr = ensurePatternCellArray(sec, ch, anchorStep);
      const numericNote = Number(note);
      const existingIdx = arr.findIndex(
        (e) => e && typeof e === "object" && Number(e.triplet) === Number(subIdx) && Number(e.note) === numericNote
      );

      let isNowActive = false;
      if (existingIdx >= 0) {
        arr.splice(existingIdx, 1);
      } else if (!forceDelete && !creatorDeleteOneMode) {
        arr.push({ triplet: Number(subIdx), note: numericNote });
        isNowActive = true;
      }

      if (cellEl) cellEl.classList.toggle("has-note", isNowActive);

      if (isNowActive) {
        if (ch === 9 || ch === 10) {
          selectedSpdDrumNote = numericNote;
          play61KeyDrumNote(numericNote, 0.92, Number(subIdx), ch);
        } else {
          const prog = sty.channelPrograms?.[ch] ?? (ch === 11 ? 33 : 27);
          playStyleMelodicNote(numericNote, 0.32, 0.9, prog, ch);
        }
      }
      saveWorkDraft();
      return !isNowActive;
    }, false);
  }

  function toggleGridStepNoteInPlace(cellEl, sec, ch, step, note) {
    unlockAudioContextSync();
    return withScrollPreserved(() => {
      const cellArr = ensurePatternCellArray(sec, ch, step);
      const numericNote = Number(note);
      const idx = cellArr.indexOf(numericNote);
      const shouldRemove = idx >= 0 || creatorDeleteOneMode;

      if (shouldRemove && idx >= 0) cellArr.splice(idx, 1);
      else if (!shouldRemove && idx < 0) cellArr.push(numericNote);

      const isNowActive = cellArr.includes(numericNote);
      if (cellEl) cellEl.classList.toggle("has-note", isNowActive);

      if (isNowActive) {
        if (ch === 9 || ch === 10) {
          selectedSpdDrumNote = numericNote;
          play61KeyDrumNote(numericNote, 0.92, step, ch);
        } else {
          const prog = sty.channelPrograms?.[ch] ?? (ch === 11 ? 33 : 27);
          playStyleMelodicNote(numericNote, 0.35, 0.9, prog, ch);
        }
      }
      saveWorkDraft();
    }, false);
  }

  function pushCreatorUndoSnapshot() {
    const sec = sty.currentSection || "MAIN A";
    creatorUndoStack.push({
      sec,
      ch: creatorChannel,
      triplet: deepClone(barTripletMap?.[sec] || {}),
      extraBars: Number(sectionExtraBarsMap?.[sec] || 0),
      steps: deepClone(sty.patterns?.[sec]?.[creatorChannel] || [])
    });
    if (creatorUndoStack.length > 20) creatorUndoStack.shift();
  }

  function applyCreatorUndo() {
    const snap = creatorUndoStack.pop();
    if (!snap) return notifyUser("Nada que deshacer."), false;
    if (!sty.patterns[snap.sec]) sty.patterns[snap.sec] = {};
    sty.patterns[snap.sec][snap.ch] = snap.steps;
    barTripletMap[snap.sec] = snap.triplet;
    sectionExtraBarsMap[snap.sec] = snap.extraBars || 0;
    saveWorkDraft();
    notifyUser("Cambio deshecho (UNDO).");
    return true;
  }

  function deleteOneStepInCurrentBar(sec, ch, barIdx) {
    pushCreatorUndoSnapshot();
    if (isBarTriplet(sec, barIdx)) {
      for (let sub = 11; sub >= 0; sub--) {
        const notes = getNotesAtTripletSubStep(sec, ch, barIdx, sub);
        if (notes.length > 0) {
          mutateTripletSubStep(null, sec, ch, barIdx, sub, notes[notes.length - 1], true);
          return notifyUser(`Borrado 1 cuadrito (3-TPL ${sub + 1}).`), true;
        }
      }
    } else {
      const chArr = sty.patterns?.[sec]?.[ch];
      if (Array.isArray(chArr)) {
        const startStep = barIdx * 16;
        for (let s = Math.min(chArr.length - 1, startStep + 15); s >= startStep; s--) {
          if (Array.isArray(chArr[s]) && chArr[s].length > 0) {
            chArr[s].pop();
            saveWorkDraft();
            return notifyUser(`Borrado 1 cuadrito (paso ${(s % 16) + 1}).`), true;
          }
        }
      }
    }
    return notifyUser("No hay cuadritos activos en este compás."), false;
  }

  function clearCurrentBarCompletely(sec, ch, barIdx) {
    pushCreatorUndoSnapshot();
    const chArr = sty.patterns?.[sec]?.[ch];
    if (!Array.isArray(chArr)) return;
    if (isBarTriplet(sec, barIdx)) {
      chArr.forEach((cell, idx) => {
        if (Array.isArray(cell)) {
          chArr[idx] = cell.filter((entry) => !(entry && typeof entry === "object" && "triplet" in entry));
        }
      });
    } else {
      const startStep = barIdx * 16;
      for (let s = startStep; s < Math.min(chArr.length, startStep + 16); s++) chArr[s] = [];
    }
    saveWorkDraft();
    notifyUser(`Compás C${barIdx + 1} borrado completo.`);
  }

  function copyCurrentBar(sec, ch, barIdx) {
    const isTrip = isBarTriplet(sec, barIdx);
    const len = isTrip ? 12 : 16;
    const items = [];
    for (let i = 0; i < len; i++) {
      items.push(isTrip ? getNotesAtTripletSubStep(sec, ch, barIdx, i) : [...(sty.patterns?.[sec]?.[ch]?.[barIdx * 16 + i] || [])]);
    }
    copiedBarData = { isTriplet: isTrip, items };
    notifyUser(`Compás C${barIdx + 1} copiado.`);
  }

  function pasteIntoCurrentBar(sec, ch, barIdx) {
    if (!copiedBarData || !Array.isArray(copiedBarData.items)) return notifyUser("No hay compás copiado.");
    pushCreatorUndoSnapshot();
    setBarTriplet(sec, barIdx, copiedBarData.isTriplet);
    ensureSectionPatternChannel(sec, ch);
    const totalSteps = sty.patterns[sec][ch].length;
    const startStep = barIdx * 16;
    for (let s = startStep; s < Math.min(totalSteps, startStep + 16); s++) sty.patterns[sec][ch][s] = [];

    copiedBarData.items.forEach((notesList, idx) => {
      if (!Array.isArray(notesList) || notesList.length === 0) return;
      if (copiedBarData.isTriplet) {
        const anchorStep = Math.min(totalSteps - 1, barIdx * 16 + Math.floor(idx * (16 / 12)));
        notesList.forEach((n) => sty.patterns[sec][ch][anchorStep].push({ triplet: idx, note: Number(n) }));
      } else if (barIdx * 16 + idx < totalSteps) {
        sty.patterns[sec][ch][barIdx * 16 + idx] = [...notesList];
      }
    });
    saveWorkDraft();
    notifyUser(`Compás pegado en C${barIdx + 1}.`);
  }

  function recordNoteIntoCreator(note) {
    if (!isRecording || activeTab !== "creator") return;
    const sec = sty.currentSection || "MAIN A";
    const isTrip = isBarTriplet(sec, creatorBarView);
    ensureSectionPatternChannel(sec, creatorChannel);
    const totalSteps = sty.patterns[sec][creatorChannel].length;

    pushCreatorUndoSnapshot();
    if (isTrip) {
      const subIdx = ((currentStep % 12) + 12) % 12;
      const anchorStep = Math.min(totalSteps - 1, creatorBarView * 16 + Math.floor(subIdx * (16 / 12)));
      const arr = ensurePatternCellArray(sec, creatorChannel, anchorStep);
      const existsIdx = arr.findIndex((e) => e && typeof e === "object" && Number(e.triplet) === subIdx && Number(e.note) === Number(note));
      if (existsIdx >= 0) arr.splice(existsIdx, 1);
      else arr.push({ triplet: subIdx, note: Number(note) });
    } else {
      const qStep = getQuantizedLiveStep(currentStep, sec);
      const absStep = Math.min(totalSteps - 1, creatorBarView * 16 + (((qStep % 16) + 16) % 16));
      const arr = ensurePatternCellArray(sec, creatorChannel, absStep);
      const idx = arr.indexOf(Number(note));
      if (idx >= 0) arr.splice(idx, 1);
      else arr.push(Number(note));
    }

    saveWorkDraft();
    if (creatorSubTab === "grid") withScrollPreserved(() => renderTab(), false);
  }

  // ==================== MIDI MAPPING ====================
  function ensureMidiChannelMapSafe(ch) {
    const channel = Math.max(1, Math.min(16, Number(ch) || 1));
    if (!sty.midiChannelNotes || typeof sty.midiChannelNotes !== "object") sty.midiChannelNotes = {};
    if (!Array.isArray(sty.midiChannelNotes[channel]) || sty.midiChannelNotes[channel].length !== MIDI_C2_TO_C3_NOTES.length) {
      const existing = Array.isArray(sty.midiChannelNotes[channel]) ? sty.midiChannelNotes[channel] : [];
      sty.midiChannelNotes[channel] = MIDI_C2_TO_C3_NOTES.map((item, idx) => {
        const prev = existing[idx];
        const isAssigned = prev && typeof prev.assigned === "boolean"
          ? prev.assigned
          : prev && typeof prev.mappedNote === "number" && prev.mappedNote !== item.note;
        return { note: item.note, mappedNote: isAssigned ? Number(prev.mappedNote) : null, assigned: Boolean(isAssigned), label: item.label };
      });
    }
    return sty.midiChannelNotes[channel];
  }

  function getMappedNotesSafe(ch) {
    const arr = ensureMidiChannelMapSafe(ch);
    return arr.map((item, idx) => {
      const fb = MIDI_C2_TO_C3_NOTES[idx] || { note: 36 + idx, label: `K${idx + 1}` };
      const assigned = Boolean(item.assigned && typeof item.mappedNote === "number");
      return {
        note: typeof item.note === "number" ? item.note : fb.note,
        mappedNote: assigned ? Number(item.mappedNote) : null,
        assigned,
        label: item.label || fb.label
      };
    });
  }

  function setSlotMappingState(ch, slotIdx, mappedNoteOrNull) {
    const channel = Math.max(1, Math.min(16, Number(ch) || 1));
    const arr = ensureMidiChannelMapSafe(channel);
    const idx = Math.max(0, Math.min(arr.length - 1, Number(slotIdx) || 0));
    const fb = MIDI_C2_TO_C3_NOTES[idx] || { note: 36 + idx, label: `K${idx + 1}` };
    const isAssign = typeof mappedNoteOrNull === "number" && Number.isFinite(mappedNoteOrNull);
    const cleanNote = isAssign ? Math.max(0, Math.min(127, Math.round(mappedNoteOrNull))) : null;

    const updatedItem = { note: fb.note, mappedNote: cleanNote, assigned: isAssign, label: fb.label };
    arr[idx] = updatedItem;
    sty.midiChannelNotes[channel] = arr;

    const engineTargetNote = isAssign ? cleanNote : fb.note;
    if (typeof sty.setChannelKeyNote === "function") {
      sty.setChannelKeyNote(channel, idx, engineTargetNote, audio);
      if (sty.midiChannelNotes?.[channel]?.[idx]) {
        sty.midiChannelNotes[channel][idx].mappedNote = cleanNote;
        sty.midiChannelNotes[channel][idx].assigned = isAssign;
      }
    }
    if (typeof audio.assignMidiKeyNote === "function") {
      audio.assignMidiKeyNote(channel, idx, engineTargetNote, updatedItem.label);
    }
    return updatedItem;
  }

  const setMappedNoteSafe = (ch, slotIdx, rawNote) => setSlotMappingState(ch, slotIdx, Number(rawNote) || 0);
  const clearSingleMappedNoteSafe = (ch, slotIdx) => setSlotMappingState(ch, slotIdx, null);

  function getMidiMappingSnapshot() {
    return {
      midiOctaveShift: sty.midiOctaveShift || 0,
      midiChannelOctaves: deepClone(sty.midiChannelOctaves || {}),
      midiChannelNotes: deepClone(sty.midiChannelNotes || {}),
      midiMappingZoom
    };
  }

  function applyMidiMappingSnapshot(snap) {
    if (!snap || typeof snap !== "object") return;
    if (typeof snap.midiMappingZoom === "number") midiMappingZoom = Math.max(0.75, Math.min(1.8, snap.midiMappingZoom));
    if (typeof snap.midiOctaveShift === "number") {
      sty.midiOctaveShift = snap.midiOctaveShift;
      if (typeof audio.setMidiOctaveShift === "function") audio.setMidiOctaveShift(sty.midiOctaveShift);
    }
    if (snap.midiChannelOctaves && typeof snap.midiChannelOctaves === "object") {
      sty.midiChannelOctaves = deepClone(snap.midiChannelOctaves);
      Object.entries(snap.midiChannelOctaves).forEach(([ch, oct]) => {
        if (typeof audio.setMidiChannelOctave === "function") audio.setMidiChannelOctave(Number(ch), Number(oct));
      });
    }
    if (snap.midiChannelNotes && typeof snap.midiChannelNotes === "object") {
      sty.midiChannelNotes = deepClone(snap.midiChannelNotes);
      Object.entries(snap.midiChannelNotes).forEach(([ch, list]) => {
        ensureMidiChannelMapSafe(Number(ch));
        if (Array.isArray(list) && typeof audio.assignMidiKeyNote === "function") {
          list.forEach((item, idx) => {
            const targetNote = item?.assigned && typeof item.mappedNote === "number" ? item.mappedNote : item?.note;
            if (typeof targetNote === "number") audio.assignMidiKeyNote(Number(ch), idx, targetNote, item?.label);
          });
        }
      });
    }
  }

  // ==================== PERSISTENCIA DE ESTILOS Y RESPALDO ====================
  function collectStylePayload(extra = {}) {
    return {
      creatorChannelOctaves: normalizeCreatorChannelOctaves(creatorChannelOctaves),
      creatorChannelFxMap: deepClone(creatorChannelFxMap || {}),
      drumPieceEditMap: deepClone(drumPieceEditMap || {}),
      drumWavNames: deepClone(audio.drumWavNames || {}),
      barTripletMap: deepClone(barTripletMap || {}),
      sectionExtraBarsMap: deepClone(sectionExtraBarsMap || {}),
      patterns: deepClone(sty.patterns || {}),
      channelPrograms: sanitizeStyleChannelPrograms(sty.channelPrograms),
      channelBanks: deepClone(sty.channelBanks || {}),
      channelSampleMap: deepClone(audio.channelSampleMap || {}),
      channelInstrumentMap: deepClone(audio.channelInstrumentMap || {}),
      channelEditSettings: deepClone(sty.channelEditSettings || {}),
      casmConfig: { ...(sty.casmConfig || {}) },
      bassEditConfig: typeof audio.getBassEditConfig === "function" ? audio.getBassEditConfig() : audio.bassEditConfig,
      guitarEditConfig: typeof audio.getGuitarEditConfig === "function" ? audio.getGuitarEditConfig() : audio.guitarEditConfig,
      ...getMidiMappingSnapshot(),
      ...extra
    };
  }

  function applyStylePayload(data) {
    if (!data || typeof data !== "object") return;
    creatorChannelOctaves = normalizeCreatorChannelOctaves(data.creatorChannelOctaves);
    if (data.creatorChannelFxMap && typeof data.creatorChannelFxMap === "object") {
      creatorChannelFxMap = deepClone(data.creatorChannelFxMap);
      Object.entries(creatorChannelFxMap).forEach(([ch, cfg]) => {
        if (cfg && typeof cfg === "object") syncChannelFxToEngines(Number(ch), getCreatorChannelFxConfig(Number(ch)));
      });
    }
    if (data.drumWavNames && typeof data.drumWavNames === "object") {
      audio.drumWavNames = { ...audio.drumWavNames, ...data.drumWavNames };
    }
    applyDrumPieceMap(data.drumPieceEditMap);
    barTripletMap = data.barTripletMap && typeof data.barTripletMap === "object" ? deepClone(data.barTripletMap) : {};
    sectionExtraBarsMap = data.sectionExtraBarsMap && typeof data.sectionExtraBarsMap === "object" ? deepClone(data.sectionExtraBarsMap) : {};
    if (data.patterns) sty.patterns = deepClone(data.patterns);
    if (data.channelPrograms) sty.channelPrograms = sanitizeStyleChannelPrograms(data.channelPrograms);
    if (data.channelBanks) sty.channelBanks = deepClone(data.channelBanks);
    if (data.channelSampleMap && typeof data.channelSampleMap === "object") audio.channelSampleMap = deepClone(data.channelSampleMap);
    if (data.channelInstrumentMap && typeof data.channelInstrumentMap === "object") audio.channelInstrumentMap = deepClone(data.channelInstrumentMap);
    if (data.channelEditSettings && typeof data.channelEditSettings === "object") sty.channelEditSettings = deepClone(data.channelEditSettings);
    if (data.casmConfig) sty.casmConfig = { ...data.casmConfig };
    if (data.bassEditConfig && typeof audio.setBassEditConfig === "function") audio.setBassEditConfig(data.bassEditConfig);
    if (data.guitarEditConfig && typeof audio.setGuitarEditConfig === "function") audio.setGuitarEditConfig(data.guitarEditConfig);
    applyMidiMappingSnapshot(data);
  }

  async function saveWorkDraft() {
    try {
      const assets = await collectSerializableAudioAssets();
      const payload = collectStylePayload({
        styleName: sty.styleName,
        tempo: Number(el.inputTempo?.value) || sty.tempo || 100,
        currentSection: sty.currentSection,
        creatorChannel,
        selectedSpdDrumNote,
        spd20Settings: sty.spd20Settings,
        activeMemoryBank: state.activeMemoryBank,
        memoryBanks: deepClone(state.memoryBanks || []),
        ...assets
      });
      localStorage.setItem(STORAGE_WORK_DRAFT_KEY, JSON.stringify(payload));
      if (typeof audio.setStyleCreatorDraft === "function") audio.setStyleCreatorDraft(payload);
      else if (typeof audio.persistEngineState === "function") audio.persistEngineState();
    } catch (_) {}
  }

  async function restoreWorkDraft() {
    try {
      const raw = localStorage.getItem(STORAGE_WORK_DRAFT_KEY);
      const data = raw ? JSON.parse(raw) : typeof audio.getStyleCreatorDraft === "function" ? audio.getStyleCreatorDraft() : null;
      if (!data) return;
      if (data.styleName) sty.styleName = data.styleName;
      if (data.tempo) sty.tempo = data.tempo;
      if (data.currentSection) sty.currentSection = data.currentSection;
      if (data.creatorChannel) creatorChannel = Number(data.creatorChannel);
      if (data.selectedSpdDrumNote) selectedSpdDrumNote = Number(data.selectedSpdDrumNote);
      if (data.spd20Settings) {
        sty.spd20Settings = data.spd20Settings;
        if (typeof sty.applySpd20ConfigToAudio === "function") sty.applySpd20ConfigToAudio(audio);
      }
      if (Array.isArray(data.memoryBanks) && data.memoryBanks.length > 0) {
        state.memoryBanks = normalizeBanks(data.memoryBanks);
        saveMemoryBanks();
      }
      if (typeof data.activeMemoryBank === "number") state.activeMemoryBank = data.activeMemoryBank;
      await restoreSerializableAudioAssets(data);
      applyStylePayload(data);
      syncActiveDrumKitFromEngine();
      syncOtsBankUi();
      buildFsb61Keyboard();
      if (el.chordDisplay) el.chordDisplay.textContent = sty.currentChord || "C";
      if (el.lcdStyleName) el.lcdStyleName.textContent = sty.styleName || "Nuevo Style";
      if (el.inputTempo) el.inputTempo.value = sty.tempo || 100;
      renderTab();
    } catch (_) {}
  }

  function loadCreatedStyles() {
    try {
      const raw = localStorage.getItem(STORAGE_CREATED_STYLES_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      if (typeof audio.listSavedStyles === "function") {
        return audio.listSavedStyles().map((d) => ({
          ...(d.document || {}), id: d.id, name: d.name, bpm: d.tempo || 100,
          folder: d.category || "Mis Styles", category: d.category || "Mis Styles"
        }));
      }
      return [];
    } catch (_) {
      return [];
    }
  }

  function saveCreatedStyles(list) {
    try { localStorage.setItem(STORAGE_CREATED_STYLES_KEY, JSON.stringify(list)); } catch (_) {}
  }

  let createdStyles = loadCreatedStyles();

  function upsertCreatedStyleRecord(record) {
    createdStyles = [record, ...createdStyles.filter((s) => s.id !== record.id)];
    sty.activePresetId = record.id;
    saveCreatedStyles(createdStyles);
    saveWorkDraft();
    if (typeof audio.saveStyleDocumentWithBackup === "function") {
      audio.saveStyleDocumentWithBackup(record, { includeFullMediaBackup: true }).catch(() => {});
    }
  }

  async function saveCurrentStyleToFolder(folderName = creatorStyleFolder, extraDesc = "") {
    const cleanFolder = (folderName || "Mis Styles").trim() || "Mis Styles";
    creatorStyleFolder = cleanFolder;
    const bpm = Number(el.inputTempo?.value) || sty.tempo || 100;
    const id = sty.activePresetId && createdStyles.some((s) => s.id === sty.activePresetId)
      ? sty.activePresetId
      : `sty_${Date.now()}`;
    const assets = await collectSerializableAudioAssets();
    const record = collectStylePayload({
      id, name: sty.styleName || "Style Creado", folder: cleanFolder, category: cleanFolder,
      bpm, description: extraDesc || `Carpeta ${cleanFolder}`,
      ...assets
    });
    upsertCreatedStyleRecord(record);
    return record;
  }

  function editCreatedStyleMeta(styleId, updates = {}) {
    const idx = createdStyles.findIndex((s) => s.id === styleId);
    if (idx < 0) return false;
    const cur = createdStyles[idx];
    const nextName = String(updates.name ?? cur.name ?? "Style").trim() || cur.name;
    const nextFolder = String(updates.folder ?? cur.folder ?? cur.category ?? "Mis Styles").trim() || "Mis Styles";
    const nextBpm = Math.max(40, Math.min(280, Math.round(Number(updates.bpm ?? cur.bpm ?? 100) || 100)));

    const updated = {
      ...cur,
      name: nextName,
      folder: nextFolder,
      category: nextFolder,
      bpm: nextBpm
    };
    createdStyles[idx] = updated;
    saveCreatedStyles(createdStyles);

    if (sty.activePresetId === styleId) {
      sty.styleName = nextName;
      sty.tempo = nextBpm;
      creatorStyleFolder = nextFolder;
      if (el.lcdStyleName) el.lcdStyleName.textContent = nextName;
      if (el.inputTempo) el.inputTempo.value = nextBpm;
      saveWorkDraft();
      syncOtsBankUi();
    }
    if (typeof audio.saveStyleDocumentWithBackup === "function") {
      audio.saveStyleDocumentWithBackup(updated, { includeFullMediaBackup: false }).catch(() => {});
    }
    return updated;
  }

  function deleteCreatedStyle(styleId) {
    if (!styleId) return false;
    const exists = createdStyles.some((s) => s.id === styleId) || Boolean(audio.styleDocuments?.[styleId]);
    if (!exists) return false;

    createdStyles = createdStyles.filter((s) => s.id !== styleId);
    saveCreatedStyles(createdStyles);
    if (audio.styleDocuments && typeof audio.styleDocuments === "object" && styleId in audio.styleDocuments) {
      delete audio.styleDocuments[styleId];
    }
    if (editingStyleId === styleId) editingStyleId = null;
    if (typeof audio.deleteStyleDocument === "function") audio.deleteStyleDocument(styleId).catch(() => {});
    if (sty.activePresetId === styleId) sty.activePresetId = "";

    let banksChanged = false;
    state.memoryBanks.forEach((b) => {
      if (b.styleId === styleId) { b.styleId = ""; banksChanged = true; }
      if (Array.isArray(b.pads)) {
        b.pads.forEach((p) => { if (p.styleId === styleId) { p.styleId = ""; banksChanged = true; } });
      }
    });
    if (banksChanged) saveMemoryBanks();
    return true;
  }

  async function buildFullPersonalBackup() {
    const channelWavSamplesData = typeof audio.exportChannelWavSamplesSerializable === "function"
      ? await audio.exportChannelWavSamplesSerializable()
      : [];
    const assets = await collectSerializableAudioAssets();
    return collectStylePayload({
      version: 2,
      savedAt: new Date().toISOString(),
      styleName: sty.styleName || "Nuevo Style",
      bpm: Number(el.inputTempo?.value) || sty.tempo || 100,
      currentSection: sty.currentSection || "MAIN A",
      activeMemoryBank: state.activeMemoryBank,
      memoryBanks: deepClone(state.memoryBanks || []),
      channelWavSamplesData,
      spd20Settings: deepClone(sty.spd20Settings || {}),
      ...assets
    });
  }

  async function downloadPersonalBackup() {
    const payload = await buildFullPersonalBackup();
    try { localStorage.setItem(STORAGE_FULL_BACKUP_KEY, JSON.stringify(payload)); } catch (_) {}

    if (typeof audio.exportStyleFile === "function") {
      try {
        const exported = await audio.exportStyleFile(payload, "json");
        const url = URL.createObjectURL(exported.blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = exported.fileName || "respaldo_estilo.json";
        a.click();
        URL.revokeObjectURL(url);
        notifyUser("Respaldo completo con sonidos y MIDI descargado.");
        return;
      } catch (_) {}
    }

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const safeName = (sty.styleName || "estilo").toLowerCase().replace(/[^a-z0-9]+/gi, "_");
    const a = document.createElement("a");
    a.href = url;
    a.download = `${safeName}_respaldo_sty_midi_instr.json`;
    a.click();
    URL.revokeObjectURL(url);
    notifyUser("Respaldo completo con sonidos y MIDI descargado.");
  }

  async function restorePersonalBackupFromFile(file) {
    if (!file) return;
    const rawData = JSON.parse(await file.text());
    const data = rawData.styleDocument || rawData;

    if (rawData.format === "PSR_SX_STY_BACKUP_V1" && typeof audio.restoreStyleBackupBundle === "function") {
      await audio.restoreStyleBackupBundle(rawData);
    }
    if (Array.isArray(data.channelWavSamplesData) && typeof audio.importChannelWavSamplesSerializable === "function") {
      await audio.importChannelWavSamplesSerializable(data.channelWavSamplesData);
    }
    await restoreSerializableAudioAssets(data);

    if (data.styleName) {
      sty.styleName = data.styleName;
      if (el.lcdStyleName) el.lcdStyleName.textContent = sty.styleName;
    }
    if (data.bpm || data.tempo) {
      sty.tempo = Number(data.bpm || data.tempo) || 100;
      if (el.inputTempo) el.inputTempo.value = sty.tempo;
    }
    if (data.spd20Settings) {
      sty.spd20Settings = data.spd20Settings;
      if (typeof sty.applySpd20ConfigToAudio === "function") sty.applySpd20ConfigToAudio(audio);
    }
    if (Array.isArray(data.memoryBanks) && data.memoryBanks.length > 0) {
      state.memoryBanks = normalizeBanks(data.memoryBanks);
      saveMemoryBanks();
    }
    if (typeof data.activeMemoryBank === "number") state.activeMemoryBank = data.activeMemoryBank;

    applyStylePayload(data);
    await saveCurrentStyleToFolder(creatorStyleFolder, "Respaldo restaurado");
    saveWorkDraft();
    if (data.currentSection) setSection(data.currentSection, true);
    syncActiveDrumKitFromEngine();
    syncOtsBankUi();
    buildFsb61Keyboard();
    renderTab();
    notifyUser("Respaldo restaurado con sonidos y mapeo MIDI.");
  }

  function getAllPersonalStyles() {
    const map = new Map();
    const addItem = (item, fallbackFolder = "Mis Styles") => {
      if (!item || !item.id) return;
      map.set(item.id, {
        ...item,
        id: item.id,
        name: item.name || "Style sin nombre",
        bpm: Number(item.bpm || item.tempo || 100),
        folder: item.folder || item.category || fallbackFolder,
        category: item.category || item.folder || fallbackFolder
      });
    };

    createdStyles.forEach((s) => addItem(s, s.folder || s.category || "Mis Styles"));

    if (audio.styleDocuments && typeof audio.styleDocuments === "object") {
      Object.values(audio.styleDocuments).forEach((entry) => {
        if (!entry) return;
        const doc = entry.document && typeof entry.document === "object" ? entry.document : entry;
        addItem(
          {
            ...doc,
            id: entry.id || doc.id,
            name: entry.name || doc.name,
            bpm: entry.tempo || doc.bpm,
            folder: entry.category || doc.folder || "Mis Styles"
          },
          entry.category || "Mis Styles"
        );
      });
    }

    return Array.from(map.values());
  }

  function getAllAvailableStyles() {
    const baseList = Array.isArray(sty.library) ? sty.library : [];
    const mappedCreated = getAllPersonalStyles();
    return [...mappedCreated, ...baseList];
  }

  function getStyleFolders() {
    const set = new Set(["ALL", "Mis Styles", "Archivos .STY", "SPD-20 / Toms", "User .STY"]);
    getAllAvailableStyles().forEach((st) => {
      if (st.folder) set.add(st.folder);
      if (st.category) set.add(st.category);
    });
    return Array.from(set);
  }

  function getFilteredStyles() {
    const all = getAllAvailableStyles();
    if (!libraryFilter || libraryFilter === "ALL") return all;
    return all.filter((s) => s.folder === libraryFilter || s.category === libraryFilter);
  }

  function saveMemoryBanks() {
    try { localStorage.setItem(STORAGE_BANKS_KEY, JSON.stringify(state.memoryBanks)); } catch (_) {}
  }

  function getActiveBank() {
    return state.memoryBanks[state.activeMemoryBank] || state.memoryBanks[0];
  }

  function applyBankRename(bankIdx, rawNewName) {
    const idx = Math.max(0, Math.min(state.memoryBanks.length - 1, Number(bankIdx) || 0));
    const bankObj = state.memoryBanks[idx];
    const cleaned = String(rawNewName || "").trim().toUpperCase().slice(0, 18);
    if (!bankObj || !cleaned) return false;
    bankObj.name = cleaned;
    renamingBankIndex = null;
    saveMemoryBanks();
    saveWorkDraft();
    syncOtsBankUi();
    notifyUser(`${bankObj.id} renombrado a "${bankObj.name}"`);
    return true;
  }

  if (el.chordDisplay) el.chordDisplay.textContent = sty.currentChord || "C";
  if (el.lcdStyleName) el.lcdStyleName.textContent = sty.styleName || "Nuevo Style";
  if (el.inputTempo) el.inputTempo.value = sty.tempo || 100;

  // ==================== REPRODUCCIÓN DE AUDIO ====================
  function isDrumKeyboardActive() {
    return activeTab === "creator" && (creatorChannel === 9 || creatorChannel === 10);
  }

  function syncActiveDrumKitFromEngine() {
    if (typeof audio.setActiveDrumKitBank !== "function") return;
    audio.setActiveDrumKitBank(sty.channelBanks?.[10] || sty.channelBanks?.[9] || { msb: 127, lsb: 0, program: 1 });
  }

  function playProDrumNote(note, velocity = 0.85, stepIndex = 0, channel = 10) {
    unlockAudioContextSync();
    const numericNote = Number(note) || 36;
    const pieceCfg = getDrumPieceFullConfig(numericNote);
    if (pieceCfg.mute) return;

    const chFx = getCreatorChannelFxConfig(channel);
    const chEq = getChannelEqConfig(channel);
    const mult = stepIndex % 4 === 0 ? 1.0 : stepIndex % 8 === 4 ? 0.95 : 0.85;
    const dynamicVel = Math.min(1.35, velocity * mult * (chEq.vol ?? 1.0) * (pieceCfg.volume ?? 1.0) * (chFx.gain ?? 1.0));
    const midiVel = Math.max(1, Math.min(127, Math.round(dynamicVel * 127)));

    const wavEntry = getDrumPieceWavEntry(numericNote);
    if (wavEntry?.buffer) {
      if (typeof audio.playEditedSampleBuffer === "function") {
        audio.playEditedSampleBuffer(wavEntry.buffer, numericNote, pieceCfg.decay || chFx.release || 0.4, midiVel, {
          attack: chFx.attack ?? 0.002, decay: pieceCfg.decay || 0.4, sustain: 0.9,
          release: chFx.release ?? Math.min(1.5, (pieceCfg.decay || 0.4) * 0.6),
          cutoffHz: pieceCfg.cutoffHz ?? 16000, resonance: pieceCfg.resonance ?? 1.0,
          pitchSemis: pieceCfg.pitchSemis ?? 0, rootKey: numericNote,
          trimStart: pieceCfg.trimStart ?? 0, trimEnd: pieceCfg.trimEnd ?? 1, pan: pieceCfg.pan ?? 0
        });
        return;
      }
      if (playRawWebAudioBuffer(wavEntry.buffer, {
        playbackRate: Math.pow(2, (pieceCfg.pitchSemis || 0) / 12),
        volume: dynamicVel, pan: pieceCfg.pan ?? 0,
        trimStart: pieceCfg.trimStart ?? 0, trimEnd: pieceCfg.trimEnd ?? 1,
        decay: pieceCfg.decay || chFx.release || 0.4, cutoffHz: pieceCfg.cutoffHz ?? 16000, resonance: pieceCfg.resonance ?? 1.0
      })) return;
    }

    if (typeof audio.playAssignedDrumWav === "function" && audio.playAssignedDrumWav(numericNote, midiVel, channel)) return;
    if (typeof audio.playDrum === "function") audio.playDrum(numericNote, midiVel, channel);
  }

  function play61KeyDrumNote(keyNote, velocity = 0.88, stepIndex = 0, channel = 10) {
    unlockAudioContextSync();
    const numericNote = Number(keyNote) || 36;
    const pieceCfg = getDrumPieceFullConfig(numericNote);
    if (pieceCfg.mute) return;
    if (getDrumPieceWavEntry(numericNote)) return playProDrumNote(numericNote, velocity, stepIndex, channel);

    const chFx = getCreatorChannelFxConfig(channel);
    const chEq = getChannelEqConfig(channel);
    const midiVel = Math.max(1, Math.min(127, Math.round(velocity * (chEq.vol ?? 1.0) * (pieceCfg.volume ?? 1.0) * (chFx.gain ?? 1.0) * 127)));
    if (typeof audio.play61KeyDrum === "function") return audio.play61KeyDrum(numericNote, midiVel, channel);
    playProDrumNote(numericNote, velocity, stepIndex, channel);
  }

  function playStyleMelodicNote(midiNote, duration, velocity, program, channel = 11, voiceId = null) {
    unlockAudioContextSync();
    const ch = Number(channel);
    const chFx = getCreatorChannelFxConfig(ch);
    const chEq = getChannelEqConfig(ch);
    const prog = typeof audio.getChannelProgram === "function" ? audio.getChannelProgram(ch, program) : Number(program) || 0;
    const isOtherCh = ch >= 13 && typeof sty.getChannelEditConfig === "function";
    const chCfg = isOtherCh ? sty.getChannelEditConfig(ch) : null;
    const chOctOffset = ch >= 11 && ch <= 16 ? getCreatorChannelOctave(ch) * 12 : 0;

    let shiftedNote = isOtherCh
      ? Math.max(0, Math.min(127, Number(midiNote) + chOctOffset + (chCfg.octave || 0) * 12 + (chCfg.pitchSemis || 0)))
      : Math.max(0, Math.min(127, Number(midiNote) + chOctOffset));

    if (ch === 11 && typeof audio.getBassEditConfig === "function") {
      shiftedNote = Math.max(0, Math.min(127, shiftedNote + (audio.getBassEditConfig().octave || 0) * 12));
    } else if (ch === 12 && typeof audio.getGuitarEditConfig === "function") {
      shiftedNote = Math.max(0, Math.min(127, shiftedNote + (audio.getGuitarEditConfig().octave || 0) * 12));
    }

    const finalDuration = Math.max(0.08, Number(duration || 0.35) + (chFx.release ?? 0.25) * 0.5);
    const baseVolFactor = isOtherCh ? (chCfg.volume ?? 1) : 1.0;
    const scaledVel = Math.max(0.15, Math.min(1.35, (Number(velocity) || 0.85) * baseVolFactor * (chEq.vol ?? 1.0) * (chFx.gain ?? 1.0)));
    const midiVel = Math.max(10, Math.min(127, Math.round(scaledVel * 127)));
    const busType = "accompaniment";

    const assignedSample = typeof audio.getChannelSample === "function" ? audio.getChannelSample(ch) : audio.channelSampleMap?.[ch] || null;

    if (assignedSample?.type === "wav") {
      if (typeof audio.playChannelSample === "function" && audio.playChannelSample(ch, shiftedNote, finalDuration, midiVel, prog, busType, voiceId)) return;
      const wavBuf = findChannelWavBufferById(assignedSample.wavId);
      if (wavBuf) {
        const editCfg = typeof audio.getSampleEditConfig === "function" ? audio.getSampleEditConfig(`wav:${assignedSample.wavId}`) : null;
        if (typeof audio.playEditedSampleBuffer === "function" && editCfg) {
          audio.playEditedSampleBuffer(wavBuf, shiftedNote, finalDuration, midiVel, {
            ...editCfg,
            attack: chFx.attack ?? editCfg.attack ?? 0.005,
            release: chFx.release ?? editCfg.release ?? 0.22
          });
          return;
        }
        const rootK = Number(editCfg?.rootKey ?? assignedSample.rootKey ?? 60);
        const pitchSemis = Number(editCfg?.pitchSemis ?? 0);
        if (playRawWebAudioBuffer(wavBuf, {
          playbackRate: Math.pow(2, (shiftedNote - rootK + pitchSemis) / 12),
          volume: scaledVel, pan: editCfg?.pan ?? 0,
          trimStart: editCfg?.trimStart ?? 0, trimEnd: editCfg?.trimEnd ?? 1,
          decay: chFx.release ?? editCfg?.decay ?? finalDuration, cutoffHz: editCfg?.cutoffHz ?? 16000,
          resonance: editCfg?.resonance ?? 1.0, duration: finalDuration
        })) return;
      }
    }

    if (assignedSample?.type === "sf2") {
      const bankId = assignedSample.bankId;
      const presetIdx = Number(assignedSample.presetIndex) || 0;
      if (bankId && typeof audio.activateSf2Bank === "function" && audio.activeSf2BankId !== bankId) audio.activateSf2Bank(bankId, true);
      if (typeof audio.playSf2Note === "function" && audio.playSf2Note(shiftedNote, finalDuration, midiVel, presetIdx, busType, voiceId)) return;
      if (typeof audio.playChannelSample === "function" && audio.playChannelSample(ch, shiftedNote, finalDuration, midiVel, presetIdx, busType, voiceId)) return;
    }

    if (assignedSample && typeof audio.playChannelSample === "function" && audio.playChannelSample(ch, shiftedNote, finalDuration, midiVel, prog, busType, voiceId)) return;
    if (typeof audio.playSynthInstrument === "function") {
      try { audio.playSynthInstrument(prog, shiftedNote, finalDuration, midiVel, busType, ch, voiceId); return; } catch (_) {}
    }
    if (typeof audio.playNote === "function") {
      audio.playNote(shiftedNote, finalDuration, scaledVel, prog, ch === 11 ? "left" : "r1", voiceId);
    }
  }

  function isPartAudible(partKey) {
    const p = state.parts[partKey];
    if (!p || !p.on || p.mute) return false;
    const anySolo = Object.values(state.parts).some((x) => x.solo);
    return anySolo ? Boolean(p.solo) : true;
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
    const mappedList = getMappedNotesSafe(ch);
    const exactMatch = mappedList.find((item) => Number(item.note) === note);
    if (exactMatch && exactMatch.assigned && typeof exactMatch.mappedNote === "number") return exactMatch.mappedNote;
    if (typeof audio.resolveMidiNote === "function") return audio.resolveMidiNote(ch, note);
    return Math.max(0, Math.min(127, note + (sty.midiChannelOctaves?.[ch] || 0) * 12 + (sty.midiOctaveShift || 0)));
  }

  function playLeadOrLeftNote(midiNote, velocity = 0.85, midiChannel = null, voiceId = null) {
    unlockAudioContextSync();
    const isExternalMidi = midiChannel !== null && midiChannel !== undefined;
    const baseResolved = isExternalMidi ? resolveIncomingMidiNote(midiChannel, midiNote) : midiNote + (sty.midiOctaveShift || 0);
    const finalNote = Math.max(0, Math.min(127, baseResolved + state.transpose + state.pitchBendSemis));

    if (midiChannel === 9 || midiChannel === 10 || (!isExternalMidi && isDrumKeyboardActive())) {
      return play61KeyDrumNote(finalNote, velocity, currentStep, midiChannel === 9 || midiChannel === 10 ? midiChannel : creatorChannel);
    }

    const styleCh = isExternalMidi && midiChannel >= 11 && midiChannel <= 16
      ? midiChannel
      : !isExternalMidi && activeTab === "creator" && creatorChannel >= 11 && creatorChannel <= 16
      ? creatorChannel
      : null;

    if (styleCh) {
      const prog = sty.channelPrograms?.[styleCh] ?? state.parts.r1.program ?? 0;
      return playStyleMelodicNote(finalNote, 0.45, velocity, prog, styleCh, voiceId);
    }

    if (midiNote >= 24 && midiNote <= 41) {
      setChord(getChordFromC1ToF2(midiNote));
      if (state.syncStart && !isPlaying && state.acmp) startPlayback();
      if (isPartAudible("left") && typeof audio.playNote === "function") {
        const leftGain = (state.parts.left.vol ?? 95) / 100;
        audio.playNote(finalNote, state.leftHold ? 0.9 : 0.4, velocity * 0.8 * leftGain, state.parts.left.program, "left", voiceId);
      }
      return;
    }

    if (isPartAudible("r1") && typeof audio.playNote === "function") {
      const r1Gain = (state.parts.r1.vol ?? 100) / 100;
      audio.playNote(finalNote, 0.45, velocity * 0.85 * r1Gain, state.parts.r1.program, "r1", voiceId ? `${voiceId}:r1` : null);
    }
    if (isPartAudible("r2") && typeof audio.playNote === "function") {
      const r2Gain = (state.parts.r2.vol ?? 90) / 100;
      audio.playNote(finalNote, 0.48, velocity * 0.6 * r2Gain, state.parts.r2.program, "r2", voiceId ? `${voiceId}:r2` : null);
    }
    if (state.harmony && isPartAudible("r1") && typeof audio.playNote === "function") {
      audio.playNote(finalNote - 5, 0.4, velocity * 0.5, state.parts.r1.program, "r1", voiceId ? `${voiceId}:harm` : null);
    }
  }

  function releaseLeadOrLeftNote(midiNote, midiChannel = null, voiceId = null) {
    if (typeof audio.releaseVoice !== "function") return;
    if (voiceId) {
      [":r1", ":r2", ":harm", ""].forEach((sfx) => audio.releaseVoice(`${voiceId}${sfx}`, 0.14));
    }
    const ch = midiChannel || (isDrumKeyboardActive() ? creatorChannel : 1);
    audio.releaseVoice(`${ch}:${resolveIncomingMidiNote(ch, midiNote)}`, 0.14);
    if (state.syncStop && isPlaying && midiNote >= 24 && midiNote <= 41) {
      stopPlayback();
    }
  }

  // ==================== TRANSPORTE Y SECUENCIADOR ====================
  function getStepIntervalMs() {
    const bpm = Math.max(40, Math.min(280, Number(el.inputTempo?.value) || sty.tempo || 100));
    const activeBar = Math.floor(currentStep / 16);
    const subdivisionsPerBar = isBarTriplet(sty.currentSection, activeBar) ? 12 : 16;
    return (60000 / bpm) / (subdivisionsPerBar / 4);
  }

  function setGlobalTempoBpm(newBpm) {
    const clamped = Math.max(40, Math.min(280, Math.round(Number(newBpm) || 100)));
    sty.tempo = clamped;
    if (el.inputTempo) el.inputTempo.value = clamped;
    const dockVal = document.getElementById("inlineDockBpmVal");
    if (dockVal) dockVal.textContent = String(clamped);
    saveWorkDraft();
    syncOtsBankUi();
  }

  function handleTapTempo() {
    unlockAudioContextSync();
    const now = performance.now();
    tapTimes = tapTimes.filter((t) => now - t < 2500);
    tapTimes.push(now);
    if (tapTimes.length >= 2) {
      const intervals = [];
      for (let i = 1; i < tapTimes.length; i++) intervals.push(tapTimes[i] - tapTimes[i - 1]);
      setGlobalTempoBpm(60000 / (intervals.reduce((a, b) => a + b, 0) / intervals.length));
    }
  }

  function updateBeatLeds(stepIndex) {
    const stepInBar = stepIndex % 16;
    const beat = Math.floor(stepInBar / 4);
    const isBeatStart = stepInBar % 4 === 0;
    document.querySelectorAll(".beat-dot").forEach((dot, idx) => {
      dot.classList.remove("on", "on-first");
      if (isPlaying && isBeatStart && idx === beat) dot.classList.add(idx === 0 ? "on-first" : "on");
    });
  }

  function highlightCreatorStep(stepIndex, isTripletBar = false, barIdx = 0, subIdx = -1) {
    document.querySelectorAll(".seq-cell.step-playhead").forEach((c) => c.classList.remove("step-playhead"));
    if (stepIndex < 0) return;
    if (isTripletBar && subIdx >= 0) {
      document.querySelectorAll(`.seq-cell[data-triplet-bar="${barIdx}"][data-triplet-sub="${subIdx}"]`).forEach((c) => c.classList.add("step-playhead"));
      return;
    }
    const stepInBar = stepIndex % 16;
    document.querySelectorAll(`.seq-cell[data-bar="${barIdx}"][data-step-in-bar="${stepInBar}"]`).forEach((c) => c.classList.add("step-playhead"));
  }

  function isChannelAudible(ch) {
    const anySolo = Object.values(state.channelSolo).some(Boolean);
    return anySolo ? Boolean(state.channelSolo[ch]) : !state.channelMuted[ch];
  }

  function triggerSectionChannelNotes(sec, ch, notesToPlay, subIndex, isTripletBar) {
    if (!Array.isArray(notesToPlay) || notesToPlay.length === 0 || !isChannelAudible(ch)) return;
    const transposeFn = typeof sty.transposeNote === "function" ? sty.transposeNote.bind(sty) : (n) => n;

    if (ch === 9 || ch === 10) {
      const vol = (state.channelVolumes[ch] ?? 112) / 127;
      const tripletBoost = isTripletBar && subIndex % 3 === 0 ? 1.0 : isTripletBar ? 0.86 : 0.85;
      notesToPlay.forEach((n) => playProDrumNote(n, vol * tripletBoost, subIndex, ch));
      return;
    }

    if (!state.acmp) return;
    const octSemis = getCreatorChannelOctave(ch) * 12;
    const vol = (state.channelVolumes[ch] ?? (ch === 11 ? 112 : 86)) / 127;
    const prog = sty.channelPrograms?.[ch] ?? (ch === 11 ? 33 : 27);

    notesToPlay.forEach((n) => {
      let transposed = transposeFn(n, sty.currentChord) + state.transpose + octSemis;
      if (ch === 11) {
        while (transposed > 52 + octSemis) transposed -= 12;
        while (transposed < 28 + octSemis) transposed += 12;
        playStyleMelodicNote(transposed, isTripletBar ? 0.22 : 0.28, vol * 0.88, prog, 11);
      } else {
        while (transposed < 48 + octSemis) transposed += 12;
        while (transposed > 79 + octSemis) transposed -= 12;
        playStyleMelodicNote(transposed, isTripletBar ? 0.19 : 0.24, vol * 0.68, prog, ch);
      }
    });
  }

  function playStep(stepIndex) {
    updateBeatLeds(stepIndex);
    if (stepIndex === 0 && sty.currentSection === "FILL A" && state.autoFill) setSection("MAIN B", true);

    const sec = sty.currentSection;
    const secData = sty.patterns?.[sec];
    if (!secData) return;

    const barIdx = Math.floor(stepIndex / 16);
    const tripletActive = isBarTriplet(sec, barIdx);

    if (tripletActive) {
      const subIdx = stepIndex % 12;
      [9, 10, 11, 12, 13, 14, 15, 16].forEach((ch) => {
        triggerSectionChannelNotes(sec, ch, getNotesAtTripletSubStep(sec, ch, barIdx, subIdx), subIdx, true);
      });
      highlightCreatorStep(stepIndex, true, barIdx, subIdx);
    } else {
      [9, 10, 11, 12, 13, 14, 15, 16].forEach((ch) => {
        const notes = (secData[ch]?.[stepIndex] || []).filter((n) => typeof n === "number");
        triggerSectionChannelNotes(sec, ch, notes, stepIndex, false);
      });
      highlightCreatorStep(stepIndex, false, barIdx, -1);
    }
  }

  function syncTransportButtonsUi() {
    el.btnStartStop?.classList.toggle("active", isPlaying);
    const crBtn = document.getElementById("btnCreatorStartStop");
    if (crBtn) {
      crBtn.classList.toggle("active", isPlaying);
      crBtn.classList.toggle("led-red", isPlaying);
      crBtn.classList.toggle("led-green", !isPlaying);
      crBtn.textContent = isPlaying ? "⏹ STOP" : "▶ START";
    }
    const dockBtn = document.getElementById("btnInlineStartStop");
    const dockLed = document.getElementById("ledInlineStartStop");
    const dockTxt = document.getElementById("txtInlineStartStop");
    const dockBpm = document.getElementById("inlineDockBpmVal");
    if (dockBpm) dockBpm.textContent = String(Number(el.inputTempo?.value) || sty.tempo || 100);
    if (dockBtn) dockBtn.classList.toggle("is-playing", isPlaying);
    if (dockLed) {
      dockLed.classList.toggle("red", isPlaying);
      dockLed.classList.toggle("green", !isPlaying);
      dockLed.classList.add("on");
    }
    if (dockTxt) dockTxt.textContent = isPlaying ? "STOP" : "START";
  }

  function startPlayback() {
    if (isPlaying) return;
    unlockAudioContextSync();
    syncActiveDrumKitFromEngine();
    isPlaying = true;
    currentStep = 0;
    syncTransportButtonsUi();

    const tick = () => {
      if (!isPlaying) return;
      const maxBars = getEffectiveSectionBars(sty.currentSection);

      if (activeTab === "creator" && creatorLoopBar) {
        const bIdx = Math.max(0, Math.min(maxBars - 1, creatorBarView));
        const span = isBarTriplet(sty.currentSection, bIdx) ? 12 : 16;
        if (currentStep < 0 || currentStep >= span) currentStep = 0;
        playStep(currentStep);
        currentStep = (currentStep + 1) % span;
        stepTimer = setTimeout(tick, getStepIntervalMs());
        return;
      }

      const barIdx = Math.min(maxBars - 1, Math.floor(currentStep / 16));
      const barSpan = isBarTriplet(sty.currentSection, barIdx) ? 12 : 16;
      const maxPlaybackSteps = maxBars * barSpan;
      if (currentStep >= maxPlaybackSteps) currentStep = 0;
      playStep(currentStep);

      const nextBarIdx = Math.min(maxBars - 1, Math.floor(((currentStep + 1) % maxPlaybackSteps) / barSpan));
      const nextSpan = isBarTriplet(sty.currentSection, nextBarIdx) ? 12 : 16;
      currentStep = (currentStep + 1) % (maxBars * nextSpan);
      stepTimer = setTimeout(tick, getStepIntervalMs());
    };
    tick();
  }

  function stopPlayback() {
    isPlaying = false;
    isRecording = false;
    if (stepTimer) { clearTimeout(stepTimer); stepTimer = null; }
    if (typeof audio.allNotesOff === "function") audio.allNotesOff();
    syncTransportButtonsUi();
    updateBeatLeds(-1);
    highlightCreatorStep(-1);
  }

  function setChord(chordSymbol) {
    sty.currentChord = chordSymbol;
    if (el.chordDisplay) el.chordDisplay.textContent = chordSymbol;
    document.querySelectorAll(".chord-btn").forEach((btn) => btn.classList.toggle("active", btn.dataset.chord === chordSymbol));
    if (activeTab === "main") renderTab();
  }

  function setSection(sectionName, skipAutoFill = false) {
    const sections = Array.isArray(sty.sections)
      ? sty.sections
      : ["INTRO A", "MAIN A", "MAIN B", "FILL A", "BREAK", "ENDING A"];
    if (!sections.includes(sectionName)) return;

    sty.currentSection = (!skipAutoFill && state.autoFill && isPlaying && sectionName === "MAIN B" && sty.currentSection === "MAIN A")
      ? "FILL A"
      : sectionName;

    const maxBars = getEffectiveSectionBars(sty.currentSection);
    if (creatorBarView >= maxBars) creatorBarView = 0;
    if (el.lcdSectionBadge) el.lcdSectionBadge.textContent = `${sty.currentSection} (${maxBars}B)`;
    document.querySelectorAll(".style-sec").forEach((btn) => btn.classList.toggle("active", btn.dataset.section === sty.currentSection));
    saveWorkDraft();
    syncOtsBankUi();
    if (activeTab === "main" || activeTab === "creator") renderTab();
  }

  async function applyLibraryStyle(styleId, section = null) {
    if (!styleId) return;
    const savedCustom = getAllPersonalStyles().find((s) => s.id === styleId);
    if (savedCustom) {
      sty.styleName = savedCustom.name;
      sty.tempo = savedCustom.bpm || 100;
      sty.activePresetId = savedCustom.id;
      await restoreSerializableAudioAssets(savedCustom);
      applyStylePayload(savedCustom);
      saveWorkDraft();
      syncActiveDrumKitFromEngine();
      buildFsb61Keyboard();
      if (el.inputTempo) el.inputTempo.value = sty.tempo;
      if (el.lcdStyleName) el.lcdStyleName.textContent = sty.styleName;
      syncOtsBankUi();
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
    syncOtsBankUi();
    setSection(section || "MAIN A", true);
  }

  async function handleImportedStyFile(file, options = {}) {
    if (!file) return null;
    unlockAudioContextSync();
    if (typeof sty.loadStyFile === "function") await sty.loadStyFile(file, audio);
    sty.channelPrograms = sanitizeStyleChannelPrograms(sty.channelPrograms);
    syncActiveDrumKitFromEngine();
    buildFsb61Keyboard();

    const folderTarget = options.folder || creatorStyleFolder || "Archivos .STY";
    creatorStyleFolder = folderTarget;
    if (libraryFilter !== "ALL") libraryFilter = folderTarget;

    const bpm = sty.tempo || Number(el.inputTempo?.value) || 100;
    if (el.inputTempo) el.inputTempo.value = bpm;

    const cleanBase = file.name.replace(/\.[^/.]+$/, "") || "Style";
    const id = `sty_file_${cleanBase.toLowerCase().replace(/[^a-z0-9]+/gi, "_")}`;
    const importedRecord = await saveCurrentStyleToFolder(folderTarget, `Archivo .STY (${file.name})`);
    importedRecord.id = id;
    importedRecord.name = sty.styleName || cleanBase;
    upsertCreatedStyleRecord(importedRecord);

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

  // ==================== OTS / PADS / QUANTIZE ====================
  function getSampleNameByUid(uid, padCfg = null) {
    if (uid && Array.isArray(audio.sampleLibrary)) {
      const found = audio.sampleLibrary.find((s) => s.uid === uid);
      if (found) return found.name;
      return padCfg?.customSoundName || "Sample SF2/WAV Guardado";
    }
    return padCfg?.customSoundName || "Sin Asignar";
  }

  function getStyleNameById(styleId) {
    if (!styleId) return "Sin Style";
    return getAllAvailableStyles().find((st) => st.id === styleId)?.name || sty.styleName;
  }

  function getOtsSlotDisplayInfo(index) {
    const padCfg = getActiveBank()?.pads?.[index];
    const assignedName = padCfg ? getSampleNameByUid(padCfg.sampleUid, padCfg) : "Sin Asignar";
    if (assignedName && assignedName !== "Sin Asignar") return assignedName;
    return state.otsPresets[index]?.label?.replace(/^OTS\s*\d+:\s*/i, "") || "Sin Asignar";
  }

  function getStyleVolumePercent() {
    const chVols = [10, 11, 12, 13, 14, 15, 16].map((ch) => state.channelVolumes[ch] ?? 100);
    const avgCh = chVols.reduce((a, b) => a + b, 0) / chVols.length;
    const busAcc = typeof audio.accompanimentVolume === "number" ? audio.accompanimentVolume : 0.78;
    return Math.max(0, Math.min(100, Math.round((avgCh / 127) * busAcc * 125)));
  }

  function getSamplesVolumePercent() {
    const padLayers = typeof audio.getPadLayers === "function" ? audio.getPadLayers(state.activeOts) : [];
    if (Array.isArray(padLayers) && padLayers.length > 0) {
      const activeLayers = padLayers.filter((l) => !l.mute);
      const list = activeLayers.length > 0 ? activeLayers : padLayers;
      const avg = list.reduce((acc, l) => acc + (Number(l.volume) || 0.85), 0) / list.length;
      return Math.max(0, Math.min(100, Math.round((avg / 1.5) * 100)));
    }
    const spdCfg = getDrumPieceFullConfig(selectedSpdDrumNote);
    if (spdCfg && typeof spdCfg.volume === "number") return Math.max(0, Math.min(100, Math.round((spdCfg.volume / 1.5) * 100)));
    return Math.max(0, Math.min(100, Math.round((audio.leadVolume ?? 0.88) * 100)));
  }

  function mountInlineTransportDock(otsSectionCard) {
    if (!otsSectionCard?.parentElement) return;
    const currentBpm = Number(el.inputTempo?.value) || sty.tempo || 100;
    let dock = document.getElementById("inlineTransportDock");
    if (!dock) {
      dock = document.createElement("div");
      dock.id = "inlineTransportDock";
      dock.className = "inline-transport-dock";
      dock.innerHTML = `
        <button type="button" id="btnInlineStartStop" class="inline-transport-btn">
          <span id="ledInlineStartStop" class="led-indicator green on"></span>
          <span id="txtInlineStartStop">START</span>
        </button>
        <button type="button" id="btnInlineTapTempo" class="inline-transport-btn">
          <span class="led-indicator amber on"></span>
          <span>TAP</span>
        </button>
        <div class="inline-tempo-pad">
          <button type="button" id="btnInlineTempoMinus" class="inline-tempo-step">-</button>
          <div class="inline-tempo-readout"><span id="inlineDockBpmVal">${currentBpm}</span><small>BPM</small></div>
          <button type="button" id="btnInlineTempoPlus" class="inline-tempo-step">+</button>
        </div>
      `;
      otsSectionCard.parentElement.insertBefore(dock, otsSectionCard);

      document.getElementById("btnInlineStartStop")?.addEventListener("click", () => (isPlaying ? stopPlayback() : startPlayback()));
      document.getElementById("btnInlineTapTempo")?.addEventListener("click", handleTapTempo);
      document.getElementById("btnInlineTempoMinus")?.addEventListener("click", () =>
        setGlobalTempoBpm((Number(el.inputTempo?.value) || sty.tempo || 100) - 1)
      );
      document.getElementById("btnInlineTempoPlus")?.addEventListener("click", () =>
        setGlobalTempoBpm((Number(el.inputTempo?.value) || sty.tempo || 100) + 1)
      );
    }
    syncTransportButtonsUi();
  }

  function mountOtsYellowLcdInHost() {
    removeMultiPadDomSections();
    const bankScreenEl = document.getElementById("otsBankScreen");
    if (!bankScreenEl) return;

    const legacyWrapper = bankScreenEl.parentElement;
    const otsSectionCard = legacyWrapper?.parentElement || legacyWrapper;
    if (legacyWrapper && legacyWrapper !== otsSectionCard) legacyWrapper.style.display = "none";
    if (otsSectionCard) {
      otsSectionCard.style.display = "flex";
      otsSectionCard.style.flexDirection = "column";
      otsSectionCard.style.width = "100%";
    }

    const bank = getActiveBank();
    const bpmVal = Number(el.inputTempo?.value) || sty.tempo || 100;
    const styleVolPct = getStyleVolumePercent();
    const samplesVolPct = getSamplesVolumePercent();

    const miniItems = [0, 1, 2, 3].map((idx) => `
      <div class="ots-mini-chip ${idx === state.activeOts ? "is-active" : ""}">
        <span class="ots-mini-idx">OTS${idx + 1}</span>
        <span class="ots-mini-name">${getOtsSlotDisplayInfo(idx)}</span>
      </div>
    `).join("");

    const temp = document.createElement("div");
    temp.innerHTML = `
      <div class="ots-pro-console" id="otsProYellowConsole">
        <div class="ots-lcd-bezel">
          <div class="ots-yellow-lcd">
            <div class="ots-yellow-top">
              <span class="ots-lcd-bank-badge" title="${bank ? `${bank.id} • ${bank.name}` : "B01"}">${bank?.id || "B01"}</span>
              <span class="ots-yellow-style">${sty.styleName || getStyleNameById(bank?.styleId) || "Nuevo Style"} • ${sty.currentSection || "MAIN A"}</span>
              <span class="ots-yellow-bpm">${bpmVal} BPM</span>
            </div>
            <div class="ots-yellow-meters">
              <div class="ots-meter-pill">
                <span>STY ${styleVolPct}%</span>
                <span class="ots-meter-bar"><span class="ots-meter-fill" style="width:${styleVolPct}%;"></span></span>
              </div>
              <div class="ots-meter-pill">
                <span>SMP ${samplesVolPct}%</span>
                <span class="ots-meter-bar"><span class="ots-meter-fill" style="width:${samplesVolPct}%;"></span></span>
              </div>
            </div>
            <div class="ots-mini-samples">${miniItems}</div>
          </div>
        </div>
        <div class="ots-vertical-steppers">
          <button type="button" id="btnOtsBankPlus" class="ots-vpad-btn">+</button>
          <button type="button" id="btnOtsBankMinus" class="ots-vpad-btn">-</button>
        </div>
      </div>
    `;

    const newConsoleEl = temp.firstElementChild;
    const existingConsole = document.getElementById("otsProYellowConsole");
    if (existingConsole) existingConsole.replaceWith(newConsoleEl);
    else if (otsSectionCard) {
      const otsRow = otsSectionCard.querySelector(".ots-btn, [data-ots]")?.parentElement;
      if (otsRow?.parentElement === otsSectionCard) otsSectionCard.insertBefore(newConsoleEl, otsRow);
      else otsSectionCard.prepend(newConsoleEl);
    }

    const stepBank = (delta) => async (e) => {
      e.preventDefault();
      unlockAudioContextSync();
      const total = state.memoryBanks.length;
      state.activeMemoryBank = (state.activeMemoryBank + delta + total) % total;
      renamingBankIndex = null;
      const b = getActiveBank();
      if (b?.styleId) await applyLibraryStyle(b.styleId, b.section || "MAIN A");
      syncActiveDrumKitFromEngine();
      syncOtsBankUi();
      buildFsb61Keyboard();
      if (["main", "sounds", "files"].includes(activeTab)) renderTab();
    };

    document.getElementById("btnOtsBankPlus")?.addEventListener("click", stepBank(1));
    document.getElementById("btnOtsBankMinus")?.addEventListener("click", stepBank(-1));
    mountInlineTransportDock(otsSectionCard);
  }

  function syncOtsBankUi() {
    removeMultiPadDomSections();
    const bank = getActiveBank();
    const screen = document.getElementById("otsBankScreen");
    if (screen && bank) screen.textContent = `${bank.id} • ${bank.name}`;
    document.querySelectorAll(".ots-btn, [data-ots]").forEach((btn) => {
      const idx = Number(btn.dataset.ots);
      if (Number.isNaN(idx)) return;
      btn.title = `OTS ${idx + 1}: ${getOtsSlotDisplayInfo(idx)}`;
      btn.classList.toggle("active", idx === state.activeOts);
    });
    mountOtsYellowLcdInHost();
  }

  function playPadWithMultiLayers(padIdx, midiNote = 60, velocity = 105) {
    if (typeof audio.getPadLayers !== "function" || typeof audio.triggerMultiSamplePad !== "function") return false;
    const layers = audio.getPadLayers(padIdx);
    return Array.isArray(layers) && layers.length > 0 ? audio.triggerMultiSamplePad(padIdx, midiNote, velocity) : false;
  }

  function getActiveSf2InfoForOts() {
    const assignments = audio.sf2Assignments || {};
    const bankId = audio.activeSf2BankId || audio.sf2Banks?.[0]?.id || "";
    const presetIdx =
      typeof assignments.r1 === "number" && assignments.r1 >= 0
        ? assignments.r1
        : typeof audio.activeSf2PresetIndex === "number"
        ? audio.activeSf2PresetIndex
        : -1;

    if (!bankId && presetIdx < 0) return null;

    const bankObj = Array.isArray(audio.sf2Banks)
      ? audio.sf2Banks.find((b) => b.id === bankId) || audio.sf2Banks[0]
      : null;
    const resolvedBankId = bankObj?.id || bankId || "sf2_default";
    const presetObj =
      bankObj?.presets?.[presetIdx] ||
      audio.sf2Presets?.[presetIdx] ||
      null;

    return {
      bankId: resolvedBankId,
      bankName: bankObj?.name || "SoundFont SF2",
      presetIndex: presetIdx >= 0 ? presetIdx : 0,
      presetName: presetObj?.name || `SF2 Preset ${Math.max(0, presetIdx) + 1}`,
      uid: `sf2:${resolvedBankId}:${presetIdx >= 0 ? presetIdx : 0}`
    };
  }

  function applyPadConfigToVoice(padCfg) {
    if (!padCfg) return false;
    if (padCfg.sampleEditKey && padCfg.sampleEditSnapshot && typeof audio.setSampleEditConfig === "function") {
      audio.setSampleEditConfig(padCfg.sampleEditKey, padCfg.sampleEditSnapshot);
    }

    const sf2BankId = padCfg.sf2BankId || (padCfg.sampleUid?.startsWith("sf2:") ? padCfg.sampleUid.split(":")[1] : "");
    const sf2PresetIdx =
      typeof padCfg.sf2PresetIndex === "number"
        ? padCfg.sf2PresetIndex
        : padCfg.sampleUid?.startsWith("sf2:")
        ? Number(padCfg.sampleUid.split(":")[2]) || 0
        : -1;

    if (padCfg.sourceType === "sf2" || padCfg.sampleUid?.startsWith("sf2:") || sf2PresetIdx >= 0) {
      if (Array.isArray(audio.sf2Banks) && sf2BankId) {
        const bank = audio.sf2Banks.find((b) => b.id === sf2BankId);
        if (bank && typeof audio.activateSf2Bank === "function") {
          audio.sf2Banks = [bank, ...audio.sf2Banks.filter((b) => b.id !== bank.id)];
          audio.activateSf2Bank(bank.id, true);
        }
      }
      audio.sf2Enabled = true;
      audio.sf2Assignments = { ...(audio.sf2Assignments || {}), r1: Math.max(0, sf2PresetIdx) };
      if (typeof audio.selectSf2Preset === "function") {
        try { audio.selectSf2Preset(Math.max(0, sf2PresetIdx), "r1"); } catch (_) {}
      }
      setPartActive("r1", true);
      if (typeof sty.assignOts === "function") sty.assignOts(state.activeOts, { ...padCfg, silent: true });
      return true;
    }

    const padSlotMatch = padCfg.sampleUid?.startsWith("pad:") ? Number(padCfg.sampleUid.split(":")[1]) : -1;
    const hasBufferOrSample = Boolean(padCfg.sampleUid) || (padSlotMatch >= 0 && audio.padBuffers?.[padSlotMatch]);

    if (hasBufferOrSample) {
      audio.sf2Enabled = false;
      if (audio.sf2Assignments) audio.sf2Assignments.r1 = -1;
      setPartActive("r1", true);
      if (typeof sty.assignOts === "function") sty.assignOts(state.activeOts, { ...padCfg, silent: true });
      return true;
    }

    if (padCfg.customSoundProgram !== null && padCfg.customSoundProgram !== undefined) {
      audio.sf2Enabled = false;
      if (audio.sf2Assignments) audio.sf2Assignments.r1 = -1;
      const prog = Number(padCfg.customSoundProgram);
      if (typeof audio.selectGmXgProgram === "function") audio.selectGmXgProgram(prog, "r1");
      state.parts.r1.program = prog;
      setPartActive("r1", true);
      if (typeof sty.assignOts === "function") sty.assignOts(state.activeOts, { ...padCfg, silent: true });
      return true;
    }
    return false;
  }

  function applyOts(index) {
    const bank = getActiveBank();
    state.activeOts = index;
    if (!applyPadConfigToVoice(bank?.pads?.[index])) {
      const preset = state.otsPresets[index];
      if (!preset) return;
      audio.sf2Enabled = false;
      if (audio.sf2Assignments) { audio.sf2Assignments.r1 = -1; audio.sf2Assignments.r2 = -1; }
      state.parts.r1.program = preset.r1;
      state.parts.r2.program = preset.r2;
      setPartActive("r1", true);
      setPartActive("r2", Boolean(preset.r2On));
      if (typeof sty.assignOts === "function") sty.assignOts(index, { ...preset, silent: true });
    }
    saveWorkDraft();
    syncOtsBankUi();
    buildFsb61Keyboard();
    if (activeTab === "main") renderTab();
  }

  function assignSoundToPadSlot(slot, spec = {}) {
    if (!slot) return;
    if (spec.uid) {
      const isSf2 = spec.sourceType === "sf2" || String(spec.uid).startsWith("sf2:");
      const parts = isSf2 ? String(spec.uid).replace(/^sf2:/, "").split(":") : [];
      slot.sampleUid = spec.uid;
      slot.sourceType = isSf2 ? "sf2" : spec.sourceType || "sample";
      slot.customSoundProgram = null;
      slot.customSoundName = spec.name || "Sample";
      slot.sf2BankId = isSf2 ? parts[0] || audio.activeSf2BankId || "" : "";
      slot.sf2PresetIndex = isSf2 ? Number(parts[1]) || 0 : -1;
      slot.sf2Enabled = Boolean(isSf2);
    } else {
      const prog = Number(spec.program) || 0;
      slot.sampleUid = "";
      slot.sourceType = "gm";
      slot.customSoundProgram = prog;
      slot.customSoundName = spec.name || formatVoiceLabel(prog, getVoiceMap()[prog]);
      slot.sf2BankId = "";
      slot.sf2PresetIndex = -1;
      slot.sf2Enabled = false;
    }
    saveMemoryBanks();
    saveWorkDraft();
    syncOtsBankUi();
    notifyUser(`${slot.label}: ${slot.customSoundName}`);
  }

  function assignEditedSampleToOts(otsIndex = state.activeOts, padIdx = targetPadForAssign) {
    const oIdx = Math.max(0, Math.min(3, Number(otsIndex) || 0));
    const pIdx = Math.max(0, Math.min(3, Number(padIdx) || 0));
    const bank = getActiveBank();
    const padCfg = bank?.pads?.[pIdx];
    if (!padCfg) return null;

    const layers = typeof audio.getPadLayers === "function" ? audio.getPadLayers(pIdx) : [];
    const activeLayer = layers.find((l) => !l.mute) || layers[0] || null;
    const sf2Info = getActiveSf2InfoForOts();
    const editKey = activeLayer?.sourceType === "wav" && activeLayer.wavId
      ? `wav:${activeLayer.wavId}`
      : activeLayer?.uid?.startsWith("sf2:")
      ? `sf2:${activeLayer.uid.slice(4)}`
      : sf2Info
      ? `sf2:${sf2Info.bankId}:${sf2Info.presetIndex}`
      : padCfg.sampleUid || `ch:${creatorChannel}`;
    const editCfg = typeof audio.getSampleEditConfig === "function" ? audio.getSampleEditConfig(editKey) : null;
    const drumWavEntry = getDrumPieceWavEntry(selectedSpdDrumNote);

    let sampleUid = padCfg.sampleUid || "";
    let sourceType = padCfg.sourceType || "gm";
    let customProg = padCfg.customSoundProgram ?? null;
    let customName = padCfg.customSoundName || "";
    let customNote = editCfg?.rootKey ?? padCfg.customSoundNote ?? 60;
    let customIsDrum = Boolean(padCfg.customIsDrum);
    let sf2BankId = "";
    let sf2PresetIndex = -1;
    let sf2Enabled = false;

    if (activeLayer?.uid?.startsWith("sf2:")) {
      const parts = activeLayer.uid.slice(4).split(":");
      sf2BankId = parts[0] || sf2Info?.bankId || "";
      sf2PresetIndex = Number(parts[1]) ?? sf2Info?.presetIndex ?? 0;
      sf2Enabled = true;
      sampleUid = `sf2:${sf2BankId}:${sf2PresetIndex}`;
      sourceType = "sf2";
      customProg = null;
      customName = `[SF2] ${activeLayer.name}`;
    } else if (audio.sf2Enabled && sf2Info) {
      sf2BankId = sf2Info.bankId;
      sf2PresetIndex = sf2Info.presetIndex;
      sf2Enabled = true;
      sampleUid = sf2Info.uid;
      sourceType = "sf2";
      customProg = null;
      customName = `[SF2] ${sf2Info.presetName}`;
    } else if (activeLayer) {
      if (activeLayer.sourceType === "wav" && activeLayer.wavId) {
        sampleUid = `chwav:${activeLayer.wavId}`; sourceType = "wav"; customProg = null; customName = `[EDIT WAV] ${activeLayer.name}`;
      } else if (activeLayer.uid?.startsWith("gm:")) {
        const pNum = Number(activeLayer.uid.slice(3)) || 0;
        sampleUid = ""; sourceType = "gm"; customProg = pNum; customName = `[EDIT] ${activeLayer.name}`;
      }
    } else if (drumWavEntry) {
      const drumCfg = getDrumPieceFullConfig(selectedSpdDrumNote);
      sampleUid = ""; sourceType = "wav"; customProg = null;
      customName = `[EDIT DRUM ${selectedSpdDrumNote}] ${drumWavEntry.name}`;
      customNote = Math.max(0, Math.min(127, selectedSpdDrumNote + (drumCfg.pitchSemis || 0)));
      customIsDrum = true;
    } else if (!customName) {
      const prog = sty.channelPrograms?.[creatorChannel] ?? state.parts.r1.program ?? 0;
      customProg = prog;
      customName = formatVoiceLabel(prog, getVoiceMap()[prog]);
    }

    bank.pads[oIdx] = {
      ...bank.pads[oIdx], ...padCfg,
      label: bank.pads[oIdx]?.label || `PAD ${pIdx + 1}`,
      sourceType, sampleUid, customSoundProgram: customProg, customSoundName: customName,
      customSoundNote: customNote, customIsDrum,
      sf2BankId, sf2PresetIndex, sf2Enabled,
      sampleEditKey: editKey,
      sampleEditSnapshot: editCfg ? deepClone(editCfg) : null
    };

    state.activeOts = oIdx;
    applyPadConfigToVoice(bank.pads[oIdx]);
    saveMemoryBanks();
    saveWorkDraft();
    syncOtsBankUi();
    notifyUser(`OTS ${oIdx + 1} asignado: ${customName}`);
    return bank.pads[oIdx];
  }

  function openPadSampleSelector(padIdx) {
    withScrollPreserved(() => {
      targetPadForAssign = padIdx;
      padQuickAssignOpen = true;
      activeTab = "main";
      if (typeof sty.exitCreatorToNormal === "function") sty.exitCreatorToNormal();
      syncCreatorFullScreenLayout();
      document.querySelectorAll(".tft-tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === "main"));
      buildFsb61Keyboard();
      renderTab();
    });
  }

  function triggerMemoryPad(padIdx) {
    withScrollPreserved(() => {
      unlockAudioContextSync();
      targetPadForAssign = padIdx;
      if (padAssignMode) return openPadSampleSelector(padIdx);

      const bank = getActiveBank();
      const padCfg = bank?.pads?.[padIdx];
      if (!padCfg) return;

      const chosenStyle = padCfg.styleId || bank.styleId;
      if (chosenStyle) applyLibraryStyle(chosenStyle, padCfg.section || bank.section || "MAIN A");

      const note = (padCfg.customSoundNote || 60) + state.transpose;
      if (playPadWithMultiLayers(padIdx, note, 105)) {
        // Reproducido por capas
      } else if (padCfg.sampleUid && typeof audio.playSampleLibraryItem === "function") {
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

      syncOtsBankUi();
      if (activeTab === "main") renderTab();
    });
  }

  function getQuantizeStateSafe() {
    return typeof audio.getQuantizeConfig === "function"
      ? audio.getQuantizeConfig()
      : { enabled: false, resolution: "1/8", strength: 1.0, quantizeLiveInput: true };
  }

  function getQuantizedLiveStep(rawStep, secName = sty.currentSection) {
    const totalSteps = Math.max(
      typeof sty.getSectionLength === "function" ? sty.getSectionLength(secName) : 32,
      getEffectiveSectionBars(secName) * 16
    );
    const q = getQuantizeStateSafe();
    return q.enabled && q.quantizeLiveInput && typeof audio.quantizeStepIndex === "function"
      ? audio.quantizeStepIndex(rawStep, totalSteps, q)
      : rawStep;
  }

  // ==================== OPCIONES DE SELECTORES ====================
  function buildVoiceOptions(selectedProg) {
    return Object.entries(getVoiceMap())
      .map(([prog, entry]) => `<option value="${prog}" ${Number(prog) === Number(selectedProg) ? "selected" : ""}>${formatVoiceLabel(prog, entry)}</option>`)
      .join("");
  }

  function buildSf2PresetOptions(selectedIdx) {
    const presets = Array.isArray(audio.sf2Presets) ? audio.sf2Presets : [];
    return `<option value="-1" ${selectedIdx < 0 ? "selected" : ""}>Internal GM/XG Engine</option>` +
      presets.map((p, idx) => `<option value="${idx}" ${idx === selectedIdx ? "selected" : ""}>[SF2] ${p.name}</option>`).join("");
  }

  function buildUnifiedChannelOptions(ch, selectedProg) {
    const voices = getVoiceMap();
    const xgAll = window.SoundLibrary && typeof window.SoundLibrary.getSoundsInFolder === "function"
      ? window.SoundLibrary.getSoundsInFolder("gm_xg", "")
      : [];
    const gmMap = new Map();
    Object.entries(voices).forEach(([prog, entry]) => gmMap.set(Number(prog), formatVoiceLabel(prog, entry)));
    xgAll.forEach((item) => {
      const p = Number(item.program);
      if (!Number.isNaN(p) && !gmMap.has(p)) gmMap.set(p, `${item.code ? `${item.code}: ` : ""}${item.name}`);
    });

    const gmList = Array.from(gmMap.entries()).sort((a, b) => a[0] - b[0]).map(([program, label]) => ({ program, label }));
    const assigned = typeof audio.getChannelSample === "function" ? audio.getChannelSample(ch) : audio.channelSampleMap?.[ch] || null;
    const options = typeof audio.getChannelSoundOptions === "function"
      ? audio.getChannelSoundOptions(ch, gmList)
      : gmList.map((g) => ({ value: `gm:${g.program}`, label: g.label }));

    const extras = [
      ...(Array.isArray(audio.channelWavSamples) ? audio.channelWavSamples : []).map((w) => ({ value: `wav:${w.id}`, label: `[WAV] ${w.name || w.id}` })),
      ...(Array.isArray(audio.sf2Banks) ? audio.sf2Banks : []).flatMap((b) =>
        (Array.isArray(b.presets) ? b.presets : []).map((p, idx) => ({ value: `sf2:${b.id}:${idx}`, label: `[SF2] ${b.name} • ${p.name || `Preset ${idx + 1}`}` }))
      ),
      ...(Array.isArray(audio.sampleLibrary) ? audio.sampleLibrary : [])
        .filter((s) => s.kind === "sf2_preset" || s.uid?.startsWith("sf2:"))
        .map((s) => ({ value: `sf2:${s.uid.startsWith("sf2:") ? s.uid.slice(4) : s.uid}`, label: `[SF2] ${s.name}` }))
    ];

    const existingVals = new Set(options.map((o) => o.value));
    extras.forEach((ex) => {
      if (!existingVals.has(ex.value)) { options.unshift(ex); existingVals.add(ex.value); }
    });

    const activeVal = assigned?.type === "sf2"
      ? `sf2:${assigned.bankId}:${assigned.presetIndex}`
      : assigned?.type === "wav"
      ? `wav:${assigned.wavId}`
      : `gm:${Number(selectedProg) || 0}`;

    return options.map((opt) => `<option value="${opt.value}" ${opt.value === activeVal ? "selected" : ""}>${opt.label}</option>`).join("");
  }

  function applyChannelSoundSelection(ch, rawVal, { updateStyleProgram = true } = {}) {
    const channel = Number(ch);
    const val = String(rawVal || "");
    if (!val) return;

    if (val.startsWith("wav:")) {
      const wavId = val.slice(4);
      const wObj = (audio.channelWavSamples || []).find((w) => w.id === wavId);
      audio.channelSampleMap[channel] = { type: "wav", wavId, name: wObj?.name || wavId, rootKey: wObj?.rootKey ?? 60 };
      if (typeof audio.assignChannelSample === "function") {
        try { audio.assignChannelSample(channel, audio.channelSampleMap[channel]); } catch (_) {}
      }
      saveWorkDraft();
      playStyleMelodicNote((channel === 11 ? 36 : 60) + state.transpose, 0.35, 0.9, sty.channelPrograms?.[channel] ?? 0, channel);
      return;
    }

    if (val.startsWith("sf2:")) {
      const parts = val.slice(4).split(":");
      const bankId = parts[0] || audio.activeSf2BankId || "";
      const presetIndex = Number(parts[1]) || 0;
      audio.channelSampleMap[channel] = { type: "sf2", bankId, presetIndex };
      if (bankId && typeof audio.activateSf2Bank === "function") audio.activateSf2Bank(bankId, true);
      if (typeof audio.assignChannelSample === "function") {
        try { audio.assignChannelSample(channel, audio.channelSampleMap[channel]); } catch (_) {}
      }
      saveWorkDraft();
      playStyleMelodicNote((channel === 11 ? 36 : 60) + state.transpose, 0.35, 0.9, sty.channelPrograms?.[channel] ?? 0, channel);
      return;
    }

    const prog = Number(val.startsWith("gm:") ? val.slice(3) : val) || 0;
    if (audio.channelSampleMap?.[channel]) delete audio.channelSampleMap[channel];
    if (updateStyleProgram) {
      sty.channelPrograms[channel] = prog;
    }
    if (typeof audio.selectGmXgProgram === "function") {
      try { audio.selectGmXgProgram(prog, `ch${channel}`); } catch (_) {}
    }
    saveWorkDraft();
    playStyleMelodicNote((channel === 11 ? 36 : 60) + state.transpose, 0.35, 0.9, prog, channel);
  }

  function stepChannelOctaveWithPreview(ch, delta) {
    const channel = Number(ch);
    const nextOct = setCreatorChannelOctave(channel, getCreatorChannelOctave(channel) + Number(delta || 0));
    saveWorkDraft();
    notifyUser(`CH ${channel} Octava: ${nextOct > 0 ? `+${nextOct}` : nextOct}`);
    playStyleMelodicNote((channel === 11 ? 36 : 60) + state.transpose, 0.35, 0.9, sty.channelPrograms?.[channel] ?? 0, channel);
  }

  // ==================== ZOOM Y PANTALLA COMPLETA ====================
  function syncCreatorFullScreenLayout() {
    const shell = document.querySelector(".workstation-shell");
    const shouldFullScreen = activeTab === "creator";
    el.tabContent = document.getElementById("tabContent") || el.tabContent;

    if (shouldFullScreen && typeof sty.enterCreatorFullScreen === "function") {
      try { sty.enterCreatorFullScreen(); } catch (_) {}
    } else if (!shouldFullScreen && typeof sty.exitCreatorToNormal === "function") {
      try { sty.exitCreatorToNormal(); } catch (_) {}
    }
    if (shell) shell.classList.toggle("creator-fullscreen", shouldFullScreen);
  }

  function applyCreatorZoomToDom() {
    const zx = String(creatorZoomX);
    const zy = String(creatorZoomY);
    const avgPct = Math.round(((creatorZoomX + creatorZoomY) / 2) * 100);
    const lbl = document.getElementById("lblCreatorZoom");
    if (lbl) {
      lbl.textContent = Math.abs(creatorZoomX - creatorZoomY) < 0.04
        ? `${avgPct}%`
        : `X${Math.round(creatorZoomX * 100)}% Y${Math.round(creatorZoomY * 100)}%`;
    }
    document.querySelectorAll(".seq-grid-scroll, .creator-melodic-keys").forEach((node) => {
      node.style.setProperty("--creator-zoom", zx);
      node.style.setProperty("--creator-zoom-x", zx);
      node.style.setProperty("--creator-zoom-y", zy);
    });
  }

  function applyMidiZoomToDom() {
    document.querySelectorAll(".midi-c2c3-pads").forEach((node) => node.style.setProperty("--midi-zoom", String(midiMappingZoom)));
    const zLbl = document.getElementById("lblMidiZoom");
    if (zLbl) zLbl.textContent = `${Math.round(midiMappingZoom * 100)}%`;
  }

  function bindPinchZoomToContainer(container) {
    if (!container || container.dataset.pinchBound === "1") return;
    container.dataset.pinchBound = "1";

    const pointers = new Map();
    let startDistX = 24, startDistY = 24, startZoomX = creatorZoomX, startZoomY = creatorZoomY, pinchActive = false;
    const clampZoom = (v) => Math.max(0.7, Math.min(2.4, Number(v.toFixed(2))));

    const updateMetrics = () => {
      const [p1, p2] = Array.from(pointers.values());
      if (!p1 || !p2) return;
      startDistX = Math.max(24, Math.abs(p1.x - p2.x));
      startDistY = Math.max(24, Math.abs(p1.y - p2.y));
      startZoomX = creatorZoomX;
      startZoomY = creatorZoomY;
      pinchActive = true;
    };

    container.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse") return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 2) updateMetrics();
    }, { passive: true });

    container.addEventListener("pointermove", (e) => {
      if (!pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size >= 2) {
        if (!pinchActive) updateMetrics();
        if (e.cancelable) e.preventDefault();
        const [p1, p2] = Array.from(pointers.values());
        const ratioX = Math.max(24, Math.abs(p1.x - p2.x)) / startDistX;
        const ratioY = Math.max(24, Math.abs(p1.y - p2.y)) / startDistY;
        if (Math.abs(ratioX - 1) > Math.abs(ratioY - 1) * 1.25) creatorZoomX = clampZoom(startZoomX * ratioX);
        else if (Math.abs(ratioY - 1) > Math.abs(ratioX - 1) * 1.25) creatorZoomY = clampZoom(startZoomY * ratioY);
        else { creatorZoomX = clampZoom(startZoomX * ratioX); creatorZoomY = clampZoom(startZoomY * ratioY); }
        applyCreatorZoomToDom();
      }
    }, { passive: false });

    const onEnd = (e) => { pointers.delete(e.pointerId); if (pointers.size < 2) pinchActive = false; };
    container.addEventListener("pointerup", onEnd);
    container.addEventListener("pointercancel", onEnd);
  }

  // ==================== DRUM DOCK Y SAMPLE EDIT ====================
  function buildCreatorDrumDockHTML() {
    if (creatorChannel !== 9 && creatorChannel !== 10) return "";
    const drumList = getDrumList();
    const curPiece = drumList.find((d) => Number(d.note) === Number(selectedSpdDrumNote)) || { note: selectedSpdDrumNote, short: `Pieza (${selectedSpdDrumNote})` };
    const wavAssignedName = getDrumPieceWavEntry(selectedSpdDrumNote)?.name || "";
    const allDrumWavs = getAllAssignedDrumWavs();
    const cfg = getDrumPieceFullConfig(selectedSpdDrumNote);

    const assignedWavsSelectorHtml = allDrumWavs.length > 0
      ? `
        <div class="creator-drum-wav-list-row">
          <span style="white-space:nowrap;font-weight:800;color:#7effb2;">WAVs EN SET (${allDrumWavs.length}):</span>
          <select id="creatorAssignedDrumWavSel" class="tft-select-sm" style="flex:1;">
            ${allDrumWavs.map((item) => {
              const pInfo = drumList.find((d) => Number(d.note) === item.note);
              return `<option value="${item.note}" ${Number(item.note) === Number(selectedSpdDrumNote) ? "selected" : ""}>${pInfo ? pInfo.short : `Nota ${item.note}`} → ${item.name}</option>`;
            }).join("")}
          </select>
        </div>
      `
      : "";

    const drawerHtml = creatorDrumEditExpanded
      ? `
        <div class="creator-drum-edit-drawer">
          <div class="spd-controls-grid">
            <label class="spd-control-item"><span>VOLUMEN <strong id="lblCrDrumVol">${Math.round((cfg.volume ?? 1) * 100)}%</strong></span><input type="range" id="crDrumVol" min="0" max="1.5" step="0.02" value="${cfg.volume ?? 1}" /></label>
            <label class="spd-control-item"><span>PAN <strong id="lblCrDrumPan">${Number(cfg.pan ?? 0).toFixed(2)}</strong></span><input type="range" id="crDrumPan" min="-1" max="1" step="0.05" value="${cfg.pan ?? 0}" /></label>
            <label class="spd-control-item"><span>AFINACIÓN <strong id="lblCrDrumPitch">${(cfg.pitchSemis ?? 0) > 0 ? "+" : ""}${cfg.pitchSemis ?? 0} st</strong></span><input type="range" id="crDrumPitch" min="-24" max="24" step="1" value="${cfg.pitchSemis ?? 0}" /></label>
            <label class="spd-control-item"><span>DECAY <strong id="lblCrDrumDecay">${Math.round((cfg.decay ?? 0.4) * 1000)} ms</strong></span><input type="range" id="crDrumDecay" min="0.03" max="2.5" step="0.02" value="${cfg.decay ?? 0.4}" /></label>
            <label class="spd-control-item"><span>CORTE WAV IN <strong id="lblCrDrumTrimS">${Math.round((cfg.trimStart ?? 0) * 100)}%</strong></span><input type="range" id="crDrumTrimStart" min="0" max="0.9" step="0.01" value="${cfg.trimStart ?? 0}" /></label>
            <label class="spd-control-item"><span>CORTE WAV OUT <strong id="lblCrDrumTrimE">${Math.round((cfg.trimEnd ?? 1) * 100)}%</strong></span><input type="range" id="crDrumTrimEnd" min="0.1" max="1" step="0.01" value="${cfg.trimEnd ?? 1}" /></label>
            <label class="spd-control-item"><span>FILTER CUT <strong id="lblCrDrumCut">${Math.round(cfg.cutoffHz ?? 16000)} Hz</strong></span><input type="range" id="crDrumCut" min="120" max="20000" step="50" value="${cfg.cutoffHz ?? 16000}" /></label>
            <label class="spd-control-item"><span>RESONANCE <strong id="lblCrDrumRes">${Number(cfg.resonance ?? 1.0).toFixed(1)}</strong></span><input type="range" id="crDrumRes" min="0.5" max="12" step="0.1" value="${cfg.resonance ?? 1.0}" /></label>
          </div>
          <div class="tft-btn-row" style="margin-top:6px;flex-wrap:wrap;">
            <button type="button" id="btnCrDrumMute" class="hw-btn small ${cfg.mute ? "led-red active" : ""}"><span class="led-indicator red ${cfg.mute ? "on" : ""}"></span>${cfg.mute ? "UNMUTE PIEZA" : "MUTE PIEZA"}</button>
            <button type="button" id="btnCrDrumReset" class="hw-btn small">RESET EDIT</button>
            ${wavAssignedName ? `<button type="button" id="btnCrDrumClearWav" class="hw-btn small led-red">QUITAR WAV</button>` : ""}
          </div>
        </div>
      `
      : "";

    return `
      <div class="creator-drum-dock" id="creatorDrumDock">
        <div class="creator-drum-dock-head">
          <div class="creator-drum-piece-badge">
            <span class="led-indicator ${wavAssignedName ? "green" : "amber"} on"></span>
            <span>${curPiece.short}</span>
            <span class="creator-drum-wav-tag" title="${wavAssignedName || "Kit Interno GM/XG"}">${wavAssignedName ? `WAV: ${wavAssignedName}` : "KIT INTERNO"}</span>
          </div>
          <div class="tft-inline-group">
            <label class="file-chip">WAV PIEZA<input type="file" id="creatorPieceWavInput" accept=".wav,audio/wav,audio/x-wav,audio/*" /></label>
            <button type="button" id="btnCrDrumHit" class="hw-btn small led-blue active">▶</button>
            <button type="button" id="btnToggleCrDrumEdit" class="hw-btn small ${creatorDrumEditExpanded ? "led-amber active" : ""}">
              <span class="led-indicator amber ${creatorDrumEditExpanded ? "on" : ""}"></span>DRUM EDIT
            </button>
          </div>
        </div>
        ${assignedWavsSelectorHtml}
        ${drawerHtml}
      </div>
    `;
  }

  function bindCreatorDrumDockEvents(rerenderCallback) {
    if (!document.getElementById("creatorDrumDock")) return;

    document.getElementById("creatorAssignedDrumWavSel")?.addEventListener("change", (e) => {
      withScrollPreserved(() => {
        selectedSpdDrumNote = Number(e.target.value) || 36;
        play61KeyDrumNote(selectedSpdDrumNote, 0.96, currentStep, creatorChannel);
        rerenderCallback();
      });
    });

    document.getElementById("btnToggleCrDrumEdit")?.addEventListener("click", () => {
      withScrollPreserved(() => { creatorDrumEditExpanded = !creatorDrumEditExpanded; rerenderCallback(); });
    });

    document.getElementById("btnCrDrumHit")?.addEventListener("click", () => {
      play61KeyDrumNote(selectedSpdDrumNote, 0.98, currentStep, creatorChannel);
    });

    document.getElementById("creatorPieceWavInput")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file) return;
      try {
        await assignWavFileToDrumPiece(selectedSpdDrumNote, file);
        saveWorkDraft();
        play61KeyDrumNote(selectedSpdDrumNote, 0.95, currentStep, creatorChannel);
        notifyUser(`WAV "${file.name}" asignado a pieza ${selectedSpdDrumNote}`);
        withScrollPreserved(() => rerenderCallback());
      } catch (err) {
        notifyUser("Error al asignar WAV: " + err.message);
      }
    });

    if (!creatorDrumEditExpanded) return;

    const syncLiveDrumEdit = (audition = false) => {
      const next = setDrumPieceFullConfig(selectedSpdDrumNote, {
        volume: Number(document.getElementById("crDrumVol")?.value ?? 1),
        pan: Number(document.getElementById("crDrumPan")?.value ?? 0),
        pitchSemis: Number(document.getElementById("crDrumPitch")?.value ?? 0),
        decay: Number(document.getElementById("crDrumDecay")?.value ?? 0.4),
        trimStart: Number(document.getElementById("crDrumTrimStart")?.value ?? 0),
        trimEnd: Number(document.getElementById("crDrumTrimEnd")?.value ?? 1),
        cutoffHz: Number(document.getElementById("crDrumCut")?.value ?? 16000),
        resonance: Number(document.getElementById("crDrumRes")?.value ?? 1.0)
      });

      const setTxt = (id, text) => { const n = document.getElementById(id); if (n) n.textContent = text; };
      setTxt("lblCrDrumVol", `${Math.round(next.volume * 100)}%`);
      setTxt("lblCrDrumPan", next.pan.toFixed(2));
      setTxt("lblCrDrumPitch", `${next.pitchSemis > 0 ? "+" : ""}${next.pitchSemis} st`);
      setTxt("lblCrDrumDecay", `${Math.round(next.decay * 1000)} ms`);
      setTxt("lblCrDrumTrimS", `${Math.round(next.trimStart * 100)}%`);
      setTxt("lblCrDrumTrimE", `${Math.round(next.trimEnd * 100)}%`);
      setTxt("lblCrDrumCut", `${Math.round(next.cutoffHz)} Hz`);
      setTxt("lblCrDrumRes", next.resonance.toFixed(1));

      saveWorkDraft();
      syncOtsBankUi();
      if (audition) play61KeyDrumNote(selectedSpdDrumNote, 0.95, currentStep, creatorChannel);
    };

    ["crDrumVol", "crDrumPan", "crDrumPitch", "crDrumDecay", "crDrumTrimStart", "crDrumTrimEnd", "crDrumCut", "crDrumRes"].forEach((id) => {
      const inp = document.getElementById(id);
      if (!inp) return;
      inp.addEventListener("input", () => syncLiveDrumEdit(false));
      inp.addEventListener("change", () => syncLiveDrumEdit(true));
    });

    document.getElementById("btnCrDrumMute")?.addEventListener("click", () => {
      withScrollPreserved(() => {
        setDrumPieceFullConfig(selectedSpdDrumNote, { mute: !getDrumPieceFullConfig(selectedSpdDrumNote).mute });
        saveWorkDraft();
        rerenderCallback();
      });
    });

    document.getElementById("btnCrDrumReset")?.addEventListener("click", () => {
      withScrollPreserved(() => {
        setDrumPieceFullConfig(selectedSpdDrumNote, {
          volume: 1.0, pan: 0, pitchSemis: 0, decay: 0.4, trimStart: 0, trimEnd: 1.0, cutoffHz: 16000, resonance: 1.0, mute: false
        });
        saveWorkDraft();
        play61KeyDrumNote(selectedSpdDrumNote, 0.95, currentStep, creatorChannel);
        rerenderCallback();
      });
    });

    document.getElementById("btnCrDrumClearWav")?.addEventListener("click", () => {
      withScrollPreserved(() => {
        delete audio.drumWavMap[selectedSpdDrumNote];
        delete audio.drumWavNames[selectedSpdDrumNote];
        if (audio.drumBuffers) delete audio.drumBuffers[selectedSpdDrumNote];
        saveWorkDraft();
        notifyUser(`WAV eliminado de pieza ${selectedSpdDrumNote}`);
        rerenderCallback();
      });
    });
  }

  function getActiveMainEditKey(padIdx = targetPadForAssign) {
    const pIdx = Math.max(0, Math.min(3, Number(padIdx) || 0));
    const padCfg = getActiveBank()?.pads?.[pIdx];
    const layers = typeof audio.getPadLayers === "function" ? audio.getPadLayers(pIdx) : [];
    const activeLayer = layers.find((l) => !l.mute) || layers[0] || null;
    if (activeLayer?.sourceType === "wav" && activeLayer.wavId) return `wav:${activeLayer.wavId}`;
    if (activeLayer?.uid?.startsWith("sf2:")) return `sf2:${activeLayer.uid.slice(4)}`;
    if (padCfg?.sampleUid) return padCfg.sampleUid;
    return `ch:${creatorChannel}`;
  }

  function buildKorgAndPadControlsHTML(padIdx = targetPadForAssign) {
    if (typeof audio.getSampleEditConfig !== "function") return "";
    const pIdx = Math.max(0, Math.min(3, Number(padIdx) || 0));
    const editKey = getActiveMainEditKey(pIdx);

    if (!korgEditExpanded) {
      return `
        <div id="korgPadExtensionBox" class="sx-tile" style="margin-bottom:6px;padding:6px;" data-edit-key="${editKey}" data-pad-idx="${pIdx}">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <button type="button" id="btnToggleKorgEditLed" class="edit-led-switch-pad" aria-pressed="false">
              <span class="led-indicator blue"></span><span>EDIT • OFF</span>
            </button>
            <span class="tft-ellipsis" style="font-size:11px;color:#9cb4d8;">${editKey} • PAD ${pIdx + 1}</span>
          </div>
        </div>
      `;
    }

    const editCfg = audio.getSampleEditConfig(editKey);
    const padLayers = typeof audio.getPadLayers === "function" ? audio.getPadLayers(pIdx) : [];
    const wavList = Array.isArray(audio.channelWavSamples) ? audio.channelWavSamples : [];
    const sampleLib = Array.isArray(audio.sampleLibrary) ? audio.sampleLibrary : [];

    const makeWavOpts = (selectedId) =>
      `<option value="">-- WAV actual --</option>` +
      wavList.map((w) => `<option value="${w.id}" ${selectedId === w.id ? "selected" : ""}>${w.name || w.id}</option>`).join("");

    const addableChoices = [
      ...wavList.map((w) => `<option value="wav:${w.id}">[WAV] ${w.name || w.id}</option>`),
      ...sampleLib.filter((s) => s.kind === "sf2_preset" || s.uid?.startsWith("sf2:")).map((s) => `<option value="sf2:${s.uid}">[SF2] ${s.name}</option>`),
      `<option value="gm:0">[GM] 001: Acoustic Grand Piano</option>`,
      `<option value="gm:21">[GM] 022: Accordion</option>`,
      `<option value="gm:33">[GM] 034: Electric Bass</option>`
    ].join("");

    const layerSlotsHtml = [0, 1, 2].map((slot) => {
      const l = padLayers[slot];
      if (!l) {
        return `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:5px 7px;border:1px dashed #3b4f70;border-radius:6px;background:#0d1422;font-size:11px;color:#9fb4d4;">
            <span><span class="led-indicator"></span> Capa ${slot + 1}: Libre</span>
            <button type="button" class="hw-btn small led-blue active" data-korg-add-layer="${pIdx}">+ Capa</button>
          </div>
        `;
      }
      return `
        <div style="display:grid;grid-template-columns:1.3fr 1fr auto auto;gap:5px;align-items:center;padding:5px 7px;border:1px solid #2b3c58;border-radius:6px;background:#111a2b;font-size:11px;color:#e8f0ff;">
          <span class="tft-ellipsis" title="${l.name}"><span class="led-indicator ${l.mute ? "red" : "green"} on"></span> <strong>L${slot + 1}:</strong> ${l.name}</span>
          <label style="display:flex;align-items:center;gap:4px;"><span>Vol</span><input type="range" min="0" max="1.5" step="0.02" value="${l.volume ?? 0.85}" data-korg-layer-vol="${l.id}" data-pad-idx="${pIdx}" style="width:100%;" /></label>
          <button type="button" class="hw-btn small ${l.mute ? "led-red active" : "led-green active"}" data-korg-layer-mute="${l.id}" data-pad-idx="${pIdx}">${l.mute ? "MUTE" : "ON"}</button>
          <button type="button" class="hw-btn small led-red" data-korg-layer-del="${l.id}" data-pad-idx="${pIdx}">✕</button>
        </div>
      `;
    }).join("");

    return `
      <div id="korgPadExtensionBox" class="sx-tile" style="margin-bottom:6px;padding:6px;" data-edit-key="${editKey}" data-pad-idx="${pIdx}">
        <div class="sx-tile-header">
          <button type="button" id="btnToggleKorgEditLed" class="edit-led-switch-pad is-on" aria-pressed="true">
            <span class="led-indicator blue on"></span><span>EDIT • ON</span>
          </button>
          <div class="tft-inline-group">
            <label style="display:flex;align-items:center;gap:3px;font-size:11px;"><input type="checkbox" id="korgSplitToggle" ${editCfg.splitEnabled ? "checked" : ""} /><span>SPLIT</span></label>
            <button type="button" id="btnKorgToOts" class="hw-btn small led-amber active">→ OTS ${state.activeOts + 1}</button>
            <button type="button" id="btnKorgTestEdit" class="hw-btn small led-blue active">▶ TEST</button>
          </div>
        </div>
        <div class="spd-controls-grid">
          <label class="spd-control-item"><span>ATTACK <strong id="lblKorgAtk">${Math.round((editCfg.attack ?? 0.005) * 1000)} ms</strong></span><input type="range" id="korgAtkSlider" min="0.001" max="1.5" step="0.005" value="${editCfg.attack ?? 0.005}" /></label>
          <label class="spd-control-item"><span>DECAY <strong id="lblKorgDec">${Math.round((editCfg.decay ?? 0.25) * 1000)} ms</strong></span><input type="range" id="korgDecSlider" min="0.01" max="2.0" step="0.01" value="${editCfg.decay ?? 0.25}" /></label>
          <label class="spd-control-item"><span>SUSTAIN <strong id="lblKorgSus">${Math.round((editCfg.sustain ?? 0.85) * 100)}%</strong></span><input type="range" id="korgSusSlider" min="0" max="1" step="0.02" value="${editCfg.sustain ?? 0.85}" /></label>
          <label class="spd-control-item"><span>RELEASE <strong id="lblKorgRel">${Math.round((editCfg.release ?? 0.22) * 1000)} ms</strong></span><input type="range" id="korgRelSlider" min="0.01" max="2.5" step="0.01" value="${editCfg.release ?? 0.22}" /></label>
          <label class="spd-control-item"><span>FILTER CUT <strong id="lblKorgCut">${Math.round(editCfg.cutoffHz ?? 14000)} Hz</strong></span><input type="range" id="korgCutSlider" min="120" max="20000" step="50" value="${editCfg.cutoffHz ?? 14000}" /></label>
          <label class="spd-control-item"><span>RESONANCE <strong id="lblKorgRes">${Number(editCfg.resonance ?? 1.2).toFixed(1)}</strong></span><input type="range" id="korgResSlider" min="0.5" max="12" step="0.1" value="${editCfg.resonance ?? 1.2}" /></label>
          <label class="spd-control-item"><span>PITCH <strong id="lblKorgPitch">${(editCfg.pitchSemis ?? 0) > 0 ? "+" : ""}${editCfg.pitchSemis ?? 0} st</strong></span><input type="range" id="korgPitchSlider" min="-24" max="24" step="1" value="${editCfg.pitchSemis ?? 0}" /></label>
          <label class="spd-control-item"><span>ROOT KEY <strong id="lblKorgRoot">${editCfg.rootKey ?? 60}</strong></span><input type="number" id="korgRootInput" min="0" max="127" value="${editCfg.rootKey ?? 60}" /></label>
          <label class="spd-control-item"><span>TRIM IN <strong id="lblKorgTrimS">${Math.round((editCfg.trimStart ?? 0) * 100)}%</strong></span><input type="range" id="korgTrimStartSlider" min="0" max="0.9" step="0.01" value="${editCfg.trimStart ?? 0}" /></label>
          <label class="spd-control-item"><span>TRIM OUT <strong id="lblKorgTrimE">${Math.round((editCfg.trimEnd ?? 1) * 100)}%</strong></span><input type="range" id="korgTrimEndSlider" min="0.1" max="1" step="0.01" value="${editCfg.trimEnd ?? 1}" /></label>
          <label class="spd-control-item"><span>PAN <strong id="lblKorgPan">${Number(editCfg.pan ?? 0).toFixed(2)}</strong></span><input type="range" id="korgPanSlider" min="-1" max="1" step="0.05" value="${editCfg.pan ?? 0}" /></label>
          <label class="spd-control-item" style="justify-content:center;"><span>LOOP SAMPLE</span><input type="checkbox" id="korgLoopToggle" ${editCfg.loopEnabled ? "checked" : ""} /></label>
        </div>
        <div id="korgSplitPanel" style="display:${editCfg.splitEnabled ? "block" : "none"};margin-top:6px;padding:6px;border-radius:6px;background:#0d1422;border:1px solid #2b3c58;">
          <div class="spd-controls-grid">
            <label class="spd-control-item"><span>SPLIT KEY (A / B) <strong id="lblKorgSplitPt">${editCfg.splitPoint ?? 60}</strong></span><input type="range" id="korgSplitPtSlider" min="24" max="96" step="1" value="${editCfg.splitPoint ?? 60}" /></label>
            <label class="spd-control-item"><span>ZONA A ROOT</span><input type="number" id="korgZoneARoot" min="0" max="127" value="${editCfg.zoneA?.rootKey ?? 48}" /></label>
            <label class="spd-control-item"><span>ZONA A WAV</span><select id="korgZoneAWav" class="tft-select-sm">${makeWavOpts(editCfg.zoneA?.wavId)}</select></label>
            <label class="spd-control-item"><span>ZONA B WAV / ROOT</span><div class="tft-inline-group"><select id="korgZoneBWav" class="tft-select-sm" style="flex:1;">${makeWavOpts(editCfg.zoneB?.wavId)}</select><input type="number" id="korgZoneBRoot" min="0" max="127" value="${editCfg.zoneB?.rootKey ?? 72}" style="width:52px;" /></div></label>
          </div>
        </div>
        <div style="margin-top:8px;padding-top:6px;border-top:1px solid #26344d;display:flex;flex-direction:column;gap:5px;">
          <div class="sx-tile-header" style="margin-bottom:2px;">
            <span>PAD ${pIdx + 1} CAPAS (MÁX 3 • VOL INDEPENDIENTE)</span>
            <div class="tft-inline-group">
              ${[0, 1, 2, 3].map((n) => `<button type="button" class="hw-btn small ${n === pIdx ? "led-amber active" : ""}" data-korg-pick-pad="${n}">P${n + 1}</button>`).join("")}
            </div>
          </div>
          <div class="tft-btn-row">
            <select id="korgNewLayerSource" class="tft-select-sm" style="flex:1;">${addableChoices}</select>
            <button type="button" id="btnKorgTriggerPad" class="hw-btn small led-green active">▶ PAD ${pIdx + 1}</button>
          </div>
          ${layerSlotsHtml}
        </div>
      </div>
    `;
  }

  function bindKorgAndPadControlsEvents(rerenderCallback) {
    const box = document.getElementById("korgPadExtensionBox");
    if (!box) return;

    document.getElementById("btnToggleKorgEditLed")?.addEventListener("click", () => {
      withScrollPreserved(() => { korgEditExpanded = !korgEditExpanded; rerenderCallback(); });
    });

    if (!korgEditExpanded || typeof audio.setSampleEditConfig !== "function") return;
    const editKey = box.dataset.editKey || getActiveMainEditKey(targetPadForAssign);
    const pIdx = Number(box.dataset.padIdx || targetPadForAssign || 0);

    const syncKorgValues = (audition = false) => {
      const splitEn = Boolean(document.getElementById("korgSplitToggle")?.checked);
      const splitPanel = document.getElementById("korgSplitPanel");
      if (splitPanel) splitPanel.style.display = splitEn ? "block" : "none";

      const updated = audio.setSampleEditConfig(editKey, {
        attack: Number(document.getElementById("korgAtkSlider")?.value ?? 0.005),
        decay: Number(document.getElementById("korgDecSlider")?.value ?? 0.25),
        sustain: Number(document.getElementById("korgSusSlider")?.value ?? 0.85),
        release: Number(document.getElementById("korgRelSlider")?.value ?? 0.22),
        cutoffHz: Number(document.getElementById("korgCutSlider")?.value ?? 14000),
        resonance: Number(document.getElementById("korgResSlider")?.value ?? 1.2),
        pitchSemis: Number(document.getElementById("korgPitchSlider")?.value ?? 0),
        rootKey: Number(document.getElementById("korgRootInput")?.value ?? 60),
        trimStart: Number(document.getElementById("korgTrimStartSlider")?.value ?? 0),
        trimEnd: Number(document.getElementById("korgTrimEndSlider")?.value ?? 1),
        pan: Number(document.getElementById("korgPanSlider")?.value ?? 0),
        loopEnabled: Boolean(document.getElementById("korgLoopToggle")?.checked),
        splitEnabled: splitEn,
        splitPoint: Number(document.getElementById("korgSplitPtSlider")?.value ?? 60),
        zoneA: { wavId: String(document.getElementById("korgZoneAWav")?.value ?? ""), rootKey: Number(document.getElementById("korgZoneARoot")?.value ?? 48) },
        zoneB: { wavId: String(document.getElementById("korgZoneBWav")?.value ?? ""), rootKey: Number(document.getElementById("korgZoneBRoot")?.value ?? 72) }
      });

      const setTxt = (id, t) => { const n = document.getElementById(id); if (n) n.textContent = t; };
      setTxt("lblKorgAtk", `${Math.round((updated.attack ?? 0.005) * 1000)} ms`);
      setTxt("lblKorgDec", `${Math.round((updated.decay ?? 0.25) * 1000)} ms`);
      setTxt("lblKorgSus", `${Math.round((updated.sustain ?? 0.85) * 100)}%`);
      setTxt("lblKorgRel", `${Math.round((updated.release ?? 0.22) * 1000)} ms`);
      setTxt("lblKorgCut", `${Math.round(updated.cutoffHz ?? 14000)} Hz`);
      setTxt("lblKorgRes", Number(updated.resonance ?? 1.2).toFixed(1));
      setTxt("lblKorgPitch", `${(updated.pitchSemis ?? 0) > 0 ? "+" : ""}${updated.pitchSemis ?? 0} st`);
      setTxt("lblKorgRoot", String(updated.rootKey ?? 60));
      setTxt("lblKorgTrimS", `${Math.round((updated.trimStart ?? 0) * 100)}%`);
      setTxt("lblKorgTrimE", `${Math.round((updated.trimEnd ?? 1) * 100)}%`);
      setTxt("lblKorgPan", Number(updated.pan ?? 0).toFixed(2));
      setTxt("lblKorgSplitPt", String(updated.splitPoint ?? 60));

      saveWorkDraft();
      syncOtsBankUi();
      if (audition) playLeadOrLeftNote(60, 0.9, null, `edit:${pIdx}`);
    };

    ["korgAtkSlider", "korgDecSlider", "korgSusSlider", "korgRelSlider", "korgCutSlider", "korgResSlider", "korgPitchSlider", "korgRootInput", "korgTrimStartSlider", "korgTrimEndSlider", "korgPanSlider", "korgLoopToggle", "korgSplitToggle", "korgSplitPtSlider", "korgZoneAWav", "korgZoneARoot", "korgZoneBWav", "korgZoneBRoot"].forEach((id) => {
      const ctrl = document.getElementById(id);
      if (!ctrl) return;
      ctrl.addEventListener("input", () => syncKorgValues(id !== "korgTrimStartSlider" && id !== "korgTrimEndSlider"));
      ctrl.addEventListener("change", () => syncKorgValues(true));
    });

    document.getElementById("btnKorgToOts")?.addEventListener("click", () => {
      withScrollPreserved(() => { syncKorgValues(false); assignEditedSampleToOts(state.activeOts, pIdx); rerenderCallback(); });
    });
    document.getElementById("btnKorgTestEdit")?.addEventListener("click", () => syncKorgValues(true));

    box.querySelectorAll("[data-korg-pick-pad]").forEach((btn) => {
      btn.addEventListener("click", () => withScrollPreserved(() => { targetPadForAssign = Number(btn.dataset.korgPickPad); rerenderCallback(); }));
    });

    box.querySelectorAll("[data-korg-add-layer]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (typeof audio.addSampleToPad !== "function") return;
        withScrollPreserved(() => {
          const selVal = String(document.getElementById("korgNewLayerSource")?.value || "");
          let spec = { sourceType: "gm", name: "001: Piano", volume: 0.85 };
          if (selVal.startsWith("wav:")) {
            const wId = selVal.slice(4);
            const wObj = (audio.channelWavSamples || []).find((w) => w.id === wId);
            spec = { sourceType: "wav", wavId: wId, uid: `wav:${wId}`, name: wObj?.name || wId, volume: 0.85 };
          } else if (selVal.startsWith("sf2:")) {
            const uid = selVal.slice(4);
            const sObj = (audio.sampleLibrary || []).find((s) => s.uid === uid);
            spec = { sourceType: "sf2", uid, name: sObj?.name || uid, volume: 0.85 };
          } else if (selVal.startsWith("gm:")) {
            const prog = Number(selVal.slice(3)) || 0;
            spec = { sourceType: "gm", uid: `gm:${prog}`, name: formatVoiceLabel(prog, getVoiceMap()[prog]), volume: 0.85 };
          }
          const res = audio.addSampleToPad(pIdx, spec);
          if (!res?.ok) return notifyUser(res?.reason || "Máximo 3 samples por pad.");
          saveWorkDraft();
          syncOtsBankUi();
          rerenderCallback();
        });
      });
    });

    document.getElementById("btnKorgTriggerPad")?.addEventListener("click", () => {
      if (!playPadWithMultiLayers(pIdx, 60, 105)) triggerMemoryPad(pIdx);
    });

    box.querySelectorAll("[data-korg-layer-vol]").forEach((inp) => {
      inp.addEventListener("input", () => {
        if (typeof audio.updatePadLayer === "function") {
          audio.updatePadLayer(Number(inp.dataset.padIdx), inp.dataset.korgLayerVol, { volume: Number(inp.value) });
          saveWorkDraft();
          syncOtsBankUi();
        }
      });
    });

    box.querySelectorAll("[data-korg-layer-mute]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (typeof audio.updatePadLayer !== "function" || typeof audio.getPadLayers !== "function") return;
        withScrollPreserved(() => {
          const padI = Number(btn.dataset.padIdx);
          const lId = btn.dataset.korgLayerMute;
          const cur = audio.getPadLayers(padI).find((x) => x.id === lId);
          audio.updatePadLayer(padI, lId, { mute: !cur?.mute });
          saveWorkDraft();
          syncOtsBankUi();
          rerenderCallback();
        });
      });
    });

    box.querySelectorAll("[data-korg-layer-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (typeof audio.removePadLayer === "function") {
          withScrollPreserved(() => {
            audio.removePadLayer(Number(btn.dataset.padIdx), btn.dataset.korgLayerDel);
            saveWorkDraft();
            syncOtsBankUi();
            rerenderCallback();
          });
        }
      });
    });
  }

  // ==================== HELPER MIXER (SOLO PESTAÑA MIXER / EQ) ====================
  function renderPartMixerCard(partKey, title, colorClass, extraHtml = "") {
    const p = state.parts[partKey];
    return `
      <div class="sx-tile" style="margin-bottom:6px;">
        <div class="sx-tile-header">
          <span><span class="led-indicator ${colorClass} ${p.on ? "on" : ""}"></span> ${title}</span>
          <div class="tft-inline-group">
            <button type="button" class="hw-btn small ${p.on ? "led-green active" : ""}" data-mix-part-on="${partKey}">${p.on ? "ON" : "OFF"}</button>
            <button type="button" class="hw-btn small ${p.mute ? "led-red active" : ""}" data-mix-part-mute="${partKey}">M</button>
            <button type="button" class="hw-btn small ${p.solo ? "led-amber active" : ""}" data-mix-part-solo="${partKey}">S</button>
          </div>
        </div>
        <select id="${partKey}VoiceSelect" class="tft-select-sm">${buildVoiceOptions(p.program)}</select>
        <div style="display:flex;align-items:center;gap:6px;margin-top:5px;font-size:10.5px;color:#cfe0ff;">
          <span>VOL</span>
          <input type="range" min="0" max="127" value="${p.vol ?? 100}" data-mix-part-vol="${partKey}" style="flex:1;" />
          <strong id="lblPartVol_${partKey}">${p.vol ?? 100}</strong>
        </div>
        ${extraHtml}
      </div>
    `;
  }

  function buildFullMixerConsoleHTML() {
    const sf2Presets = Array.isArray(audio.sf2Presets) ? audio.sf2Presets : [];
    const r1Extra = sf2Presets.length > 0
      ? `<select id="r1Sf2Select" class="tft-select-sm" style="margin-top:4px;">${buildSf2PresetOptions(audio.sf2Assignments?.r1 ?? -1)}</select>`
      : "";

    const partsDockHtml = `
      <div class="mixer-parts-dock">
        ${renderPartMixerCard("r1", "RIGHT 1 (R1)", "green", r1Extra)}
        ${renderPartMixerCard("r2", "RIGHT 2 (R2)", "blue")}
        ${renderPartMixerCard("left", "LEFT / CHORD", "amber")}
      </div>
    `;

    const stripsHtml = [9, 10, 11, 12, 13, 14, 15, 16].map((ch) => {
      const info = CHANNEL_SHORT_BUTTONS.find((x) => x.ch === ch) || { ch, label: `CH ${ch}` };
      const vol = state.channelVolumes[ch] ?? 100;
      const isMuted = Boolean(state.channelMuted[ch]);
      const isSolo = Boolean(state.channelSolo[ch]);
      const audible = isChannelAudible(ch);
      return `
        <div class="console-channel-strip ${isSolo ? "is-solo" : ""} ${isMuted ? "is-muted" : ""}">
          <div class="console-ch-title"><span class="led-indicator ${isSolo ? "amber" : audible ? "green" : "red"} ${audible || isSolo ? "on" : ""}"></span>${info.label}</div>
          <div class="console-fader-well"><input type="range" class="vertical-fader" min="0" max="127" value="${vol}" data-mix-ch="${ch}" /></div>
          <div class="console-fader-val" id="mixVal_${ch}">${vol}</div>
          <div class="console-sm-switches">
            <button type="button" class="hw-btn small ${isMuted ? "led-red active" : ""}" data-mix-mute="${ch}">M</button>
            <button type="button" class="hw-btn small ${isSolo ? "led-amber active" : ""}" data-mix-solo="${ch}">S</button>
          </div>
        </div>
      `;
    }).join("");

    return `${partsDockHtml}<div class="console-mixer-rack">${stripsHtml}</div>`;
  }

  function bindFullMixerConsoleEvents(rerenderCallback) {
    const sf2Presets = Array.isArray(audio.sf2Presets) ? audio.sf2Presets : [];
    ["r1", "r2", "left"].forEach((partKey) => {
      document.getElementById(`${partKey}VoiceSelect`)?.addEventListener("change", (e) => {
        const prog = Number(e.target.value);
        state.parts[partKey].program = prog;
        if (typeof audio.selectGmXgProgram === "function") audio.selectGmXgProgram(prog, partKey);
        saveWorkDraft();
      });
    });

    if (sf2Presets.length > 0) {
      document.getElementById("r1Sf2Select")?.addEventListener("change", (e) => {
        const idx = Number(e.target.value);
        if (audio.sf2Assignments) audio.sf2Assignments.r1 = idx;
        audio.sf2Enabled = idx >= 0;
        saveWorkDraft();
      });
    }

    document.querySelectorAll("[data-mix-part-on]").forEach((btn) => {
      btn.addEventListener("click", () => withScrollPreserved(() => { setPartActive(btn.dataset.mixPartOn); rerenderCallback(); }));
    });

    document.querySelectorAll("[data-mix-part-mute]").forEach((btn) => {
      btn.addEventListener("click", () => withScrollPreserved(() => {
        const p = state.parts[btn.dataset.mixPartMute];
        if (!p) return;
        p.mute = !p.mute;
        if (p.mute) p.solo = false;
        rerenderCallback();
      }));
    });

    document.querySelectorAll("[data-mix-part-solo]").forEach((btn) => {
      btn.addEventListener("click", () => withScrollPreserved(() => {
        const key = btn.dataset.mixPartSolo;
        const next = !state.parts[key]?.solo;
        Object.keys(state.parts).forEach((k) => { state.parts[k].solo = false; });
        if (state.parts[key]) { state.parts[key].solo = next; if (next) state.parts[key].mute = false; }
        rerenderCallback();
      }));
    });

    document.querySelectorAll("[data-mix-part-vol]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const key = inp.dataset.mixPartVol;
        const v = Number(inp.value);
        if (state.parts[key]) state.parts[key].vol = v;
        const lbl = document.getElementById(`lblPartVol_${key}`);
        if (lbl) lbl.textContent = String(v);
        syncOtsBankUi();
      });
    });

    document.querySelectorAll("[data-mix-ch]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const ch = Number(inp.dataset.mixCh);
        const v = Number(inp.value);
        state.channelVolumes[ch] = v;
        setCreatorChannelFxConfig(ch, { volume: v / 100 });
        const lbl = document.getElementById(`mixVal_${ch}`);
        if (lbl) lbl.textContent = String(v);
        syncOtsBankUi();
      });
    });

    document.querySelectorAll("[data-mix-mute]").forEach((btn) => {
      btn.addEventListener("click", () => withScrollPreserved(() => {
        const ch = Number(btn.dataset.mixMute);
        state.channelMuted[ch] = !state.channelMuted[ch];
        if (state.channelMuted[ch]) state.channelSolo[ch] = false;
        rerenderCallback();
      }));
    });

    document.querySelectorAll("[data-mix-solo]").forEach((btn) => {
      btn.addEventListener("click", () => withScrollPreserved(() => {
        const ch = Number(btn.dataset.mixSolo);
        const next = !state.channelSolo[ch];
        Object.keys(state.channelSolo).forEach((k) => { state.channelSolo[k] = false; });
        state.channelSolo[ch] = next;
        if (next) state.channelMuted[ch] = false;
        rerenderCallback();
      }));
    });
  }

  // ==================== PESTAÑAS (MAIN, MIXER, SOUNDS, STYLES, CREATOR, MIDI, FILES) ====================
  function renderMainTab() {
    syncOtsBankUi();
    const bank = getActiveBank();
    const sampleLibrary = Array.isArray(audio.sampleLibrary) ? audio.sampleLibrary : [];
    const editingPad = bank.pads[targetPadForAssign] || bank.pads[0];
    const allStyles = getAllAvailableStyles();
    const voices = getVoiceMap();
    const targetRenameIdx = renamingBankIndex !== null ? renamingBankIndex : state.activeMemoryBank;
    const targetRenameBank = state.memoryBanks[targetRenameIdx] || bank;

    const bankListRows = state.memoryBanks.map((b, idx) => {
      const assignedPadsCount = Array.isArray(b.pads) ? b.pads.filter((p) => Boolean(p.sampleUid || p.customSoundName)).length : 0;
      const linkedStyleName = b.styleId ? getStyleNameById(b.styleId) : "";
      const metaText = linkedStyleName ? `STY: ${linkedStyleName}` : assignedPadsCount > 0 ? `${assignedPadsCount}/4 PADS` : "EMPTY";
      return `
        <div class="arranger-bank-row ${idx === state.activeMemoryBank ? "is-selected" : ""}" data-mem-bank="${idx}" role="button" tabindex="0">
          <span class="arranger-bank-badge">${b.id}</span>
          <span class="arranger-bank-row-name" title="${b.name}">${b.name}</span>
          <span class="arranger-bank-meta">${metaText}</span>
          <button type="button" class="arranger-row-rename-btn" data-rename-bank-idx="${idx}" title="Renombrar ${b.id}">✎</button>
        </div>
      `;
    }).join("");

    const renameInlineHtml = renamingBankIndex !== null
      ? `
        <div class="arranger-rename-bar" id="bankRenameInlineBar">
          <span class="arranger-bank-badge">${targetRenameBank.id}</span>
          <input type="text" id="bankRenameInlineInput" class="arranger-rename-input" maxlength="18" value="${targetRenameBank.name}" />
          <button type="button" id="btnConfirmBankRename" class="hw-btn small led-green active">OK</button>
          <button type="button" id="btnCancelBankRename" class="hw-btn small">✕</button>
        </div>
      `
      : "";

    const styleSelectOptions = `<option value="">-- Sin style --</option>` +
      allStyles.map((st) => `<option value="${st.id}" ${st.id === bank.styleId ? "selected" : ""}>[${st.folder || st.category || "Style"}] ${st.name} (${st.bpm})</option>`).join("");

    const padSlotsHtml = bank.pads.map((p, idx) => {
      const sName = getSampleNameByUid(p.sampleUid, p);
      const tag = p.sourceType === "sf2" || p.sampleUid?.startsWith("sf2:") ? "SF2" : p.sampleUid?.startsWith("pad:") || p.sampleUid?.startsWith("chwav:") ? "WAV" : "GM/XG";
      const isEditing = padQuickAssignOpen && targetPadForAssign === idx;
      const hasSound = Boolean(p.sampleUid || p.customSoundName);
      return `
        <div class="tft-pad-card ${isEditing ? "is-editing" : ""}">
          <button type="button" class="tft-pad-info" data-open-pad-samples="${idx}">
            <div class="tft-pad-title"><span class="led-indicator ${isEditing ? "amber" : "blue"} ${hasSound || isEditing ? "on" : ""}"></span>${p.label} <span class="tft-tag">[${tag}]</span></div>
            <div class="tft-pad-sub">${sName}</div>
          </button>
          <div class="tft-pad-actions">
            <button type="button" class="hw-btn small led-amber active" data-assign-edited-to-ots="${idx}">→OTS</button>
            <button type="button" class="hw-btn small" data-open-pad-samples="${idx}">SMP</button>
            <button type="button" class="hw-btn small led-red active" data-lcd-pad="${idx}">▶</button>
          </div>
        </div>
      `;
    }).join("");

    const sampleChoicesHtml = [
      `<optgroup label="GM / XG / XP-10 / N364">`,
      ...Object.entries(voices).map(([prog, entry]) => `<option value="gm:${prog}">${formatVoiceLabel(prog, entry)}</option>`),
      `</optgroup>`,
      ...(sampleLibrary.length > 0
        ? [`<optgroup label="SF2 / WAV Cargados">`, ...sampleLibrary.map((item) => `<option value="lib:${item.uid}">${item.name}</option>`), `</optgroup>`]
        : [])
    ].join("");

    const quickAssignPanelHtml = padQuickAssignOpen
      ? `
        <div class="sx-tile" style="margin-bottom:6px;border-color:#ff9f1c;">
          <div class="sx-tile-header"><span><span class="led-indicator amber on"></span> ASIGNAR A ${editingPad.label} (${bank.id})</span><button type="button" id="btnClosePadQuickAssign" class="hw-btn small">✕</button></div>
          <div class="tft-btn-row">
            <select id="padQuickSourceSelect" class="tft-select-sm" style="flex:1;">${sampleChoicesHtml}</select>
            <button type="button" id="btnApplyPadQuickAssign" class="hw-btn small led-green active">ASIGNAR</button>
          </div>
        </div>
      `
      : "";

    el.tabContent.innerHTML = `
      <div class="tft-scroll-col">
        <div class="arranger-lcd-module" id="arrangerBankLcdModule">
          <div class="arranger-lcd-bezel">
            <div class="arranger-lcd-topbar">
              <div class="arranger-lcd-brand">
                <span class="led-indicator blue on"></span>
                <span class="arranger-lcd-title">BANK LCD • 15</span>
                <div class="arranger-lcd-active-readout">
                  <span class="arranger-lcd-bank-code">${bank.id}</span>
                  <span class="arranger-lcd-bank-name" title="${bank.name}">${bank.name}</span>
                </div>
              </div>
              <div class="arranger-lcd-actions">
                <button type="button" id="btnRenameMemoryBank" class="hw-btn small led-blue active">RENOMBRAR</button>
                <button type="button" id="btnSaveMemoryBank" class="hw-btn small led-green active">GUARDAR</button>
              </div>
            </div>
            ${renameInlineHtml}
            <div class="arranger-bank-list" id="arrangerBankList">${bankListRows}</div>
          </div>
        </div>

        <div class="sx-tile" style="margin-bottom:6px;">
          <div class="sx-tile-header"><span><span class="led-indicator green ${bank.styleId ? "on" : ""}"></span> STYLE VINCULADO A ${bank.id}</span></div>
          <div class="tft-btn-row">
            <select id="bankStyleSelect" class="tft-select-sm" style="flex:1;">${styleSelectOptions}</select>
            <button type="button" id="btnTriggerBankStyle" class="hw-btn small led-green active">▶ STY</button>
          </div>
        </div>

        <div class="sx-tile" style="margin-bottom:6px;">
          <div class="sx-tile-header">
            <span><span class="led-indicator blue on"></span> 4 PADS • ${bank.id} (${bank.name})</span>
            <button type="button" id="btnTogglePadAssignMode" class="hw-btn small ${padAssignMode ? "led-amber active" : ""}"><span class="led-indicator amber ${padAssignMode ? "on" : ""}"></span>${padAssignMode ? "ASIGNAR: ON" : "ASIGNAR PAD"}</button>
          </div>
          <div class="tft-pads-grid">${padSlotsHtml}</div>
        </div>

        ${quickAssignPanelHtml}
        ${buildKorgAndPadControlsHTML(targetPadForAssign)}
      </div>
    `;

    bindKorgAndPadControlsEvents(() => withScrollPreserved(() => renderMainTab()));

    document.querySelectorAll("[data-mem-bank]").forEach((row) => {
      const selectBankAction = async () => {
        const idx = Number(row.dataset.memBank);
        if (Number.isNaN(idx) || idx < 0 || idx >= state.memoryBanks.length) return;
        withScrollPreserved(() => { state.activeMemoryBank = idx; if (renamingBankIndex !== null) renamingBankIndex = idx; });
        const b = getActiveBank();
        if (b?.styleId) await applyLibraryStyle(b.styleId, b.section || "MAIN A");
        syncActiveDrumKitFromEngine();
        syncOtsBankUi();
        buildFsb61Keyboard();
        withScrollPreserved(() => renderMainTab());
      };
      row.addEventListener("click", (e) => { if (!e.target.closest("[data-rename-bank-idx]")) selectBankAction(); });
      row.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectBankAction(); } });
    });

    document.querySelectorAll("[data-rename-bank-idx]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        withScrollPreserved(() => {
          const idx = Number(btn.dataset.renameBankIdx);
          renamingBankIndex = renamingBankIndex === idx ? null : idx;
          renderMainTab();
          if (renamingBankIndex !== null) {
            const inp = document.getElementById("bankRenameInlineInput");
            if (inp) { inp.focus(); inp.select(); }
          }
        });
      });
    });

    document.getElementById("btnRenameMemoryBank")?.addEventListener("click", () => {
      withScrollPreserved(() => {
        renamingBankIndex = renamingBankIndex !== null ? null : state.activeMemoryBank;
        renderMainTab();
        if (renamingBankIndex !== null) {
          const inp = document.getElementById("bankRenameInlineInput");
          if (inp) { inp.focus(); inp.select(); }
        }
      });
    });

    const commitRename = () => {
      const idx = renamingBankIndex !== null ? renamingBankIndex : state.activeMemoryBank;
      const val = document.getElementById("bankRenameInlineInput")?.value || "";
      withScrollPreserved(() => { applyBankRename(idx, val); renderMainTab(); });
    };

    document.getElementById("btnConfirmBankRename")?.addEventListener("click", commitRename);
    document.getElementById("btnCancelBankRename")?.addEventListener("click", () => {
      withScrollPreserved(() => { renamingBankIndex = null; renderMainTab(); });
    });
    document.getElementById("bankRenameInlineInput")?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); commitRename(); }
      else if (e.key === "Escape") { e.preventDefault(); withScrollPreserved(() => { renamingBankIndex = null; renderMainTab(); }); }
    });

    document.getElementById("btnSaveMemoryBank")?.addEventListener("click", async () => {
      const b = getActiveBank();
      const savedStyle = await saveCurrentStyleToFolder(creatorStyleFolder, `Banco ${b.id}`);
      if (savedStyle?.id && !b.styleId) b.styleId = savedStyle.id;
      b.section = sty.currentSection || "MAIN A";
      saveMemoryBanks();
      saveWorkDraft();
      syncOtsBankUi();
      notifyUser(`${b.id} • ${b.name} guardado con sonidos`);
      withScrollPreserved(() => renderMainTab());
    });

    document.getElementById("bankStyleSelect")?.addEventListener("change", async (e) => {
      const b = getActiveBank();
      b.styleId = e.target.value;
      b.section = sty.currentSection || "MAIN A";
      saveMemoryBanks();
      saveWorkDraft();
      if (b.styleId) await applyLibraryStyle(b.styleId, b.section);
      syncOtsBankUi();
      withScrollPreserved(() => renderMainTab());
    });

    document.getElementById("btnTriggerBankStyle")?.addEventListener("click", async () => {
      const b = getActiveBank();
      if (b.styleId) await applyLibraryStyle(b.styleId, b.section || "MAIN A");
      if (!isPlaying) startPlayback();
      else setSection(b.section || "MAIN A", true);
    });

    document.getElementById("btnTogglePadAssignMode")?.addEventListener("click", () => {
      withScrollPreserved(() => { padAssignMode = !padAssignMode; renderMainTab(); });
    });

    document.querySelectorAll("[data-open-pad-samples]").forEach((btn) => {
      btn.addEventListener("click", () => openPadSampleSelector(Number(btn.dataset.openPadSamples)));
    });

    document.querySelectorAll("[data-assign-edited-to-ots]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pIdx = Number(btn.dataset.assignEditedToOts) || 0;
        withScrollPreserved(() => { targetPadForAssign = pIdx; assignEditedSampleToOts(state.activeOts, pIdx); renderMainTab(); });
      });
    });

    document.querySelectorAll("[data-lcd-pad]").forEach((btn) => {
      btn.addEventListener("click", () => triggerMemoryPad(Number(btn.dataset.lcdPad)));
    });

    document.getElementById("btnClosePadQuickAssign")?.addEventListener("click", () => {
      withScrollPreserved(() => { padQuickAssignOpen = false; renderMainTab(); });
    });

    document.getElementById("btnApplyPadQuickAssign")?.addEventListener("click", () => {
      const val = document.getElementById("padQuickSourceSelect")?.value || "gm:0";
      const slot = getActiveBank().pads[targetPadForAssign];
      if (!slot) return;
      withScrollPreserved(() => {
        if (val.startsWith("lib:")) {
          const uid = val.slice(4);
          const item = sampleLibrary.find((s) => s.uid === uid);
          assignSoundToPadSlot(slot, { uid, sourceType: item?.kind === "sf2_preset" ? "sf2" : "sample", name: item?.name || "Sample" });
        } else {
          const prog = Number(val.slice(3)) || 0;
          assignSoundToPadSlot(slot, { program: prog, sourceType: "gm", name: formatVoiceLabel(prog, voices[prog]) });
        }
        padQuickAssignOpen = false;
        renderMainTab();
      });
    });
  }

  function renderMixerTab() {
    el.tabContent.innerHTML = `<div class="tft-scroll-col">${buildFullMixerConsoleHTML()}</div>`;
    bindFullMixerConsoleEvents(() => withScrollPreserved(() => renderMixerTab()));
  }

  function renderSoundsTab() {
    const folders = window.SoundLibrary && typeof window.SoundLibrary.getFolders === "function"
      ? window.SoundLibrary.getFolders()
      : [{ id: "roland_xp10", name: "Roland XP-10" }, { id: "korg_n364", name: "Korg N364" }, { id: "gm_xg", name: "GM / XG" }];

    const items = window.SoundLibrary && typeof window.SoundLibrary.getSoundsInFolder === "function"
      ? window.SoundLibrary.getSoundsInFolder(activeSoundFolder, soundSearchQuery)
      : Object.entries(getVoiceMap()).map(([prog, entry]) => ({
          uid: `gm:${prog}`, program: Number(prog), name: formatVoiceLabel(prog, entry), category: "GM / XG", msb: 0, lsb: 0
        }));

    const sf2Presets = Array.isArray(audio.sf2Presets) ? audio.sf2Presets : [];

    el.tabContent.innerHTML = `
      <div class="tft-scroll-col">
        <div class="sx-tile" style="margin-bottom:6px;">
          <div class="sx-tile-header"><span><span class="led-indicator blue on"></span> BIBLIOTECA DE SONIDOS • PAD DESTINO: <strong>PAD ${targetPadForAssign + 1}</strong></span></div>
          <div class="tft-btn-row" style="margin-bottom:6px;flex-wrap:wrap;">
            ${folders.map((f) => `<button type="button" class="hw-btn small ${f.id === activeSoundFolder ? "led-blue active" : ""}" data-snd-folder="${f.id}">${f.name}</button>`).join("")}
          </div>
          <input type="text" id="soundSearchInput" class="tft-select-sm" style="width:100%;" placeholder="Buscar sonido..." value="${soundSearchQuery}" />
        </div>

        ${sf2Presets.length > 0 ? `
          <div class="sx-tile" style="margin-bottom:6px;">
            <div class="sx-tile-header"><span><span class="led-indicator green on"></span> SOUNDFONT SF2 PRESETS (${sf2Presets.length})</span></div>
            <div class="tft-sound-grid">
              ${sf2Presets.map((p, idx) => `
                <div class="tft-sound-card">
                  <div><div class="tft-sound-name">[SF2] ${p.name}</div><div class="tft-sound-meta">Preset #${idx + 1}</div></div>
                  <div class="tft-sound-actions">
                    <button type="button" class="hw-btn small led-blue active" data-sf2-test="${idx}">▶</button>
                    <button type="button" class="hw-btn small led-green active" data-sf2-r1="${idx}">R1</button>
                    <button type="button" class="hw-btn small led-amber active" data-sf2-pad="${idx}">PAD ${targetPadForAssign + 1}</button>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        ` : ""}

        <div class="tft-sound-grid">
          ${items.map((it) => `
            <div class="tft-sound-card">
              <div><div class="tft-sound-name">${it.name}</div><div class="tft-sound-meta">${it.category || ""} • Prog ${it.program ?? 0}</div></div>
              <div class="tft-sound-actions">
                <button type="button" class="hw-btn small led-blue active" data-snd-test="${it.program ?? 0}">▶</button>
                <button type="button" class="hw-btn small led-green active" data-snd-r1="${it.program ?? 0}">R1</button>
                <button type="button" class="hw-btn small led-amber active" data-snd-pad="${it.program ?? 0}" data-snd-name="${it.name}">PAD ${targetPadForAssign + 1}</button>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;

    document.querySelectorAll("[data-snd-folder]").forEach((btn) => {
      btn.addEventListener("click", () => withScrollPreserved(() => { activeSoundFolder = btn.dataset.sndFolder; renderSoundsTab(); }));
    });
    document.getElementById("soundSearchInput")?.addEventListener("input", (e) => {
      withScrollPreserved(() => { soundSearchQuery = e.target.value; renderSoundsTab(); });
    });
    document.querySelectorAll("[data-snd-test]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = Number(btn.dataset.sndTest) || 0;
        if (typeof audio.selectGmXgProgram === "function") audio.selectGmXgProgram(p, "r1");
        playLeadOrLeftNote(60, 0.9, null, "test");
      });
    });
    document.querySelectorAll("[data-snd-r1]").forEach((btn) => {
      btn.addEventListener("click", () => withScrollPreserved(() => {
        const p = Number(btn.dataset.sndR1) || 0;
        state.parts.r1.program = p;
        setPartActive("r1", true);
        if (typeof audio.selectGmXgProgram === "function") audio.selectGmXgProgram(p, "r1");
        saveWorkDraft();
        notifyUser(`R1 asignado: ${formatVoiceLabel(p, getVoiceMap()[p])}`);
        renderSoundsTab();
      }));
    });
    document.querySelectorAll("[data-snd-pad]").forEach((btn) => {
      btn.addEventListener("click", () => withScrollPreserved(() => {
        const p = Number(btn.dataset.sndPad) || 0;
        const slot = getActiveBank().pads[targetPadForAssign];
        assignSoundToPadSlot(slot, { program: p, sourceType: "gm", name: btn.dataset.sndName || formatVoiceLabel(p, getVoiceMap()[p]) });
        renderSoundsTab();
      }));
    });
    document.querySelectorAll("[data-sf2-test]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.sf2Test) || 0;
        if (audio.sf2Assignments) audio.sf2Assignments.r1 = idx;
        audio.sf2Enabled = true;
        if (typeof audio.selectSf2Preset === "function") audio.selectSf2Preset(idx, "r1");
        playLeadOrLeftNote(60, 0.9, null, "sf2test");
      });
    });
    document.querySelectorAll("[data-sf2-r1]").forEach((btn) => {
      btn.addEventListener("click", () => withScrollPreserved(() => {
        const idx = Number(btn.dataset.sf2R1) || 0;
        if (audio.sf2Assignments) audio.sf2Assignments.r1 = idx;
        audio.sf2Enabled = true;
        setPartActive("r1", true);
        if (typeof audio.selectSf2Preset === "function") audio.selectSf2Preset(idx, "r1");
        saveWorkDraft();
        notifyUser(`R1 asignado a SF2 Preset #${idx + 1}`);
        renderSoundsTab();
      }));
    });
    document.querySelectorAll("[data-sf2-pad]").forEach((btn) => {
      btn.addEventListener("click", () => withScrollPreserved(() => {
        const idx = Number(btn.dataset.sf2Pad) || 0;
        const pName = sf2Presets[idx]?.name || `SF2 Preset ${idx + 1}`;
        const bankId = audio.activeSf2BankId || audio.sf2Banks?.[0]?.id || "sf2";
        const slot = getActiveBank().pads[targetPadForAssign];
        assignSoundToPadSlot(slot, { uid: `sf2:${bankId}:${idx}`, sourceType: "sf2", name: `[SF2] ${pName}` });
        renderSoundsTab();
      }));
    });
  }

  function renderStylesTab() {
    const folders = getStyleFolders();
    const list = getFilteredStyles();
    el.tabContent.innerHTML = `
      <div class="tft-scroll-col">
        <div class="sx-tile" style="margin-bottom:6px;">
          <div class="sx-tile-header"><span><span class="led-indicator green on"></span> CARPETAS DE STYLES</span><label class="file-chip">CARGAR .STY<input type="file" id="stylesTabStyInput" accept=".sty,.mid,.midi,audio/midi,*/*" /></label></div>
          <div class="tft-btn-row" style="flex-wrap:wrap;">
            ${folders.map((f) => `<button type="button" class="hw-btn small ${f === libraryFilter ? "led-green active" : ""}" data-sty-folder="${f}">${f}</button>`).join("")}
          </div>
        </div>
        <div class="tft-style-list">
          ${list.map((st) => `
            <div class="tft-style-card ${st.name === sty.styleName ? "is-selected" : ""}">
              <div class="tft-style-meta"><div class="tft-style-title">${st.name}</div><div class="tft-style-sub">[${st.folder || st.category || "Style"}] • ${st.bpm || 100} BPM</div></div>
              <div class="tft-style-actions">
                <button type="button" class="hw-btn small led-green active" data-load-sty="${st.id}">CARGAR</button>
                ${createdStyles.some((c) => c.id === st.id) ? `<button type="button" class="hw-btn small led-red" data-del-sty="${st.id}">✕</button>` : ""}
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
    document.getElementById("stylesTabStyInput")?.addEventListener("change", async (e) => {
      const f = e.target.files?.[0];
      e.target.value = "";
      if (!f) return;
      await handleImportedStyFile(f, { folder: libraryFilter !== "ALL" ? libraryFilter : "Archivos .STY" });
      withScrollPreserved(() => renderStylesTab());
    });
    document.querySelectorAll("[data-sty-folder]").forEach((btn) => {
      btn.addEventListener("click", () => withScrollPreserved(() => { libraryFilter = btn.dataset.styFolder; renderStylesTab(); }));
    });
    document.querySelectorAll("[data-load-sty]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        await applyLibraryStyle(btn.dataset.loadSty, sty.currentSection || "MAIN A");
        withScrollPreserved(() => renderStylesTab());
      });
    });
    document.querySelectorAll("[data-del-sty]").forEach((btn) => {
      btn.addEventListener("click", () => withScrollPreserved(() => {
        if (deleteCreatedStyle(btn.dataset.delSty)) { notifyUser("Style propio borrado"); renderStylesTab(); }
      }));
    });
  }

  function renderCreatorConverterSubTab(sec, totalBars) {
    const modeEntries = Object.entries(PSR_SX_CONVERTER_MODES);
    const activeModeObj = PSR_SX_CONVERTER_MODES[selectedConverterMode] || null;
    const chNames = { 11: "BASS", 12: "GUITAR", 13: "PIANO/KEYS", 14: "STRINGS", 15: "BRASS", 16: "ACCORDION" };

    const channelMappingPreview = [11, 12, 13, 14, 15, 16].map((ch) => {
      const curProg = sty.channelPrograms?.[ch] ?? 0;
      const targetProg = activeModeObj ? activeModeObj.programs[ch] : curProg;
      return `<div class="tft-sound-meta"><strong>CH ${ch} (${chNames[ch]}):</strong> ${formatVoiceLabel(curProg, getVoiceMap()[curProg])} → <strong>${formatVoiceLabel(targetProg, getVoiceMap()[targetProg])}</strong></div>`;
    }).join("");

    el.tabContent.innerHTML = `
      <div class="tft-scroll-col">
        <div class="creator-top-bar">
          <div class="creator-top-title"><span class="led-indicator amber on"></span><strong>CONVERTIDOR PSR-SX / .STY</strong></div>
          <div class="creator-top-actions">
            <button type="button" class="hw-btn small ${creatorSubTab === "grid" ? "led-green active" : ""}" data-cr-sub="grid">GRID</button>
            <button type="button" class="hw-btn small ${creatorSubTab === "midi" ? "led-blue active" : ""}" data-cr-sub="midi">MIDI MAP</button>
            <button type="button" class="hw-btn small led-amber active" data-cr-sub="converter">CONVERTIR</button>
            <button type="button" id="btnCreatorExitTop" class="hw-btn small led-red active">SALIR</button>
          </div>
        </div>
        <div class="sx-tile" style="margin-bottom:6px;">
          <div class="sx-tile-header"><span><span class="led-indicator blue on"></span> 1. IMPORTAR ARCHIVO .STY / .MID</span></div>
          <div class="tft-btn-row">
            <label class="file-chip">IMPORTAR .STY / .MID<input type="file" id="converterStyFileInput" accept=".sty,.mid,.midi,audio/midi,*/*" /></label>
            <span class="tft-sound-meta">Sección: <strong>${sec}</strong> • Compases: <strong>${totalBars}</strong></span>
          </div>
        </div>
        <div class="sx-tile" style="margin-bottom:6px;">
          <div class="sx-tile-header"><span><span class="led-indicator amber on"></span> 2. PLANTILLA DE CONVERSIÓN PSR-SX</span></div>
          <div class="tft-btn-row" style="flex-wrap:wrap;margin-bottom:6px;">
            ${modeEntries.map(([key, cfg]) => `<button type="button" class="hw-btn small ${selectedConverterMode === key ? "led-amber active" : ""}" data-conv-mode="${key}">${cfg.label}</button>`).join("")}
          </div>
          <div style="display:flex;flex-direction:column;gap:3px;margin-bottom:6px;">${channelMappingPreview}</div>
          <div class="tft-btn-row">
            <button type="button" id="btnApplyPsrSxConversion" class="hw-btn small led-green active">APLICAR CONVERSIÓN Y GUARDAR</button>
            <button type="button" id="btnDownloadConvertedJson" class="hw-btn small led-blue active">EXPORTAR JSON</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById("btnCreatorExitTop")?.addEventListener("click", () => switchTab("main"));
    document.querySelectorAll("[data-cr-sub]").forEach((btn) => {
      btn.addEventListener("click", () => withScrollPreserved(() => { creatorSubTab = btn.dataset.crSub; renderCreatorTab(); }));
    });
    document.getElementById("converterStyFileInput")?.addEventListener("change", async (e) => {
      const f = e.target.files?.[0];
      e.target.value = "";
      if (!f) return;
      await handleImportedStyFile(f, { folder: "Archivos .STY" });
      notifyUser(`Style "${f.name}" importado para conversión`);
      withScrollPreserved(() => renderCreatorTab());
    });
    document.querySelectorAll("[data-conv-mode]").forEach((btn) => {
      btn.addEventListener("click", () => withScrollPreserved(() => { selectedConverterMode = btn.dataset.convMode; renderCreatorTab(); }));
    });
    document.getElementById("btnApplyPsrSxConversion")?.addEventListener("click", async () => {
      if (!activeModeObj) return notifyUser("Selecciona primero una plantilla de conversión.");
      sty.channelPrograms = sanitizeStyleChannelPrograms({ ...(sty.channelPrograms || {}), ...activeModeObj.programs });
      await saveCurrentStyleToFolder(creatorStyleFolder, `Convertido (${activeModeObj.label})`);
      notifyUser(`Conversión "${activeModeObj.label}" aplicada y guardada.`);
      withScrollPreserved(() => renderCreatorTab());
    });
    document.getElementById("btnDownloadConvertedJson")?.addEventListener("click", () => downloadPersonalBackup());
  }

  function renderCreatorMidiSubTab(sec, totalBars) {
    const mappedNotes = getMappedNotesSafe(midiMappingChannel);
    const activeSlotObj = mappedNotes[midiMappingSlot] || mappedNotes[0];
    const assignedDisplay = activeSlotObj.assigned && typeof activeSlotObj.mappedNote === "number"
      ? `${activeSlotObj.mappedNote} (${noteToName(activeSlotObj.mappedNote)})`
      : "SIN ASIGNAR";

    const padsHtml = mappedNotes.map((item, idx) => {
      const isSelected = idx === midiMappingSlot;
      const isMapped = item.assigned && typeof item.mappedNote === "number";
      return `<button type="button" class="hw-btn small ${isSelected ? "led-amber active" : isMapped ? "led-blue active" : ""}" data-midi-slot="${idx}">${item.label} → ${isMapped ? noteToName(item.mappedNote) : "—"}</button>`;
    }).join("");

    el.tabContent.innerHTML = `
      <div class="tft-scroll-col">
        <div class="creator-top-bar">
          <div class="creator-top-title"><span class="led-indicator blue on"></span><strong>MIDI MAPPING • C2–C3</strong></div>
          <div class="creator-top-actions">
            <button type="button" class="hw-btn small ${creatorSubTab === "grid" ? "led-green active" : ""}" data-cr-sub="grid">GRID</button>
            <button type="button" class="hw-btn small led-blue active" data-cr-sub="midi">MIDI MAP</button>
            <button type="button" class="hw-btn small ${creatorSubTab === "converter" ? "led-amber active" : ""}" data-cr-sub="converter">CONVERTIR</button>
            <button type="button" id="btnCreatorExitTop" class="hw-btn small led-red active">SALIR</button>
          </div>
        </div>
        <div class="sx-tile" style="margin-bottom:6px;">
          <div class="sx-tile-header">
            <span><span class="led-indicator blue on"></span> CANAL MIDI</span>
            <div class="tft-inline-group">
              <button type="button" id="btnMidiZoomOut" class="hw-btn small">Z-</button>
              <span id="lblMidiZoom" style="font-size:10.5px;font-weight:800;color:#ffd166;">${Math.round(midiMappingZoom * 100)}%</span>
              <button type="button" id="btnMidiZoomIn" class="hw-btn small">Z+</button>
            </div>
          </div>
          <div class="tft-btn-row" style="flex-wrap:wrap;margin-bottom:6px;">
            ${[10, 9, 11, 12, 13, 14, 15, 16, 1, 2, 3, 4].map((ch) => `<button type="button" class="hw-btn small ${ch === midiMappingChannel ? "led-blue active" : ""}" data-midi-ch="${ch}">CH ${ch}</button>`).join("")}
          </div>
          <div class="midi-c2c3-pads">${padsHtml}</div>
        </div>
        <div class="sx-tile" style="margin-bottom:6px;">
          <div class="sx-tile-header"><span><span class="led-indicator amber on"></span> TECLA ${activeSlotObj.label} (MIDI ${activeSlotObj.note}) → <strong>${assignedDisplay}</strong></span></div>
          <div class="tft-btn-row" style="margin-bottom:6px;">
            <input type="number" id="midiTargetNoteInput" class="tft-select-sm" style="width:74px;" min="0" max="127" value="${activeSlotObj.assigned && typeof activeSlotObj.mappedNote === "number" ? activeSlotObj.mappedNote : activeSlotObj.note}" />
            <button type="button" id="btnApplyMidiTargetNote" class="hw-btn small led-green active">ASIGNAR NOTA</button>
            <button type="button" id="btnMidiLearnToggle" class="hw-btn small ${midiLearnActive ? "led-red active" : "led-amber"}"><span class="led-indicator red ${midiLearnActive ? "on" : ""}"></span>${midiLearnActive ? "ESCUCHANDO..." : "MIDI LEARN"}</button>
            <button type="button" id="btnClearMidiSlot" class="hw-btn small led-red">LIMPIAR</button>
          </div>
          <div class="tft-btn-row">
            <button type="button" id="btnTestMidiSlot" class="hw-btn small led-blue active">▶ PROBAR NOTA</button>
            <button type="button" id="btnSaveMidiMapping" class="hw-btn small led-green active">GUARDAR MAPEO</button>
          </div>
        </div>
      </div>
    `;

    applyMidiZoomToDom();
    document.getElementById("btnCreatorExitTop")?.addEventListener("click", () => switchTab("main"));
    document.querySelectorAll("[data-cr-sub]").forEach((btn) => {
      btn.addEventListener("click", () => withScrollPreserved(() => { creatorSubTab = btn.dataset.crSub; renderCreatorTab(); }));
    });
    document.getElementById("btnMidiZoomOut")?.addEventListener("click", () => withScrollPreserved(() => {
      midiMappingZoom = Math.max(0.75, Number((midiMappingZoom - 0.12).toFixed(2)));
      applyMidiZoomToDom();
    }));
    document.getElementById("btnMidiZoomIn")?.addEventListener("click", () => withScrollPreserved(() => {
      midiMappingZoom = Math.min(1.8, Number((midiMappingZoom + 0.12).toFixed(2)));
      applyMidiZoomToDom();
    }));
    document.querySelectorAll("[data-midi-ch]").forEach((btn) => {
      btn.addEventListener("click", () => withScrollPreserved(() => { midiMappingChannel = Number(btn.dataset.midiCh); midiMappingSlot = 0; renderCreatorTab(); }));
    });
    document.querySelectorAll("[data-midi-slot]").forEach((btn) => {
      btn.addEventListener("click", () => withScrollPreserved(() => {
        midiMappingSlot = Number(btn.dataset.midiSlot) || 0;
        const n = getMappedNotesSafe(midiMappingChannel)[midiMappingSlot]?.note ?? 36;
        playLeadOrLeftNote(n, 0.9, midiMappingChannel, "midipreview");
        renderCreatorTab();
      }));
    });
    document.getElementById("btnApplyMidiTargetNote")?.addEventListener("click", () => {
      const targetVal = Number(document.getElementById("midiTargetNoteInput")?.value);
      if (Number.isNaN(targetVal)) return;
      withScrollPreserved(() => {
        setMappedNoteSafe(midiMappingChannel, midiMappingSlot, targetVal);
        saveWorkDraft();
        notifyUser(`Asignado ${noteToName(targetVal)} (${targetVal}) en CH ${midiMappingChannel}`);
        renderCreatorTab();
      });
    });
    document.getElementById("btnMidiLearnToggle")?.addEventListener("click", () => {
      withScrollPreserved(() => {
        midiLearnActive = !midiLearnActive;
        notifyUser(midiLearnActive ? "Pulsa una tecla en tu teclado MIDI externo..." : "MIDI Learn desactivado.");
        renderCreatorTab();
      });
    });
    document.getElementById("btnClearMidiSlot")?.addEventListener("click", () => {
      withScrollPreserved(() => {
        clearSingleMappedNoteSafe(midiMappingChannel, midiMappingSlot);
        saveWorkDraft();
        notifyUser("Tecla MIDI limpiada");
        renderCreatorTab();
      });
    });
    document.getElementById("btnTestMidiSlot")?.addEventListener("click", () => {
      const slotItem = getMappedNotesSafe(midiMappingChannel)[midiMappingSlot];
      const testNote = slotItem?.assigned && typeof slotItem.mappedNote === "number" ? slotItem.mappedNote : slotItem?.note ?? 36;
      playLeadOrLeftNote(testNote, 0.95, midiMappingChannel, "miditest");
    });
    document.getElementById("btnSaveMidiMapping")?.addEventListener("click", async () => {
      await saveCurrentStyleToFolder(creatorStyleFolder, "Mapeo MIDI guardado");
      notifyUser(`Mapeo MIDI CH ${midiMappingChannel} guardado.`);
    });
  }

  function renderCreatorTab() {
    syncCreatorFullScreenLayout();
    const sec = sty.currentSection || "MAIN A";
    const totalBars = getEffectiveSectionBars(sec);
    if (creatorBarView >= totalBars) creatorBarView = 0;

    if (creatorSubTab === "converter") return renderCreatorConverterSubTab(sec, totalBars);
    if (creatorSubTab === "midi") return renderCreatorMidiSubTab(sec, totalBars);

    const isDrum = creatorChannel === 9 || creatorChannel === 10;
    const isCurrentBarTriplet = isBarTriplet(sec, creatorBarView);
    const subdivisions = isCurrentBarTriplet ? 12 : 16;
    const drumList = getDrumList();
    const chOct = creatorChannel >= 11 && creatorChannel <= 16 ? getCreatorChannelOctave(creatorChannel) : 0;

    const melodicKeys = [
      { note: 36, label: "C2" }, { note: 38, label: "D2" }, { note: 40, label: "E2" },
      { note: 41, label: "F2" }, { note: 43, label: "G2" }, { note: 45, label: "A2" },
      { note: 47, label: "B2" }, { note: 48, label: "C3" }, { note: 50, label: "D3" },
      { note: 52, label: "E3" }, { note: 53, label: "F3" }, { note: 55, label: "G3" },
      { note: 57, label: "A3" }, { note: 59, label: "B3" }, { note: 60, label: "C4" },
      { note: 62, label: "D4" }, { note: 64, label: "E4" }, { note: 65, label: "F4" },
      { note: 67, label: "G4" }, { note: 69, label: "A4" }, { note: 71, label: "B4" },
      { note: 72, label: "C5" }
    ];

    const rows = isDrum
      ? drumList.map((d) => ({ note: d.note, label: `${getDrumPieceWavEntry(d.note) ? "🎵 " : ""}${d.short}` }))
      : melodicKeys.map((k) => ({ note: k.note, label: `${k.label} (${k.note})` }));

    const headerCellsHtml = Array.from({ length: subdivisions }, (_, idx) => {
      const isBeat = isCurrentBarTriplet ? idx % 3 === 0 : idx % 4 === 0;
      return `<div class="seq-head-cell ${isBeat ? "is-beat-start" : ""}">${idx + 1}</div>`;
    }).join("");

    const bodyRowsHtml = rows.map((r) => {
      const cellsHtml = Array.from({ length: subdivisions }, (_, idx) => {
        const isBeat = isCurrentBarTriplet ? idx % 3 === 0 : idx % 4 === 0;
        if (isCurrentBarTriplet) {
          const active = getNotesAtTripletSubStep(sec, creatorChannel, creatorBarView, idx).includes(r.note);
          return `<div class="seq-cell ${isBeat ? "is-beat-start" : ""} ${active ? "has-note" : ""}" data-triplet-bar="${creatorBarView}" data-triplet-sub="${idx}" data-note="${r.note}"></div>`;
        }
        const absStep = creatorBarView * 16 + idx;
        ensureSectionPatternChannel(sec, creatorChannel);
        const active = Array.isArray(sty.patterns[sec][creatorChannel][absStep]) && sty.patterns[sec][creatorChannel][absStep].includes(r.note);
        return `<div class="seq-cell ${isBeat ? "is-beat-start" : ""} ${active ? "has-note" : ""}" data-bar="${creatorBarView}" data-step="${absStep}" data-step-in-bar="${idx}" data-note="${r.note}"></div>`;
      }).join("");
      return `<div class="seq-row"><div class="seq-row-label">${r.label}</div><div class="seq-row-cells">${cellsHtml}</div></div>`;
    }).join("");

    const barButtonsHtml = Array.from({ length: totalBars }, (_, bIdx) => {
      const tripTag = isBarTriplet(sec, bIdx) ? " 3T" : "";
      return `<button type="button" class="hw-btn small ${bIdx === creatorBarView ? "led-amber active" : ""}" data-cr-bar="${bIdx}">C${bIdx + 1}${tripTag}</button>`;
    }).join("");

    const sectionButtonsHtml = (Array.isArray(sty.sections) ? sty.sections : ["INTRO A", "MAIN A", "MAIN B", "FILL A", "BREAK", "ENDING A"])
      .map((s) => `<button type="button" class="hw-btn small ${s === sec ? "led-blue active" : ""}" data-cr-sec="${s}">${s}</button>`)
      .join("");

    const selectorHtml = isDrum
      ? `<select id="creatorDrumSelect" class="tft-select-sm" style="flex:1;">${drumList.map((d) => `<option value="${d.note}" ${Number(d.note) === Number(selectedSpdDrumNote) ? "selected" : ""}>${getDrumPieceWavEntry(d.note) ? "[WAV] " : ""}${d.short}</option>`).join("")}</select>`
      : `<select id="creatorVoiceSelect" class="tft-select-sm" style="flex:1;">${buildUnifiedChannelOptions(creatorChannel, sty.channelPrograms?.[creatorChannel] ?? 0)}</select>`;

    const octaveControlsHtml = !isDrum
      ? `
        <div class="tft-inline-group">
          <button type="button" id="btnCrOctMinus" class="hw-btn small" title="Bajar 1 octava">-</button>
          <span id="lblCrChannelOct" style="min-width:34px;text-align:center;font-size:10.5px;font-weight:900;color:#ffd166;">${chOct > 0 ? `+${chOct}` : chOct}</span>
          <button type="button" id="btnCrOctPlus" class="hw-btn small" title="Subir 1 octava">+</button>
        </div>
      `
      : "";

    el.tabContent.innerHTML = `
      <div class="tft-fixed-col">
        <div class="creator-top-bar">
          <div class="creator-top-title"><span class="led-indicator amber on"></span><strong>CREATOR</strong> • <span>${sec}</span></div>
          <div class="creator-top-actions">
            <button type="button" id="btnCreatorStartStop" class="hw-btn small ${isPlaying ? "led-red active" : "led-green active"}">${isPlaying ? "⏹ STOP" : "▶ START"}</button>
            <button type="button" id="btnCreatorRec" class="hw-btn small ${isRecording ? "led-red active" : ""}"><span class="led-indicator red ${isRecording ? "on" : ""}"></span>REC</button>
            <button type="button" id="btnCreatorZoomOut" class="hw-btn small">Z-</button>
            <span id="lblCreatorZoom" style="font-size:9.5px;font-weight:800;color:#ffd166;">100%</span>
            <button type="button" id="btnCreatorZoomIn" class="hw-btn small">Z+</button>
            <button type="button" class="hw-btn small" data-cr-sub="midi">MIDI</button>
            <button type="button" class="hw-btn small" data-cr-sub="converter">CONV</button>
            <button type="button" id="btnCreatorExitTop" class="hw-btn small led-red active">SALIR</button>
          </div>
        </div>
        <div class="creator-name-row">
          <span style="font-size:10px;font-weight:800;color:#9cb4d8;">STYLE</span>
          <input type="text" id="creatorStyleNameInput" class="tft-select-sm" value="${sty.styleName || "Nuevo Style"}" placeholder="Nombre del style" />
          <input type="text" id="creatorStyleFolderInput" class="tft-select-sm" value="${creatorStyleFolder}" placeholder="Carpeta" />
          <button type="button" id="btnSaveCreatedStyle" class="hw-btn small led-green active">GUARDAR</button>
        </div>
        <div class="tft-btn-row" style="margin-bottom:6px;flex-wrap:wrap;">${sectionButtonsHtml}</div>
        <div class="creator-ch-pills">
          ${CHANNEL_SHORT_BUTTONS.map((b) => `<button type="button" class="hw-btn small ${b.ch === creatorChannel ? "led-amber active" : ""}" data-cr-ch="${b.ch}">${b.label}</button>`).join("")}
        </div>
        <div class="tft-btn-row" style="margin-bottom:6px;gap:5px;">
          ${selectorHtml}
          ${octaveControlsHtml}
          <label class="file-chip">WAV<input type="file" id="creatorChWavInput" accept=".wav,audio/wav,audio/x-wav,audio/*" /></label>
        </div>
        ${buildCreatorDrumDockHTML()}
        ${buildCreatorChannelEditFxHTML(creatorChannel)}
        <div class="tft-btn-row" style="margin-bottom:6px;flex-wrap:wrap;">
          ${barButtonsHtml}
          <button type="button" id="btnCrAddBar" class="hw-btn small led-blue active" title="Agregar compás extra">1+</button>
          <button type="button" id="btnCrTripletToggle" class="hw-btn small ${isCurrentBarTriplet ? "led-amber active" : ""}">3-TPL</button>
          <button type="button" id="btnCrLoopBar" class="hw-btn small ${creatorLoopBar ? "led-green active" : ""}">LOOP C${creatorBarView + 1}</button>
          <button type="button" id="btnCrUndo" class="hw-btn small">UNDO</button>
          <button type="button" id="btnCrDelOne" class="hw-btn small ${creatorDeleteOneMode ? "led-red active" : ""}">DEL 1</button>
          <button type="button" id="btnCrCopyBar" class="hw-btn small">COPIAR</button>
          <button type="button" id="btnCrPasteBar" class="hw-btn small">PEGAR</button>
          <button type="button" id="btnCrClearBar" class="hw-btn small led-red">BORRAR C${creatorBarView + 1}</button>
        </div>
        <div class="creator-melodic-keys">
          ${rows.slice(0, 14).map((r) => `<button type="button" class="hw-btn small" data-cr-audition="${r.note}">${r.label}</button>`).join("")}
        </div>
        <div class="seq-grid-scroll" id="creatorGridScroll">
          <div class="seq-grid-header"><div class="seq-row-label">${isDrum ? "PERCUSIÓN" : "NOTA"}</div><div class="seq-row-cells">${headerCellsHtml}</div></div>
          <div class="seq-grid-body">${bodyRowsHtml}</div>
        </div>
      </div>
    `;

    applyCreatorZoomToDom();
    const gridEl = document.getElementById("creatorGridScroll");
    if (gridEl) bindPinchZoomToContainer(gridEl);

    document.getElementById("btnCreatorExitTop")?.addEventListener("click", () => switchTab("main"));
    document.querySelectorAll("[data-cr-sub]").forEach((btn) => {
      btn.addEventListener("click", () => withScrollPreserved(() => { creatorSubTab = btn.dataset.crSub; renderCreatorTab(); }));
    });
    document.getElementById("btnCreatorStartStop")?.addEventListener("click", () => (isPlaying ? stopPlayback() : startPlayback()));
    document.getElementById("btnCreatorRec")?.addEventListener("click", () => {
      withScrollPreserved(() => { isRecording = !isRecording; if (isRecording && !isPlaying) startPlayback(); renderCreatorTab(); });
    });

    const stepZoom = (delta) => withScrollPreserved(() => {
      creatorZoomX = Math.max(0.7, Math.min(2.4, Number((creatorZoomX + delta).toFixed(2))));
      creatorZoomY = Math.max(0.7, Math.min(2.4, Number((creatorZoomY + delta).toFixed(2))));
      applyCreatorZoomToDom();
    });
    document.getElementById("btnCreatorZoomOut")?.addEventListener("click", () => stepZoom(-0.15));
    document.getElementById("btnCreatorZoomIn")?.addEventListener("click", () => stepZoom(0.15));

    document.getElementById("creatorStyleNameInput")?.addEventListener("input", (e) => {
      sty.styleName = e.target.value;
      if (el.lcdStyleName) el.lcdStyleName.textContent = sty.styleName;
      saveWorkDraft();
      syncOtsBankUi();
    });
    document.getElementById("creatorStyleFolderInput")?.addEventListener("input", (e) => {
      creatorStyleFolder = e.target.value || "Mis Styles";
      saveWorkDraft();
    });
    document.getElementById("btnSaveCreatedStyle")?.addEventListener("click", async () => {
      const fName = (document.getElementById("creatorStyleFolderInput")?.value || creatorStyleFolder || "Mis Styles").trim();
      const rec = await saveCurrentStyleToFolder(fName, `Sección ${sec}`);
      notifyUser(`Style "${rec.name}" guardado en [${rec.folder}] con sonidos y MIDI.`);
      withScrollPreserved(() => renderCreatorTab());
    });

    document.querySelectorAll("[data-cr-sec]").forEach((btn) => {
      btn.addEventListener("click", () => withScrollPreserved(() => { setSection(btn.dataset.crSec, true); renderCreatorTab(); }));
    });
    document.querySelectorAll("[data-cr-ch]").forEach((btn) => {
      btn.addEventListener("click", () => withScrollPreserved(() => {
        creatorChannel = Number(btn.dataset.crCh);
        saveWorkDraft();
        buildFsb61Keyboard();
        renderCreatorTab();
      }));
    });

    document.getElementById("creatorDrumSelect")?.addEventListener("change", (e) => {
      withScrollPreserved(() => {
        selectedSpdDrumNote = Number(e.target.value) || 36;
        saveWorkDraft();
        play61KeyDrumNote(selectedSpdDrumNote, 0.95, currentStep, creatorChannel);
        renderCreatorTab();
      });
    });

    document.getElementById("creatorVoiceSelect")?.addEventListener("change", (e) => {
      withScrollPreserved(() => {
        applyChannelSoundSelection(creatorChannel, e.target.value, { updateStyleProgram: true });
        renderCreatorTab();
      });
    });

    document.getElementById("btnCrOctMinus")?.addEventListener("click", () => {
      withScrollPreserved(() => {
        stepChannelOctaveWithPreview(creatorChannel, -1);
        renderCreatorTab();
      });
    });
    document.getElementById("btnCrOctPlus")?.addEventListener("click", () => {
      withScrollPreserved(() => {
        stepChannelOctaveWithPreview(creatorChannel, 1);
        renderCreatorTab();
      });
    });

    document.getElementById("creatorChWavInput")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file) return;
      try {
        if (creatorChannel === 9 || creatorChannel === 10) await assignWavFileToDrumPiece(selectedSpdDrumNote, file);
        else await assignWavFileToMelodicChannel(creatorChannel, file);
        saveWorkDraft();
        notifyUser(`WAV "${file.name}" asignado a CH ${creatorChannel}`);
        withScrollPreserved(() => renderCreatorTab());
      } catch (err) {
        notifyUser("Error al cargar WAV: " + err.message);
      }
    });

    bindCreatorDrumDockEvents(() => renderCreatorTab());
    bindCreatorChannelEditFxEvents(() => renderCreatorTab());

    document.querySelectorAll("[data-cr-bar]").forEach((btn) => {
      btn.addEventListener("click", () => withScrollPreserved(() => { creatorBarView = Number(btn.dataset.crBar) || 0; renderCreatorTab(); }));
    });
    document.getElementById("btnCrAddBar")?.addEventListener("click", () => {
      withScrollPreserved(() => { addExtraBarToSection(sec); renderCreatorTab(); });
    });
    document.getElementById("btnCrTripletToggle")?.addEventListener("click", () => {
      withScrollPreserved(() => { pushCreatorUndoSnapshot(); toggleTripletModeForSection(sec); saveWorkDraft(); renderCreatorTab(); });
    });
    document.getElementById("btnCrLoopBar")?.addEventListener("click", () => {
      withScrollPreserved(() => { creatorLoopBar = !creatorLoopBar; renderCreatorTab(); });
    });
    document.getElementById("btnCrUndo")?.addEventListener("click", () => {
      withScrollPreserved(() => { if (applyCreatorUndo()) renderCreatorTab(); });
    });
    document.getElementById("btnCrDelOne")?.addEventListener("click", () => {
      withScrollPreserved(() => {
        if (creatorDeleteOneMode) creatorDeleteOneMode = false;
        else if (!deleteOneStepInCurrentBar(sec, creatorChannel, creatorBarView)) creatorDeleteOneMode = true;
        renderCreatorTab();
      });
    });
    document.getElementById("btnCrCopyBar")?.addEventListener("click", () => copyCurrentBar(sec, creatorChannel, creatorBarView));
    document.getElementById("btnCrPasteBar")?.addEventListener("click", () => withScrollPreserved(() => { pasteIntoCurrentBar(sec, creatorChannel, creatorBarView); renderCreatorTab(); }));
    document.getElementById("btnCrClearBar")?.addEventListener("click", () => withScrollPreserved(() => { clearCurrentBarCompletely(sec, creatorChannel, creatorBarView); renderCreatorTab(); }));

    document.querySelectorAll("[data-cr-audition]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const n = Number(btn.dataset.crAudition);
        if (creatorChannel === 9 || creatorChannel === 10) {
          selectedSpdDrumNote = n;
          play61KeyDrumNote(n, 0.95, currentStep, creatorChannel);
          withScrollPreserved(() => renderCreatorTab());
        } else {
          playStyleMelodicNote(n, 0.38, 0.92, sty.channelPrograms?.[creatorChannel] ?? 0, creatorChannel);
        }
      });
    });

    document.querySelectorAll(".seq-cell[data-triplet-sub]").forEach((cell) => {
      cell.addEventListener("click", (e) => {
        e.preventDefault(); e.stopPropagation();
        mutateTripletSubStep(cell, sec, creatorChannel, Number(cell.dataset.tripletBar), Number(cell.dataset.tripletSub), Number(cell.dataset.note));
      });
    });

    document.querySelectorAll(".seq-cell[data-step]").forEach((cell) => {
      cell.addEventListener("click", (e) => {
        e.preventDefault(); e.stopPropagation();
        toggleGridStepNoteInPlace(cell, sec, creatorChannel, Number(cell.dataset.step), Number(cell.dataset.note));
      });
    });
  }

  function renderUtilityTab() {
    const q = getQuantizeStateSafe();
    el.tabContent.innerHTML = `
      <div class="tft-scroll-col">
        <div class="sx-tile" style="margin-bottom:6px;">
          <div class="sx-tile-header"><span><span class="led-indicator ${q.enabled ? "green" : "amber"} ${q.enabled ? "on" : ""}"></span> QUANTIZE</span></div>
          <div class="tft-btn-row" style="margin-bottom:6px;">
            <button type="button" id="btnToggleQuantize" class="hw-btn small ${q.enabled ? "led-green active" : ""}">${q.enabled ? "QUANTIZE: ON" : "QUANTIZE: OFF"}</button>
            <select id="quantizeResSelect" class="tft-select-sm">
              <option value="1/4" ${q.resolution === "1/4" ? "selected" : ""}>1/4</option>
              <option value="1/8" ${q.resolution === "1/8" ? "selected" : ""}>1/8</option>
              <option value="1/16" ${q.resolution === "1/16" ? "selected" : ""}>1/16</option>
            </select>
          </div>
        </div>
        <div class="sx-tile">
          <div class="sx-tile-header"><span><span class="led-indicator blue on"></span> MASTER EQ &amp; TRANSPORTE</span></div>
          <div class="spd-controls-grid">
            <label class="spd-control-item"><span>LOW EQ</span><input type="range" id="eqLowSlider" min="-12" max="12" value="${state.eq.low}" /></label>
            <label class="spd-control-item"><span>HIGH EQ</span><input type="range" id="eqHighSlider" min="-12" max="12" value="${state.eq.high}" /></label>
          </div>
        </div>
      </div>
    `;
    document.getElementById("btnToggleQuantize")?.addEventListener("click", () => {
      if (typeof audio.setQuantizeConfig === "function") audio.setQuantizeConfig({ enabled: !q.enabled });
      withScrollPreserved(() => renderUtilityTab());
    });
    document.getElementById("quantizeResSelect")?.addEventListener("change", (e) => {
      if (typeof audio.setQuantizeConfig === "function") audio.setQuantizeConfig({ resolution: e.target.value });
    });
    ["eqLowSlider", "eqHighSlider"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", () => {
        state.eq.low = Number(document.getElementById("eqLowSlider")?.value ?? 0);
        state.eq.high = Number(document.getElementById("eqHighSlider")?.value ?? 0);
        if (typeof audio.setMasterEq === "function") audio.setMasterEq(state.eq.low, state.eq.mid, state.eq.high);
      });
    });
  }

  function renderFilesTab() {
    const personalStyles = getAllPersonalStyles();
    const editingPersonal = editingStyleId
      ? personalStyles.find((s) => s.id === editingStyleId) || null
      : null;

    const editBoxHtml = editingPersonal
      ? `
        <div class="sx-tile" style="margin-bottom:8px;border-color:#ff9f1c;">
          <div class="sx-tile-header">
            <span><span class="led-indicator amber on"></span> EDITAR STYLE PROPIO</span>
            <button type="button" id="btnFilesCancelEditStyle" class="hw-btn small">✕</button>
          </div>
          <div class="tft-btn-row" style="margin-bottom:6px;">
            <input type="text" id="filesEditStyleName" class="tft-select-sm" style="flex:1;" value="${editingPersonal.name}" placeholder="Nombre" />
            <input type="text" id="filesEditStyleFolder" class="tft-select-sm" style="width:110px;" value="${editingPersonal.folder}" placeholder="Carpeta" />
            <input type="number" id="filesEditStyleBpm" class="tft-select-sm" style="width:64px;" min="40" max="280" value="${editingPersonal.bpm}" />
          </div>
          <div class="tft-btn-row">
            <button type="button" id="btnFilesSaveStyleMeta" class="hw-btn small led-green active">GUARDAR</button>
          </div>
        </div>
      `
      : "";

    const personalStylesListHtml = personalStyles.length > 0
      ? `
        <div class="tft-style-list">
          ${personalStyles.map((st) => {
            const isActive = sty.activePresetId === st.id || sty.styleName === st.name;
            return `
              <div class="tft-style-card ${isActive ? "is-selected" : ""}">
                <div class="tft-style-meta">
                  <div class="tft-style-title">
                    <span class="led-indicator green ${isActive ? "on" : ""}"></span>
                    ${st.name}
                  </div>
                  <div class="tft-style-sub">[${st.folder}] • ${st.bpm} BPM</div>
                </div>
                <div class="tft-style-actions">
                  <button type="button" class="hw-btn small led-green active" data-files-load-style="${st.id}">CARGAR</button>
                  <button type="button" class="hw-btn small led-blue active" data-files-edit-style="${st.id}">EDITAR</button>
                  <button type="button" class="hw-btn small led-red" data-files-delete-style="${st.id}">BORRAR</button>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `
      : `<div class="tft-empty-msg">No hay styles propios guardados todavía.</div>`;

    el.tabContent.innerHTML = `
      <div class="tft-scroll-col">
        <div class="sx-tile" style="margin-bottom:8px;">
          <div class="sx-tile-header"><span><span class="led-indicator green on"></span> ARCHIVOS • SF2 / WAV / .STY / RESPALDO</span></div>
          <div class="tft-btn-row" style="margin-bottom:6px;flex-wrap:wrap;">
            <label class="file-chip">CARGAR .SF2<input type="file" id="filesSf2Input" accept=".sf2,application/octet-stream,*/*" /></label>
            <label class="file-chip">CARGAR .WAV<input type="file" id="filesWavInput" accept=".wav,audio/wav,audio/x-wav,audio/*" /></label>
            <label class="file-chip">CARGAR .STY<input type="file" id="filesStyInput" accept=".sty,.mid,.midi,audio/midi,*/*" /></label>
          </div>
          <div class="tft-btn-row" style="flex-wrap:wrap;">
            <button type="button" id="btnFilesDownloadBackup" class="hw-btn small led-blue active">DESCARGAR RESPALDO JSON</button>
            <label class="file-chip">RESTAURAR RESPALDO<input type="file" id="filesRestoreBackupInput" accept=".json,application/json,*/*" /></label>
          </div>
        </div>

        <div class="sx-tile" style="margin-bottom:8px;">
          <div class="sx-tile-header">
            <span><span class="led-indicator amber on"></span> STYLES PROPIOS (${personalStyles.length})</span>
          </div>
          ${editBoxHtml}
          ${personalStylesListHtml}
        </div>

        <div class="sx-tile">
          <div class="sx-tile-header"><span><span class="led-indicator blue on"></span> ESTADO DE MEMORIA Y BANCOS</span></div>
          <div class="tft-sound-meta">Banco activo: <strong>${getActiveBank()?.id} • ${getActiveBank()?.name}</strong></div>
          <div class="tft-sound-meta">WAVs canal: <strong>${(audio.channelWavSamples || []).length}</strong> • WAVs batería: <strong>${getAllAssignedDrumWavs().length}</strong> • Styles propios: <strong>${personalStyles.length}</strong></div>
        </div>
      </div>
    `;

    document.getElementById("filesSf2Input")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file) return;
      try {
        unlockAudioContextSync();
        if (typeof audio.loadSf2File === "function") await audio.loadSf2File(file);
        saveWorkDraft();
        syncOtsBankUi();
        notifyUser(`SoundFont "${file.name}" cargado`);
        withScrollPreserved(() => renderFilesTab());
      } catch (err) {
        notifyUser("Error al cargar SF2: " + err.message);
      }
    });

    document.getElementById("filesWavInput")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file) return;
      try {
        await assignWavFileToMelodicChannel(creatorChannel >= 11 ? creatorChannel : 13, file);
        saveWorkDraft();
        notifyUser(`WAV "${file.name}" cargado`);
        withScrollPreserved(() => renderFilesTab());
      } catch (err) {
        notifyUser("Error al cargar WAV: " + err.message);
      }
    });

    document.getElementById("filesStyInput")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file) return;
      try {
        await handleImportedStyFile(file);
        notifyUser(`Style "${file.name}" cargado`);
        withScrollPreserved(() => renderFilesTab());
      } catch (err) {
        notifyUser("Error al cargar .STY: " + err.message);
      }
    });

    document.querySelectorAll("[data-files-load-style]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        await applyLibraryStyle(btn.dataset.filesLoadStyle, sty.currentSection || "MAIN A");
        notifyUser(`Style cargado: ${sty.styleName}`);
        withScrollPreserved(() => renderFilesTab());
      });
    });

    document.querySelectorAll("[data-files-edit-style]").forEach((btn) => {
      btn.addEventListener("click", () => {
        withScrollPreserved(() => {
          editingStyleId = btn.dataset.filesEditStyle;
          renderFilesTab();
        });
      });
    });

    document.getElementById("btnFilesCancelEditStyle")?.addEventListener("click", () => {
      withScrollPreserved(() => {
        editingStyleId = null;
        renderFilesTab();
      });
    });

    document.getElementById("btnFilesSaveStyleMeta")?.addEventListener("click", () => {
      withScrollPreserved(() => {
        if (!editingStyleId) return;
        editCreatedStyleMeta(editingStyleId, {
          name: document.getElementById("filesEditStyleName")?.value,
          folder: document.getElementById("filesEditStyleFolder")?.value,
          bpm: document.getElementById("filesEditStyleBpm")?.value
        });
        editingStyleId = null;
        notifyUser("Style propio actualizado");
        renderFilesTab();
      });
    });

    document.querySelectorAll("[data-files-delete-style]").forEach((btn) => {
      btn.addEventListener("click", () => {
        withScrollPreserved(() => {
          const styleId = btn.dataset.filesDeleteStyle;
          if (deleteCreatedStyle(styleId)) {
            notifyUser("Style propio borrado");
            renderFilesTab();
          }
        });
      });
    });

    document.getElementById("btnFilesDownloadBackup")?.addEventListener("click", () => downloadPersonalBackup());
    document.getElementById("filesRestoreBackupInput")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file) return;
      try {
        await restorePersonalBackupFromFile(file);
      } catch (err) {
        notifyUser("Error al restaurar respaldo: " + err.message);
      }
    });
  }

  function renderTab() {
    el.tabContent = document.getElementById("tabContent") || el.tabContent;
    if (!el.tabContent) return;
    syncCreatorFullScreenLayout();
    const map = {
      main: renderMainTab,
      mixer: renderMixerTab,
      sounds: renderSoundsTab,
      styles: renderStylesTab,
      creator: renderCreatorTab,
      utility: renderUtilityTab,
      files: renderFilesTab
    };
    (map[activeTab] || renderMainTab)();
  }

  function switchTab(tabName) {
    withScrollPreserved(() => {
      activeTab = tabName;
      document.querySelectorAll(".tft-tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === tabName));
      buildFsb61Keyboard();
      renderTab();
    });
  }

  function setPartActive(partKey, forceVal = null) {
    if (!state.parts[partKey]) return;
    state.parts[partKey].on = forceVal !== null ? Boolean(forceVal) : !state.parts[partKey].on;
  }

  // ==================== TECLADO FSB-61 Y MIDI ====================
  function buildFsb61Keyboard() {
    if (!el.keyboard) return;
    const drumMode = isDrumKeyboardActive();
    const drumList = getDrumList();
    const drumByNote = new Map(drumList.map((d) => [Number(d.note), d.short]));
    const drumNotesArr = drumList.map((d) => Number(d.note));

    el.keyboard.innerHTML = "";
    for (let note = 36; note <= 96; note++) {
      const semitone = note % 12;
      const isBlack = BLACK_SEMITONES.has(semitone);
      const keyEl = document.createElement("div");
      keyEl.className = isBlack ? "key-black" : "key-white";
      keyEl.dataset.note = String(note);

      let labelText = `${PITCH_NAMES[semitone]}${Math.floor(note / 12) - 1}`;
      if (drumMode) {
        const mappedDrumNote = drumByNote.has(note) ? note : drumNotesArr[note % drumNotesArr.length] ?? 36;
        const shortName = drumByNote.get(mappedDrumNote) || `Drum ${mappedDrumNote}`;
        const wavName = getDrumPieceWavEntry(mappedDrumNote)?.name;
        labelText = wavName ? `🎵 ${wavName.slice(0, 8)}` : `${shortName.split(" (")[0]}`;
      }

      const lbl = document.createElement("span");
      lbl.className = "key-label";
      lbl.textContent = labelText;
      keyEl.appendChild(lbl);

      const pressKey = (e) => {
        e.preventDefault();
        unlockAudioContextSync();
        keyEl.classList.add("active");
        const voiceId = `fsb61:${note}`;
        if (drumMode) {
          const drumNote = drumByNote.has(note) ? note : drumNotesArr[note % drumNotesArr.length] ?? 36;
          selectedSpdDrumNote = drumNote;
          play61KeyDrumNote(drumNote, 0.94, currentStep, creatorChannel);
          recordNoteIntoCreator(drumNote);
          if (activeTab === "creator" && creatorSubTab === "grid") withScrollPreserved(() => renderCreatorTab());
        } else {
          playLeadOrLeftNote(note, 0.88, null, voiceId);
          recordNoteIntoCreator(note);
        }
      };

      const releaseKey = () => {
        keyEl.classList.remove("active");
        if (!drumMode) releaseLeadOrLeftNote(note, null, `fsb61:${note}`);
      };

      keyEl.addEventListener("pointerdown", pressKey);
      keyEl.addEventListener("pointerup", releaseKey);
      keyEl.addEventListener("pointerleave", releaseKey);
      keyEl.addEventListener("pointercancel", releaseKey);
      el.keyboard.appendChild(keyEl);
    }
  }

  function connectMidi() {
    if (!navigator.requestMIDIAccess) {
      if (el.midiStatus) el.midiStatus.textContent = "MIDI: No disponible";
      return;
    }
    navigator.requestMIDIAccess().then((midi) => {
      const updateStatus = () => {
        const inputs = Array.from(midi.inputs.values());
        if (el.midiStatus) el.midiStatus.textContent = inputs.length > 0 ? `MIDI: ${inputs[0].name || "Conectado"}` : "MIDI: Sin entrada";
        inputs.forEach((inp) => {
          inp.onmidimessage = (msg) => {
            const [status, data1, data2] = msg.data || [];
            const cmd = status & 0xf0;
            const ch = (status & 0x0f) + 1;

            if (cmd === 0x90 && data2 > 0) {
              if (midiLearnActive) {
                setMappedNoteSafe(midiMappingChannel, midiMappingSlot, data1);
                midiLearnActive = false;
                saveWorkDraft();
                notifyUser(`MIDI Learn: ${noteToName(data1)} (${data1}) asignado`);
                if (activeTab === "creator" && creatorSubTab === "midi") withScrollPreserved(() => renderCreatorTab());
                return;
              }
              playLeadOrLeftNote(data1, data2 / 127, ch, `midi:${ch}:${data1}`);
              recordNoteIntoCreator(data1);
            } else if (cmd === 0x80 || (cmd === 0x90 && data2 === 0)) {
              releaseLeadOrLeftNote(data1, ch, `midi:${ch}:${data1}`);
            } else if (cmd === 0xe0) {
              state.pitchBendSemis = (((((data2 || 64) << 7) | (data1 || 0)) - 8192) / 8192) * 2;
            }
          };
        });
      };
      updateStatus();
      midi.onstatechange = updateStatus;
    }).catch(() => {
      if (el.midiStatus) el.midiStatus.textContent = "MIDI: Bloqueado";
    });
  }

  // ==================== EVENTOS GLOBALES ====================
  el.btnStartStop?.addEventListener("click", () => (isPlaying ? stopPlayback() : startPlayback()));
  el.btnTapTempo?.addEventListener("click", handleTapTempo);
  el.inputTempo?.addEventListener("change", (e) => setGlobalTempoBpm(e.target.value));
  el.masterVolume?.addEventListener("input", (e) => {
    const v = Number(e.target.value) / 100;
    audio.masterVolume = v;
    if (audio.masterGain) audio.masterGain.gain.value = v;
  });

  document.querySelectorAll(".tft-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });
  document.querySelectorAll(".style-sec").forEach((btn) => {
    btn.addEventListener("click", () => { unlockAudioContextSync(); setSection(btn.dataset.section); });
  });
  document.querySelectorAll(".chord-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      unlockAudioContextSync();
      setChord(btn.dataset.chord);
      if (state.syncStart && !isPlaying && state.acmp) startPlayback();
    });
  });
  document.querySelectorAll(".ots-btn, [data-ots]").forEach((btn) => {
    btn.addEventListener("click", () => {
      unlockAudioContextSync();
      const idx = Number(btn.dataset.ots);
      if (!Number.isNaN(idx)) applyOts(idx);
    });
  });

  document.getElementById("btnAcmp")?.addEventListener("click", (e) => { state.acmp = !state.acmp; e.currentTarget.classList.toggle("active", state.acmp); });
  document.getElementById("btnAutoFill")?.addEventListener("click", (e) => { state.autoFill = !state.autoFill; e.currentTarget.classList.toggle("active", state.autoFill); });
  document.getElementById("btnSyncStart")?.addEventListener("click", (e) => { state.syncStart = !state.syncStart; e.currentTarget.classList.toggle("active", state.syncStart); });
  document.getElementById("btnSyncStop")?.addEventListener("click", (e) => { state.syncStop = !state.syncStop; e.currentTarget.classList.toggle("active", state.syncStop); });
  document.getElementById("btnLeftHold")?.addEventListener("click", (e) => { state.leftHold = !state.leftHold; e.currentTarget.classList.toggle("active", state.leftHold); });
  document.getElementById("btnHarmony")?.addEventListener("click", (e) => { state.harmony = !state.harmony; e.currentTarget.classList.toggle("active", state.harmony); });

  document.getElementById("btnTransposeDown")?.addEventListener("click", () => {
    state.transpose = Math.max(-12, state.transpose - 1);
    if (el.transposeVal) el.transposeVal.textContent = String(state.transpose);
  });
  document.getElementById("btnTransposeUp")?.addEventListener("click", () => {
    state.transpose = Math.min(12, state.transpose + 1);
    if (el.transposeVal) el.transposeVal.textContent = String(state.transpose);
  });

  window.addEventListener("beforeunload", () => { saveWorkDraft(); });

  // ==================== INICIALIZACIÓN ====================
  removeMultiPadDomSections();
  syncActiveDrumKitFromEngine();
  buildFsb61Keyboard();
  syncOtsBankUi();
  renderTab();
  connectMidi();
  restoreWorkDraft();
})();
