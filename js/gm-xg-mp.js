const GM_XG_MAP = {
  0: { name: "Acoustic Grand Piano", family: "Piano", short: "Grand Pno" },
  1: { name: "Bright Acoustic Piano", family: "Piano", short: "Bright Pno" },
  2: { name: "Electric Grand Piano", family: "Piano", short: "El.Grand" },
  3: { name: "Honky-tonk Piano", family: "Piano", short: "HonkyTonk" },
  4: { name: "Electric Piano 1", family: "Piano", short: "E.Piano 1" },
  5: { name: "Electric Piano 2", family: "Piano", short: "E.Piano 2" },
  6: { name: "Harpsichord", family: "Piano", short: "Harpsi" },
  7: { name: "Clavinet", family: "Piano", short: "Clavinet" },

  8: { name: "Celesta", family: "Chromatic Perc", short: "Celesta" },
  9: { name: "Glockenspiel", family: "Chromatic Perc", short: "Glocken" },
  10: { name: "Music Box", family: "Chromatic Perc", short: "MusicBox" },
  11: { name: "Vibraphone", family: "Chromatic Perc", short: "Vibraphone" },
  12: { name: "Marimba", family: "Chromatic Perc", short: "Marimba" },
  13: { name: "Xylophone", family: "Chromatic Perc", short: "Xylophone" },
  14: { name: "Tubular Bells", family: "Chromatic Perc", short: "Tubular" },
  15: { name: "Dulcimer", family: "Chromatic Perc", short: "Dulcimer" },

  16: { name: "Drawbar Organ", family: "Organ", short: "DrawOrgan" },
  17: { name: "Percussive Organ", family: "Organ", short: "PercOrgan" },
  18: { name: "Rock Organ", family: "Organ", short: "RockOrgan" },
  19: { name: "Church Organ", family: "Organ", short: "ChurchOrg" },
  20: { name: "Reed Organ", family: "Organ", short: "ReedOrgan" },
  21: { name: "Accordion", family: "Accordion", short: "Accordion" },
  22: { name: "Harmonica", family: "Accordion", short: "Harmonica" },
  23: { name: "Tango Accordion", family: "Accordion", short: "TangoAcd" },

  24: { name: "Acoustic Guitar (nylon)", family: "Guitar", short: "NylonGtr" },
  25: { name: "Acoustic Guitar (steel)", family: "Guitar", short: "SteelGtr" },
  26: { name: "Electric Guitar (jazz)", family: "Guitar", short: "JazzGtr" },
  27: { name: "Electric Guitar (clean)", family: "Guitar", short: "CleanGtr" },
  28: { name: "Electric Guitar (muted)", family: "Guitar", short: "MuteGtr" },
  29: { name: "Overdriven Guitar", family: "Guitar", short: "OD Guitar" },
  30: { name: "Distortion Guitar", family: "Guitar", short: "DistGtr" },
  31: { name: "Guitar Harmonics", family: "Guitar", short: "GtrHarm" },

  32: { name: "Acoustic Bass", family: "Bass", short: "Ac.Bass" },
  33: { name: "Electric Bass (finger)", family: "Bass", short: "FingerBs" },
  34: { name: "Electric Bass (pick)", family: "Bass", short: "PickBass" },
  35: { name: "Fretless Bass", family: "Bass", short: "Fretless" },
  36: { name: "Slap Bass 1", family: "Bass", short: "SlapBs 1" },
  37: { name: "Slap Bass 2", family: "Bass", short: "SlapBs 2" },
  38: { name: "Synth Bass 1", family: "Bass", short: "SynthBs1" },
  39: { name: "Synth Bass 2", family: "Bass", short: "SynthBs2" },

  40: { name: "Violin", family: "Strings", short: "Violin" },
  41: { name: "Viola", family: "Strings", short: "Viola" },
  42: { name: "Cello", family: "Strings", short: "Cello" },
  43: { name: "Contrabass", family: "Strings", short: "Contrabass" },
  44: { name: "Tremolo Strings", family: "Strings", short: "TremStr" },
  45: { name: "Pizzicato Strings", family: "Strings", short: "PizzStr" },
  46: { name: "Orchestral Harp", family: "Strings", short: "Harp" },
  47: { name: "Timpani", family: "Strings", short: "Timpani" },

  48: { name: "String Ensemble 1", family: "Ensemble", short: "Strings 1" },
  49: { name: "String Ensemble 2", family: "Ensemble", short: "Strings 2" },
  50: { name: "Synth Strings 1", family: "Ensemble", short: "SynStr 1" },
  51: { name: "Synth Strings 2", family: "Ensemble", short: "SynStr 2" },
  52: { name: "Choir Aahs", family: "Ensemble", short: "ChoirAahs" },
  53: { name: "Voice Oohs", family: "Ensemble", short: "VoiceOohs" },
  54: { name: "Synth Voice", family: "Ensemble", short: "SynVoice" },
  55: { name: "Orchestra Hit", family: "Ensemble", short: "OrchHit" },

  56: { name: "Trumpet", family: "Brass", short: "Trumpet" },
  57: { name: "Trombone", family: "Brass", short: "Trombone" },
  58: { name: "Tuba", family: "Brass", short: "Tuba" },
  59: { name: "Muted Trumpet", family: "Brass", short: "MuteTrp" },
  60: { name: "French Horn", family: "Brass", short: "Fr.Horn" },
  61: { name: "Brass Section", family: "Brass", short: "BrassSec" },
  62: { name: "Synth Brass 1", family: "Brass", short: "SynBrass1" },
  63: { name: "Synth Brass 2", family: "Brass", short: "SynBrass2" },

  64: { name: "Soprano Sax", family: "Reed", short: "Sop.Sax" },
  65: { name: "Alto Sax", family: "Reed", short: "AltoSax" },
  66: { name: "Tenor Sax", family: "Reed", short: "TenorSax" },
  67: { name: "Baritone Sax", family: "Reed", short: "BariSax" },
  68: { name: "Oboe", family: "Reed", short: "Oboe" },
  69: { name: "English Horn", family: "Reed", short: "Eng.Horn" },
  70: { name: "Bassoon", family: "Reed", short: "Bassoon" },
  71: { name: "Clarinet", family: "Reed", short: "Clarinet" },

  72: { name: "Piccolo", family: "Pipe", short: "Piccolo" },
  73: { name: "Flute", family: "Pipe", short: "Flute" },
  74: { name: "Recorder", family: "Pipe", short: "Recorder" },
  75: { name: "Pan Flute", family: "Pipe", short: "PanFlute" },
  76: { name: "Blown Bottle", family: "Pipe", short: "Bottle" },
  77: { name: "Shakuhachi", family: "Pipe", short: "Shakuhachi" },
  78: { name: "Whistle", family: "Pipe", short: "Whistle" },
  79: { name: "Ocarina", family: "Pipe", short: "Ocarina" },

  80: { name: "Lead 1 (square)", family: "Synth Lead", short: "SqrLead" },
  81: { name: "Lead 2 (sawtooth)", family: "Synth Lead", short: "SawLead" },
  82: { name: "Lead 3 (calliope)", family: "Synth Lead", short: "Calliope" },
  83: { name: "Lead 4 (chiff)", family: "Synth Lead", short: "ChiffLead" },
  84: { name: "Lead 5 (charang)", family: "Synth Lead", short: "Charang" },
  85: { name: "Lead 6 (voice)", family: "Synth Lead", short: "VoiceLead" },
  86: { name: "Lead 7 (fifths)", family: "Synth Lead", short: "FifthsLd" },
  87: { name: "Lead 8 (bass + lead)", family: "Synth Lead", short: "BassLead" },

  88: { name: "Pad 1 (new age)", family: "Synth Pad", short: "NewAgePad" },
  89: { name: "Pad 2 (warm)", family: "Synth Pad", short: "WarmPad" },
  90: { name: "Pad 3 (polysynth)", family: "Synth Pad", short: "PolyPad" },
  91: { name: "Pad 4 (choir)", family: "Synth Pad", short: "ChoirPad" },
  92: { name: "Pad 5 (bowed)", family: "Synth Pad", short: "BowedPad" },
  93: { name: "Pad 6 (metallic)", family: "Synth Pad", short: "MetalPad" },
  94: { name: "Pad 7 (halo)", family: "Synth Pad", short: "HaloPad" },
  95: { name: "Pad 8 (sweep)", family: "Synth Pad", short: "SweepPad" },

  96: { name: "FX 1 (rain)", family: "Synth FX", short: "RainFX" },
  97: { name: "FX 2 (soundtrack)", family: "Synth FX", short: "Soundtrk" },
  98: { name: "FX 3 (crystal)", family: "Synth FX", short: "Crystal" },
  99: { name: "FX 4 (atmosphere)", family: "Synth FX", short: "Atmosph" },
  100: { name: "FX 5 (brightness)", family: "Synth FX", short: "BrightFX" },
  101: { name: "FX 6 (goblins)", family: "Synth FX", short: "Goblins" },
  102: { name: "FX 7 (echoes)", family: "Synth FX", short: "Echoes" },
  103: { name: "FX 8 (sci-fi)", family: "Synth FX", short: "SciFi" },

  104: { name: "Sitar", family: "Ethnic", short: "Sitar" },
  105: { name: "Banjo", family: "Ethnic", short: "Banjo" },
  106: { name: "Shamisen", family: "Ethnic", short: "Shamisen" },
  107: { name: "Koto", family: "Ethnic", short: "Koto" },
  108: { name: "Kalimba", family: "Ethnic", short: "Kalimba" },
  109: { name: "Bag pipe", family: "Ethnic", short: "Bagpipe" },
  110: { name: "Fiddle", family: "Ethnic", short: "Fiddle" },
  111: { name: "Shanai", family: "Ethnic", short: "Shanai" },

  112: { name: "Tinkle Bell", family: "Percussive", short: "TinkleBl" },
  113: { name: "Agogo", family: "Percussive", short: "Agogo" },
  114: { name: "Steel Drums", family: "Percussive", short: "SteelDrm" },
  115: { name: "Woodblock", family: "Percussive", short: "Woodblk" },
  116: { name: "Taiko Drum", family: "Percussive", short: "Taiko" },
  117: { name: "Melodic Tom", family: "Percussive", short: "MelodTom" },
  118: { name: "Synth Drum", family: "Percussive", short: "SynthDrm" },
  119: { name: "Reverse Cymbal", family: "Percussive", short: "RevCym" },

  120: { name: "Guitar Fret Noise", family: "Sound FX", short: "FretNoise" },
  121: { name: "Breath Noise", family: "Sound FX", short: "Breath" },
  122: { name: "Seashore", family: "Sound FX", short: "Seashore" },
  123: { name: "Bird Tweet", family: "Sound FX", short: "BirdTweet" },
  124: { name: "Telephone Ring", family: "Sound FX", short: "Telephone" },
  125: { name: "Helicopter", family: "Sound FX", short: "Helicptr" },
  126: { name: "Applause", family: "Sound FX", short: "Applause" },
  127: { name: "Gunshot", family: "Sound FX", short: "Gunshot" }
};

