(function () {
  const GM_128 = [
    "Acoustic Grand Piano", "Bright Acoustic Piano", "Electric Grand Piano", "Honky-tonk Piano",
    "Electric Piano 1 (Rhodes)", "Electric Piano 2 (DX)", "Harpsichord", "Clavi",
    "Celesta", "Glockenspiel", "Music Box", "Vibraphone", "Marimba", "Xylophone", "Tubular Bells", "Dulcimer",
    "Drawbar Organ", "Percussive Organ", "Rock Organ", "Church Organ", "Reed Organ", "Accordion", "Harmonica", "Tango Accordion",
    "Acoustic Guitar (Nylon)", "Acoustic Guitar (Steel)", "Electric Guitar (Jazz)", "Electric Guitar (Clean)",
    "Electric Guitar (Muted)", "Overdriven Guitar", "Distortion Guitar", "Guitar Harmonics",
    "Acoustic Bass", "Finger Electric Bass", "Picked Electric Bass", "Fretless Bass",
    "Slap Bass 1", "Slap Bass 2", "Synth Bass 1", "Synth Bass 2",
    "Violin", "Viola", "Cello", "Contrabass", "Tremolo Strings", "Pizzicato Strings", "Orchestral Harp", "Timpani",
    "String Ensemble 1", "String Ensemble 2", "Synth Strings 1", "Synth Strings 2",
    "Choir Aahs", "Voice Oohs", "Synth Choir", "Orchestra Hit",
    "Trumpet", "Trombone", "Tuba", "Muted Trumpet", "French Horn", "Brass Section", "Synth Brass 1", "Synth Brass 2",
    "Soprano Sax", "Alto Sax", "Tenor Sax", "Baritone Sax", "Oboe", "English Horn", "Bassoon", "Clarinet",
    "Piccolo", "Flute", "Recorder", "Pan Flute", "Blown Bottle", "Shakuhachi", "Whistle", "Ocarina",
    "Lead 1 (Square)", "Lead 2 (Sawtooth)", "Lead 3 (Calliope)", "Lead 4 (Chiff)",
    "Lead 5 (Charang)", "Lead 6 (Voice)", "Lead 7 (Fifths)", "Lead 8 (Bass + Lead)",
    "Pad 1 (New Age)", "Pad 2 (Warm)", "Pad 3 (Polysynth)", "Pad 4 (Choir)",
    "Pad 5 (Bowed)", "Pad 6 (Metallic)", "Pad 7 (Halo)", "Pad 8 (Sweep)",
    "FX 1 (Rain)", "FX 2 (Soundtrack)", "FX 3 (Crystal)", "FX 4 (Atmosphere)",
    "FX 5 (Brightness)", "FX 6 (Goblins)", "FX 7 (Echoes)", "FX 8 (Sci-Fi)",
    "Sitar", "Banjo", "Shamisen", "Koto", "Kalimba", "Bagpipe", "Fiddle", "Shanai",
    "Tinkle Bell", "Agogo", "Steel Drums", "Woodblock", "Taiko Drum", "Melodic Tom", "Synth Drum", "Reverse Cymbal",
    "Guitar Fret Noise", "Breath Noise", "Seashore", "Bird Tweet", "Telephone Ring", "Helicopter", "Applause", "Gunshot"
  ];

  const GM_XG_FOLDERS = [
    { id: "gm_piano", label: "Piano (GM/XG)", range: [0, 7] },
    { id: "gm_chrom", label: "Chromatic (GM/XG)", range: [8, 15] },
    { id: "gm_organ", label: "Organ / Acord (GM/XG)", range: [16, 23] },
    { id: "gm_guitar", label: "Guitar (GM/XG)", range: [24, 31] },
    { id: "gm_bass", label: "Bass (GM/XG)", range: [32, 39] },
    { id: "gm_strings", label: "Strings (GM/XG)", range: [40, 47] },
    { id: "gm_ensemble", label: "Ensemble (GM/XG)", range: [48, 55] },
    { id: "gm_brass", label: "Brass (GM/XG)", range: [56, 63] },
    { id: "gm_reed", label: "Sax / Reed (GM/XG)", range: [64, 71] },
    { id: "gm_pipe", label: "Flute / Pipe (GM/XG)", range: [72, 79] },
    { id: "gm_lead", label: "Synth Lead (GM/XG)", range: [80, 87] },
    { id: "gm_pad", label: "Synth Pad (GM/XG)", range: [88, 95] },
    { id: "gm_fx", label: "Synth FX (GM/XG)", range: [96, 103] },
    { id: "gm_ethnic", label: "Ethnic (GM/XG)", range: [104, 111] },
    { id: "gm_perc", label: "Percussive (GM/XG)", range: [112, 119] },
    { id: "gm_sfx", label: "Sound FX (GM/XG)", range: [120, 127] }
  ];

  const ROLAND_D50_ITEMS = [
    { code: "D50-A11", name: "Fantasia (LA Bell + Pad)", section: "D-50 LA Classics", program: 88, note: 60 },
    { code: "D50-A12", name: "Digital Native Dance", section: "D-50 LA Classics", program: 114, note: 60 },
    { code: "D50-A13", name: "Staccato Heaven", section: "D-50 Pluck / Brass", program: 62, note: 60 },
    { code: "D50-A14", name: "Living Calliope", section: "D-50 Lead / Synth", program: 82, note: 60 },
    { code: "D50-A15", name: "Pizzagogo", section: "D-50 Pluck / Synth", program: 45, note: 60 },
    { code: "D50-A16", name: "Soundtrack Pad", section: "D-50 LA Pads", program: 97, note: 60 },
    { code: "D50-A17", name: "Glass Voices / Choir", section: "D-50 LA Pads", program: 54, note: 60 },
    { code: "D50-A18", name: "Bowed Glass Pad", section: "D-50 LA Pads", program: 92, note: 60 },
    { code: "D50-B11", name: "D-50 Bright Piano", section: "D-50 Keys / EP", program: 1, note: 60 },
    { code: "D50-B12", name: "LA Rhodes / Electric Piano", section: "D-50 Keys / EP", program: 4, note: 60 },
    { code: "D50-B13", name: "DX / LA Metallic EP", section: "D-50 Keys / EP", program: 5, note: 60 },
    { code: "D50-B14", name: "D-50 Clavi Attack", section: "D-50 Keys / EP", program: 7, note: 60 },
    { code: "D50-B15", name: "D-50 Pipe / Organ", section: "D-50 Organ", program: 19, note: 60 },
    { code: "D50-B16", name: "LA Synth Bass", section: "D-50 Bass", program: 38, note: 36 },
    { code: "D50-B17", name: "LA Fretless / Finger Bass", section: "D-50 Bass", program: 35, note: 36 },
    { code: "D50-B18", name: "D-50 Warm Strings", section: "D-50 Strings / Brass", program: 49, note: 60 },
    { code: "D50-C11", name: "D-50 Brass Section", section: "D-50 Strings / Brass", program: 61, note: 60 },
    { code: "D50-C12", name: "Crystal Echoes FX", section: "D-50 FX / Bell", program: 98, note: 60 }
  ];

  const ROLAND_XP10_ITEMS = [
    { code: "XP-001", name: "64Voice Piano", section: "XP-10 Piano", program: 0, note: 60 },
    { code: "XP-002", name: "Bright XP Piano", section: "XP-10 Piano", program: 1, note: 60 },
    { code: "XP-003", name: "Honky-Tonk Bar Piano", section: "XP-10 Piano", program: 3, note: 60 },
    { code: "XP-004", name: "Stage EP / Rhodes", section: "XP-10 E.Piano", program: 4, note: 60 },
    { code: "XP-005", name: "FM Crystal EP", section: "XP-10 E.Piano", program: 5, note: 60 },
    { code: "XP-006", name: "XP Jazz Organ", section: "XP-10 Organ", program: 16, note: 60 },
    { code: "XP-007", name: "Rock Rotary Organ", section: "XP-10 Organ", program: 18, note: 60 },
    { code: "XP-008", name: "Norteño Accordion", section: "XP-10 Organ", program: 21, note: 60 },
    { code: "XP-009", name: "Tango / Cumbia Bandoneón", section: "XP-10 Organ", program: 23, note: 60 },
    { code: "XP-010", name: "Clean Strat / Cumbia", section: "XP-10 Guitar", program: 27, note: 60 },
    { code: "XP-011", name: "Funk Mute Guitar", section: "XP-10 Guitar", program: 28, note: 60 },
    { code: "XP-012", name: "Overdrive Lead Gtr", section: "XP-10 Guitar", program: 29, note: 60 },
    { code: "XP-013", name: "XP Finger Bass", section: "XP-10 Bass", program: 33, note: 36 },
    { code: "XP-014", name: "Picked Bass XP", section: "XP-10 Bass", program: 34, note: 36 },
    { code: "XP-015", name: "Slap Bass XP", section: "XP-10 Bass", program: 36, note: 36 },
    { code: "XP-016", name: "JV Synth Bass", section: "XP-10 Bass", program: 38, note: 36 },
    { code: "XP-017", name: "Warm Strings XP", section: "XP-10 Strings", program: 48, note: 60 },
    { code: "XP-018", name: "Pizzicato Orch Strings", section: "XP-10 Strings", program: 45, note: 60 },
    { code: "XP-019", name: "XP Brass Section", section: "XP-10 Brass", program: 61, note: 60 },
    { code: "XP-020", name: "JV Synth Brass", section: "XP-10 Brass", program: 62, note: 60 },
    { code: "XP-021", name: "Muted Horn / Trompeta", section: "XP-10 Brass", program: 59, note: 60 },
    { code: "XP-022", name: "D-50 Fantasia Pad", section: "XP-10 Pad/Lead", program: 88, note: 60 },
    { code: "XP-023", name: "Warm Pad XP", section: "XP-10 Pad/Lead", program: 89, note: 60 },
    { code: "XP-024", name: "XP Sawtooth Lead", section: "XP-10 Pad/Lead", program: 81, note: 60 },
    { code: "XP-025", name: "Square Lead Cumbia", section: "XP-10 Pad/Lead", program: 80, note: 60 },
    { code: "XP-026", name: "XP Rhythm / Perc Kit", section: "XP-10 Drums", program: 10, isDrum: true, note: 36 }
  ];

  const KORG_N364_ITEMS = [
    { code: "N364-01", name: "AI2 Grand Piano", section: "N364 Piano", program: 0, note: 60 },
    { code: "N364-02", name: "Bright AI2 Piano", section: "N364 Piano", program: 1, note: 60 },
    { code: "N364-03", name: "Classic Tine EP", section: "N364 E.Piano", program: 4, note: 60 },
    { code: "N364-04", name: "DWGS Clavi Funk", section: "N364 E.Piano", program: 7, note: 60 },
    { code: "N364-05", name: "N364 Drawbar Organ", section: "N364 Organ", program: 17, note: 60 },
    { code: "N364-06", name: "Bandoneon / Acordeón", section: "N364 Organ", program: 23, note: 60 },
    { code: "N364-07", name: "AI2 Nylon Guitar", section: "N364 Guitar", program: 24, note: 60 },
    { code: "N364-08", name: "AI2 Steel Guitar", section: "N364 Guitar", program: 25, note: 60 },
    { code: "N364-09", name: "Chorus Clean Guitar", section: "N364 Guitar", program: 27, note: 60 },
    { code: "N364-10", name: "N364 Finger Bass", section: "N364 Bass", program: 33, note: 36 },
    { code: "N364-11", name: "Fretless Bass AI2", section: "N364 Bass", program: 35, note: 36 },
    { code: "N364-12", name: "AI2 Synth Bass", section: "N364 Bass", program: 39, note: 36 },
    { code: "N364-13", name: "Lush AI2 Strings", section: "N364 Strings", program: 49, note: 60 },
    { code: "N364-14", name: "Choir Aahs AI2", section: "N364 Strings", program: 52, note: 60 },
    { code: "N364-15", name: "N364 Brass Hit", section: "N364 Brass", program: 61, note: 60 },
    { code: "N364-16", name: "Tenor Sax AI2", section: "N364 Brass", program: 66, note: 60 },
    { code: "N364-17", name: "Alto Sax AI2", section: "N364 Brass", program: 65, note: 60 },
    { code: "N364-18", name: "N364 Analog Lead", section: "N364 Synth", program: 80, note: 60 },
    { code: "N364-19", name: "AI2 Sweep Pad", section: "N364 Synth", program: 95, note: 60 },
    { code: "N364-20", name: "N364 Drum / Perc Kit", section: "N364 Drums", program: 10, isDrum: true, note: 38 }
  ];

  const PSR_SX_ITEMS = [
    { code: "SX-001", name: "CFX Concert Grand", section: "SX Live! Piano", program: 0, note: 60 },
    { code: "SX-002", name: "Sweet! Rhodes EP", section: "SX Sweet! E.Piano", program: 4, note: 60 },
    { code: "SX-003", name: "Cool! Accordion", section: "SX Cool! Folk", program: 21, note: 60 },
    { code: "SX-004", name: "Live! Nylon Guitar", section: "SX Live! Guitar", program: 24, note: 60 },
    { code: "SX-005", name: "Sweet! Clean Guitar", section: "SX Sweet! Guitar", program: 27, note: 60 },
    { code: "SX-006", name: "Live! Finger Bass", section: "SX Live! Bass", program: 33, note: 36 },
    { code: "SX-007", name: "Slap Bass Live!", section: "SX Live! Bass", program: 36, note: 36 },
    { code: "SX-008", name: "Symphonic Strings", section: "SX Strings", program: 48, note: 60 },
    { code: "SX-009", name: "Big Band Brass", section: "SX Brass", program: 61, note: 60 },
    { code: "SX-010", name: "Sweet! Flute", section: "SX Woodwind", program: 73, note: 60 },
    { code: "SX-011", name: "Fifths Synth Lead", section: "SX Synth", program: 87, note: 60 },
    { code: "SX-012", name: "Halo Atmosphere Pad", section: "SX Pad", program: 94, note: 60 }
  ];

  const LATIN_BAND_ITEMS = [
    { code: "LAT-01", name: "Cumbia Norteña Acordeón", section: "Cumbia / Norteño", program: 21, note: 60 },
    { code: "LAT-02", name: "Cumbia Rebajada / Sonidera", section: "Cumbia / Sonidera", program: 23, note: 60 },
    { code: "LAT-03", name: "Guitarra Requinto Bachata", section: "Bachata / Bolero", program: 24, note: 60 },
    { code: "LAT-04", name: "Guitarra Acústica Ritmo", section: "Bachata / Balada", program: 25, note: 60 },
    { code: "LAT-05", name: "Guitarra Limpia Chicha/Cumbia", section: "Cumbia / Chicha", program: 27, note: 60 },
    { code: "LAT-06", name: "Bajo Eléctrico Tumbao", section: "Salsa / Cumbia Bass", program: 33, note: 36 },
    { code: "LAT-07", name: "Bajo Slap Tropical", section: "Merengue / Tropical", program: 36, note: 36 },
    { code: "LAT-08", name: "Sección Metales Banda/Salsa", section: "Brass / Metales", program: 61, note: 60 },
    { code: "LAT-09", name: "Trompeta Brillante Mariachi/Banda", section: "Brass / Metales", program: 56, note: 60 },
    { code: "LAT-10", name: "Saxofón Tenor Tropical", section: "Sax / Vientos", program: 66, note: 60 },
    { code: "LAT-11", name: "Marimba Tropical", section: "Percusión Melódica", program: 12, note: 60 },
    { code: "LAT-12", name: "Steel Drums Caribe", section: "Percusión Melódica", program: 114, note: 60 }
  ];

  const DRUM_KITS_LIST = [
    { code: "DRUM-01", name: "Standard Kit (GM/XG)", note: 36 },
    { code: "DRUM-02", name: "Cumbia Güiro & Timbal", note: 73 },
    { code: "DRUM-03", name: "SPD-20 Toms & Rimshot", note: 50 },
    { code: "DRUM-04", name: "Congas & Cowbell Mex", note: 63 },
    { code: "DRUM-05", name: "Kick & Sub Punch (36)", note: 36 },
    { code: "DRUM-06", name: "Snare & Side Stick (38/37)", note: 38 },
    { code: "DRUM-07", name: "Hi-Hat Open / Pedal (46/44)", note: 46 },
    { code: "DRUM-08", name: "Crash & Ride Cymbals (49/51)", note: 49 },
    { code: "DRUM-09", name: "Bongos & Claves (60/75)", note: 60 },
    { code: "DRUM-10", name: "Güiro Largo & Agogo (74/67)", note: 74 }
  ];

  function resolveGmName(prog) {
    const mapEntry = window.GM_XG_MAP && window.GM_XG_MAP[prog];
    if (typeof mapEntry === "string" && mapEntry.trim()) return mapEntry.trim();
    if (mapEntry && typeof mapEntry === "object" && typeof mapEntry.name === "string" && mapEntry.name.trim()) {
      return mapEntry.name.trim();
    }
    return GM_128[prog] || `Voice ${prog + 1}`;
  }

  function getSoundFolders() {
    return [
      { id: "roland_d50", label: "Roland D-50", group: "Hardware Banks" },
      { id: "roland_xp10", label: "Roland XP-10", group: "Hardware Banks" },
      { id: "korg_n364", label: "Korg N364", group: "Hardware Banks" },
      { id: "psr_sx", label: "Yamaha PSR-SX", group: "Hardware Banks" },
      { id: "latin_band", label: "Latino / Cumbia / Banda", group: "Hardware Banks" },
      { id: "drum_kits", label: "Batería / Perc Kits", group: "Drums" },
      { id: "gm_xg", label: "All GM / XG (128)", group: "GM / XG" },
      ...GM_XG_FOLDERS.map((f) => ({ ...f, group: "GM / XG" }))
    ];
  }

  function mapPresetItems(items, prefix, defaultSubLabel, defaultProgram, isDrum) {
    return items.map((item, i) => ({
      id: `${prefix}_${i}`,
      code: item.code,
      name: item.name,
      subLabel: item.section || defaultSubLabel,
      program: item.program ?? defaultProgram,
      isDrum: Boolean(item.isDrum ?? isDrum),
      previewNote: item.note ?? 60
    }));
  }

  function getSoundsInFolder(folderId, query = "") {
    const q = (query || "").trim().toLowerCase();
    let list = [];

    if (folderId === "roland_d50") {
      list = mapPresetItems(ROLAND_D50_ITEMS, "d50", "D-50 LA Bank", 88, false);
    } else if (folderId === "roland_xp10") {
      list = mapPresetItems(ROLAND_XP10_ITEMS, "xp10", "XP-10 Bank", 0, false);
    } else if (folderId === "korg_n364") {
      list = mapPresetItems(KORG_N364_ITEMS, "n364", "N364 Bank", 0, false);
    } else if (folderId === "psr_sx") {
      list = mapPresetItems(PSR_SX_ITEMS, "sx", "PSR-SX Bank", 0, false);
    } else if (folderId === "latin_band") {
      list = mapPresetItems(LATIN_BAND_ITEMS, "lat", "Latin / Band", 21, false);
    } else if (folderId === "drum_kits") {
      list = mapPresetItems(DRUM_KITS_LIST, "drum", "GM/XG Percussion", 10, true);
    } else if (folderId === "gm_xg") {
      for (let prog = 0; prog < 128; prog++) {
        list.push({
          id: `gm_${prog}`,
          code: `GM ${String(prog + 1).padStart(3, "0")}`,
          name: resolveGmName(prog),
          subLabel: "GM / XG Full Bank",
          program: prog,
          isDrum: false,
          previewNote: prog >= 32 && prog <= 39 ? 36 : 60
        });
      }
    } else {
      const folder = GM_XG_FOLDERS.find((f) => f.id === folderId) || GM_XG_FOLDERS[0];
      const [start, end] = folder.range;
      for (let prog = start; prog <= end; prog++) {
        list.push({
          id: `gm_${prog}`,
          code: `GM ${String(prog + 1).padStart(3, "0")}`,
          name: resolveGmName(prog),
          subLabel: `${folder.label} (XG)`,
          program: prog,
          isDrum: false,
          previewNote: prog >= 32 && prog <= 39 ? 36 : 60
        });
      }
    }

    if (!q) return list;
    return list.filter(
      (x) =>
        x.name.toLowerCase().includes(q) ||
        x.code.toLowerCase().includes(q) ||
        x.subLabel.toLowerCase().includes(q)
    );
  }

  window.SoundLibrary = {
    GM_128,
    GM_XG_FOLDERS,
    ROLAND_D50_ITEMS,
    ROLAND_XP10_ITEMS,
    KORG_N364_ITEMS,
    PSR_SX_ITEMS,
    LATIN_BAND_ITEMS,
    DRUM_KITS_LIST,
    getSoundFolders,
    getSoundsInFolder
  };
})();
