class ChannelAdjustUI {
  constructor(audioEngine, options = {}) {
    this.engine = audioEngine;
    this.getActiveChannel = options.getActiveChannel || (() => Number(window.activeStyleChannel) || 11);
    this.onConfigChange = options.onConfigChange || null;
    this.modalEl = null;
    this._ensureModal();
    this._bindEvents();
  }

  _ensureModal() {
    if (typeof document === "undefined") return;
    if (document.getElementById("channelUnifiedAdjustModal")) {
      this.modalEl = document.getElementById("channelUnifiedAdjustModal");
      return;
    }

    const style = document.createElement("style");
    style.id = "channelUnifiedAdjustStyles";
    style.textContent = `
      #channelUnifiedAdjustModal {
        position: fixed;
        inset: 0;
        z-index: 9999;
        display: none;
        align-items: center;
        justify-content: center;
        background: rgba(5, 8, 15, 0.78);
        backdrop-filter: blur(5px);
        padding: 12px;
      }
      #channelUnifiedAdjustModal.open { display: flex; }
      .cua-card {
        width: 100%;
        max-width: 520px;
        max-height: 88vh;
        overflow-y: auto;
        background: #101726;
        border: 1px solid #293857;
        border-radius: 12px;
        color: #eef4ff;
        font-family: system-ui, -apple-system, sans-serif;
        box-shadow: 0 18px 45px rgba(0, 0, 0, 0.65);
      }
      .cua-header {
        position: sticky;
        top: 0;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 12px 14px;
        background: #162036;
        border-bottom: 1px solid #273756;
      }
      .cua-title { font-weight: 700; font-size: 14px; }
      .cua-badge {
        margin-left: 8px;
        padding: 2px 7px;
        border-radius: 999px;
        font-size: 11px;
        background: #25385e;
        color: #9ec2ff;
        text-transform: uppercase;
      }
      .cua-close {
        background: #22304d;
        color: #fff;
        border: 1px solid #364b75;
        border-radius: 6px;
        padding: 4px 10px;
        cursor: pointer;
        font-weight: 600;
      }
      .cua-body { padding: 12px 14px; display: flex; flex-direction: column; gap: 14px; }
      .cua-section {
        background: #0c121e;
        border: 1px solid #1e2b45;
        border-radius: 10px;
        padding: 10px 12px;
      }
      .cua-sec-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 8px;
        font-size: 12px;
        font-weight: 700;
        color: #f4a226;
        letter-spacing: 0.4px;
      }
      .cua-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
      @media (max-width: 440px) { .cua-grid { grid-template-columns: 1fr; } }
      .cua-ctrl { display: flex; flex-direction: column; gap: 4px; font-size: 12px; }
      .cua-ctrl-top { display: flex; justify-content: space-between; color: #c8d6f0; }
      .cua-ctrl input[type="range"] { width: 100%; accent-color: #f4a226; cursor: pointer; }
      .cua-footer {
        display: flex;
        justify-content: space-between;
        gap: 8px;
        padding: 10px 14px;
        background: #131c2f;
        border-top: 1px solid #253452;
      }
      .cua-btn {
        border: 1px solid #354970;
        background: #1d2a44;
        color: #eef4ff;
        border-radius: 8px;
        padding: 8px 12px;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
      }
      .cua-btn-primary { background: #d9820b; border-color: #f4a226; color: #fff; }
    `;
    document.head.appendChild(style);

    const modal = document.createElement("div");
    modal.id = "channelUnifiedAdjustModal";
    modal.innerHTML = `
      <div class="cua-card" role="dialog" aria-modal="true">
        <div class="cua-header">
          <div>
            <span class="cua-title" id="cuaTitle">AJUSTES CANAL</span>
            <span class="cua-badge" id="cuaRoleBadge">GENERAL</span>
          </div>
          <button type="button" class="cua-close" id="cuaCloseBtn">✕</button>
        </div>
        <div class="cua-body" id="cuaBody"></div>
        <div class="cua-footer">
          <button type="button" class="cua-btn" id="cuaResetBtn">Reset Canal</button>
          <button type="button" class="cua-btn cua-btn-primary" id="cuaDoneBtn">Listo</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    this.modalEl = modal;
  }

  _bindEvents() {
    if (!this.modalEl) return;
    this.modalEl.querySelector("#cuaCloseBtn")?.addEventListener("click", () => this.close());
    this.modalEl.querySelector("#cuaDoneBtn")?.addEventListener("click", () => this.close());
    this.modalEl.addEventListener("click", (e) => {
      if (e.target === this.modalEl) this.close();
    });

    this.modalEl.querySelector("#cuaResetBtn")?.addEventListener("click", () => {
      const ch = this.getActiveChannel();
      this.engine.resetChannelEditConfig(ch);
      this.open(ch);
      this.refreshOctaveLabels(ch);
    });

    // Conecta automáticamente cualquier botón que diga "AJUSTES" dentro de Style Creator
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("button, .btn, [role='button']");
      if (!btn || btn.closest("#channelUnifiedAdjustModal")) return;
      const txt = (btn.textContent || "").trim().toUpperCase();
      if (txt === "AJUSTES") {
        e.preventDefault();
        e.stopPropagation();
        const chAttr = btn.dataset.channel || btn.getAttribute("data-ch");
        const ch = chAttr ? Number(chAttr) : this.getActiveChannel();
        this.open(ch);
      }
    });
  }

  refreshOctaveLabels(ch = null) {
    const targetCh = ch ? Number(ch) : this.getActiveChannel();
    const disp = this.engine.getChannelOctaveDisplay(targetCh);
    document.querySelectorAll("*").forEach((el) => {
      if (el.children.length === 0 && typeof el.textContent === "string") {
        if (/^CH\d+\s+OCT:\s*(undefined|null|NaN)?$/i.test(el.textContent.trim())) {
          el.textContent = `CH${targetCh} OCT: ${disp}`;
        } else if (/CH11\s+OCT:\s*undefined/i.test(el.textContent)) {
          el.textContent = el.textContent.replace(/CH11\s+OCT:\s*undefined/gi, `CH11 OCT: ${this.engine.getChannelOctaveDisplay(11)}`);
        }
      }
    });
  }

  _sliderHtml(key, label, val, min, max, step, unit = "") {
    const num = Number(val ?? 0);
    return `
      <label class="cua-ctrl">
        <div class="cua-ctrl-top">
          <span>${label}</span>
          <strong data-val-for="${key}">${num}${unit}</strong>
        </div>
        <input type="range" data-cfg-key="${key}" min="${min}" max="${max}" step="${step}" value="${num}" />
      </label>
    `;
  }

  open(channel = null) {
    const ch = Math.max(1, Math.min(16, Number(channel ?? this.getActiveChannel()) || 11));
    this.engine.ensureContext();
    const cfg = this.engine.getChannelEditConfig(ch);

    const titleEl = this.modalEl.querySelector("#cuaTitle");
    const badgeEl = this.modalEl.querySelector("#cuaRoleBadge");
    const bodyEl = this.modalEl.querySelector("#cuaBody");

    if (titleEl) titleEl.textContent = `AJUSTES • CANAL ${ch}`;
    if (badgeEl) badgeEl.textContent = cfg.role.toUpperCase();

    bodyEl.innerHTML = `
      <div class="cua-section">
        <div class="cua-sec-head"><span>EDIT INSTRUMENTO / NOTA</span></div>
        <div class="cua-grid">
          ${this._sliderHtml("octave", "Octava", cfg.octave, -3, 3, 1, " oct")}
          ${this._sliderHtml("pitchSemis", "Semitonos", cfg.pitchSemis, -24, 24, 1, " st")}
          ${this._sliderHtml("volume", "Volumen Canal", cfg.volume, 0, 1.5, 0.01, "")}
          ${this._sliderHtml("pan", "Paneo", cfg.pan, -1, 1, 0.01, "")}
          ${this._sliderHtml("attack", "Attack", cfg.attack, 0.001, 0.5, 0.001, " s")}
          ${this._sliderHtml("release", "Release", cfg.release, 0.02, 1.5, 0.01, " s")}
          ${this._sliderHtml("sustainAmount", "Sustain", cfg.sustainAmount, 0, 1, 0.01, "")}
          ${this._sliderHtml("cutoffHz", "Filtro Tono", cfg.cutoffHz, 200, 18000, 50, " Hz")}
        </div>
      </div>

      <div class="cua-section">
        <div class="cua-sec-head">
          <span>COMPRESOR</span>
          <label style="display:flex;align-items:center;gap:6px;color:#eef4ff;cursor:pointer;">
            <input type="checkbox" data-cfg-key="compEnabled" ${cfg.compEnabled ? "checked" : ""} />
            Activo
          </label>
        </div>
        <div class="cua-grid">
          ${this._sliderHtml("compThreshold", "Threshold", cfg.compThreshold, -48, -2, 1, " dB")}
          ${this._sliderHtml("compRatio", "Ratio", cfg.compRatio, 1, 20, 0.5, ":1")}
          ${this._sliderHtml("compAttack", "Comp Attack", cfg.compAttack, 0.001, 0.15, 0.001, " s")}
          ${this._sliderHtml("compRelease", "Comp Release", cfg.compRelease, 0.04, 0.8, 0.01, " s")}
        </div>
      </div>

      <div class="cua-section">
        <div class="cua-sec-head"><span>EQ + SUB + BRILLO</span></div>
        <div class="cua-grid">
          ${this._sliderHtml("subBoostDb", "Sub Boost (65Hz)", cfg.subBoostDb, -6, 12, 0.5, " dB")}
          ${this._sliderHtml("lowDb", "Low (150Hz)", cfg.lowDb, -12, 12, 0.5, " dB")}
          ${this._sliderHtml("midDb", "Mid (1kHz)", cfg.midDb, -12, 12, 0.5, " dB")}
          ${this._sliderHtml("highDb", "High (3.5kHz)", cfg.highDb, -12, 12, 0.5, " dB")}
          ${this._sliderHtml("brightDb", "Brillo (5.2kHz)", cfg.brightDb, -8, 12, 0.5, " dB")}
        </div>
      </div>

      <div class="cua-section">
        <div class="cua-sec-head"><span>EFECTOS (DRIVE • CHORUS • DELAY • REVERB)</span></div>
        <div class="cua-grid">
          ${this._sliderHtml("driveAmount", "Drive / Saturación", cfg.driveAmount, 0, 1, 0.01, "")}
          ${this._sliderHtml("chorusMix", "Chorus Mix", cfg.chorusMix, 0, 1, 0.01, "")}
          ${this._sliderHtml("chorusRate", "Chorus Rate", cfg.chorusRate, 0.2, 6, 0.1, " Hz")}
          ${this._sliderHtml("chorusDepth", "Chorus Depth", cfg.chorusDepth, 0, 1, 0.01, "")}
          ${this._sliderHtml("delayMix", "Delay Mix", cfg.delayMix, 0, 1, 0.01, "")}
          ${this._sliderHtml("delayTime", "Delay Time", cfg.delayTime, 0.05, 0.8, 0.01, " s")}
          ${this._sliderHtml("delayFeedback", "Delay Feedback", cfg.delayFeedback, 0, 0.85, 0.01, "")}
          ${this._sliderHtml("reverbMix", "Reverb Send", cfg.reverbMix, 0, 1, 0.01, "")}
        </div>
      </div>
    `;

    bodyEl.querySelectorAll("input").forEach((inp) => {
      inp.addEventListener("input", () => {
        const key = inp.dataset.cfgKey;
        const val = inp.type === "checkbox" ? inp.checked : Number(inp.value);
        const unit = inp.parentElement?.querySelector(`[data-val-for="${key}"]`)?.textContent?.replace(/^[+-]?\d+(\.\d+)?/, "") || "";
        const valLabel = bodyEl.querySelector(`[data-val-for="${key}"]`);
        if (valLabel && inp.type !== "checkbox") {
          valLabel.textContent = `${val}${unit}`;
        }
        this.engine.setChannelEditConfig(ch, { [key]: val });
        if (key === "octave") this.refreshOctaveLabels(ch);
        this.onConfigChange?.(ch, this.engine.getChannelEditConfig(ch));
      });
    });

    this.modalEl.classList.add("open");
  }

  close() {
    this.modalEl?.classList.remove("open");
  }
}

if (typeof window !== "undefined") {
  window.ChannelAdjustUI = ChannelAdjustUI;
}