// Catálogo de kits Yamaha (MSB / LSB / PC) según las tablas Drum Kit List (C1..C6 = 61 teclas)
const YAMAHA_DRUM_KITS_BY_BANK = {
  "127/0/1": { id: "std1", name: "Standard Kit 1", mode: "standard" },
  "127/0/2": { id: "std2", name: "Standard Kit 2", mode: "standard" },
  "127/0/8": { id: "power", name: "Power Kit", mode: "power" },
  "127/0/9": { id: "room", name: "Room Kit", mode: "room" },
  "127/0/17": { id: "rock", name: "Rock Kit", mode: "rock" },
  "127/0/25": { id: "electronic", name: "Electronic Kit", mode: "electronic" },
  "127/0/26": { id: "analog", name: "Analog Kit", mode: "analog" },
  "127/0/33": { id: "jazz", name: "Jazz Kit", mode: "jazz" },
  "127/0/40": { id: "brush", name: "Brush Kit", mode: "brush" },
  "127/0/49": { id: "symphony", name: "Symphony Kit", mode: "symphony" },
  "127/0/113": { id: "dance", name: "Dance Kit", mode: "dance" },
  "126/0/1": { id: "sfx1", name: "SFX Kit 1", mode: "sfx" },
  "126/0/2": { id: "sfx2", name: "SFX Kit 2", mode: "sfx" },
  "126/0/37": { id: "arabic", name: "Arabic Kit", mode: "ethnic" },
  "126/0/40": { id: "indian1", name: "Indian Kit 1", mode: "ethnic" },
  "126/0/41": { id: "cuban", name: "Cuban Kit", mode: "latin" },
  "126/0/55": { id: "indo1", name: "StdKit 1 + Indonesian Perc. 1", mode: "ethnic" },
  "126/0/56": { id: "indo2", name: "StdKit 1 + Indonesian Perc. 2", mode: "ethnic" },
  "126/0/57": { id: "indo3", name: "StdKit 1 + Indonesian Perc. 3", mode: "ethnic" },
  "126/0/113": { id: "soundfx", name: "Sound Effect Kit", mode: "sfx" },
  "126/0/115": { id: "indian2", name: "Indian Kit 2", mode: "ethnic" },
  "126/0/126": { id: "chinese", name: "StdKit 1 + Chinese Perc.", mode: "ethnic" }
};

