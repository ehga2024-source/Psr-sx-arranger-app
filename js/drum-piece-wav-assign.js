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

  let isTagging = false;
  let tagTimer = null;

  function getEngine() {
    if (window.audioEngine) return window.audioEngine;
    if (typeof AudioEngine === "function") {
      window.audioEngine = new AudioEngine();
      return window.audioEngine;
    }
    return null;
  }

  function ensureDrumWavHelpers(engine) {
    if (!engine) return;
    if (!engine.drumWavMap) engine.drumWavMap = {};
    if (!engine.drumWavNames) engine.drumWavNames = {};
    if (!engine.drumWavParams) engine.drumWavParams = {};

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
      engine.playDrum = function (midiNote, velocity = 105, channel = 10) {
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
          gain.gain.setValueAtTime(0.45, engine.ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, engine.ctx.currentTime + 0.18);
          osc.connect(gain);
          gain.connect(engine.drumGain || engine.masterGain || engine.ctx.destination);
          osc.start();
          osc.stop(engine.ctx.currentTime + 0.2);
        }
        return false;
      };
    }
  }

  function pickAudioFileForNote(engine, midiNote, onDone) {
    ensureDrumWavHelpers(engine);
    let input = document.getElementById("scDrumPieceWavInput");
    if (!input) {
      input = document.createElement("input");
      input.type = "file";
      input.id = "scDrumPieceWavInput";
      input.accept = "audio/*,.wav,.mp3,.m4a,.ogg,.aiff,.aif,.caf";
      input.style.display = "none";
      document.body.appendChild(input);
    }

    input.onchange = async () => {
      const file = input.files && input.files[0];
      input.value = "";
      if (!file) return;
      try {
        const res = await engine.loadDrumWavFile(midiNote, file);
        engine.playDrum(midiNote, 110, 10);
        if (typeof onDone === "function") onDone(res, file);
      } catch (err) {
        console.warn("No se pudo cargar el audio de batería:", err);
      }
    };

    input.click();
  }

  function updatePieceBadges(engine) {
    if (!engine?.drumWavNames) return;
    document.querySelectorAll("[data-sc-drum-piece='1']").forEach((el) => {
      const note = Number(el.dataset.midiNote);
      const wavName = engine.drumWavNames[note];
      let badge = el.querySelector("[data-sc-wav-tag='1']");
      if (wavName) {
        if (!badge) {
          badge = document.createElement("span");
          badge.dataset.scWavTag = "1";
          badge.style.cssText =
            "margin-left:6px;padding:1px 5px;border-radius:4px;font-size:10px;background:rgba(244,162,38,0.25);color:#ffd280;";
          el.appendChild(badge);
        }
        if (badge.textContent !== `WAV: ${wavName}`) {
          badge.textContent = `WAV: ${wavName}`;
        }
      } else if (badge) {
        badge.remove();
      }
    });
  }

  function tagDrumPieceLabelsNow() {
    if (isTagging) return;
    isTagging = true;
    try {
      const engine = getEngine();
      const candidates = document.querySelectorAll("td, th, div, span, button, label, li");
      for (let i = 0; i < candidates.length; i++) {
        const el = candidates[i];
        if (el.dataset.scDrumPiece === "1") continue;
        if (el.closest("#scDrumPieceAssignBar") || el.children.length > 2) continue;

        const firstText = el.firstChild && el.firstChild.nodeType === Node.TEXT_NODE
          ? el.firstChild.nodeValue
          : el.textContent;
        const rawText = String(firstText || "").trim();
        if (!rawText || rawText.length > 28) continue;

        const lower = rawText.toLowerCase();
        const matchedKey = Object.keys(PIECE_TO_NOTE).find((k) => lower === k || lower.startsWith(k + " "));
        if (matchedKey) {
          el.dataset.scDrumPiece = "1";
          el.dataset.midiNote = String(PIECE_TO_NOTE[matchedKey]);
          el.dataset.pieceLabel = rawText;
          el.style.cursor = "pointer";
        }
      }
      if (engine) updatePieceBadges(engine);
    } finally {
      isTagging = false;
    }
  }

  function scheduleTagDrumPieceLabels() {
    if (isTagging) return;
    clearTimeout(tagTimer);
    tagTimer = setTimeout(tagDrumPieceLabelsNow, 180);
  }

  function openPieceAssignBar(midiNote, pieceLabel) {
    const engine = getEngine();
    if (!engine) return;
    ensureDrumWavHelpers(engine);
    engine.ensureContext?.();
    engine.playDrum(midiNote, 105, 10);

    let bar = document.getElementById("scDrumPieceAssignBar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "scDrumPieceAssignBar";
      bar.style.cssText =
        "position:fixed;left:50%;bottom:14px;transform:translateX(-50%);width:min(94vw,440px);padding:10px 12px;border-radius:10px;background:rgba(12,18,30,0.97);border:1px solid rgba(255,255,255,0.28);color:#fff;z-index:2147483647;box-shadow:0 10px 28px rgba(0,0,0,0.65);font-size:12px;";
      document.body.appendChild(bar);
    }

    const currentWavName = engine.drumWavNames?.[midiNote] || "Kit interno";

    bar.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
        <div>
          <strong>${pieceLabel}</strong> <span style="opacity:.75;">(Nota ${midiNote})</span>
          <div style="font-size:11px;opacity:.85;">Audio actual: <span id="scPieceWavCurrent">${currentWavName}</span></div>
        </div>
        <button type="button" data-act="close" style="padding:4px 8px;cursor:pointer;">✕</button>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;">
        <button type="button" data-act="test" style="padding:6px 10px;cursor:pointer;">Probar</button>
        <button type="button" data-act="load" style="padding:6px 12px;cursor:pointer;font-weight:700;">Cargar WAV / Audio</button>
        <button type="button" data-act="clear" style="padding:6px 10px;cursor:pointer;">Quitar WAV</button>
      </div>
    `;
    bar.style.display = "block";

    bar.querySelector('[data-act="test"]')?.addEventListener("click", () => {
      engine.playDrum(midiNote, 112, 10);
    });

    bar.querySelector('[data-act="load"]')?.addEventListener("click", () => {
      pickAudioFileForNote(engine, midiNote, (res) => {
        const curEl = bar.querySelector("#scPieceWavCurrent");
        if (curEl) curEl.textContent = res?.name || "WAV cargado";
        updatePieceBadges(engine);
      });
    });

    bar.querySelector('[data-act="clear"]')?.addEventListener("click", () => {
      if (typeof engine.clearDrumWav === "function") {
        engine.clearDrumWav(midiNote);
      } else {
        delete engine.drumWavMap?.[midiNote];
        delete engine.drumWavNames?.[midiNote];
      }
      const curEl = bar.querySelector("#scPieceWavCurrent");
      if (curEl) curEl.textContent = "Kit interno";
      updatePieceBadges(engine);
    });

    bar.querySelector('[data-act="close"]')?.addEventListener("click", () => {
      bar.style.display = "none";
    });
  }

  document.addEventListener(
    "click",
    (e) => {
      if (isTagging) return;
      const engine = getEngine();
      if (!engine) return;

      const btn = e.target.closest("button, [role='button'], a, div, span, td, th");
      if (!btn || btn.closest("#scDrumPieceAssignBar")) return;

      const btnText = (btn.textContent || "").trim().toUpperCase();
      if (/\+\s*WAV\s*PIEZA|WAV\s*PIEZA|CARGAR\s*WAV/i.test(btnText)) {
        const activePiece = document.querySelector("[data-sc-drum-piece='1'].sc-selected-piece");
        const note = activePiece ? Number(activePiece.dataset.midiNote) : 36;
        const label = activePiece ? activePiece.dataset.pieceLabel : "Kick 1";
        e.preventDefault();
        e.stopPropagation();
        openPieceAssignBar(note, label);
        return;
      }

      const pieceEl = e.target.closest("[data-sc-drum-piece='1']");
      if (pieceEl) {
        const note = Number(pieceEl.dataset.midiNote) || 36;
        const label = pieceEl.dataset.pieceLabel || pieceEl.textContent.trim();
        document.querySelectorAll("[data-sc-drum-piece='1'].sc-selected-piece").forEach((x) => {
          x.classList.remove("sc-selected-piece");
        });
        pieceEl.classList.add("sc-selected-piece");
        e.preventDefault();
        e.stopPropagation();
        openPieceAssignBar(note, label);
      }
    },
    true
  );

  window.addEventListener("DOMContentLoaded", () => {
    const engine = getEngine();
    if (engine) {
      ensureDrumWavHelpers(engine);
      if (typeof engine.initPersistence === "function") {
        engine.initPersistence().then(() => tagDrumPieceLabelsNow());
      } else {
        tagDrumPieceLabelsNow();
      }
    } else {
      tagDrumPieceLabelsNow();
    }

    const observer = new MutationObserver((mutations) => {
      if (isTagging) return;
      const hasRealDomAdd = mutations.some((m) =>
        Array.from(m.addedNodes || []).some(
          (n) => n.nodeType === Node.ELEMENT_NODE && !n.closest?.("#scDrumPieceAssignBar") && !n.dataset?.scWavTag
        )
      );
      if (hasRealDomAdd) scheduleTagDrumPieceLabels();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  });
})();
