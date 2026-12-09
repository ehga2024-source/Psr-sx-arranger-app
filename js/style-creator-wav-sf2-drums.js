(function () {
  const PIECE_TO_NOTE = {
    "kick 1": 36,
    "kick": 36,
    "bombo": 36,
    "kick 2": 35,
    "side stick": 37,
    "rim": 37,
    "snare": 38,
    "caja": 38,
    "snare tight": 40,
    "snare 2": 40,
    "hh closed": 42,
    "closed hh": 42,
    "hi-hat closed": 42,
    "pedal hh": 44,
    "hh pedal": 44,
    "hh open": 46,
    "open hh": 46,
    "hi-hat open": 46,
    "tom low": 45,
    "tom mid": 47,
    "tom hi": 50,
    "crash 1": 49,
    "crash": 49,
    "ride 1": 51,
    "ride": 51,
    "tom floor": 41
  };

  let scanTimer = null;
  let isScanning = false;
  let currentBarMode = null; // "drum" | "channel" | null
  let currentBarChannel = 11;
  let currentBarDrumNote = 36;
  let currentBarDrumLabel = "Kick 1";

  function getEngine() {
    if (window.audioEngine) return window.audioEngine;
    if (typeof AudioEngine === "function") {
      window.audioEngine = new AudioEngine();
      return window.audioEngine;
    }
    return null;
  }

  function ensureSupport(engine) {
    if (!engine) return;
    if (!engine.drumWavMap) engine.drumWavMap = {};
    if (!engine.drumWavNames) engine.drumWavNames = {};
    if (!engine.channelSampleMap) engine.channelSampleMap = {};
    if (!engine.channelWavSamples) engine.channelWavSamples = [];
    if (!engine.sf2Banks) engine.sf2Banks = [];
    if (!engine.channelEditConfigs) engine.channelEditConfigs = {};

    if (typeof engine.loadDrumWavFile !== "function") {
      engine.loadDrumWavFile = async function (midiNote, file) {
        engine.ensureContext?.();
        const note = Number(midiNote) || 36;
        const arrBuf = await file.arrayBuffer();
        const cleanName = String(file.name || `WAV ${note}`).replace(/\.[^/.]+$/, "");
        let audioBuffer = null;
        if (engine.ctx) {
          audioBuffer = await engine.ctx.decodeAudioData(arrBuf.slice(0));
        }
        engine.drumWavMap[note] = audioBuffer;
        engine.drumWavNames[note] = cleanName;
        if (typeof engine.persistDrumWavBuffer === "function") {
          await engine.persistDrumWavBuffer(note, cleanName, arrBuf, file.type || "audio/wav");
        }
        return { note, name: cleanName, buffer: audioBuffer };
      };
    }

    if (typeof engine.playDrum !== "function") {
      engine.playDrum = function (midiNote, velocity = 105) {
        engine.ensureContext?.();
        const note = Number(midiNote) || 36;
        const buf = engine.drumWavMap?.[note];
        if (buf && engine.ctx) {
          const src = engine.ctx.createBufferSource();
          src.buffer = buf;
          const gain = engine.ctx.createGain();
          gain.gain.value = Math.max(0.05, Math.min(1.2, (Number(velocity) || 105) / 110));
          src.connect(gain);
          gain.connect(engine.drumGain || engine.masterGain || engine.ctx.destination);
          src.start();
          return true;
        }
        if (engine.ctx) {
          const osc = engine.ctx.createOscillator();
          const gain = engine.ctx.createGain();
          osc.type = note === 38 || note === 40 ? "triangle" : "sine";
          osc.frequency.setValueAtTime(
            note === 36 || note === 35 ? 140 : note === 38 || note === 40 ? 210 : 420,
            engine.ctx.currentTime
          );
          osc.frequency.exponentialRampToValueAtTime(45, engine.ctx.currentTime + 0.16);
          gain.gain.setValueAtTime(0.42, engine.ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, engine.ctx.currentTime + 0.18);
          osc.connect(gain);
          gain.connect(engine.drumGain || engine.masterGain || engine.ctx.destination);
          osc.start();
          osc.stop(engine.ctx.currentTime + 0.2);
        }
        return false;
      };
    }

    if (typeof engine.loadChannelWavFile !== "function") {
      engine.loadChannelWavFile = async function (channel, file, rootKey = 60) {
        engine.ensureContext?.();
        const ch = Math.max(1, Math.min(16, Number(channel) || 11));
        const arrBuf = await file.arrayBuffer();
        const cleanName = String(file.name || `Sample CH${ch}`).replace(/\.[^/.]+$/, "");
        let audioBuffer = null;
        if (engine.ctx) {
          audioBuffer = await engine.ctx.decodeAudioData(arrBuf.slice(0));
        }
        const wavId = `wav_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
        const entry = {
          id: wavId,
          name: cleanName,
          fileName: file.name,
          mimeType: file.type || "audio/wav",
          buffer: audioBuffer,
          rootKey: Number(rootKey) || 60
        };
        engine.channelWavSamples = [entry, ...engine.channelWavSamples.filter((w) => w.name !== cleanName)];
        const assignment = {
          type: "wav",
          wavId,
          name: cleanName,
          rootKey: entry.rootKey,
          label: `[WAV] ${cleanName}`
        };
        engine.channelSampleMap[ch] = assignment;
        if (typeof engine.persistChannelWavEntry === "function") {
          await engine.persistChannelWavEntry(entry, arrBuf, entry.mimeType);
        }
        engine.persistEngineState?.();
        return { ...entry, assignment };
      };
    }

    if (typeof engine.assignChannelSample !== "function") {
      engine.assignChannelSample = function (channel, assignment) {
        const ch = Math.max(1, Math.min(16, Number(channel) || 11));
        if (!assignment) delete engine.channelSampleMap[ch];
        else engine.channelSampleMap[ch] = { ...assignment };
        engine.persistEngineState?.();
        return engine.channelSampleMap[ch] || null;
      };
    }

    if (typeof engine.getChannelEditConfig !== "function") {
      engine.getChannelEditConfig = function (ch) {
        const c = Math.max(1, Math.min(16, Number(ch) || 11));
        if (!engine.channelEditConfigs[c]) {
          engine.channelEditConfigs[c] = {
            octave: Number(engine.midiChannelOctaves?.[c] ?? 0) || 0,
            pitchSemis: 0,
            volume: 1.0,
            compEnabled: c === 11,
            compRatio: c === 11 ? 4.0 : 2.5,
            lowDb: c === 11 ? 2.5 : 0,
            midDb: 0,
            highDb: c === 12 ? 2.0 : 1.0,
            driveAmount: c === 12 ? 0.12 : 0.05,
            chorusMix: c === 12 ? 0.25 : 0.12,
            reverbMix: 0.2,
            delayMix: c === 12 ? 0.14 : 0.0
          };
        }
        return { ...engine.channelEditConfigs[c] };
      };
    }

    if (typeof engine.setChannelEditConfig !== "function") {
      engine.setChannelEditConfig = function (ch, patch = {}) {
        const c = Math.max(1, Math.min(16, Number(ch) || 11));
        const next = { ...engine.getChannelEditConfig(c), ...patch };
        engine.channelEditConfigs[c] = next;
        if (engine.midiChannelOctaves && next.octave !== undefined) {
          engine.midiChannelOctaves[c] = Number(next.octave) || 0;
        }
        engine.persistEngineState?.();
        return { ...next };
      };
    }
  }

  function parseChannelNumberFromString(str) {
    if (!str) return null;
    const m = String(str).match(/\b(?:CH|CHANNEL|CANAL)[\s:_-]*(\d{1,2})\b/i);
    if (m) {
      const n = Number(m[1]);
      if (n >= 1 && n <= 16) return n;
    }
    return null;
  }

  function detectChannelFromEl(el) {
    const host =
      el?.closest?.("[data-channel], [data-ch], [data-track], [id*='ch'], [class*='ch']") || el;
    const attr =
      host?.dataset?.channel ||
      host?.dataset?.ch ||
      host?.dataset?.track ||
      host?.getAttribute?.("data-channel") ||
      host?.getAttribute?.("data-ch");
    if (attr && !Number.isNaN(Number(attr))) {
      const n = Number(attr);
      if (n >= 1 && n <= 16) return n;
    }

    const txt = `${host?.id || ""} ${host?.className || ""} ${host?.textContent || ""}`;
    const fromTxt = parseChannelNumberFromString(txt);
    if (fromTxt) return fromTxt;

    if (/\b(?:BAT|DRUM|BATER[IÍ]A)\b/i.test(txt)) return 10;
    if (/\bBASS\b/i.test(txt)) return 11;
    if (/\bGUITAR\b/i.test(txt)) return 12;

    const selects = Array.from(document.querySelectorAll("select"));
    for (const s of selects) {
      const chFromVal = parseChannelNumberFromString(s.value);
      if (chFromVal) return chFromVal;
      const optTxt = s.selectedOptions?.[0]?.textContent || "";
      const chFromOpt = parseChannelNumberFromString(optTxt);
      if (chFromOpt) return chFromOpt;
    }

    const fb = Number(window.currentStyleChannel || window.activeChannel || 11);
    return fb >= 1 && fb <= 16 ? fb : 11;
  }

  function getOrCreateBar() {
    let bar = document.getElementById("scUnifiedMediaDrumBar");
    if (bar) return bar;

    bar = document.createElement("div");
    bar.id = "scUnifiedMediaDrumBar";
    bar.style.cssText =
      "position:fixed;left:50%;bottom:12px;transform:translateX(-50%);width:min(95vw,520px);max-height:70vh;overflow-y:auto;padding:11px 13px;border-radius:10px;background:rgba(10,16,28,0.98);border:1px solid rgba(255,255,255,0.28);color:#fff;z-index:2147483647;box-shadow:0 12px 32px rgba(0,0,0,0.7);font-size:12px;display:none;";
    document.body.appendChild(bar);
    return bar;
  }

  function triggerFilePicker(acceptStr, onFile) {
    let input = document.getElementById("scMediaFilePicker");
    if (!input) {
      input = document.createElement("input");
      input.type = "file";
      input.id = "scMediaFilePicker";
      input.style.display = "none";
      document.body.appendChild(input);
    }
    input.accept = acceptStr;
    input.onchange = async () => {
      const file = input.files && input.files[0];
      input.value = "";
      if (file && typeof onFile === "function") await onFile(file);
    };
    input.click();
  }

  function openDrumPieceBar(midiNote, pieceLabel, shouldPlay = true) {
    const engine = getEngine();
    if (!engine) return;
    ensureSupport(engine);
    engine.ensureContext?.();

    currentBarMode = "drum";
    currentBarDrumNote = Number(midiNote) || 36;
    currentBarDrumLabel = pieceLabel || "Kick 1";

    if (shouldPlay) {
      engine.playDrum(currentBarDrumNote, 108, 10);
    }

    const bar = getOrCreateBar();
    const curWav = engine.drumWavNames?.[currentBarDrumNote] || "Kit interno";

    bar.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
        <div>
          <strong>BATERÍA • ${currentBarDrumLabel}</strong> <span style="opacity:.75;">(Nota ${currentBarDrumNote})</span>
          <div style="font-size:11px;opacity:.85;">WAV actual: <span id="scDrumCurWav">${curWav}</span></div>
        </div>
        <button type="button" data-act="close" style="padding:4px 9px;cursor:pointer;">✕</button>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;">
        <button type="button" data-act="test" style="padding:6px 10px;cursor:pointer;">Probar pieza</button>
        <button type="button" data-act="wav" style="padding:6px 12px;cursor:pointer;font-weight:700;">Cargar WAV pieza</button>
        <button type="button" data-act="clear" style="padding:6px 10px;cursor:pointer;">Quitar WAV</button>
      </div>
    `;
    bar.style.display = "block";

    bar.querySelector('[data-act="test"]')?.addEventListener("click", () => {
      engine.playDrum(currentBarDrumNote, 112, 10);
    });
    bar.querySelector('[data-act="wav"]')?.addEventListener("click", () => {
      triggerFilePicker("audio/*,.wav,.mp3,.m4a,.ogg,.aiff,.aif,.caf", async (file) => {
        const res = await engine.loadDrumWavFile(currentBarDrumNote, file);
        const el = bar.querySelector("#scDrumCurWav");
        if (el) el.textContent = res?.name || file.name;
        engine.playDrum(currentBarDrumNote, 112, 10);
        scanDrumPiecesNow();
      });
    });
    bar.querySelector('[data-act="clear"]')?.addEventListener("click", () => {
      if (typeof engine.clearDrumWav === "function") {
        engine.clearDrumWav(currentBarDrumNote);
      } else {
        delete engine.drumWavMap?.[currentBarDrumNote];
        delete engine.drumWavNames?.[currentBarDrumNote];
      }
      const el = bar.querySelector("#scDrumCurWav");
      if (el) el.textContent = "Kit interno";
      scanDrumPiecesNow();
    });
    bar.querySelector('[data-act="close"]')?.addEventListener("click", () => {
      currentBarMode = null;
      bar.style.display = "none";
    });
  }

  function buildSf2Options(engine) {
    const opts = [];
    for (const bank of engine.sf2Banks || []) {
      (bank.presets || []).forEach((preset, idx) => {
        opts.push({
          value: `sf2:${bank.id}:${idx}`,
          label: `[SF2] ${bank.name} - ${preset.name}`,
          bankId: bank.id,
          presetIndex: idx
        });
      });
    }
    return opts;
  }

  function openChannelSoundAndAdjustBar(channel) {
    const engine = getEngine();
    if (!engine) return;
    ensureSupport(engine);
    engine.ensureContext?.();

    const ch = Math.max(1, Math.min(16, Number(channel) || 11));
    currentBarMode = "channel";
    currentBarChannel = ch;
    window.currentStyleChannel = ch;

    const bar = getOrCreateBar();
    const assigned = engine.channelSampleMap?.[ch];
    const sf2Opts = buildSf2Options(engine);
    const wavOpts = engine.channelWavSamples || [];
    const cfg = engine.getChannelEditConfig(ch);

    const sf2SelectHtml = sf2Opts.length
      ? `<select id="scSf2Select" style="max-width:100%;padding:5px;background:#162238;color:#fff;border:1px solid rgba(255,255,255,.25);border-radius:6px;">
           <option value="">-- Elegir preset SF2 --</option>
           ${sf2Opts.map((o) => `<option value="${o.value}">${o.label}</option>`).join("")}
         </select>`
      : `<span style="opacity:.75;">Sin SF2 cargado aún</span>`;

    const wavSelectHtml = wavOpts.length
      ? `<select id="scWavSelect" style="max-width:100%;padding:5px;background:#162238;color:#fff;border:1px solid rgba(255,255,255,.25);border-radius:6px;">
           <option value="">-- WAV ya cargados --</option>
           ${wavOpts.map((w) => `<option value="${w.id}">[WAV] ${w.name}</option>`).join("")}
         </select>`
      : "";

    bar.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
        <div>
          <strong>CANAL ${ch} • WAV / SF2 + AJUSTES</strong>
          <div style="font-size:11px;opacity:.85;">Asignado: <span id="scChCurSample">${assigned?.label || "GM / Sintetizador"}</span></div>
        </div>
        <button type="button" data-act="close" style="padding:4px 9px;cursor:pointer;">✕</button>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
        <button type="button" data-act="loadWav" style="padding:5px 10px;cursor:pointer;font-weight:700;">Cargar WAV</button>
        <button type="button" data-act="loadSf2" style="padding:5px 10px;cursor:pointer;font-weight:700;">Cargar .SF2</button>
        <button type="button" data-act="clearSample" style="padding:5px 10px;cursor:pointer;">Usar GM/Synth</button>
        <button type="button" data-act="testNote" style="padding:5px 10px;cursor:pointer;">Probar nota</button>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
        ${wavSelectHtml}
        ${sf2SelectHtml}
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(135px,1fr));gap:8px;border-top:1px solid rgba(255,255,255,.14);padding-top:8px;">
        <label style="font-size:11px;">Octava (${cfg.octave ?? 0})
          <input type="range" data-k="octave" min="-3" max="3" step="1" value="${cfg.octave ?? 0}" style="width:100%;" />
        </label>
        <label style="font-size:11px;">Volumen (${Number(cfg.volume ?? 1).toFixed(2)})
          <input type="range" data-k="volume" min="0" max="1.5" step="0.01" value="${cfg.volume ?? 1}" style="width:100%;" />
        </label>
        <label style="font-size:11px;">Drive (${Math.round((cfg.driveAmount ?? 0) * 100)}%)
          <input type="range" data-k="driveAmount" min="0" max="1" step="0.01" value="${cfg.driveAmount ?? 0}" style="width:100%;" />
        </label>
        <label style="font-size:11px;">Chorus (${Math.round((cfg.chorusMix ?? 0) * 100)}%)
          <input type="range" data-k="chorusMix" min="0" max="1" step="0.01" value="${cfg.chorusMix ?? 0}" style="width:100%;" />
        </label>
        <label style="font-size:11px;">Delay (${Math.round((cfg.delayMix ?? 0) * 100)}%)
          <input type="range" data-k="delayMix" min="0" max="1" step="0.01" value="${cfg.delayMix ?? 0}" style="width:100%;" />
        </label>
        <label style="font-size:11px;">Reverb (${Math.round((cfg.reverbMix ?? 0) * 100)}%)
          <input type="range" data-k="reverbMix" min="0" max="1" step="0.01" value="${cfg.reverbMix ?? 0}" style="width:100%;" />
        </label>
      </div>
    `;
    bar.style.display = "block";

    const curSampleEl = bar.querySelector("#scChCurSample");

    bar.querySelector('[data-act="loadWav"]')?.addEventListener("click", () => {
      triggerFilePicker("audio/*,.wav,.mp3,.m4a,.ogg,.aiff,.aif,.caf", async (file) => {
        const res = await engine.loadChannelWavFile(ch, file, 60);
        if (curSampleEl) curSampleEl.textContent = res?.assignment?.label || `[WAV] ${file.name}`;
        engine.noteOn?.(ch, 60, 100);
        setTimeout(() => engine.noteOff?.(ch, 60), 320);
      });
    });

    bar.querySelector('[data-act="loadSf2"]')?.addEventListener("click", () => {
      triggerFilePicker(".sf2,application/octet-stream", async (file) => {
        if (typeof engine.loadSf2File === "function") {
          const bank = await engine.loadSf2File(file, ch);
          const p0 = bank?.presets?.[0];
          const asg = engine.assignChannelSample(ch, {
            type: "sf2",
            bankId: bank?.id,
            presetIndex: 0,
            label: `[SF2] ${bank?.name || file.name} - ${p0?.name || "Preset 1"}`
          });
          if (curSampleEl) curSampleEl.textContent = asg?.label || `[SF2] ${file.name}`;
          openChannelSoundAndAdjustBar(ch);
        }
      });
    });

    bar.querySelector("#scWavSelect")?.addEventListener("change", (e) => {
      const wavId = e.target.value;
      const found = (engine.channelWavSamples || []).find((w) => w.id === wavId);
      if (found) {
        const asg = engine.assignChannelSample(ch, {
          type: "wav",
          wavId: found.id,
          name: found.name,
          rootKey: found.rootKey ?? 60,
          label: `[WAV] ${found.name}`
        });
        if (curSampleEl) curSampleEl.textContent = asg.label;
      }
    });

    bar.querySelector("#scSf2Select")?.addEventListener("change", (e) => {
      const val = e.target.value;
      if (!val) return;
      const [, bankId, pIdx] = val.split(":");
      const bank = (engine.sf2Banks || []).find((b) => b.id === bankId);
      const preset = bank?.presets?.[Number(pIdx)];
      if (bank && preset) {
        if (typeof engine.activateSf2Bank === "function") engine.activateSf2Bank(bank.id, true);
        const asg = engine.assignChannelSample(ch, {
          type: "sf2",
          bankId: bank.id,
          presetIndex: Number(pIdx),
          label: `[SF2] ${bank.name} - ${preset.name}`
        });
        if (curSampleEl) curSampleEl.textContent = asg.label;
      }
    });

    bar.querySelector('[data-act="clearSample"]')?.addEventListener("click", () => {
      engine.assignChannelSample(ch, null);
      if (curSampleEl) curSampleEl.textContent = "GM / Sintetizador";
    });

    bar.querySelector('[data-act="testNote"]')?.addEventListener("click", () => {
      engine.noteOn?.(ch, 60, 105);
      setTimeout(() => engine.noteOff?.(ch, 60), 350);
    });

    bar.querySelectorAll('input[type="range"]').forEach((rng) => {
      rng.addEventListener("input", () => {
        const k = rng.dataset.k;
        const v = Number(rng.value);
        engine.setChannelEditConfig(ch, { [k]: v });
      });
    });

    bar.querySelector('[data-act="close"]')?.addEventListener("click", () => {
      currentBarMode = null;
      bar.style.display = "none";
    });
  }

  function injectDirectChannelButtons() {
    const allBtns = Array.from(document.querySelectorAll("button, [role='button']"));
    for (const btn of allBtns) {
      if (btn.closest("#scUnifiedMediaDrumBar") || btn.dataset.scWavSf2Btn === "1") continue;
      const txt = (btn.textContent || "").trim().toUpperCase();
      if (/^AJUSTES?$/.test(txt)) {
        const parent = btn.parentElement;
        if (!parent || parent.querySelector("[data-sc-wav-sf2-btn='1']")) continue;

        const ch = detectChannelFromEl(btn);
        const quickBtn = document.createElement("button");
        quickBtn.type = "button";
        quickBtn.dataset.scWavSf2Btn = "1";
        quickBtn.dataset.channel = String(ch);
        quickBtn.textContent = "WAV / SF2";
        quickBtn.style.cssText = btn.style.cssText || "padding:4px 8px;cursor:pointer;font-size:11px;";
        quickBtn.addEventListener("click", (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          const targetCh = detectChannelFromEl(quickBtn);
          if (targetCh === 10) openDrumPieceBar(36, "Kick 1", true);
          else openChannelSoundAndAdjustBar(targetCh);
        });
        btn.insertAdjacentElement("afterend", quickBtn);
      }
    }
  }

  function scanDrumPiecesNow() {
    if (isScanning) return;
    isScanning = true;
    try {
      const engine = getEngine();
      injectDirectChannelButtons();

      const els = document.querySelectorAll("td, th, div, span, button, label, li");
      for (let i = 0; i < els.length; i++) {
        const el = els[i];
        if (el.closest("#scUnifiedMediaDrumBar") || el.children.length > 2) continue;
        const firstTxt = el.firstChild && el.firstChild.nodeType === Node.TEXT_NODE
          ? el.firstChild.nodeValue
          : el.textContent;
        const raw = String(firstTxt || "").trim();
        if (!raw || raw.length > 26) continue;

        const lower = raw.toLowerCase();
        const key = Object.keys(PIECE_TO_NOTE).find((k) => lower === k || lower.startsWith(k + " "));
        if (key) {
          const note = PIECE_TO_NOTE[key];
          el.dataset.scDrumPiece = "1";
          el.dataset.scMidiNote = String(note);
          el.dataset.scPieceLabel = raw;

          const wavName = engine?.drumWavNames?.[note];
          let badge = el.querySelector("[data-sc-drum-badge='1']");
          if (wavName) {
            if (!badge) {
              badge = document.createElement("span");
              badge.dataset.scDrumBadge = "1";
              badge.style.cssText =
                "margin-left:5px;padding:1px 4px;border-radius:4px;font-size:10px;background:rgba(244,162,38,.28);color:#ffd280;";
              el.appendChild(badge);
            }
            if (badge.textContent !== `● ${wavName}`) badge.textContent = `● ${wavName}`;
          } else if (badge) {
            badge.remove();
          }
        }
      }
    } finally {
      isScanning = false;
    }
  }

  function scheduleDrumScan() {
    if (isScanning) return;
    clearTimeout(scanTimer);
    scanTimer = setTimeout(scanDrumPiecesNow, 250);
  }

  function syncOpenBarWithChannel(ch) {
    const numCh = Math.max(1, Math.min(16, Number(ch) || 11));
    window.currentStyleChannel = numCh;

    document.querySelectorAll("[data-sc-wav-sf2-btn='1']").forEach((b) => {
      b.dataset.channel = String(numCh);
    });

    const bar = document.getElementById("scUnifiedMediaDrumBar");
    if (!bar || bar.style.display === "none") return;

    if (numCh === 10) {
      openDrumPieceBar(currentBarDrumNote || 36, currentBarDrumLabel || "Kick 1", false);
    } else if (currentBarMode === "channel" && currentBarChannel !== numCh) {
      openChannelSoundAndAdjustBar(numCh);
    }
  }

  document.addEventListener("change", (e) => {
    const sel = e.target.closest("select");
    if (!sel) return;
    const ch = parseChannelNumberFromString(sel.value) || parseChannelNumberFromString(sel.selectedOptions?.[0]?.textContent || "");
    if (ch) {
      syncOpenBarWithChannel(ch);
    }
  });

  document.addEventListener(
    "click",
    (e) => {
      if (isScanning) return;
      const target = e.target.closest("button, [role='button'], a, td, th, div, span, select");
      if (!target || target.closest("#scUnifiedMediaDrumBar")) return;

      const pieceEl = e.target.closest("[data-sc-drum-piece='1']");
      if (pieceEl) {
        const note = Number(pieceEl.dataset.scMidiNote) || 36;
        const label = pieceEl.dataset.scPieceLabel || pieceEl.textContent.trim();
        document.querySelectorAll("[data-sc-drum-piece='1'][data-sc-active='1']").forEach((x) => {
          delete x.dataset.scActive;
          x.style.outline = "";
        });
        pieceEl.dataset.scActive = "1";
        pieceEl.style.outline = "1px solid rgba(244,162,38,0.85)";
        openDrumPieceBar(note, label, true);
        return;
      }

      const txt = (target.textContent || "").trim().toUpperCase();
      if (/\+\s*WAV\s*PIEZA|WAV\s*PIEZA/i.test(txt)) {
        const activePiece = document.querySelector("[data-sc-drum-piece='1'][data-sc-active='1']");
        const note = activePiece ? Number(activePiece.dataset.scMidiNote) : 36;
        const label = activePiece ? activePiece.dataset.scPieceLabel : "Kick 1";
        e.preventDefault();
        e.stopPropagation();
        openDrumPieceBar(note, label, true);
        return;
      }

      const chFromClick = parseChannelNumberFromString(txt);
      if (chFromClick) {
        syncOpenBarWithChannel(chFromClick);
      }

      if (/\b(AJUSTES?|ADJUST|WAV\s*\/\s*SF2|SONIDO)\b/i.test(txt)) {
        const ch = chFromClick || detectChannelFromEl(target);
        if (ch === 10) {
          openDrumPieceBar(currentBarDrumNote || 36, currentBarDrumLabel || "Kick 1", false);
        } else {
          openChannelSoundAndAdjustBar(ch);
        }
      }
    },
    true
  );

  window.addEventListener("DOMContentLoaded", () => {
    const engine = getEngine();
    if (engine) {
      ensureSupport(engine);
      if (typeof engine.initPersistence === "function") {
        engine.initPersistence().then(() => scanDrumPiecesNow());
      } else {
        scanDrumPiecesNow();
      }
    } else {
      scanDrumPiecesNow();
    }

    const obs = new MutationObserver((muts) => {
      if (isScanning) return;
      const added = muts.some((m) =>
        Array.from(m.addedNodes || []).some(
          (n) =>
            n.nodeType === Node.ELEMENT_NODE &&
            !n.closest?.("#scUnifiedMediaDrumBar") &&
            !n.dataset?.scDrumBadge &&
            !n.dataset?.scWavSf2Btn
        )
      );
      if (added) scheduleDrumScan();
    });
    obs.observe(document.body, { childList: true, subtree: true });
  });
})();