// Base de 61 teclas (blancas y negras) desde C1 (nota teclado 36) hasta C6 (nota teclado 96)
const YAMAHA_61_KEY_BASE_MAP = {
  36: { midiNote: 36, label: "Seq Click H", group: "click" },      // C1 (Blanca)
  37: { midiNote: 37, label: "Brush Tap", group: "snare" },       // C#1 (Negra)
  38: { midiNote: 38, label: "Brush Swirl", group: "snare" },     // D1 (Blanca)
  39: { midiNote: 39, label: "Brush Slap", group: "snare" },      // D#1 (Negra)
  40: { midiNote: 40, label: "Brush Tap Swirl", group: "snare" }, // E1 (Blanca)
  41: { midiNote: 41, label: "Snare Roll", group: "snare" },      // F1 (Blanca)
  42: { midiNote: 42, label: "Castanet", group: "perc" },         // F#1 (Negra)
  43: { midiNote: 43, label: "Snare Soft", group: "snare" },      // G1 (Blanca)
  44: { midiNote: 44, label: "Sticks", group: "rim" },            // G#1 (Negra)
  45: { midiNote: 45, label: "Bass Drum Soft", group: "kick" },   // A1 (Blanca)
  46: { midiNote: 46, label: "Open Rim Shot", group: "rim" },     // A#1 (Negra)
  47: { midiNote: 47, label: "Bass Drum Hard", group: "kick" },   // B1 (Blanca)

  48: { midiNote: 36, label: "Bass Drum", group: "kick" },        // C2 (Blanca)
  49: { midiNote: 37, label: "Side Stick", group: "rim" },         // C#2 (Negra)
  50: { midiNote: 38, label: "Snare", group: "snare" },           // D2 (Blanca)
  51: { midiNote: 39, label: "Hand Clap", group: "clap" },        // D#2 (Negra)
  52: { midiNote: 40, label: "Snare Tight", group: "snare" },     // E2 (Blanca)
  53: { midiNote: 41, label: "Floor Tom L", group: "tom" },       // F2 (Blanca)
  54: { midiNote: 42, label: "Hi-Hat Closed", group: "hhc" },     // F#2 (Negra)
  55: { midiNote: 43, label: "Floor Tom H", group: "tom" },       // G2 (Blanca)
  56: { midiNote: 44, label: "Hi-Hat Pedal", group: "hhc" },      // G#2 (Negra)
  57: { midiNote: 45, label: "Low Tom", group: "tom" },           // A2 (Blanca)
  58: { midiNote: 46, label: "Hi-Hat Open", group: "hho" },      // A#2 (Negra)
  59: { midiNote: 47, label: "Mid Tom L", group: "tom" },         // B2 (Blanca)

  60: { midiNote: 48, label: "Mid Tom H", group: "tom" },         // C3 (Blanca)
  61: { midiNote: 49, label: "Crash Cymbal 1", group: "cym" },    // C#3 (Negra)
  62: { midiNote: 50, label: "High Tom", group: "tom" },          // D3 (Blanca)
  63: { midiNote: 51, label: "Ride Cymbal 1", group: "cym" },     // D#3 (Negra)
  64: { midiNote: 52, label: "Chinese Cymbal", group: "cym" },    // E3 (Blanca)
  65: { midiNote: 53, label: "Ride Cymbal Cup", group: "cym" },   // F3 (Blanca)
  66: { midiNote: 54, label: "Tambourine", group: "perc" },       // F#3 (Negra)
  67: { midiNote: 55, label: "Splash Cymbal", group: "cym" },     // G3 (Blanca)
  68: { midiNote: 56, label: "Cowbell", group: "perc" },          // G#3 (Negra)
  69: { midiNote: 57, label: "Crash Cymbal 2", group: "cym" },    // A3 (Blanca)
  70: { midiNote: 58, label: "Vibraslap", group: "perc" },        // A#3 (Negra)
  71: { midiNote: 59, label: "Ride Cymbal 2", group: "cym" },     // B3 (Blanca)

  72: { midiNote: 60, label: "Bongo H", group: "perc" },           // C4 (Blanca)
  73: { midiNote: 61, label: "Bongo L", group: "perc" },           // C#4 (Negra)
  74: { midiNote: 62, label: "Conga H Mute", group: "perc" },      // D4 (Blanca)
  75: { midiNote: 63, label: "Conga H Open", group: "perc" },      // D#4 (Negra)
  76: { midiNote: 64, label: "Conga L", group: "perc" },           // E4 (Blanca)
  77: { midiNote: 65, label: "Timbale H", group: "perc" },         // F4 (Blanca)
  78: { midiNote: 66, label: "Timbale L", group: "perc" },         // F#4 (Negra)
  79: { midiNote: 67, label: "Agogo H", group: "perc" },           // G4 (Blanca)
  80: { midiNote: 68, label: "Agogo L", group: "perc" },           // G#4 (Negra)
  81: { midiNote: 69, label: "Cabasa", group: "perc" },            // A4 (Blanca)
  82: { midiNote: 70, label: "Maracas", group: "perc" },           // A#4 (Negra)
  83: { midiNote: 71, label: "Samba Whistle H", group: "perc" },   // B4 (Blanca)

  84: { midiNote: 72, label: "Samba Whistle L", group: "perc" },   // C5 (Blanca)
  85: { midiNote: 73, label: "Guiro Short", group: "perc" },       // C#5 (Negra)
  86: { midiNote: 74, label: "Guiro Long", group: "perc" },        // D5 (Blanca)
  87: { midiNote: 75, label: "Claves", group: "perc" },            // D#5 (Negra)
  88: { midiNote: 76, label: "Wood Block H", group: "perc" },      // E5 (Blanca)
  89: { midiNote: 77, label: "Wood Block L", group: "perc" },      // F5 (Blanca)
  90: { midiNote: 78, label: "Cuica Mute", group: "perc" },        // F#5 (Negra)
  91: { midiNote: 79, label: "Cuica Open", group: "perc" },        // G5 (Blanca)
  92: { midiNote: 80, label: "Triangle Mute", group: "perc" },     // G#5 (Negra)
  93: { midiNote: 81, label: "Triangle Open", group: "perc" },     // A5 (Blanca)
  94: { midiNote: 82, label: "Shaker", group: "perc" },            // A#5 (Negra)
  95: { midiNote: 83, label: "Jingle Bells", group: "perc" },      // B5 (Blanca)

  96: { midiNote: 84, label: "Bell Tree", group: "cym" }           // C6 (Blanca)
};

