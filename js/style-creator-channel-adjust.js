(function () {
  function getEngine() {
    if (window.audioEngine) return window.audioEngine;
    if (typeof AudioEngine === "function") {
      window.audioEngine = new AudioEngine();
      return window.audioEngine;
    }
    return null;
  }

  function detectChannelFromContext(el) {
    const host =
      el?.closest?.(
        "[data-channel], [data-ch], [data-track], [data-style-channel], .style-channel, .channel-row, .channel-card, .ch-row, .ch-card, [id*='ch'], [class*='ch']"
      ) ||
      document.querySelector(".style-channel.active, .channel-item.active, .channel-row.active, [data-active-channel]") ||
      el;

    const attrVal =
      host?.dataset?.channel ||
      host?.dataset?.ch ||
      host?.dataset?.track ||
      host?.dataset?.styleChannel ||
      host?.getAttribute?.("data-channel") ||
      host?.getAttribute?.("data-ch");

    if (attrVal && !Number.isNaN(Number(attrVal))) {
      const n = Number(attrVal);
      if (n >= 1 && n <= 16) return n;
    }

    const txt = `${host?.id || ""} ${host?.className || ""} ${host?.textContent || ""}`;
    const match = txt.match(/\b(?:CH|CHANNEL|CANAL|TRACK)[\s:_-]*(\d{1,2})\b/i);
    if (match) {
      const n = Number(match[1]);
      if (n >= 1 && n <= 16) return n;
    }

    if (/\bBASS\b/i.test(txt)) return 11;
    if (/\bGUITAR\b/i.test(txt)) return 12;

    const fallback = Number(
      window.currentStyleChannel ||
        window.activeStyleChannel ||
        window.selectedStyleChannel ||
        window.activeChannel ||
        11
    );
    return fallback >= 1 && fallback <= 16 ? fallback : 11;
  }

  function formatOctaveValue(engine, ch) {
    if (typeof engine?.getChannelOctaveDisplay === "function") {
      return engine.getChannelOctaveDisplay(ch);
    }
    const oct = Number(engine?.channelEditConfigs?.[ch]?.octave ?? engine?.midiChannelOctaves?.[ch] ?? 0);
    const safeOct = Number.isFinite(oct) ? oct : 0;
    return safeOct > 0 ? `+${safeOct}` : String(safeOct);
  }

  function fixOctaveText(engine, fallbackCh) {
    if (!engine || !document.body) return;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const raw = node.nodeValue;
      if (!raw || !/OCT\s*:/i.test(raw)) continue;

      node.nodeValue = raw.replace(/\bCH(\d{1,2})\s+OCT\s*:\s*(undefined|null|NaN|\s*)/gi, (_, chStr) => {
        const ch = Number(chStr) || fallbackCh;
        return `CH${ch} OCT: ${formatOctaveValue(engine, ch)}`;
      });

      if (/\bOCT\s*:\s*(undefined|null|NaN)\b/i.test(node.nodeValue)) {
        const ch = detectChannelFromContext(node.parentElement) || fallbackCh;
        node.nodeValue = node.nodeValue.replace(
          /\bOCT\s*:\s*(undefined|null|NaN)\b/i,
          `OCT: ${formatOctaveValue(engine, ch)}`
        );
      }
    }
  }

  function ensureUnifiedChannelMethods(engine, ch) {
    const c = Math.max(1, Math.min(16, Number(ch) || 11));
    if (typeof engine.getChannelEditConfig === "function" && typeof engine.setChannelEditConfig === "function") {
      return;
    }

    if (!engine.channelEditConfigs) engine.channelEditConfigs = {};
    if (!engine.channelEditNodes) engine.channelEditNodes = {};

    const isBass = c === 11;
    const isGuitar = c === 12;

    engine.channelEditConfigs[c] = engine.channelEditConfigs[c] || {
      channel: c,
      role: isBass ? "bass" : isGuitar ? "guitar" : "general",
      octave: Number(engine.midiChannelOctaves?.[c] ?? 0) || 0,
      pitchSemis: 0,
      volume: 1.0,
      pan: 0.0,
      attack: isBass ? 0.006 : isGuitar ? 0.005 : 0.01,
      release: isBass ? 0.22 : isGuitar ? 0.28 : 0.25,
      sustainAmount: 0.65,
      cutoffHz: isBass ? 1400 : isGuitar ? 4200 : 12000,
      compEnabled: isBass,
      compAmount: isBass ? 0.5 : 0.0,
      compThreshold: isBass ? -18 : -16,
      compRatio: isBass ? 4.0 : 2.5,
      compAttack: isBass ? 0.008 : 0.01,
      compRelease: isBass ? 0.22 : 0.2,
      lowDb: isBass ? 2.5 : isGuitar ? 1.0 : 0.0,
      midDb: isBass ? 0.5 : isGuitar ? 2.0 : 0.0,
      highDb: isBass ? 1.5 : isGuitar ? 2.5 : 1.0,
      subBoostDb: isBass ? 2.0 : 0.0,
      brightDb: isGuitar ? 1.5 : 0.0,
      driveAmount: isBass ? 0.08 : isGuitar ? 0.12 : 0.0,
      chorusMix: isGuitar ? 0.25 : 0.12,
      chorusRate: isGuitar ? 1.35 : 1.2,
      chorusDepth: isGuitar ? 0.45 : 0.35,
      reverbMix: isGuitar ? 0.24 : 0.2,
      delayMix: isGuitar ? 0.14 : 0.0,
      delayTime: isGuitar ? 0.28 : 0.25,
      delayFeedback: isGuitar ? 0.28 : 0.25
    };

    engine.getChannelEditConfig = (targetCh) => {
      const idx = Math.max(1, Math.min(16, Number(targetCh) || c));
      if (!engine.channelEditConfigs[idx]) ensureUnifiedChannelMethods(engine, idx);
      return JSON.parse(JSON.stringify(engine.channelEditConfigs[idx]));
    };

    engine.setChannelEditConfig = (targetCh, patch = {}) => {
      const idx = Math.max(1, Math.min(16, Number(targetCh) || c));
      const cur = engine.getChannelEditConfig(idx);
      const next = { ...cur, ...patch, channel: idx };
      engine.channelEditConfigs[idx] = next;
      if (engine.midiChannelOctaves && next.octave !== undefined) {
        engine.midiChannelOctaves[idx] = Number(next.octave) || 0;
      }
      if (idx === 11) engine.bassEditConfig = next;
      if (idx === 12) engine.guitarEditConfig = next;

      if (engine.ctx && engine.accompanimentGain) {
        let nodes = engine.channelEditNodes[idx];
        if (!nodes) {
          const input = engine.ctx.createGain();
          const comp = engine.ctx.createDynamicsCompressor();
          const lowEq = engine.ctx.createBiquadFilter();
          lowEq.type = "lowshelf";
          lowEq.frequency.value = 150;
          const midEq = engine.ctx.createBiquadFilter();
          midEq.type = "peaking";
          midEq.frequency.value = 1000;
          const highEq = engine.ctx.createBiquadFilter();
          highEq.type = "highshelf";
          highEq.frequency.value = 3500;
          const toneLp = engine.ctx.createBiquadFilter();
          toneLp.type = "lowpass";
          const output = engine.ctx.createGain();

          input.connect(comp);
          comp.connect(lowEq);
          lowEq.connect(midEq);
          midEq.connect(highEq);
          highEq.connect(toneLp);
          toneLp.connect(output);
          output.connect(engine.accompanimentGain);

          if (engine.reverbSendGain) {
            const revSend = engine.ctx.createGain();
            toneLp.connect(revSend);
            revSend.connect(engine.reverbSendGain);
            nodes = { input, comp, lowEq, midEq, highEq, toneLp, revSend, output };
          } else {
            nodes = { input, comp, lowEq, midEq, highEq, toneLp, output };
          }
          engine.channelEditNodes[idx] = nodes;
        }

        const now = engine.ctx.currentTime;
        nodes.comp.threshold.setTargetAtTime(next.compEnabled ? Number(next.compThreshold ?? -18) : 0, now, 0.02);
        nodes.comp.ratio.setTargetAtTime(next.compEnabled ? Number(next.compRatio ?? 4) : 1, now, 0.02);
        nodes.lowEq.gain.setTargetAtTime(Number(next.lowDb ?? 0) + Number(next.subBoostDb ?? 0) * 0.5, now, 0.02);
        nodes.midEq.gain.setTargetAtTime(Number(next.midDb ?? 0), now, 0.02);
        nodes.highEq.gain.setTargetAtTime(Number(next.highDb ?? 0) + Number(next.brightDb ?? 0) * 0.5, now, 0.02);
        nodes.toneLp.frequency.setTargetAtTime(Number(next.cutoffHz ?? 12000), now, 0.02);
        if (nodes.revSend) {
          nodes.revSend.gain.setTargetAtTime((Number(next.reverbMix ?? 0) + Number(next.chorusMix ?? 0) * 0.35) * 0.6, now, 0.02);
        }
        nodes.output.gain.setTargetAtTime(Number(next.volume ?? 1.0), now, 0.02);
      }

      engine.persistEngineState?.();
      return JSON.parse(JSON.stringify(next));
    };

    engine.resetChannelEditConfig = (targetCh) => {
      const idx = Math.max(1, Math.min(16, Number(targetCh) || c));
      delete engine.channelEditConfigs[idx];
      ensureUnifiedChannelMethods(engine, idx);
      return engine.setChannelEditConfig(idx, engine.channelEditConfigs[idx]);
    };
  }

  function buildPanelContent(engine, ch) {
    ensureUnifiedChannelMethods(engine, ch);
    const cfg = engine.getChannelEditConfig(ch);

    const controls = [
      ["EDIT", "octave", "Octava", cfg.octave, -3, 3, 1, " oct"],
      ["EDIT", "pitchSemis", "Semitonos", cfg.pitchSemis, -24, 24, 1, " st"],
      ["EDIT", "attack", "Attack", cfg.attack, 0.001, 0.5, 0.001, " s"],
      ["EDIT", "release", "Release", cfg.release, 0.02, 1.5, 0.01, " s"],
      ["EDIT", "sustainAmount", "Sustain", cfg.sustainAmount, 0, 1, 0.01, ""],
      ["EDIT", "cutoffHz", "Tono LP", cfg.cutoffHz, 200, 18000, 50, " Hz"],
      ["EDIT", "volume", "Volumen", cfg.volume, 0, 1.5, 0.01, ""],
      ["EDIT", "pan", "Paneo", cfg.pan, -1, 1, 0.01, ""],
      ["COMP", "compThreshold", "Comp Thresh", cfg.compThreshold, -48, -2, 1, " dB"],
      ["COMP", "compRatio", "Comp Ratio", cfg.compRatio, 1, 20, 0.5, ":1"],
      ["COMP", "compAttack", "Comp Atk", cfg.compAttack, 0.001, 0.15, 0.001, " s"],
      ["COMP", "compRelease", "Comp Rel", cfg.compRelease, 0.04, 0.8, 0.01, " s"],
      ["EQ", "subBoostDb", "Sub 65Hz", cfg.subBoostDb, -6, 12, 0.5, " dB"],
      ["EQ", "lowDb", "Low 150Hz", cfg.lowDb, -12, 12, 0.5, " dB"],
      ["EQ", "midDb", "Mid 1kHz", cfg.midDb, -12, 12, 0.5, " dB"],
      ["EQ", "highDb", "High 3.5kHz", cfg.highDb, -12, 12, 0.5, " dB"],
      ["EQ", "brightDb", "Brillo 5.2k", cfg.brightDb, -8, 12, 0.5, " dB"],
      ["FX", "driveAmount", "Drive", cfg.driveAmount, 0, 1, 0.01, ""],
      ["FX", "chorusMix", "Chorus Mix", cfg.chorusMix, 0, 1, 0.01, ""],
      ["FX", "chorusRate", "Chorus Rate", cfg.chorusRate, 0.2, 6, 0.1, " Hz"],
      ["FX", "chorusDepth", "Chorus Depth", cfg.chorusDepth, 0, 1, 0.01, ""],
      ["FX", "delayMix", "Delay Mix", cfg.delayMix, 0, 1, 0.01, ""],
      ["FX", "delayTime", "Delay Time", cfg.delayTime, 0.05, 0.8, 0.01, " s"],
      ["FX", "delayFeedback", "Delay FB", cfg.delayFeedback, 0, 0.85, 0.01, ""],
      ["FX", "reverbMix", "Reverb", cfg.reverbMix, 0, 1, 0.01, ""]
    ];

    const rowsHtml = controls
      .map(
        ([grp, key, label, val, min, max, step, unit]) => `
        <div style="display:flex;flex-direction:column;gap:3px;font-size:11px;">
          <div style="display:flex;justify-content:space-between;gap:6px;">
            <span style="opacity:.85;">[${grp}] ${label}</span>
            <strong data-out="${key}">${val}${unit}</strong>
          </div>
          <input type="range" data-k="${key}" data-u="${unit}" min="${min}" max="${max}" step="${step}" value="${val}" style="width:100%;cursor:pointer;" />
        </div>
      `
      )
      .join("");

    return `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;font-size:12px;">
        <strong>CANAL ${ch} (${String(cfg.role || "general").toUpperCase()}) • EDIT + EFECTOS</strong>
        <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;">
          <input type="checkbox" data-k="compEnabled" ${cfg.compEnabled ? "checked" : ""} />
          Compresor ON
        </label>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(155px,1fr));gap:8px;">
        ${rowsHtml}
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:10px;">
        <button type="button" data-act="reset">Reset CH${ch}</button>
        <button type="button" data-act="close">Cerrar</button>
      </div>
    `;
  }

  function findBestMountContainer(anchorEl) {
    if (!anchorEl) return document.body;
    const channelContainer = anchorEl.closest(
      "[data-channel], [data-ch], [data-track], [data-style-channel], .style-channel, .channel-row, .channel-card, .ch-row, .ch-card"
    );
    if (channelContainer) return channelContainer;
    if (anchorEl.parentElement && anchorEl.parentElement !== document.body) {
      return anchorEl.parentElement;
    }
    return document.body;
  }

  function openInlineAdjustForElement(anchorEl, ch) {
    const engine = getEngine();
    if (!engine) return;
    engine.ensureContext?.();
    ensureUnifiedChannelMethods(engine, ch);

    let box = document.getElementById("scInlineChannelAdjustBox");
    if (!box) {
      box = document.createElement("div");
      box.id = "scInlineChannelAdjustBox";
      box.style.cssText =
        "margin:8px 0;padding:10px;border:1px solid rgba(255,255,255,0.28);border-radius:8px;background:rgba(12,18,30,0.97);color:#fff;z-index:999;clear:both;";
    }

    const mount = findBestMountContainer(anchorEl);
    if (mount === document.body) {
      if (anchorEl && anchorEl.parentElement) {
        anchorEl.insertAdjacentElement("afterend", box);
      } else {
        document.body.appendChild(box);
      }
    } else {
      mount.appendChild(box);
    }

    box.dataset.channel = String(ch);
    box.innerHTML = buildPanelContent(engine, ch);
    box.style.display = "block";

    box.querySelectorAll("input").forEach((inp) => {
      inp.addEventListener("input", () => {
        const key = inp.dataset.k;
        const val = inp.type === "checkbox" ? inp.checked : Number(inp.value);
        if (inp.type !== "checkbox") {
          const out = box.querySelector(`[data-out="${key}"]`);
          if (out) out.textContent = `${val}${inp.dataset.u || ""}`;
        }
        engine.setChannelEditConfig(ch, { [key]: val });
        if (key === "octave") {
          fixOctaveText(engine, ch);
        }
      });
    });

    box.querySelector('[data-act="reset"]')?.addEventListener("click", () => {
      engine.resetChannelEditConfig(ch);
      fixOctaveText(engine, ch);
      openInlineAdjustForElement(anchorEl, ch);
    });

    box.querySelector('[data-act="close"]')?.addEventListener("click", () => {
      box.style.display = "none";
    });
  }

  function isAdjustTrigger(el) {
    if (!el) return false;
    const text = (el.textContent || "").trim().toUpperCase();
    const aria = (el.getAttribute?.("aria-label") || "").trim().toUpperCase();
    const title = (el.getAttribute?.("title") || "").trim().toUpperCase();
    const combined = `${text} ${aria} ${title}`;
    return /\b(AJUSTES?|ADJUST|EDIT|EDICION|EDICIÓN|EFECTOS?|EFFECTS?|FX)\b/i.test(combined);
  }

  document.addEventListener("click", (e) => {
    const target = e.target.closest("button, [role='button'], a, span, div");
    if (!target || target.closest("#scInlineChannelAdjustBox")) return;

    const clickable = target.closest("button, [role='button'], a") || target;
    if (isAdjustTrigger(clickable)) {
      const ch = detectChannelFromContext(clickable);
      window.currentStyleChannel = ch;
      e.preventDefault();
      e.stopPropagation();
      openInlineAdjustForElement(clickable, ch);
    }
  });

  window.addEventListener("DOMContentLoaded", () => {
    const engine = getEngine();
    if (!engine) return;
    ensureUnifiedChannelMethods(engine, 11);
    if (typeof engine.initPersistence === "function") {
      engine.initPersistence().then(() => fixOctaveText(engine, 11));
    } else {
      fixOctaveText(engine, 11);
    }
  });
})();