function formatYamahaKeyName(keyNote) {
  const names = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  const semitone = ((keyNote % 12) + 12) % 12;
  const octave = Math.floor(keyNote / 12) - 2;
  return `${names[semitone]}${octave}`;
}

function resolveYamahaDrumKit(bank = {}) {
  const msb = Number(bank.msb ?? 127);
  const lsb = Number(bank.lsb ?? 0);
  const prog = Number(bank.program ?? 1);
  const key = `${msb}/${lsb}/${prog}`;
  if (YAMAHA_DRUM_KITS_BY_BANK[key]) {
    return YAMAHA_DRUM_KITS_BY_BANK[key];
  }
  if (msb === 126) {
    return { id: "sfx_custom", name: `SFX/Ethnic Kit (${msb}/${lsb}/${prog})`, mode: "sfx" };
  }
  return { id: "std_custom", name: `Drum Kit (${msb}/${lsb}/${prog})`, mode: "standard" };
}

// Genera exactamente las 61 teclas (blancas y negras) desde startKeyNote (por defecto 36 = C1 hasta 96 = C6)
function get61KeyDrumTable(startKeyNote = 36, bank = { msb: 127, lsb: 0, program: 1 }) {
  const kit = resolveYamahaDrumKit(bank);
  const rows = [];
  for (let i = 0; i < 61; i++) {
    const keyNote = startKeyNote + i;
    const semitone = ((keyNote % 12) + 12) % 12;
    const isBlackKey = [1, 3, 6, 8, 10].includes(semitone);
    const baseEntry = YAMAHA_61_KEY_BASE_MAP[keyNote] || {
      midiNote: Math.max(24, Math.min(96, keyNote)),
      label: `Perc ${keyNote}`,
      group: "perc"
    };

    rows.push({
      index: i,
      keyNote,
      keyName: formatYamahaKeyName(keyNote),
      isBlackKey,
      midiNote: baseEntry.midiNote,
      label: baseEntry.label,
      group: baseEntry.group,
      kitId: kit.id,
      kitName: kit.name,
      kitMode: kit.mode
    });
  }
  return rows;
}

// Librería vacía al iniciar para que el usuario cargue sus propios .STY
const DEFAULT_STYLE_LIBRARY = [];

// Kits de batería / percusión listos para asignar en la librería
const SAMPLE_DRUM_KITS = [
  {
    id: "kit_cumbia_pro",
    name: "Cumbia / Tropical Pro Kit",
    category: "Drum Kit",
    bpm: 98,
    description: "Bombo tropical, tarola seca, güiro, congas, cencerro y timbal."
  },
  {
    id: "kit_reggaeton_urbano",
    name: "Urbano / Reggaetón Dembow Kit",
    category: "Drum Kit",
    bpm: 95,
    description: "Kick punchy, snare/clap seco, hi-hat rápido y sub-perc."
  },
  {
    id: "kit_rock_pop",
    name: "Rock / Pop Studio Kit",
    category: "Drum Kit",
    bpm: 120,
    description: "Bombo acústico, caja con cuerpo, hi-hat abierto/cerrado y crash."
  }
];

// Frases / Loops melódicos y rítmicos listos para probar o asignar
const SAMPLE_PHRASE_LOOPS = [
  {
    id: "loop_acordeon_cumbia",
    name: "Frase Acordeón Cumbia (Am - G - F - E)",
    category: "Phrase / Loop",
    bpm: 96,
    chords: ["Am", "G", "F", "E"],
    description: "Motivo de acordeón/teclado con respuesta rítmica para cumbia."
  },
  {
    id: "loop_guitarra_clean",
    name: "Arpegio Guitarra Clean (C - Am - F - G)",
    category: "Phrase / Loop",
    bpm: 105,
    chords: ["C", "Am", "F", "G"],
    description: "Patrón armónico limpio para acompañamiento o base de canción."
  },
  {
    id: "loop_brass_montuno",
    name: "Golpe Brass / Montuno (Dm7 - G7 - Cmaj7)",
    category: "Phrase / Loop",
    bpm: 112,
    chords: ["Dm7", "G7", "Cmaj7"],
    description: "Frase corta de vientos/teclado para entradas, cortes y remates."
  }
];

function getInstrumentInfo(program) {
  const p = Math.max(0, Math.min(127, Number(program) || 0));
  return GM_XG_MAP[p] || { name: `Program ${p}`, family: "General", short: `PGM ${p}` };
}

window.GM_XG_MAP = GM_XG_MAP;
window.YAMAHA_DRUM_KITS_BY_BANK = YAMAHA_DRUM_KITS_BY_BANK;
window.YAMAHA_61_KEY_BASE_MAP = YAMAHA_61_KEY_BASE_MAP;
window.resolveYamahaDrumKit = resolveYamahaDrumKit;
window.get61KeyDrumTable = get61KeyDrumTable;
window.DEFAULT_STYLE_LIBRARY = DEFAULT_STYLE_LIBRARY;
window.SAMPLE_DRUM_KITS = SAMPLE_DRUM_KITS;
window.SAMPLE_PHRASE_LOOPS = SAMPLE_PHRASE_LOOPS;
window.getInstrumentInfo = getInstrumentInfo;
