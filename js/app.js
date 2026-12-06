(function () {
  if (!window.AudioEngine || !window.StyEngine) return;

  const audio = new window.AudioEngine();
  const sty = new window.StyEngine();

  if (typeof audio.setOtsSilentOnAssign === "function") audio.setOtsSilentOnAssign(true);
  if (typeof sty.setOtsSilentOnAssign === "function") sty.setOtsSilentOnAssign(true);

  (function injectIosSafeStyles() {
    if (document.getElementById("iosSafeCreatorFix")) return;
    const styleEl = document.createElement("style");
    styleEl.id = "iosSafeCreatorFix";
    styleEl.textContent = `
      @keyframes ledPulseGlow {
        0%, 100% { filter: brightness(1); box-shadow: 0 0 8px currentColor, 0 0 16px currentColor; }
        50% { filter: brightness(1.25); box-shadow: 0 0 12px currentColor, 0 0 24px currentColor; }
      }

      /* =========================================================
         PANTALLA LCD ARRANGER PROFESIONAL PARA BANCOS (B01 - B15)
         ========================================================= */
      .arranger-lcd-module {
        position: relative;
        border-radius: 12px;
        padding: 8px;
        margin-bottom: 8px;
        background: linear-gradient(180deg, #1b2434 0%, #0b1019 100%);
        border: 1px solid #3c5378;
        box-shadow:
          inset 0 1px 0 rgba(255, 255, 255, 0.14),
          0 8px 20px rgba(0, 0, 0, 0.55);
      }

      .arranger-lcd-bezel {
        border-radius: 9px;
        padding: 8px;
        background:
          radial-gradient(circle at 20% 0%, rgba(46, 196, 255, 0.14), transparent 55%),
          linear-gradient(180deg, #071926 0%, #05101a 100%);
        border: 1px solid #1b4b6b;
        box-shadow:
          inset 0 0 18px rgba(0, 175, 255, 0.16),
          inset 0 2px 6px rgba(0, 0, 0, 0.85);
      }

      .arranger-lcd-topbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding-bottom: 6px;
        margin-bottom: 7px;
        border-bottom: 1px solid rgba(68, 175, 235, 0.24);
      }

      .arranger-lcd-brand {
        display: flex;
        align-items: center;
        gap: 7px;
        min-width: 0;
      }

      .arranger-lcd-title {
        font-size: 10px;
        font-weight: 900;
        letter-spacing: 0.9px;
        text-transform: uppercase;
        color: #6ce5ff;
        text-shadow: 0 0 8px rgba(108, 229, 255, 0.35);
      }

      .arranger-lcd-active-readout {
        display: flex;
        align-items: baseline;
        gap: 6px;
        min-width: 0;
        background: rgba(9, 43, 66, 0.55);
        border: 1px solid rgba(92, 214, 255, 0.3);
        border-radius: 6px;
        padding: 3px 8px;
      }

      .arranger-lcd-bank-code {
        font-size: 11px;
        font-weight: 900;
        color: #ffd166;
        letter-spacing: 0.5px;
        flex-shrink: 0;
      }

      .arranger-lcd-bank-name {
        font-size: 12px;
        font-weight: 800;
        color: #eef9ff;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        letter-spacing: 0.3px;
      }

      .arranger-lcd-actions {
        display: flex;
        align-items: center;
        gap: 5px;
        flex-shrink: 0;
      }

      .arranger-rename-bar {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-bottom: 7px;
        padding: 6px 8px;
        border-radius: 7px;
        background: rgba(13, 56, 84, 0.65);
        border: 1px solid #38bdf8;
      }

      .arranger-rename-input {
        flex: 1;
        min-width: 0;
        height: 30px;
        padding: 0 9px;
        border-radius: 6px;
        border: 1px solid #67e8f9;
        background: #04111c;
        color: #f0faff;
        font-size: 12px;
        font-weight: 800;
        letter-spacing: 0.4px;
        text-transform: uppercase;
        outline: none;
      }

      .arranger-rename-input:focus {
        box-shadow: 0 0 0 2px rgba(56, 189, 248, 0.35);
      }

      .arranger-bank-list {
        display: flex;
        flex-direction: column;
        gap: 4px;
        max-height: 154px;
        overflow-y: auto;
        overflow-x: hidden;
        padding-right: 2px;
        -webkit-overflow-scrolling: touch;
      }

      .arranger-bank-list::-webkit-scrollbar {
        width: 5px;
      }

      .arranger-bank-list::-webkit-scrollbar-track {
        background: rgba(4, 16, 26, 0.7);
        border-radius: 4px;
      }

      .arranger-bank-list::-webkit-scrollbar-thumb {
        background: rgba(74, 178, 232, 0.45);
        border-radius: 4px;
      }

      .arranger-bank-row {
        display: grid;
        grid-template-columns: 44px minmax(0, 1fr) auto auto;
        align-items: center;
        gap: 6px;
        width: 100%;
        padding: 6px 8px;
        border-radius: 7px;
        border: 1px solid rgba(64, 150, 204, 0.24);
        background: linear-gradient(90deg, rgba(11, 34, 52, 0.85) 0%, rgba(7, 21, 34, 0.92) 100%);
        color: #cbeaff;
        cursor: pointer;
        text-align: left;
        transition: all 0.12s ease;
      }

      .arranger-bank-row:hover {
        border-color: rgba(108, 229, 255, 0.55);
        background: linear-gradient(90deg, rgba(17, 52, 79, 0.92) 0%, rgba(10, 31, 49, 0.95) 100%);
      }

      .arranger-bank-row.is-selected {
        border-color: #38f285;
        background: linear-gradient(90deg, rgba(16, 66, 62, 0.92) 0%, rgba(8, 34, 42, 0.96) 100%);
        box-shadow: inset 0 0 12px rgba(56, 242, 133, 0.18), 0 0 10px rgba(56, 242, 133, 0.22);
        color: #f4fff9;
      }

      .arranger-bank-badge {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 2px 5px;
        border-radius: 5px;
        font-size: 10px;
        font-weight: 900;
        background: rgba(255, 209, 102, 0.14);
        border: 1px solid rgba(255, 209, 102, 0.35);
        color: #ffd166;
      }

      .arranger-bank-row.is-selected .arranger-bank-badge {
        background: #38f285;
        border-color: #7effb2;
        color: #051810;
      }

      .arranger-bank-row-name {
        font-size: 11.5px;
        font-weight: 800;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        letter-spacing: 0.25px;
      }

      .arranger-bank-meta {
        font-size: 9.5px;
        font-weight: 700;
        color: #7cc4ea;
        background: rgba(6, 24, 38, 0.75);
        border: 1px solid rgba(124, 196, 234, 0.22);
        border-radius: 5px;
        padding: 2px 6px;
        white-space: nowrap;
      }

      .arranger-bank-row.is-selected .arranger-bank-meta {
        color: #9effc7;
        border-color: rgba(56, 242, 133, 0.35);
      }

      .arranger-row-rename-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        border-radius: 5px;
        border: 1px solid rgba(125, 211, 252, 0.35);
        background: rgba(12, 42, 66, 0.85);
        color: #bae6fd;
        font-size: 11px;
        cursor: pointer;
      }

      .arranger-row-rename-btn:hover {
        border-color: #ffd166;
        color: #ffd166;
      }

      #keyboard {
        position: relative;
        display: flex;
        align-items: stretch;
        width: 100%;
        height: 112px;
        overflow-x: auto;
        overflow-y: hidden;
        -webkit-overflow-scrolling: touch;
        background: #090e17;
        border-radius: 8px;
        border: 1px solid #263652;
        padding: 4px 2px 2px;
        user-select: none;
        -webkit-user-select: none;
        touch-action: pan-x;
      }
      #keyboard .key-white {
        position: relative;
        flex: 0 0 36px;
        min-width: 36px;
        height: 100%;
        background: linear-gradient(180deg, #f7faff 0%, #dfe8f5 100%);
        border: 1px solid #1b2638;
        border-radius: 0 0 6px 6px;
        box-sizing: border-box;
        z-index: 1;
        display: flex;
        align-items: flex-end;
        justify-content: center;
        padding-bottom: 6px;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
      }
      #keyboard .key-black {
        position: relative;
        flex: 0 0 22px;
        width: 22px;
        min-width: 22px;
        height: 62%;
        margin-left: -11px;
        margin-right: -11px;
        background: linear-gradient(180deg, #28364d 0%, #0d131f 100%);
        border: 1px solid #070b12;
        border-radius: 0 0 5px 5px;
        box-sizing: border-box;
        z-index: 2;
        display: flex;
        align-items: flex-end;
        justify-content: center;
        padding-bottom: 5px;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
      }
      #keyboard .key-label {
        pointer-events: none;
        font-size: 8.5px;
        line-height: 1.05;
        font-weight: 700;
        writing-mode: vertical-rl;
        transform: rotate(180deg);
        max-height: 78px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        letter-spacing: -0.2px;
      }
      #keyboard .key-white .key-label {
        color: #1c2b45;
      }
      #keyboard .key-black .key-label {
        color: #b8d0f5;
        font-size: 7.5px;
        max-height: 52px;
      }
      #keyboard .key-white.active {
        background: linear-gradient(180deg, #ffffff 0%, #7ce8ff 100%) !important;
        box-shadow: inset 0 -4px 10px rgba(0, 168, 255, 0.45), 0 0 12px rgba(124, 232, 255, 0.55) !important;
      }
      #keyboard .key-black.active {
        background: linear-gradient(180deg, #2d4366 0%, #00b4ff 100%) !important;
        box-shadow: 0 0 14px rgba(0, 180, 255, 0.75) !important;
      }

      .workstation-shell.creator-fullscreen {
        position: fixed !important;
        inset: 0 !important;
        width: 100vw !important;
        height: 100dvh !important;
        max-width: none !important;
        max-height: none !important;
        margin: 0 !important;
        border-radius: 0 !important;
        z-index: 950 !important;
        display: flex !important;
        flex-direction: column !important;
        overflow: hidden !important;
        padding-top: max(6px, env(safe-area-inset-top, 6px)) !important;
        padding-bottom: max(10px, env(safe-area-inset-bottom, 10px)) !important;
        padding-left: max(6px, env(safe-area-inset-left, 6px)) !important;
        padding-right: max(6px, env(safe-area-inset-right, 6px)) !important;
      }
      .workstation-shell.creator-fullscreen .top-transport,
      .workstation-shell.creator-fullscreen .tft-tabs,
      .workstation-shell.creator-fullscreen .tft-panel > .control-block,
      .workstation-shell.creator-fullscreen .keyboard-section {
        display: none !important;
      }
      .workstation-shell.creator-fullscreen .panel-grid,
      .workstation-shell.creator-fullscreen .center-panel,
      .workstation-shell.creator-fullscreen .tft-panel,
      .workstation-shell.creator-fullscreen .tft-screen,
      .workstation-shell.creator-fullscreen .tft-body {
        flex: 1 1 auto !important;
        min-height: 0 !important;
        height: 100% !important;
        max-height: none !important;
        display: flex !important;
        flex-direction: column !important;
        overflow: hidden !important;
      }
      .workstation-shell.creator-fullscreen #tabContent {
        flex: 1 1 auto !important;
        min-height: 0 !important;
        height: 100% !important;
        max-height: none !important;
        overflow: hidden !important;
        display: flex !important;
        flex-direction: column !important;
      }
      .workstation-shell.creator-fullscreen .tft-fixed-col {
        flex: 1 1 auto !important;
        min-height: 0 !important;
        height: 100% !important;
        max-height: none !important;
        display: flex !important;
        flex-direction: column !important;
        overflow: hidden !important;
      }
      .workstation-shell.creator-fullscreen .tft-scroll-col {
        flex: 1 1 auto !important;
        min-height: 0 !important;
        height: auto !important;
        max-height: none !important;
        overflow-y: auto !important;
        overflow-x: hidden !important;
        -webkit-overflow-scrolling: touch !important;
        touch-action: pan-y !important;
        padding-bottom: 56px !important;
      }
      .workstation-shell.creator-fullscreen .seq-grid-scroll {
        --creator-zoom: 1;
        --creator-zoom-x: var(--creator-zoom, 1);
        --creator-zoom-y: var(--creator-zoom, 1);
        min-height: 240px !important;
        max-height: 55dvh !important;
        overflow-y: auto !important;
        overflow-x: auto !important;
        -webkit-overflow-scrolling: touch !important;
        touch-action: pan-y pan-x !important;
      }
      .workstation-shell.creator-fullscreen .seq-row {
        min-height: calc(30px * var(--creator-zoom-y, var(--creator-zoom, 1))) !important;
        height: calc(30px * var(--creator-zoom-y, var(--creator-zoom, 1))) !important;
      }
      .workstation-shell.creator-fullscreen .seq-row-label {
        min-width: calc(82px * var(--creator-zoom-x, var(--creator-zoom, 1))) !important;
        font-size: calc(10px * min(var(--creator-zoom-x, 1), var(--creator-zoom-y, 1))) !important;
      }
      .workstation-shell.creator-fullscreen .seq-cell {
        min-width: calc(22px * var(--creator-zoom-x, var(--creator-zoom, 1))) !important;
        width: calc(22px * var(--creator-zoom-x, var(--creator-zoom, 1))) !important;
        height: 100% !important;
        touch-action: manipulation !important;
        user-select: none !important;
        -webkit-user-select: none !important;
        -webkit-tap-highlight-color: transparent !important;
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
        --creator-zoom: 1;
        --creator-zoom-x: var(--creator-zoom, 1);
        display: flex;
        flex-wrap: nowrap;
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
        touch-action: pan-x !important;
        gap: 4px;
        margin-bottom: 6px;
        padding: 5px;
        background: #101827;
        border-radius: 6px;
        border: 1px solid #2a3a57;
      }
      .creator-melodic-keys .hw-btn.small {
        flex: 0 0 auto;
        min-width: calc(44px * var(--creator-zoom-x, var(--creator-zoom, 1)));
        min-height: calc(32px * var(--creator-zoom-y, var(--creator-zoom, 1)));
        font-size: calc(11px * min(var(--creator-zoom-x, 1), var(--creator-zoom-y, 1)));
      }

      .midi-c2c3-pads {
        --midi-zoom: 1;
        display: flex;
        flex-wrap: nowrap;
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
        gap: 4px;
        padding: 4px;
        background: #0b111c;
        border-radius: 6px;
        border: 1px solid #24334d;
      }
      .midi-c2c3-pads .hw-btn.small {
        flex: 0 0 auto;
        min-height: calc(28px * var(--midi-zoom, 1));
        padding: calc(4px * var(--midi-zoom, 1)) calc(7px * var(--midi-zoom, 1));
        font-size: calc(10.5px * var(--midi-zoom, 1));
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

      .led-indicator {
        display: inline-block;
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: #2b3952;
        border: 1px solid rgba(255, 255, 255, 0.25);
        box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.7);
        flex-shrink: 0;
        transition: all 0.14s ease;
      }
      .led-indicator.on {
        background: #28f07a;
        color: #28f07a;
        animation: ledPulseGlow 1.35s infinite ease-in-out;
      }
      .led-indicator.amber.on {
        background: #ffb703;
        color: #ffb703;
      }
      .led-indicator.red.on {
        background: #ff3b5c;
        color: #ff3b5c;
      }
      .led-indicator.blue.on {
        background: #29a8ff;
        color: #29a8ff;
      }

      .edit-led-switch-pad {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        padding: 6px 12px;
        border-radius: 9px;
        border: 1px solid #3c547a;
        background: linear-gradient(160deg, #182338 0%, #0d1422 100%);
        color: #cfe0ff;
        font-size: 11px;
        font-weight: 800;
        letter-spacing: 0.4px;
        cursor: pointer;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 3px 8px rgba(0, 0, 0, 0.4);
        transition: all 0.14s ease;
      }
      .edit-led-switch-pad.is-on {
        border-color: #29a8ff;
        background: linear-gradient(160deg, #143254 0%, #0a192b 100%);
        color: #eff8ff;
        box-shadow: 0 0 14px rgba(41, 168, 255, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.22);
      }

      .console-mixer-rack {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 8px;
        margin-top: 4px;
      }
      @media (min-width: 640px) {
        .console-mixer-rack {
          grid-template-columns: repeat(8, minmax(0, 1fr));
        }
      }
      .console-channel-strip {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        padding: 8px 5px;
        border-radius: 9px;
        background: linear-gradient(180deg, #162238 0%, #0c1320 100%);
        border: 1px solid #2b3e5e;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 4px 10px rgba(0, 0, 0, 0.35);
      }
      .console-channel-strip.is-solo {
        border-color: #ffb703;
        box-shadow: 0 0 12px rgba(255, 183, 3, 0.28);
      }
      .console-channel-strip.is-muted {
        border-color: #ff3b5c;
        opacity: 0.85;
      }
      .console-ch-title {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        font-size: 10px;
        font-weight: 800;
        color: #e6f0ff;
        letter-spacing: 0.3px;
        white-space: nowrap;
      }
      .console-fader-well {
        height: 118px;
        width: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 6px 0;
        border-radius: 7px;
        background: #080d16;
        border: 1px solid #1e2d47;
        box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.75);
      }
      .vertical-fader {
        writing-mode: vertical-lr;
        direction: rtl;
        appearance: slider-vertical;
        -webkit-appearance: slider-vertical;
        width: 18px;
        height: 104px;
        margin: 0;
        cursor: pointer;
        accent-color: #29a8ff;
      }
      .console-fader-val {
        font-size: 11px;
        font-weight: 700;
        color: #9ec2f5;
        font-variant-numeric: tabular-nums;
      }
      .console-sm-switches {
        display: flex;
        gap: 4px;
        width: 100%;
        justify-content: center;
      }
      .console-sm-switches .hw-btn.small {
        flex: 1;
        min-width: 0;
        padding: 4px 0;
        font-size: 10px;
        font-weight: 800;
      }

      .tft-tab {
        position: relative !important;
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        gap: 7px !important;
        min-height: 36px;
        padding: 6px 12px !important;
        border-radius: 9px !important;
        background: linear-gradient(160deg, #1b2942 0%, #0e1624 100%) !important;
        border: 1px solid #354c73 !important;
        color: #dce8ff !important;
        font-weight: 700 !important;
        box-shadow:
          inset 0 1px 0 rgba(255, 255, 255, 0.14),
          0 4px 10px rgba(0, 0, 0, 0.45) !important;
        transition: transform 0.08s ease, box-shadow 0.14s ease, border-color 0.14s ease, background 0.14s ease !important;
      }
      .tft-tab::before {
        content: "";
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #2f405c;
        border: 1px solid rgba(255, 255, 255, 0.24);
        box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.7);
        flex-shrink: 0;
        transition: all 0.14s ease;
      }
      .tft-tab:active {
        transform: translateY(1px) scale(0.99);
      }
      .tft-tab.active {
        border-color: #38f285 !important;
        background: linear-gradient(160deg, #163b2d 0%, #0b1c15 100%) !important;
        color: #f2fff8 !important;
        box-shadow:
          0 0 14px rgba(56, 242, 133, 0.35),
          inset 0 1px 0 rgba(255, 255, 255, 0.22) !important;
      }
      .tft-tab.active::before {
        background: #38f285;
        color: #38f285;
        animation: ledPulseGlow 1.35s infinite ease-in-out;
      }
      .tft-tab[data-tab="creator"].active {
        border-color: #ff9f1c !important;
        background: linear-gradient(160deg, #3b2610 0%, #1c1208 100%) !important;
        box-shadow:
          0 0 14px rgba(255, 159, 28, 0.35),
          inset 0 1px 0 rgba(255, 255, 255, 0.22) !important;
      }
      .tft-tab[data-tab="creator"].active::before {
        background: #ff9f1c;
        color: #ff9f1c;
      }

      .ots-btn,
      [data-ots],
      #btnOts,
      .btn-ots {
        position: relative !important;
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        gap: 6px !important;
        min-height: 36px;
        padding: 6px 10px !important;
        border-radius: 8px !important;
        background: linear-gradient(165deg, #1b2840 0%, #0f1726 100%) !important;
        border: 1px solid #3c5682 !important;
        color: #eaf2ff !important;
        font-weight: 700 !important;
        box-shadow: inset 0 1px 0 rgba(255,255,255,0.14), 0 4px 10px rgba(0,0,0,0.45) !important;
        transition: transform 0.08s ease, box-shadow 0.14s ease, border-color 0.14s ease !important;
      }
      .ots-btn::before,
      [data-ots]::before {
        content: "";
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #334666;
        border: 1px solid rgba(255,255,255,0.22);
        box-shadow: inset 0 1px 2px rgba(0,0,0,0.65);
        flex-shrink: 0;
      }
      .ots-btn.active::before,
      [data-ots].active::before {
        background: #38f285;
        color: #38f285;
        box-shadow: 0 0 8px #38f285, 0 0 16px #38f285;
      }
      .ots-btn.active,
      [data-ots].active {
        border-color: #38f285 !important;
        background: linear-gradient(165deg, #16382b 0%, #0d1f19 100%) !important;
        box-shadow: 0 0 14px rgba(56, 242, 133, 0.35), inset 0 1px 0 rgba(255,255,255,0.22) !important;
      }

      .pad-btn,
      .tft-pad-card {
        position: relative;
        border-radius: 10px !important;
        border: 1px solid #426399 !important;
        background: linear-gradient(155deg, #1d2d4a 0%, #10192b 100%) !important;
        box-shadow: inset 0 1px 0 rgba(255,255,255,0.16), 0 5px 14px rgba(0,0,0,0.5) !important;
        transition: transform 0.07s ease, box-shadow 0.14s ease, border-color 0.14s ease !important;
      }
      .pad-btn {
        min-height: 44px;
        color: #f4f8ff !important;
        font-weight: 800 !important;
        letter-spacing: 0.4px;
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        gap: 6px !important;
      }
      .pad-btn::after {
        content: "";
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #3a4e70;
        border: 1px solid rgba(255,255,255,0.25);
      }
      .pad-btn.active,
      .pad-btn:active,
      .tft-pad-card.is-editing {
        transform: translateY(1px) scale(0.99);
        border-color: #ff9f1c !important;
        background: linear-gradient(155deg, #3b2610 0%, #1d1309 100%) !important;
        box-shadow: 0 0 16px rgba(255, 159, 28, 0.45), inset 0 1px 0 rgba(255,255,255,0.25) !important;
      }
      .pad-btn.active::after,
      .tft-pad-card.is-editing .led-indicator {
        background: #ff9f1c !important;
        color: #ff9f1c !important;
        box-shadow: 0 0 9px #ff9f1c, 0 0 18px #ff9f1c !important;
      }

      .seq-cell.has-note {
        background: linear-gradient(180deg, #ffb703 0%, #fb5607 100%) !important;
        border-color: #ffd166 !important;
        box-shadow: 0 0 8px rgba(255, 183, 3, 0.5) !important;
      }
      .seq-cell.step-playhead {
        outline: 2px solid #38f285;
        box-shadow: 0 0 12px rgba(56, 242, 133, 0.75) !important;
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
    `;
    document.head.appendChild(styleEl);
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

  function unlockAudioContextSync() {
    if (typeof audio.ensureContext === "function") {
      audio.ensureContext();
    }
    const ctx = audio.ctx || audio.audioCtx || window.audioCtx || null;
    if (ctx && ctx.state === "suspended" && typeof ctx.resume === "function") {
      ctx.resume().catch(() => {});
    }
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

  const MIDI_C2_TO_C3_NOTES = [
    { note: 36, label: "C2" },
    { note: 37, label: "C#2" },
    { note: 38, label: "D2" },
    { note: 39, label: "D#2" },
    { note: 40, label: "E2" },
    { note: 41, label: "F2" },
    { note: 42, label: "F#2" },
    { note: 43, label: "G2" },
    { note: 44, label: "G#2" },
    { note: 45, label: "A2" },
    { note: 46, label: "A#2" },
    { note: 47, label: "B2" },
    { note: 48, label: "C3" }
  ];

  let isPlaying = false;
  let stepTimer = null;
  let currentStep = 0;
  let activeTab = "main";
  let korgEditExpanded = false;
  let creatorChannel = 10;
  let creatorBarView = 0;
  let creatorZoomX = 1.0;
  let creatorZoomY = 1.0;
  let midiMappingZoom = 1.0;
  let isRecording = false;
  let tapTimes = [];
  let libraryFilter = "ALL";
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

  const BANK_COUNT = 15;
  const STORAGE_BANKS_KEY = "psr_sx_memory_banks_15_v1_cmaj";
  const STORAGE_CREATED_STYLES_KEY = "psr_sx_created_styles_v2";
  const STORAGE_WORK_DRAFT_KEY = "psr_sx_active_work_draft_v1";
  const STORAGE_FULL_BACKUP_KEY = "psr_sx_personal_full_backup_v1";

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

  function getActiveScrollElement() {
    const tabEl = document.getElementById("tabContent") || el.tabContent;
    if (!tabEl) return null;
    const cols = Array.from(tabEl.querySelectorAll(".tft-scroll-col"));
    const scrollableCol = cols.find((c) => c.scrollHeight > c.clientHeight + 2);
    if (scrollableCol) return scrollableCol;
    if (tabEl.scrollHeight > tabEl.clientHeight + 2) return tabEl;
    return cols[0] || tabEl;
  }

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
    const scrollCols = tabEl ? Array.from(tabEl.querySelectorAll(".tft-scroll-col")) : [];
    const grids = tabEl ? Array.from(tabEl.querySelectorAll(".seq-grid-scroll")) : [];
    const activeEl = document.activeElement;
    return {
      winY: window.scrollY || window.pageYOffset || 0,
      tabTop: tabEl ? tabEl.scrollTop : 0,
      activeId: activeEl && activeEl.id ? activeEl.id : null,
      cols: scrollCols.map((col, idx) => ({
        idx,
        top: col.scrollTop
      })),
      grids: grids.map((g, idx) => ({
        idx,
        top: g.scrollTop,
        left: g.scrollLeft
      }))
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
          try {
            focusTarget.focus({ preventScroll: true });
          } catch (_) {}
        }
      }
    };

    applyNow();
    requestAnimationFrame(() => {
      applyNow();
      requestAnimationFrame(applyNow);
    });
  }

  (function armScrollGuardOnInteraction() {
    const arm = () => {
      lastArmedScrollSnap = captureScrollPositions();
    };
    document.addEventListener("pointerdown", arm, { capture: true, passive: true });
    document.addEventListener("focusin", arm, { capture: true, passive: true });
  })();

  function ensureMidiChannelMapSafe(ch) {
    const channel = Math.max(1, Math.min(16, Number(ch) || 1));
    if (!sty.midiChannelNotes || typeof sty.midiChannelNotes !== "object") {
      sty.midiChannelNotes = {};
    }
    if (!Array.isArray(sty.midiChannelNotes[channel]) || sty.midiChannelNotes[channel].length !== MIDI_C2_TO_C3_NOTES.length) {
      const existing = Array.isArray(sty.midiChannelNotes[channel]) ? sty.midiChannelNotes[channel] : [];
      sty.midiChannelNotes[channel] = MIDI_C2_TO_C3_NOTES.map((item, idx) => {
        const prev = existing[idx];
        const isAssigned = prev && typeof prev.assigned === "boolean"
          ? prev.assigned
          : (prev && typeof prev.mappedNote === "number" && prev.mappedNote !== item.note);
        return {
          note: item.note,
          mappedNote: isAssigned ? Number(prev.mappedNote) : null,
          assigned: Boolean(isAssigned),
          label: item.label
        };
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

  function setMappedNoteSafe(ch, slotIdx, rawNote) {
    const channel = Math.max(1, Math.min(16, Number(ch) || 1));
    const arr = ensureMidiChannelMapSafe(channel);
    const idx = Math.max(0, Math.min(arr.length - 1, Number(slotIdx) || 0));
    const note = Math.max(0, Math.min(127, Math.round(Number(rawNote) || 0)));
    const fb = MIDI_C2_TO_C3_NOTES[idx] || { note, label: `K${idx + 1}` };

    const updatedItem = {
      note: fb.note,
      mappedNote: note,
      assigned: true,
      label: fb.label
    };
    arr[idx] = updatedItem;
    sty.midiChannelNotes[channel] = arr;

    if (typeof sty.setChannelKeyNote === "function") {
      sty.setChannelKeyNote(channel, idx, note, audio);
      if (Array.isArray(sty.midiChannelNotes?.[channel]) && sty.midiChannelNotes[channel][idx]) {
        sty.midiChannelNotes[channel][idx].mappedNote = note;
        sty.midiChannelNotes[channel][idx].assigned = true;
      }
    }
    if (typeof audio.assignMidiKeyNote === "function") {
      audio.assignMidiKeyNote(channel, idx, note, updatedItem.label);
    }
    return updatedItem;
  }

  function clearSingleMappedNoteSafe(ch, slotIdx) {
    const channel = Math.max(1, Math.min(16, Number(ch) || 1));
    const arr = ensureMidiChannelMapSafe(channel);
    const idx = Math.max(0, Math.min(arr.length - 1, Number(slotIdx) || 0));
    const fb = MIDI_C2_TO_C3_NOTES[idx] || { note: 36 + idx, label: `K${idx + 1}` };

    const clearedItem = {
      note: fb.note,
      mappedNote: null,
      assigned: false,
      label: fb.label
    };
    arr[idx] = clearedItem;
    sty.midiChannelNotes[channel] = arr;

    if (typeof sty.setChannelKeyNote === "function") {
      sty.setChannelKeyNote(channel, idx, fb.note, audio);
      if (Array.isArray(sty.midiChannelNotes?.[channel]) && sty.midiChannelNotes[channel][idx]) {
        sty.midiChannelNotes[channel][idx].mappedNote = null;
        sty.midiChannelNotes[channel][idx].assigned = false;
      }
    }
    if (typeof audio.assignMidiKeyNote === "function") {
      audio.assignMidiKeyNote(channel, idx, fb.note, clearedItem.label);
    }
    return clearedItem;
  }

  function getMidiMappingSnapshot() {
    return {
      midiOctaveShift: sty.midiOctaveShift || 0,
      midiChannelOctaves: JSON.parse(JSON.stringify(sty.midiChannelOctaves || {})),
      midiChannelNotes: JSON.parse(JSON.stringify(sty.midiChannelNotes || {})),
      midiMappingZoom
    };
  }

  function applyMidiMappingSnapshot(snap) {
    if (!snap || typeof snap !== "object") return;
    if (typeof snap.midiMappingZoom === "number") {
      midiMappingZoom = Math.max(0.75, Math.min(1.8, snap.midiMappingZoom));
    }
    if (typeof snap.midiOctaveShift === "number") {
      sty.midiOctaveShift = snap.midiOctaveShift;
      if (typeof audio.setMidiOctaveShift === "function") {
        audio.setMidiOctaveShift(sty.midiOctaveShift);
      }
    }
    if (snap.midiChannelOctaves && typeof snap.midiChannelOctaves === "object") {
      sty.midiChannelOctaves = JSON.parse(JSON.stringify(snap.midiChannelOctaves));
      Object.entries(snap.midiChannelOctaves).forEach(([ch, oct]) => {
        if (typeof audio.setMidiChannelOctave === "function") {
          audio.setMidiChannelOctave(Number(ch), Number(oct));
        }
      });
    }
    if (snap.midiChannelNotes && typeof snap.midiChannelNotes === "object") {
      sty.midiChannelNotes = JSON.parse(JSON.stringify(snap.midiChannelNotes));
      Object.entries(snap.midiChannelNotes).forEach(([ch, list]) => {
        ensureMidiChannelMapSafe(Number(ch));
        if (Array.isArray(list) && typeof audio.assignMidiKeyNote === "function") {
          list.forEach((item, idx) => {
            const targetNote = item?.assigned && typeof item.mappedNote === "number" ? item.mappedNote : item?.note;
            if (typeof targetNote === "number") {
              audio.assignMidiKeyNote(Number(ch), idx, targetNote, item?.label);
            }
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
    if (typeof audio.activateSf2Bank === "function") {
      audio.activateSf2Bank(bankId, true);
    } else {
      audio.sf2Enabled = true;
    }
    state.activeOts = otsIndex;
    state.parts.r1.on = true;

    saveMemoryBanks();
    saveWorkDraft();
    syncOtsBankUi();
  }

  function assignEditedSampleToOts(otsIndex = state.activeOts, padIdx = targetPadForAssign) {
    const oIdx = Math.max(0, Math.min(3, Number(otsIndex) || 0));
    const pIdx = Math.max(0, Math.min(3, Number(padIdx) || 0));
    const bank = getActiveBank();
    if (!bank || !Array.isArray(bank.pads)) return null;
    const padCfg = bank.pads[pIdx] || bank.pads[0];
    if (!padCfg) return null;

    const layers = typeof audio.getPadLayers === "function" ? audio.getPadLayers(pIdx) : [];
    const activeLayer = layers.find((l) => !l.mute) || layers[0] || null;
    const editKey =
      activeLayer?.sourceType === "wav" && activeLayer.wavId
        ? `wav:${activeLayer.wavId}`
        : activeLayer?.uid?.startsWith("sf2:")
        ? `sf2:${activeLayer.uid.slice(4)}`
        : padCfg.sampleUid || `ch:${creatorChannel}`;
    const editCfg = typeof audio.getSampleEditConfig === "function" ? audio.getSampleEditConfig(editKey) : null;

    let sampleUid = padCfg.sampleUid || "";
    let sourceType = padCfg.sourceType || "gm";
    let customProg = padCfg.customSoundProgram ?? null;
    let customName = padCfg.customSoundName || "";
    let customNote = editCfg?.rootKey ?? padCfg.customSoundNote ?? 60;
    let customIsDrum = Boolean(padCfg.customIsDrum);

    if (activeLayer) {
      if (activeLayer.sourceType === "wav" && activeLayer.wavId) {
        sampleUid = `chwav:${activeLayer.wavId}`;
        sourceType = "wav";
        customProg = null;
        customName = `[EDIT WAV] ${activeLayer.name}`;
      } else if (activeLayer.uid?.startsWith("sf2:")) {
        sampleUid = activeLayer.uid;
        sourceType = "sf2";
        customProg = null;
        customName = `[EDIT SF2] ${activeLayer.name}`;
      } else if (activeLayer.uid?.startsWith("gm:")) {
        const pNum = Number(activeLayer.uid.slice(3)) || 0;
        sampleUid = "";
        sourceType = "gm";
        customProg = pNum;
        customName = `[EDIT] ${activeLayer.name}`;
      }
    } else if (audio.drumWavMap?.[selectedSpdDrumNote]) {
      const drumCfg = typeof audio.getDrumWavParams === "function" ? audio.getDrumWavParams(selectedSpdDrumNote) : {};
      sampleUid = "";
      sourceType = "wav";
      customProg = null;
      customName = `[EDIT DRUM ${selectedSpdDrumNote}] ${audio.drumWavNames?.[selectedSpdDrumNote] || "WAV"}`;
      customNote = Math.max(0, Math.min(127, selectedSpdDrumNote + (drumCfg.pitchSemis || 0)));
      customIsDrum = true;
    } else if (!customName) {
      const prog = (sty.channelPrograms && sty.channelPrograms[creatorChannel]) ?? state.parts.r1.program ?? 0;
      customProg = prog;
      customName = formatVoiceLabel(prog, getVoiceMap()[prog]);
    }

    const assignedPadSnapshot = {
      ...padCfg,
      label: padCfg.label || `PAD ${pIdx + 1}`,
      sourceType,
      sampleUid,
      customSoundProgram: customProg,
      customSoundName: customName,
      customSoundNote: customNote,
      customIsDrum,
      sampleEditKey: editKey,
      sampleEditSnapshot: editCfg ? JSON.parse(JSON.stringify(editCfg)) : null
    };

    bank.pads[oIdx] = {
      ...bank.pads[oIdx],
      ...assignedPadSnapshot,
      label: bank.pads[oIdx]?.label || `PAD ${oIdx + 1}`
    };

    state.activeOts = oIdx;
    applyPadConfigToVoice(bank.pads[oIdx]);
    saveMemoryBanks();
    saveWorkDraft();
    syncOtsBankUi();
    notifyUser(`OTS ${oIdx + 1} asignado: ${customName}`);
    return bank.pads[oIdx];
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
        bassEditConfig: typeof audio.getBassEditConfig === "function" ? audio.getBassEditConfig() : audio.bassEditConfig,
        guitarEditConfig: typeof audio.getGuitarEditConfig === "function" ? audio.getGuitarEditConfig() : audio.guitarEditConfig,
        ...getMidiMappingSnapshot()
      };
      localStorage.setItem(STORAGE_WORK_DRAFT_KEY, JSON.stringify(payload));
      if (typeof audio.setStyleCreatorDraft === "function") {
        audio.setStyleCreatorDraft(payload);
      } else if (typeof audio.persistEngineState === "function") {
        audio.persistEngineState();
      }
    } catch (_) {}
  }

  function restoreWorkDraft() {
    try {
      const raw = localStorage.getItem(STORAGE_WORK_DRAFT_KEY);
      const data = raw ? JSON.parse(raw) : (typeof audio.getStyleCreatorDraft === "function" ? audio.getStyleCreatorDraft() : null);
      if (!data) return;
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

    if (typeof audio.exportStyleFile === "function") {
      try {
        const exported = await audio.exportStyleFile(payload, "json");
        const url = URL.createObjectURL(exported.blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = exported.fileName || "respaldo_estilo.json";
        a.click();
        URL.revokeObjectURL(url);
        notifyUser("Respaldo completo descargado.");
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
    notifyUser("Respaldo completo descargado.");
  }

  async function restorePersonalBackupFromFile(file) {
    if (!file) return;
    const text = await file.text();
    const rawData = JSON.parse(text);
    const data = rawData.styleDocument || rawData;

    if (rawData.format === "PSR_SX_STY_BACKUP_V1" && typeof audio.restoreStyleBackupBundle === "function") {
      await audio.restoreStyleBackupBundle(rawData);
    }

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
    if (data.bpm || data.tempo) {
      sty.tempo = Number(data.bpm || data.tempo) || 100;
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
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      if (typeof audio.listSavedStyles === "function") {
        return audio.listSavedStyles().map((d) => ({
          ...(d.document || {}),
          id: d.id,
          name: d.name,
          bpm: d.tempo || 100,
          folder: d.category || "Mis Styles",
          category: d.category || "Mis Styles"
        }));
      }
      return [];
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
    if (!exists && !audio.styleDocuments?.[styleId]) return false;

    createdStyles = createdStyles.filter((s) => s.id !== styleId);
    saveCreatedStyles(createdStyles);

    if (typeof audio.deleteStyleDocument === "function") {
      audio.deleteStyleDocument(styleId).catch(() => {});
    }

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

  function applyBankRename(bankIdx, rawNewName) {
    const idx = Math.max(0, Math.min(state.memoryBanks.length - 1, Number(bankIdx) || 0));
    const bankObj = state.memoryBanks[idx];
    if (!bankObj) return false;
    const cleaned = String(rawNewName || "").trim().toUpperCase().slice(0, 18);
    if (!cleaned) return false;
    bankObj.name = cleaned;
    renamingBankIndex = null;
    saveMemoryBanks();
    saveWorkDraft();
    syncOtsBankUi();
    notifyUser(`${bankObj.id} renombrado a "${bankObj.name}"`);
    return true;
  }

  function syncCreatorFullScreenLayout() {
    const shell = document.querySelector(".workstation-shell");
    const shouldFullScreen = activeTab === "creator";

    el.tabContent = document.getElementById("tabContent") || el.tabContent;

    if (shouldFullScreen && typeof sty.enterCreatorFullScreen === "function") {
      try { sty.enterCreatorFullScreen(); } catch (_) {}
    } else if (!shouldFullScreen && typeof sty.exitCreatorToNormal === "function") {
      try { sty.exitCreatorToNormal(); } catch (_) {}
    }

    if (shell) {
      shell.classList.toggle("creator-fullscreen", shouldFullScreen);
    }
  }

  function applyCreatorZoomToDom() {
    const zx = String(creatorZoomX);
    const zy = String(creatorZoomY);
    const avgPct = Math.round(((creatorZoomX + creatorZoomY) / 2) * 100);
    const lbl = document.getElementById("lblCreatorZoom");
    if (lbl) {
      lbl.textContent =
        Math.abs(creatorZoomX - creatorZoomY) < 0.04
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
    document.querySelectorAll(".midi-c2c3-pads").forEach((node) => {
      node.style.setProperty("--midi-zoom", String(midiMappingZoom));
    });
    const zLbl = document.getElementById("lblMidiZoom");
    if (zLbl) zLbl.textContent = `${Math.round(midiMappingZoom * 100)}%`;
  }

  function bindPinchZoomToContainer(container) {
    if (!container || container.dataset.pinchBound === "1") return;
    container.dataset.pinchBound = "1";

    const pointers = new Map();
    let startDistX = 0;
    let startDistY = 0;
    let startZoomX = creatorZoomX;
    let startZoomY = creatorZoomY;
    let pinchActive = false;

    const clampZoom = (v) => Math.max(0.7, Math.min(2.4, Number(v.toFixed(2))));

    const updateMetrics = () => {
      const pts = Array.from(pointers.values());
      if (pts.length < 2) return;
      const [p1, p2] = pts;
      startDistX = Math.max(24, Math.abs(p1.x - p2.x));
      startDistY = Math.max(24, Math.abs(p1.y - p2.y));
      startZoomX = creatorZoomX;
      startZoomY = creatorZoomY;
      pinchActive = true;
    };

    container.addEventListener(
      "pointerdown",
      (e) => {
        if (e.pointerType === "mouse") return;
        pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pointers.size === 2) {
          updateMetrics();
        }
      },
      { passive: true }
    );

    container.addEventListener(
      "pointermove",
      (e) => {
        if (!pointers.has(e.pointerId)) return;
        pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

        if (pointers.size >= 2) {
          if (!pinchActive) updateMetrics();
          if (e.cancelable) e.preventDefault();

          const [p1, p2] = Array.from(pointers.values());
          const curDistX = Math.max(24, Math.abs(p1.x - p2.x));
          const curDistY = Math.max(24, Math.abs(p1.y - p2.y));
          const ratioX = curDistX / startDistX;
          const ratioY = curDistY / startDistY;

          if (Math.abs(ratioX - 1) > Math.abs(ratioY - 1) * 1.25) {
            creatorZoomX = clampZoom(startZoomX * ratioX);
          } else if (Math.abs(ratioY - 1) > Math.abs(ratioX - 1) * 1.25) {
            creatorZoomY = clampZoom(startZoomY * ratioY);
          } else {
            creatorZoomX = clampZoom(startZoomX * ratioX);
            creatorZoomY = clampZoom(startZoomY * ratioY);
          }
          applyCreatorZoomToDom();
        }
      },
      { passive: false }
    );

    const onPointerEnd = (e) => {
      pointers.delete(e.pointerId);
      if (pointers.size < 2) {
        pinchActive = false;
      }
    };

    container.addEventListener("pointerup", onPointerEnd);
    container.addEventListener("pointercancel", onPointerEnd);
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
    unlockAudioContextSync();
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
    unlockAudioContextSync();
    const midiVel = Math.max(1, Math.min(127, Math.round(velocity * 127)));
    if (typeof audio.play61KeyDrum === "function") {
      return audio.play61KeyDrum(keyNote, midiVel, channel);
    }
    playProDrumNote(keyNote, velocity, stepIndex, channel);
  }

  function playStyleMelodicNote(midiNote, duration, velocity, program, channel = 11, voiceId = null) {
    unlockAudioContextSync();
    const ch = Number(channel);
    const prog = typeof audio.getChannelProgram === "function"
      ? audio.getChannelProgram(ch, program)
      : (Number(program) || 0);
    const isOtherCh = ch >= 13 && typeof sty.getChannelEditConfig === "function";
    const chCfg = isOtherCh ? sty.getChannelEditConfig(ch) : null;

    let shiftedNote = isOtherCh
      ? Math.max(0, Math.min(127, Number(midiNote) + (chCfg.octave || 0) * 12 + (chCfg.pitchSemis || 0)))
      : Number(midiNote);

    if (ch === 11 && typeof audio.getBassEditConfig === "function") {
      const bCfg = audio.getBassEditConfig();
      shiftedNote = Math.max(0, Math.min(127, shiftedNote + (bCfg.octave || 0) * 12));
    } else if (ch === 12 && typeof audio.getGuitarEditConfig === "function") {
      const gCfg = audio.getGuitarEditConfig();
      shiftedNote = Math.max(0, Math.min(127, shiftedNote + (gCfg.octave || 0) * 12));
    }

    const finalDuration = isOtherCh
      ? Math.max(0.08, Number(duration || 0.35) + (chCfg.release || 0.25) * 0.6)
      : Math.max(0.08, Number(duration || 0.35));
    const scaledVel = isOtherCh
      ? Math.max(0.15, Math.min(1.2, (Number(velocity) || 0.85) * (chCfg.volume ?? 1)))
      : Math.max(0.15, Number(velocity) || 0.85);
    const midiVel = Math.max(10, Math.min(127, Math.round(scaledVel * 127)));
    const busType = "accompaniment";

    if (audio.channelSampleMap?.[ch] && typeof audio.playChannelSample === "function") {
      const played = audio.playChannelSample(ch, shiftedNote, finalDuration, midiVel, prog, busType, voiceId);
      if (played) return;
    }

    if (typeof audio.playSynthInstrument === "function") {
      try {
        audio.playSynthInstrument(prog, shiftedNote, finalDuration, midiVel, busType, ch, voiceId);
        return;
      } catch (_) {}
    }

    if (typeof audio.playNote === "function") {
      audio.playNote(shiftedNote, finalDuration, scaledVel, prog, ch === 11 ? "left" : "r1", voiceId);
    }
  }

  function ensurePatternCellArray(sec, ch, step) {
    if (!sty.patterns || typeof sty.patterns !== "object") sty.patterns = {};
    if (!sty.patterns[sec] || typeof sty.patterns[sec] !== "object") sty.patterns[sec] = {};
    const totalSteps = typeof sty.getSectionLength === "function" ? sty.getSectionLength(sec) : 32;
    if (!Array.isArray(sty.patterns[sec][ch])) {
      sty.patterns[sec][ch] = Array.from({ length: totalSteps }, () => []);
    }
    if (!Array.isArray(sty.patterns[sec][ch][step])) {
      sty.patterns[sec][ch][step] = [];
    }
    return sty.patterns[sec][ch][step];
  }

  function toggleGridStepNoteInPlace(cellEl, sec, ch, step, note) {
    unlockAudioContextSync();
    const snap = captureScrollPositions();
    const cellArr = ensurePatternCellArray(sec, ch, step);
    const numericNote = Number(note);
    const wasPresent = cellArr.includes(numericNote);

    if (typeof sty.toggleStepNote === "function") {
      sty.toggleStepNote(sec, ch, step, numericNote);
    }

    const currentArr = ensurePatternCellArray(sec, ch, step);
    if (wasPresent && currentArr.includes(numericNote)) {
      const idx = currentArr.indexOf(numericNote);
      if (idx >= 0) currentArr.splice(idx, 1);
    } else if (!wasPresent && !currentArr.includes(numericNote) && typeof sty.toggleStepNote !== "function") {
      currentArr.push(numericNote);
    }

    const isNowActive = currentArr.includes(numericNote);

    if (cellEl) {
      cellEl.classList.toggle("has-note", isNowActive);
    }

    if (isNowActive) {
      if (ch === 9 || ch === 10) {
        play61KeyDrumNote(numericNote, 0.92, step, ch);
      } else {
        const prog = (sty.channelPrograms && sty.channelPrograms[ch]) ?? (ch === 11 ? 33 : 27);
        playStyleMelodicNote(numericNote, 0.35, 0.9, prog, ch);
      }
    }

    saveWorkDraft();
    restoreScrollPositions(snap);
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
    Object.entries(preset.programs).forEach(([chStr, progVal]) => {
      if (typeof audio.setChannelGmXgProgram === "function") {
        audio.setChannelGmXgProgram(Number(chStr), Number(progVal), { persist: false, clearSample: false });
      }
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
    unlockAudioContextSync();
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

  function syncOtsBankUi() {
    const bank = getActiveBank();
    const screen = document.getElementById("otsBankScreen");
    if (screen && bank) {
      screen.textContent = `${bank.id} • ${bank.name}`;
    }

    document.querySelectorAll(".ots-btn, [data-ots]").forEach((btn) => {
      const idx = Number(btn.dataset.ots);
      if (Number.isNaN(idx)) return;
      const padCfg = bank?.pads?.[idx];
      const soundLabel = padCfg ? getSampleNameByUid(padCfg.sampleUid, padCfg) : "";
      if (soundLabel && soundLabel !== "Sin Asignar") {
        btn.title = `OTS ${idx + 1}: ${soundLabel}`;
      }
      btn.classList.toggle("active", idx === state.activeOts);
    });
  }

  async function stepMemoryBank(delta) {
    const total = state.memoryBanks.length;
    state.activeMemoryBank = (state.activeMemoryBank + delta + total) % total;
    renamingBankIndex = null;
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

    const transposeFn = typeof sty.transposeNote === "function" ? sty.transposeNote.bind(sty) : (n) => n;

    if (isChannelAudible(11)) {
      const bassVol = (state.channelVolumes[11] ?? 112) / 127;
      const bassProg = (sty.channelPrograms && sty.channelPrograms[11]) ?? 33;
      (secData[11]?.[stepIndex] || []).forEach((n) => {
        let transposed = transposeFn(n, sty.currentChord) + state.transpose;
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
        let transposed = transposeFn(n, sty.currentChord) + state.transpose;
        while (transposed < 48) transposed += 12;
        while (transposed > 79) transposed -= 12;
        playStyleMelodicNote(transposed, 0.24, vol * 0.68, prog, ch);
      });
    });

    highlightCreatorStep(stepIndex);
  }

  function startPlayback() {
    if (isPlaying) return;
    unlockAudioContextSync();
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
    if (activeTab === "main") renderTab();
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
    unlockAudioContextSync();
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
      casmConfig: { ...(sty.casmConfig || {}) },
      bassEditConfig: typeof audio.getBassEditConfig === "function" ? audio.getBassEditConfig() : audio.bassEditConfig,
      guitarEditConfig: typeof audio.getGuitarEditConfig === "function" ? audio.getGuitarEditConfig() : audio.guitarEditConfig,
      ...getMidiMappingSnapshot()
    };

    createdStyles = [importedRecord, ...createdStyles.filter((s) => s.id !== id)];
    sty.activePresetId = id;
    saveCreatedStyles(createdStyles);
    saveWorkDraft();

    if (typeof audio.saveStyleDocumentWithBackup === "function") {
      audio.saveStyleDocumentWithBackup(importedRecord, { includeFullMediaBackup: true }).catch(() => {});
    }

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
    const snap = captureScrollPositions(lastArmedScrollSnap);
    targetPadForAssign = padIdx;
    padQuickAssignOpen = true;
    activeTab = "main";
    if (typeof sty.exitCreatorToNormal === "function") sty.exitCreatorToNormal();
    syncCreatorFullScreenLayout();
    document.querySelectorAll(".tft-tab").forEach((b) =>
      b.classList.toggle("active", b.dataset.tab === "main")
    );
    buildFsb61Keyboard();
    renderTab();
    restoreScrollPositions(snap);
  }

  function triggerMemoryPad(padIdx) {
    const snap = captureScrollPositions(lastArmedScrollSnap);
    unlockAudioContextSync();
    targetPadForAssign = padIdx;
    if (padAssignMode) {
      openPadSampleSelector(padIdx);
      return;
    }

    const bank = getActiveBank();
    const padCfg = bank.pads[padIdx];
    if (!padCfg) return;

    const chosenStyle = padCfg.styleId || bank.styleId;
    if (chosenStyle) {
      applyLibraryStyle(chosenStyle, padCfg.section || bank.section || "MAIN A");
    }

    const note = (padCfg.customSoundNote || 60) + state.transpose;

    if (playPadWithMultiLayers(padIdx, note, 105)) {
      // Disparado por capas multi-sample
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

    document.querySelectorAll(".pad-btn").forEach((btn, i) => {
      btn.classList.toggle("active", i === padIdx);
    });
    if (activeTab === "main") {
      renderTab();
      restoreScrollPositions(snap);
    }
  }

  function applyPadConfigToVoice(padCfg) {
    if (!padCfg) return false;

    if (padCfg.sampleEditKey && padCfg.sampleEditSnapshot && typeof audio.setSampleEditConfig === "function") {
      audio.setSampleEditConfig(padCfg.sampleEditKey, padCfg.sampleEditSnapshot);
    }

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
    buildFsb61Keyboard();
    if (activeTab === "main") renderTab();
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
    if (exactMatch && item.assigned && typeof exactMatch.mappedNote === "number") {
      return exactMatch.mappedNote;
    }
    if (typeof audio.resolveMidiNote === "function") {
      return audio.resolveMidiNote(ch, note);
    }
    const chOctOffset = (sty.midiChannelOctaves?.[ch] || 0) * 12;
    const globalOctOffset = sty.midiOctaveShift || 0;
    return Math.max(0, Math.min(127, note + chOctOffset + globalOctOffset));
  }

  function playLeadOrLeftNote(midiNote, velocity = 0.85, midiChannel = null, voiceId = null) {
    unlockAudioContextSync();
    const isExternalMidi = midiChannel !== null && midiChannel !== undefined;
    const baseResolved = isExternalMidi
      ? resolveIncomingMidiNote(midiChannel, midiNote)
      : midiNote + (sty.midiOctaveShift || 0);
    const finalNote = Math.max(0, Math.min(127, baseResolved + state.transpose + state.pitchBendSemis));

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
    if (typeof audio.setQuantizeConfig !== "function") return;
    const q = getQuantizeStateSafe();
    const order = ["off", "1/4", "1/8", "1/12", "1/16"];
    const currentMode = !q.enabled ? "off" : q.resolution || "1/8";
    const nextMode = order[(order.indexOf(currentMode) + 1) % order.length];

    if (nextMode === "off") {
      audio.setQuantizeConfig({ enabled: false, resolution: "1/8" });
      notifyUser("Quantize: OFF");
    } else {
      audio.setQuantizeConfig({ enabled: true, resolution: nextMode });
      notifyUser(`Quantize: ${nextMode}${nextMode === "1/12" ? " (Tresillo)" : ""}`);
    }
    saveWorkDraft();
  }

  function getQuantizedLiveStep(rawStep, secName = sty.currentSection) {
    const totalSteps = typeof sty.getSectionLength === "function" ? sty.getSectionLength(secName) : 32;
    const q = getQuantizeStateSafe();
    if (!q.enabled || !q.quantizeLiveInput || typeof audio.quantizeStepIndex !== "function") {
      return rawStep;
    }
    return audio.quantizeStepIndex(rawStep, totalSteps, q);
  }

  function playPadWithMultiLayers(padIdx, midiNote = 60, velocity = 105) {
    if (typeof audio.getPadLayers !== "function" || typeof audio.triggerMultiSamplePad !== "function") {
      return false;
    }
    const layers = audio.getPadLayers(padIdx);
    if (!Array.isArray(layers) || layers.length === 0) return false;
    return audio.triggerMultiSamplePad(padIdx, midiNote, velocity);
  }

  function getActiveCreatorEditKey() {
    const activeChSample = typeof audio.getChannelSample === "function" ? audio.getChannelSample(creatorChannel) : null;
    if (activeChSample?.type === "wav" && activeChSample.wavId) {
      return `wav:${activeChSample.wavId}`;
    }
    if (activeChSample?.type === "sf2" && activeChSample.bankId !== undefined) {
      return `sf2:${activeChSample.bankId}:${activeChSample.presetIndex ?? 0}`;
    }
    return `ch:${creatorChannel}`;
  }

  function buildKorgAndPadControlsHTML(padIdx = targetPadForAssign) {
    if (typeof audio.getSampleEditConfig !== "function") return "";

    const editKey = getActiveCreatorEditKey();
    const pIdx = Math.max(0, Math.min(3, Number(padIdx) || 0));

    if (!korgEditExpanded) {
      return `
        <div id="korgPadExtensionBox" class="sx-tile" style="margin-bottom:6px;padding:6px;" data-edit-key="${editKey}" data-pad-idx="${pIdx}">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <button type="button" id="btnToggleKorgEditLed" class="edit-led-switch-pad" aria-pressed="false">
              <span class="led-indicator blue"></span>
              <span>EDIT • OFF</span>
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

    const wavOptions = [
      `<option value="">-- WAV actual --</option>`,
      ...wavList.map(
        (w) => `<option value="${w.id}" ${editCfg.zoneA?.wavId === w.id ? "selected" : ""}>${w.name || w.id}</option>`
      )
    ].join("");

    const wavOptionsB = [
      `<option value="">-- WAV actual --</option>`,
      ...wavList.map(
        (w) => `<option value="${w.id}" ${editCfg.zoneB?.wavId === w.id ? "selected" : ""}>${w.name || w.id}</option>`
      )
    ].join("");

    const addableChoices = [
      ...wavList.map((w) => `<option value="wav:${w.id}">[WAV] ${w.name || w.id}</option>`),
      ...sampleLib
        .filter((s) => s.kind === "sf2_preset" || s.uid?.startsWith("sf2:"))
        .map((s) => `<option value="sf2:${s.uid}">[SF2] ${s.name}</option>`),
      `<option value="gm:0">[GM] 001: Acoustic Grand Piano</option>`,
      `<option value="gm:21">[GM] 022: Accordion</option>`,
      `<option value="gm:33">[GM] 034: Electric Bass</option>`
    ].join("");

    const layerSlotsHtml = [0, 1, 2]
      .map((slot) => {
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
            <label style="display:flex;align-items:center;gap:4px;">
              <span>Vol</span>
              <input type="range" min="0" max="1.5" step="0.02" value="${l.volume ?? 0.85}" data-korg-layer-vol="${l.id}" data-pad-idx="${pIdx}" style="width:100%;" />
            </label>
            <button type="button" class="hw-btn small ${l.mute ? "led-red active" : "led-green active"}" data-korg-layer-mute="${l.id}" data-pad-idx="${pIdx}">${l.mute ? "MUTE" : "ON"}</button>
            <button type="button" class="hw-btn small led-red" data-korg-layer-del="${l.id}" data-pad-idx="${pIdx}">✕</button>
          </div>
        `;
      })
      .join("");

    return `
      <div id="korgPadExtensionBox" class="sx-tile" style="margin-bottom:6px;padding:6px;" data-edit-key="${editKey}" data-pad-idx="${pIdx}">
        <div class="sx-tile-header">
          <button type="button" id="btnToggleKorgEditLed" class="edit-led-switch-pad is-on" aria-pressed="true">
            <span class="led-indicator blue on"></span>
            <span>EDIT • ON</span>
          </button>
          <div class="tft-inline-group">
            <label style="display:flex;align-items:center;gap:3px;font-size:11px;">
              <input type="checkbox" id="korgSplitToggle" ${editCfg.splitEnabled ? "checked" : ""} />
              <span>SPLIT</span>
            </label>
            <button type="button" id="btnKorgToOts" class="hw-btn small led-amber active" title="Asignar sample editado a OTS">→ OTS ${state.activeOts + 1}</button>
            <button type="button" id="btnKorgTestEdit" class="hw-btn small led-blue active">▶ TEST</button>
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

        <div id="korgSplitPanel" style="display:${editCfg.splitEnabled ? "block" : "none"};margin-top:6px;padding:6px;border-radius:6px;background:#0d1422;border:1px solid #2b3c58;">
          <div class="spd-controls-grid">
            <label class="spd-control-item">
              <span>SPLIT KEY (A / B) <strong id="lblKorgSplitPt">${editCfg.splitPoint ?? 60}</strong></span>
              <input type="range" id="korgSplitPtSlider" min="24" max="96" step="1" value="${editCfg.splitPoint ?? 60}" />
            </label>
            <label class="spd-control-item">
              <span>ZONA A ROOT</span>
              <input type="number" id="korgZoneARoot" min="0" max="127" value="${editCfg.zoneA?.rootKey ?? 48}" />
            </label>
            <label class="spd-control-item">
              <span>ZONA A WAV</span>
              <select id="korgZoneAWav" class="tft-select-sm">${wavOptions}</select>
            </label>
            <label class="spd-control-item">
              <span>ZONA B WAV / ROOT</span>
              <div class="tft-inline-group">
                <select id="korgZoneBWav" class="tft-select-sm" style="flex:1;">${wavOptionsB}</select>
                <input type="number" id="korgZoneBRoot" min="0" max="127" value="${editCfg.zoneB?.rootKey ?? 72}" style="width:52px;" />
              </div>
            </label>
          </div>
        </div>

        <div style="margin-top:8px;padding-top:6px;border-top:1px solid #26344d;display:flex;flex-direction:column;gap:5px;">
          <div class="sx-tile-header" style="margin-bottom:2px;">
            <span>PAD ${pIdx + 1} CAPAS (MÁX 3 • VOL INDEPENDIENTE)</span>
            <div class="tft-inline-group">
              ${[0, 1, 2, 3]
                .map(
                  (n) => `<button type="button" class="hw-btn small ${n === pIdx ? "led-amber active" : ""}" data-korg-pick-pad="${n}">P${n + 1}</button>`
                )
                .join("")}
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
      const snap = captureScrollPositions(lastArmedScrollSnap);
      korgEditExpanded = !korgEditExpanded;
      if (typeof rerenderCallback === "function") rerenderCallback();
      restoreScrollPositions(snap);
    });

    if (!korgEditExpanded || typeof audio.setSampleEditConfig !== "function") return;

    const editKey = box.dataset.editKey || getActiveCreatorEditKey();
    const pIdx = Number(box.dataset.padIdx || targetPadForAssign || 0);

    const syncKorgValues = (audition = false) => {
      const splitEn = Boolean(document.getElementById("korgSplitToggle")?.checked);
      const splitPanel = document.getElementById("korgSplitPanel");
      if (splitPanel) splitPanel.style.display = splitEn ? "block" : "none";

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
      const splitPt = Number(document.getElementById("korgSplitPtSlider")?.value ?? 60);
      const zAWav = String(document.getElementById("korgZoneAWav")?.value ?? "");
      const zARoot = Number(document.getElementById("korgZoneARoot")?.value ?? 48);
      const zBWav = String(document.getElementById("korgZoneBWav")?.value ?? "");
      const zBRoot = Number(document.getElementById("korgZoneBRoot")?.value ?? 72);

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
        loopEnabled: loopEn,
        splitEnabled: splitEn,
        splitPoint: splitPt,
        zoneA: { wavId: zAWav, rootKey: zARoot },
        zoneB: { wavId: zBWav, rootKey: zBRoot }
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
      setText("lblKorgSplitPt", String(updated.splitPoint ?? 60));

      saveWorkDraft();

      if (audition) {
        const activeChSample = typeof audio.getChannelSample === "function" ? audio.getChannelSample(creatorChannel) : null;
        const wavEntry = activeChSample?.type === "wav"
          ? (audio.channelWavSamples || []).find((w) => w.id === activeChSample.wavId)
          : null;
        if (wavEntry?.buffer && typeof audio.playEditedSampleBuffer === "function") {
          audio.playEditedSampleBuffer(wavEntry.buffer, 60, 0.45, 100, updated);
        } else {
          const prog = (sty.channelPrograms && sty.channelPrograms[creatorChannel]) ?? 27;
          playStyleMelodicNote(60, 0.4, 0.9, prog, creatorChannel);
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
      "korgLoopToggle",
      "korgSplitToggle",
      "korgSplitPtSlider",
      "korgZoneAWav",
      "korgZoneARoot",
      "korgZoneBWav",
      "korgZoneBRoot"
    ].forEach((id) => {
      const elCtrl = document.getElementById(id);
      if (!elCtrl) return;
      elCtrl.addEventListener("input", () => syncKorgValues(id !== "korgTrimStartSlider" && id !== "korgTrimEndSlider"));
      elCtrl.addEventListener("change", () => syncKorgValues(true));
    });

    document.getElementById("btnKorgToOts")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      syncKorgValues(false);
      assignEditedSampleToOts(state.activeOts, pIdx);
      if (typeof rerenderCallback === "function") rerenderCallback();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnKorgTestEdit")?.addEventListener("click", () => {
      syncKorgValues(true);
    });

    box.querySelectorAll("[data-korg-pick-pad]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        targetPadForAssign = Number(btn.dataset.korgPickPad);
        if (typeof rerenderCallback === "function") rerenderCallback();
        restoreScrollPositions(snap);
      });
    });

    const addLayerFromSelector = () => {
      if (typeof audio.addSampleToPad !== "function") return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const selVal = String(document.getElementById("korgNewLayerSource")?.value || "");
      let spec = { sourceType: "gm", name: "001: Piano", volume: 0.85 };

      if (selVal.startsWith("wav:")) {
        const wId = selVal.slice(4);
        const wObj = (audio.channelWavSamples || []).find((w) => w.id === wId);
        spec = {
          sourceType: "wav",
          wavId: wId,
          uid: `wav:${wId}`,
          name: wObj?.name || wId,
          volume: 0.85
        };
      } else if (selVal.startsWith("sf2:")) {
        const uid = selVal.slice(4);
        const sObj = (audio.sampleLibrary || []).find((s) => s.uid === uid);
        spec = {
          sourceType: "sf2",
          uid,
          name: sObj?.name || uid,
          volume: 0.85
        };
      } else if (selVal.startsWith("gm:")) {
        const prog = Number(selVal.slice(3)) || 0;
        spec = {
          sourceType: "gm",
          uid: `gm:${prog}`,
          name: formatVoiceLabel(prog, getVoiceMap()[prog]),
          volume: 0.85
        };
      }

      const res = audio.addSampleToPad(pIdx, spec);
      if (!res?.ok) {
        notifyUser(res?.reason || "Máximo 3 samples por pad.");
        return;
      }
      saveWorkDraft();
      if (typeof rerenderCallback === "function") rerenderCallback();
      restoreScrollPositions(snap);
    };

    box.querySelectorAll("[data-korg-add-layer]").forEach((btn) => {
      btn.addEventListener("click", addLayerFromSelector);
    });

    document.getElementById("btnKorgTriggerPad")?.addEventListener("click", () => {
      if (!playPadWithMultiLayers(pIdx, 60, 105)) {
        triggerMemoryPad(pIdx);
      }
    });

    box.querySelectorAll("[data-korg-layer-vol]").forEach((inp) => {
      inp.addEventListener("input", () => {
        if (typeof audio.updatePadLayer === "function") {
          audio.updatePadLayer(Number(inp.dataset.padIdx), inp.dataset.korgLayerVol, {
            volume: Number(inp.value)
          });
          saveWorkDraft();
        }
      });
    });

    box.querySelectorAll("[data-korg-layer-mute]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (typeof audio.updatePadLayer !== "function" || typeof audio.getPadLayers !== "function") return;
        const snap = captureScrollPositions(lastArmedScrollSnap);
        const padI = Number(btn.dataset.padIdx);
        const lId = btn.dataset.korgLayerMute;
        const cur = audio.getPadLayers(padI).find((x) => x.id === lId);
        audio.updatePadLayer(padI, lId, { mute: !cur?.mute });
        saveWorkDraft();
        if (typeof rerenderCallback === "function") rerenderCallback();
        restoreScrollPositions(snap);
      });
    });

    box.querySelectorAll("[data-korg-layer-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (typeof audio.removePadLayer === "function") {
          const snap = captureScrollPositions(lastArmedScrollSnap);
          audio.removePadLayer(Number(btn.dataset.padIdx), btn.dataset.korgLayerDel);
          saveWorkDraft();
          if (typeof rerenderCallback === "function") rerenderCallback();
          restoreScrollPositions(snap);
        }
      });
    });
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

    const targetRenameIdx = renamingBankIndex !== null ? renamingBankIndex : state.activeMemoryBank;
    const targetRenameBank = state.memoryBanks[targetRenameIdx] || bank;

    const bankListRows = state.memoryBanks
      .map((b, idx) => {
        const isSelected = idx === state.activeMemoryBank;
        const assignedPadsCount = Array.isArray(b.pads)
          ? b.pads.filter((p) => Boolean(p.sampleUid || p.customSoundName)).length
          : 0;
        const linkedStyleName = b.styleId ? getStyleNameById(b.styleId) : "";
        const metaText = linkedStyleName
          ? `STY: ${linkedStyleName}`
          : assignedPadsCount > 0
          ? `${assignedPadsCount}/4 PADS`
          : "EMPTY";

        return `
          <div class="arranger-bank-row ${isSelected ? "is-selected" : ""}" data-mem-bank="${idx}" role="button" tabindex="0">
            <span class="arranger-bank-badge">${b.id}</span>
            <span class="arranger-bank-row-name" title="${b.name}">${b.name}</span>
            <span class="arranger-bank-meta">${metaText}</span>
            <button type="button" class="arranger-row-rename-btn" data-rename-bank-idx="${idx}" title="Renombrar ${b.id}">✎</button>
          </div>
        `;
      })
      .join("");

    const renameInlineHtml =
      renamingBankIndex !== null
        ? `
          <div class="arranger-rename-bar" id="bankRenameInlineBar">
            <span class="arranger-bank-badge">${targetRenameBank.id}</span>
            <input
              type="text"
              id="bankRenameInlineInput"
              class="arranger-rename-input"
              maxlength="18"
              value="${targetRenameBank.name}"
              placeholder="Nombre del bank..."
            />
            <button type="button" id="btnConfirmBankRename" class="hw-btn small led-green active">OK</button>
            <button type="button" id="btnCancelBankRename" class="hw-btn small">✕</button>
          </div>
        `
        : "";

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
        const tag = p.sampleUid?.startsWith("sf2:")
          ? "SF2"
          : p.sampleUid?.startsWith("pad:") || p.sampleUid?.startsWith("chwav:")
          ? "WAV"
          : "GM/XG";
        const isEditing = padQuickAssignOpen && targetPadForAssign === idx;
        const hasSound = Boolean(p.sampleUid || p.customSoundName);
        return `
          <div class="tft-pad-card ${isEditing ? "is-editing" : ""}">
            <button type="button" class="tft-pad-info" data-open-pad-samples="${idx}">
              <div class="tft-pad-title"><span class="led-indicator ${isEditing ? "amber" : "blue"} ${hasSound || isEditing ? "on" : ""}"></span>${p.label} <span class="tft-tag">[${tag}]</span></div>
              <div class="tft-pad-sub">${sName}</div>
            </button>
            <div class="tft-pad-actions">
              <button type="button" class="hw-btn small led-amber active" data-assign-edited-to-ots="${idx}" title="Enviar sample editado de este pad a OTS ${state.activeOts + 1}">→OTS</button>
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
            <span><span class="led-indicator amber on"></span> ASIGNAR → ${bank.id} / ${editingPad.label} (SILENCIOSO)</span>
            <div class="tft-inline-group">
              <button type="button" id="btnQuickAssignToOts" class="hw-btn small led-green active">→ OTS ${state.activeOts + 1}</button>
              <button type="button" id="btnClosePadQuick" class="hw-btn small">✕</button>
            </div>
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

    const otsSelectorOptions = [0, 1, 2, 3]
      .map((i) => `<option value="${i}" ${i === state.activeOts ? "selected" : ""}>OTS ${i + 1}</option>`)
      .join("");

    el.tabContent.innerHTML = `
      <div class="tft-scroll-col">
        <div class="arranger-lcd-module">
          <div class="arranger-lcd-bezel">
            <div class="arranger-lcd-topbar">
              <div class="arranger-lcd-brand">
                <span class="led-indicator green on"></span>
                <span class="arranger-lcd-title">BANK LCD</span>
                <div class="arranger-lcd-active-readout">
                  <span class="arranger-lcd-bank-code">${bank.id}</span>
                  <span class="arranger-lcd-bank-name">${bank.name}</span>
                </div>
              </div>
              <div class="arranger-lcd-actions">
                <button type="button" id="btnRenameActiveBankLcd" class="hw-btn small led-amber active" title="Renombrar banco">✎ RENOMBRAR</button>
                <button type="button" id="btnTogglePadAssignMode" class="hw-btn small ${padAssignMode ? "led-blue active" : ""}">PAD EDIT</button>
                <button type="button" id="btnSaveMemBank" class="hw-btn small led-green active" title="Guardar bancos">💾</button>
              </div>
            </div>

            ${renameInlineHtml}

            <div class="arranger-bank-list" id="arrangerBankList">
              ${bankListRows}
            </div>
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

        <div class="sx-tile" style="margin-bottom:6px;padding:6px;">
          <div class="sx-tile-header">
            <span class="tft-ellipsis"><span class="led-indicator green on"></span> OTS SAMPLE LINK • ${activeOtsLabel}</span>
            <div class="tft-inline-group">
              <select id="homeOtsTargetSel" class="tft-select-sm">${otsSelectorOptions}</select>
              <button type="button" id="btnHomeAssignEditedOts" class="hw-btn small led-green active">ASIGNAR EDITADO → OTS</button>
            </div>
          </div>
        </div>

        ${buildKorgAndPadControlsHTML(targetPadForAssign)}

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

    bindKorgAndPadControlsEvents(() => renderTab());

    // Seleccionar banco desde la lista LCD
    document.querySelectorAll(".arranger-bank-row[data-mem-bank]").forEach((row) => {
      row.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        const nextIdx = Number(row.dataset.memBank);
        if (renamingBankIndex !== null && renamingBankIndex !== nextIdx) {
          renamingBankIndex = nextIdx;
        }
        state.activeMemoryBank = nextIdx;
        const b = getActiveBank();
        if (b.styleId) applyLibraryStyle(b.styleId, b.section || "MAIN A");
        syncOtsBankUi();
        buildFsb61Keyboard();
        renderTab();
        restoreScrollPositions(snap);
      });
    });

    // Renombrar desde el icono ✎ de cualquier fila de la lista
    document.querySelectorAll("[data-rename-bank-idx]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const snap = captureScrollPositions(lastArmedScrollSnap);
        const idx = Number(btn.dataset.renameBankIdx);
        state.activeMemoryBank = idx;
        renamingBankIndex = renamingBankIndex === idx ? null : idx;
        renderTab();
        restoreScrollPositions(snap);
        if (renamingBankIndex !== null) {
          const inp = document.getElementById("bankRenameInlineInput");
          inp?.focus();
          inp?.select();
        }
      });
    });

    // Botón principal RENOMBRAR en la cabecera LCD
    document.getElementById("btnRenameActiveBankLcd")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      if (renamingBankIndex === state.activeMemoryBank) {
        renamingBankIndex = null;
      } else {
        renamingBankIndex = state.activeMemoryBank;
      }
      renderTab();
      restoreScrollPositions(snap);
      if (renamingBankIndex !== null) {
        const inp = document.getElementById("bankRenameInlineInput");
        inp?.focus();
        inp?.select();
      }
    });

    const commitInlineRename = () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const inp = document.getElementById("bankRenameInlineInput");
      const idx = renamingBankIndex !== null ? renamingBankIndex : state.activeMemoryBank;
      if (inp && inp.value.trim()) {
        applyBankRename(idx, inp.value);
      } else {
        renamingBankIndex = null;
      }
      renderTab();
      restoreScrollPositions(snap);
    };

    document.getElementById("btnConfirmBankRename")?.addEventListener("click", commitInlineRename);

    document.getElementById("bankRenameInlineInput")?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        commitInlineRename();
      } else if (e.key === "Escape") {
        e.preventDefault();
        const snap = captureScrollPositions(lastArmedScrollSnap);
        renamingBankIndex = null;
        renderTab();
        restoreScrollPositions(snap);
      }
    });

    document.getElementById("btnCancelBankRename")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      renamingBankIndex = null;
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("homeOtsTargetSel")?.addEventListener("change", (e) => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      state.activeOts = Number(e.target.value);
      syncOtsBankUi();
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnHomeAssignEditedOts")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      assignEditedSampleToOts(state.activeOts, targetPadForAssign);
      buildFsb61Keyboard();
      renderTab();
      restoreScrollPositions(snap);
    });

    document.querySelectorAll("[data-assign-edited-to-ots]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        const pIdx = Number(btn.dataset.assignEditedToOts);
        targetPadForAssign = pIdx;
        assignEditedSampleToOts(state.activeOts, pIdx);
        buildFsb61Keyboard();
        renderTab();
        restoreScrollPositions(snap);
      });
    });

    document.getElementById("btnQuickAssignToOts")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      assignEditedSampleToOts(state.activeOts, targetPadForAssign);
      buildFsb61Keyboard();
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("mainTabStyFile")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file) return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      await handleImportedStyFile(file);
      notifyUser(`Style cargado: ${sty.styleName}`);
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("bankStyleSelect")?.addEventListener("change", (e) => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const b = getActiveBank();
      b.styleId = e.target.value;
      saveMemoryBanks();
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnApplyBankStyleNow")?.addEventListener("click", () => {
      const b = getActiveBank();
      if (b.styleId) applyLibraryStyle(b.styleId, b.section || "MAIN A");
    });

    document.getElementById("btnTogglePadAssignMode")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      padAssignMode = !padAssignMode;
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnSaveMemBank")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const bankObj = getActiveBank();
      saveMemoryBanks();
      saveWorkDraft();
      syncOtsBankUi();
      notifyUser(`Banco ${bankObj.id} (${bankObj.name}) guardado.`);
      renderTab();
      restoreScrollPositions(snap);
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
      const snap = captureScrollPositions(lastArmedScrollSnap);
      padQuickAssignOpen = false;
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("quickPadSampleSel")?.addEventListener("change", (e) => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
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
      } else if (val.startsWith("lib:")) {
        const uid = val.slice(4);
        const item = sampleLibrary.find((s) => s.uid === uid);
        padCfg.sourceType = uid.startsWith("sf2:") ? "sf2" : "wav";
        padCfg.sampleUid = uid;
        padCfg.customSoundProgram = null;
        padCfg.customSoundName = item ? item.name : "Sample";
        padCfg.customSoundNote = 60;
        padCfg.customIsDrum = false;
      }
      saveMemoryBanks();
      saveWorkDraft();
      syncOtsBankUi();
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("quickSf2File")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file || typeof audio.loadSf2File !== "function") return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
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
          saveMemoryBanks();
          syncOtsBankUi();
        }
        buildFsb61Keyboard();
        notifyUser(`SF2 cargado: ${bank.name}`);
        renderTab();
        restoreScrollPositions(snap);
      } catch (err) {
        notifyUser(err.message);
      }
    });

    document.getElementById("quickWavFile")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file || typeof audio.loadAudioFile !== "function") return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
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
          saveMemoryBanks();
          saveWorkDraft();
          syncOtsBankUi();
        }
        targetPadForAssign = findNextFreePadSlot(b, (slotIdx + 1) % b.pads.length);
        notifyUser(`WAV asignado a PAD ${slotIdx + 1}`);
        renderTab();
        restoreScrollPositions(snap);
      } catch (err) {
        notifyUser("No se pudo cargar el WAV: " + err.message);
      }
    });

    document.getElementById("selSf2R1")?.addEventListener("change", (e) => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const val = Number(e.target.value);
      if (audio.sf2Assignments) audio.sf2Assignments.r1 = val;
      audio.sf2Enabled = val >= 0;
      if (val >= 0 && audio.activeSf2BankId) {
        const presetName = audio.sf2Presets?.[val]?.name || "";
        assignSf2PresetToOtsAndSave(state.activeOts, audio.activeSf2BankId, val, presetName);
      }
      buildFsb61Keyboard();
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("selVoiceR1")?.addEventListener("change", (e) => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const prog = Number(e.target.value);
      if (typeof audio.selectGmXgProgram === "function") audio.selectGmXgProgram(prog, "r1");
      state.parts.r1.program = prog;
      buildFsb61Keyboard();
      renderTab();
      restoreScrollPositions(snap);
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
      .map(
        (p, idx) =>
          `<button type="button" class="hw-btn small ${
            idx === targetPadForAssign ? "led-blue active" : ""
          }" data-snd-pad-slot="${idx}"><span class="led-indicator blue ${idx === targetPadForAssign ? "on" : ""}"></span>${p.label}</button>`
      )
      .join("");

    el.tabContent.innerHTML = `
      <div class="tft-fixed-col">
        <div class="sx-tile-header">
          <span class="tft-ellipsis">PAD &amp; VOICE — ${bank.id}</span>
          <div class="tft-inline-group">
            <button type="button" id="btnSoundsAssignToOts" class="hw-btn small led-green active">→ OTS ${state.activeOts + 1}</button>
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
    `;

    document.getElementById("btnSoundsAssignToOts")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      assignEditedSampleToOts(state.activeOts, targetPadForAssign);
      buildFsb61Keyboard();
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("soundsTabSty")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file) return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      await handleImportedStyFile(file);
      notifyUser(`Style cargado: ${sty.styleName}`);
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("sndBankSelect")?.addEventListener("change", (e) => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      state.activeMemoryBank = Number(e.target.value);
      syncOtsBankUi();
      renderTab();
      restoreScrollPositions(snap);
    });

    document.querySelectorAll("[data-snd-pad-slot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        targetPadForAssign = Number(btn.dataset.sndPadSlot);
        renderTab();
        restoreScrollPositions(snap);
      });
    });

    document.getElementById("btnSaveSoundsBank")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const bankObj = getActiveBank();
      const customName = prompt(`Guardar ${bankObj.id} con nombre:`, bankObj.name);
      if (customName && customName.trim()) {
        bankObj.name = customName.trim().toUpperCase().slice(0, 18);
      }
      saveMemoryBanks();
      saveWorkDraft();
      syncOtsBankUi();
      notifyUser(`Banco ${bankObj.id} guardado.`);
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("soundsTabSf2")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file || typeof audio.loadSf2File !== "function") return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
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
        renderTab();
        restoreScrollPositions(snap);
      } catch (err) {
        notifyUser(err.message);
      }
    });

    document.getElementById("soundsTabWav")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file || typeof audio.loadAudioFile !== "function") return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      try {
        const b = getActiveBank();
        const slotIdx = findNextFreePadSlot(b, targetPadForAssign);
        targetPadForAssign = slotIdx;
        const res = await audio.loadAudioFile(file, "pad", slotIdx);
        if (b.pads[slotIdx]) {
          b.pads[slotIdx].sourceType = "wav";
          b.pads[slotIdx].sampleUid = `pad:${slotIdx}`;
          b.pads[slotIdx].customSoundName = `[WAV] ${res.name}`;
          saveMemoryBanks();
          saveWorkDraft();
          syncOtsBankUi();
        }
        targetPadForAssign = findNextFreePadSlot(b, (slotIdx + 1) % b.pads.length);
        notifyUser(`WAV asignado a PAD ${slotIdx + 1}`);
        renderTab();
        restoreScrollPositions(snap);
      } catch (err) {
        notifyUser("No se pudo cargar el WAV: " + err.message);
      }
    });

    document.getElementById("soundsTabSf2Preset")?.addEventListener("change", (e) => {
      const uid = e.target.value;
      if (uid && typeof audio.playSampleLibraryItem === "function") {
        unlockAudioContextSync();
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
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const item = sampleLibrary.find((s) => s.uid === uid);
      const b = getActiveBank();
      if (b.pads[targetPadForAssign]) {
        b.pads[targetPadForAssign].sourceType = "sf2";
        b.pads[targetPadForAssign].sampleUid = uid;
        b.pads[targetPadForAssign].customSoundProgram = null;
        b.pads[targetPadForAssign].customSoundName = item ? `[SF2] ${item.name}` : "Preset SF2";
        b.pads[targetPadForAssign].customSoundNote = 60;
        b.pads[targetPadForAssign].customIsDrum = false;
        saveMemoryBanks();
        saveWorkDraft();
        syncOtsBankUi();
        notifyUser(`Preset asignado a ${b.pads[targetPadForAssign].label}`);
        renderTab();
        restoreScrollPositions(snap);
      }
    });

    document.querySelectorAll("[data-snd-folder]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        activeSoundFolder = btn.dataset.sndFolder;
        renderTab();
        restoreScrollPositions(snap);
      });
    });

    document.getElementById("soundFilterInput")?.addEventListener("input", (e) => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      soundSearchQuery = e.target.value;
      const selStart = e.target.selectionStart;
      renderTab();
      restoreScrollPositions(snap);
      const nextInput = document.getElementById("soundFilterInput");
      if (nextInput) {
        nextInput.focus({ preventScroll: true });
        if (typeof selStart === "number") nextInput.setSelectionRange(selStart, selStart);
      }
    });

    document.querySelectorAll("[data-preview-prog]").forEach((btn) => {
      btn.addEventListener("click", () => {
        unlockAudioContextSync();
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
        const snap = captureScrollPositions(lastArmedScrollSnap);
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
          saveMemoryBanks();
          saveWorkDraft();
          syncOtsBankUi();
          renderTab();
          restoreScrollPositions(snap);
        }
      });
    });
  }

  function renderMixerTab() {
    const labels = {
      9: "BAT 2", 10: "BAT 1", 11: "BASS", 12: "GUITAR",
      13: "KEYS", 14: "STRINGS", 15: "BRASS", 16: "ACCORD"
    };
    const strips = [10, 9, 11, 12, 13, 14, 15, 16]
      .map((ch) => {
        const isMuted = Boolean(state.channelMuted[ch]);
        const isSolo = Boolean(state.channelSolo[ch]);
        const ledColor = isMuted ? "red" : isSolo ? "amber" : "green";
        const ledOn = isSolo || !isMuted;
        return `
        <div class="console-channel-strip ${isSolo ? "is-solo" : ""} ${isMuted ? "is-muted" : ""}">
          <span class="console-ch-title"><span class="led-indicator ${ledColor} ${ledOn ? "on" : ""}"></span>${labels[ch]}</span>
          <div class="console-fader-well">
            <input type="range" class="vertical-fader" min="0" max="127" value="${state.channelVolumes[ch]}" data-mix-ch="${ch}" aria-label="${labels[ch]} volumen" />
          </div>
          <span class="console-fader-val" id="mixVal_${ch}">${state.channelVolumes[ch]}</span>
          <div class="console-sm-switches">
            <button type="button" class="hw-btn small ${isSolo ? "led-amber active" : ""}" data-mix-solo="${ch}" title="Solo CH ${ch}">SOLO</button>
            <button type="button" class="hw-btn small ${isMuted ? "led-red active" : ""}" data-mix-mute="${ch}" title="Mute CH ${ch}">MUTE</button>
          </div>
        </div>`;
      })
      .join("");

    const bassCfg = typeof audio.getBassEditConfig === "function" ? audio.getBassEditConfig() : audio.bassEditConfig;
    const guitarCfg = typeof audio.getGuitarEditConfig === "function" ? audio.getGuitarEditConfig() : audio.guitarEditConfig;
    const engineVols = {
      drums: Math.round((audio.drumVolume ?? 0.92) * 100),
      acc: Math.round((audio.accompanimentVolume ?? 0.78) * 100),
      lead: Math.round((audio.leadVolume ?? 0.88) * 100),
      rev: Math.round((audio.reverbAmount ?? 0.22) * 100),
      del: Math.round((audio.delayAmount ?? 0.14) * 100)
    };

    el.tabContent.innerHTML = `
      <div class="tft-scroll-col">
        <div class="sx-tile-header">
          <span><span class="led-indicator blue on"></span> CONSOLA STYLE MIXER &amp; AUDIO ENGINE</span>
          <div class="tft-inline-group">
            <button type="button" id="btnEngineAssignOts" class="hw-btn small led-green active">→ OTS ${state.activeOts + 1}</button>
            <button type="button" id="btnMuteEngine" class="hw-btn small ${audio.isMuted ? "led-red active" : ""}">${audio.isMuted ? "UNMUTE" : "MUTE ALL"}</button>
            <button type="button" id="btnResetMixEq" class="hw-btn small">RESET</button>
          </div>
        </div>

        <div class="sx-tile" style="margin-bottom:6px;">
          <div class="sx-tile-header"><span>CANALES VERTICALES (SOLO / MUTE)</span><span>0–127</span></div>
          <div class="console-mixer-rack">${strips}</div>
        </div>

        <div class="sx-tile" style="margin-bottom:6px;">
          <div class="sx-tile-header"><span>BUSES Y FX MOTOR AUDIO</span><span>REVERB / DELAY</span></div>
          <div class="spd-controls-grid">
            <label class="spd-control-item">
              <span>DRUMS BUS <strong>${engineVols.drums}%</strong></span>
              <input type="range" min="0" max="1.5" step="0.02" value="${audio.drumVolume ?? 0.92}" id="engBusDrums" />
            </label>
            <label class="spd-control-item">
              <span>ACCOMP BUS <strong>${engineVols.acc}%</strong></span>
              <input type="range" min="0" max="1.5" step="0.02" value="${audio.accompanimentVolume ?? 0.78}" id="engBusAcc" />
            </label>
            <label class="spd-control-item">
              <span>LEAD BUS <strong>${engineVols.lead}%</strong></span>
              <input type="range" min="0" max="1.5" step="0.02" value="${audio.leadVolume ?? 0.88}" id="engBusLead" />
            </label>
            <label class="spd-control-item">
              <span>REVERB / DELAY <strong>${engineVols.rev}% / ${engineVols.del}%</strong></span>
              <div class="tft-inline-group">
                <input type="range" min="0" max="1" step="0.02" value="${audio.reverbAmount ?? 0.22}" id="engFxRev" style="flex:1;" />
                <input type="range" min="0" max="1" step="0.02" value="${audio.delayAmount ?? 0.14}" id="engFxDel" style="flex:1;" />
              </div>
            </label>
          </div>
        </div>

        <div class="sx-tile" style="margin-bottom:6px;">
          <div class="sx-tile-header"><span>BASS &amp; GUITAR ENGINE (FUERA DE CREATOR)</span><span>OCT / COMP / FX</span></div>
          <div class="spd-controls-grid">
            <label class="spd-control-item">
              <span>BASS VOL / COMP <strong>${Math.round((bassCfg.volume ?? 1) * 100)}% / ${Math.round((bassCfg.compAmount ?? 0.45) * 100)}%</strong></span>
              <div class="tft-inline-group">
                <input type="range" min="0" max="1.5" step="0.02" value="${bassCfg.volume ?? 1}" id="engBassVol" style="flex:1;" />
                <input type="range" min="0" max="1" step="0.02" value="${bassCfg.compAmount ?? 0.45}" id="engBassComp" style="flex:1;" />
              </div>
            </label>
            <label class="spd-control-item">
              <span>GUITAR DRIVE / CHORUS <strong>${Math.round((guitarCfg.driveAmount ?? 0.12) * 100)}% / ${Math.round((guitarCfg.chorusMix ?? 0.25) * 100)}%</strong></span>
              <div class="tft-inline-group">
                <input type="range" min="0" max="1" step="0.02" value="${guitarCfg.driveAmount ?? 0.12}" id="engGtrDrive" style="flex:1;" />
                <input type="range" min="0" max="1" step="0.02" value="${guitarCfg.chorusMix ?? 0.25}" id="engGtrChorus" style="flex:1;" />
              </div>
            </label>
          </div>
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

        ${buildKorgAndPadControlsHTML(targetPadForAssign)}
      </div>
    `;

    bindKorgAndPadControlsEvents(() => renderTab());

    document.getElementById("btnEngineAssignOts")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      assignEditedSampleToOts(state.activeOts, targetPadForAssign);
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnMuteEngine")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      if (typeof audio.toggleMute === "function") audio.toggleMute();
      renderTab();
      restoreScrollPositions(snap);
    });

    const syncEngineBuses = () => {
      if (typeof audio.setChannelVolumes === "function") {
        audio.setChannelVolumes({
          drums: Number(document.getElementById("engBusDrums")?.value ?? 0.92),
          accompaniment: Number(document.getElementById("engBusAcc")?.value ?? 0.78),
          lead: Number(document.getElementById("engBusLead")?.value ?? 0.88),
          reverb: Number(document.getElementById("engFxRev")?.value ?? 0.22),
          delay: Number(document.getElementById("engFxDel")?.value ?? 0.14)
        });
      }
    };

    ["engBusDrums", "engBusAcc", "engBusLead", "engFxRev", "engFxDel"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", syncEngineBuses);
    });

    document.getElementById("engBassVol")?.addEventListener("input", (e) => {
      if (typeof audio.setBassEditConfig === "function") {
        audio.setBassEditConfig({ volume: Number(e.target.value) });
        saveWorkDraft();
      }
    });
    document.getElementById("engBassComp")?.addEventListener("input", (e) => {
      if (typeof audio.setBassEditConfig === "function") {
        audio.setBassEditConfig({ compAmount: Number(e.target.value) });
        saveWorkDraft();
      }
    });
    document.getElementById("engGtrDrive")?.addEventListener("input", (e) => {
      if (typeof audio.setGuitarEditConfig === "function") {
        audio.setGuitarEditConfig({ driveAmount: Number(e.target.value) });
        saveWorkDraft();
      }
    });
    document.getElementById("engGtrChorus")?.addEventListener("input", (e) => {
      if (typeof audio.setGuitarEditConfig === "function") {
        audio.setGuitarEditConfig({ chorusMix: Number(e.target.value) });
        saveWorkDraft();
      }
    });

    document.querySelectorAll("[data-eq-band]").forEach((slider) => {
      slider.addEventListener("input", (e) => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        const band = e.target.dataset.eqBand;
        const val = Number(e.target.value);
        state.eq[band] = val;
        if (typeof audio.setStyleEq === "function") audio.setStyleEq(band, val);
        renderTab();
        restoreScrollPositions(snap);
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
        const snap = captureScrollPositions(lastArmedScrollSnap);
        toggleChannelMute(Number(btn.dataset.mixMute));
        renderTab();
        restoreScrollPositions(snap);
      });
    });

    document.querySelectorAll("[data-mix-solo]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        toggleChannelSolo(Number(btn.dataset.mixSolo));
        renderTab();
        restoreScrollPositions(snap);
      });
    });

    document.getElementById("btnResetMixEq")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      state.eq = { low: 0, mid: 0, high: 0 };
      if (typeof audio.setStyleEq === "function") {
        audio.setStyleEq("low", 0);
        audio.setStyleEq("mid", 0);
        audio.setStyleEq("high", 0);
      }
      if (typeof audio.resetBassEditConfig === "function") audio.resetBassEditConfig();
      if (typeof audio.resetGuitarEditConfig === "function") audio.resetGuitarEditConfig();
      [9, 10, 11, 12, 13, 14, 15, 16].forEach((ch) => {
        state.channelMuted[ch] = false;
        state.channelSolo[ch] = false;
      });
      renderTab();
      restoreScrollPositions(snap);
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
                  <div class="tft-lib-title tft-ellipsis"><span class="led-indicator blue ${st.id === sty.activePresetId ? "on" : ""}"></span>${st.name} <span class="tft-bpm">(${st.bpm} BPM)</span></div>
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
      const snap = captureScrollPositions(lastArmedScrollSnap);
      try {
        const res = await audio.loadAudioFile(file, "song", 0);
        notifyUser(`Canción cargada: ${res.name}`);
        renderTab();
        restoreScrollPositions(snap);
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
      const snap = captureScrollPositions(lastArmedScrollSnap);
      try {
        await restorePersonalBackupFromFile(file);
        restoreScrollPositions(snap);
        notifyUser("Respaldo restaurado: .STY, instrumentos (.WAV/.SF2) y mapeo MIDI.");
      } catch (err) {
        notifyUser("Error al restaurar respaldo: " + err.message);
      }
    });

    document.getElementById("filesStyleFolderSel")?.addEventListener("change", (e) => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      libraryFilter = e.target.value;
      if (libraryFilter !== "ALL") creatorStyleFolder = libraryFilter;
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnCreateFolderFiles")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const folderName = prompt("Nombre de la carpeta de styles:", creatorStyleFolder);
      if (folderName && folderName.trim()) {
        creatorStyleFolder = folderName.trim().slice(0, 24);
        libraryFilter = creatorStyleFolder;
        saveCurrentStyleToFolder(creatorStyleFolder);
        renderTab();
        restoreScrollPositions(snap);
      }
    });

    document.getElementById("filesBankSelect")?.addEventListener("change", (e) => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      state.activeMemoryBank = Number(e.target.value);
      syncOtsBankUi();
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("filesBankStyleSel")?.addEventListener("change", (e) => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      getActiveBank().styleId = e.target.value;
      saveMemoryBanks();
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnRenameBankFiles")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const b = getActiveBank();
      const customName = prompt(`Nombre para ${b.id}:`, b.name);
      if (customName && customName.trim()) {
        applyBankRename(state.activeMemoryBank, customName);
        renderTab();
        restoreScrollPositions(snap);
      }
    });

    document.querySelectorAll("[data-lib-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        libraryFilter = btn.dataset.libCat;
        if (libraryFilter !== "ALL") creatorStyleFolder = libraryFilter;
        renderTab();
        restoreScrollPositions(snap);
      });
    });

    document.querySelectorAll("[data-load-lib-style]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        applyLibraryStyle(btn.dataset.loadLibStyle, "MAIN A");
        notifyUser(`Style aplicado: ${sty.styleName}`);
        renderTab();
        restoreScrollPositions(snap);
      });
    });

    document.querySelectorAll("[data-delete-lib-style]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        const stId = btn.dataset.deleteLibStyle;
        deleteCreatedStyle(stId);
        notifyUser("Style eliminado.");
        renderTab();
        restoreScrollPositions(snap);
      });
    });

    document.getElementById("selActiveSf2Bank")?.addEventListener("change", (e) => {
      if (e.target.value && typeof audio.activateSf2Bank === "function") {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        audio.activateSf2Bank(e.target.value, true);
        assignSf2PresetToOtsAndSave(
          state.activeOts,
          e.target.value,
          0,
          audio.sf2Presets?.[0]?.name || ""
        );
        buildFsb61Keyboard();
        renderTab();
        restoreScrollPositions(snap);
      }
    });

    document.getElementById("fileSf2")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file || typeof audio.loadSf2File !== "function") return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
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
        renderTab();
        restoreScrollPositions(snap);
      } catch (err) {
        notifyUser(err.message);
      }
    });

    document.getElementById("fileSty")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file) return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      await handleImportedStyFile(file);
      notifyUser(`Style cargado: ${sty.styleName}`);
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("filePad")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file || typeof audio.loadAudioFile !== "function") return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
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
        renderTab();
        restoreScrollPositions(snap);
      } catch (err) {
        notifyUser("No se pudo cargar el WAV: " + err.message);
      }
    });

    document.querySelectorAll("[data-pad-unified-sel]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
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
        renderTab();
        restoreScrollPositions(snap);
      });
    });

    document.getElementById("btnSavePadAssign")?.addEventListener("click", () => {
      saveMemoryBanks();
      saveWorkDraft();
      syncOtsBankUi();
      notifyUser(`Guardado en ${getActiveBank().id} (${getActiveBank().name}).`);
    });
  }

  function formatMidiNoteName(midi) {
    const names = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
    const n = Number(midi) || 0;
    const oct = Math.floor(n / 12) - 1;
    return `${names[((n % 12) + 12) % 12]}${oct} (${n})`;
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
    const highNote = ch === 11 ? 72 : 84;
    const lowNote = ch === 11 ? 24 : 36;
    const list = [];
    for (let midi = highNote; midi >= lowNote; midi--) {
      list.push({ label: formatMidiNoteName(midi), note: midi });
    }
    return list;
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

  function getC2ToC3SlotsForChannel(ch) {
    const mapped = getMappedNotesSafe(ch);
    return MIDI_C2_TO_C3_NOTES.map((baseItem, idx) => {
      const existing = mapped[idx];
      const baseNote = typeof existing?.note === "number" ? existing.note : baseItem.note;
      const isAssigned = Boolean(existing?.assigned && typeof existing?.mappedNote === "number");
      return {
        slotIndex: idx,
        label: baseItem.label,
        baseNote,
        mappedNote: isAssigned ? Number(existing.mappedNote) : null,
        assigned: isAssigned
      };
    });
  }

  function bindMidiMappingEvents() {
    const box = document.getElementById("midiMappingBox");
    if (!box) return;

    box.querySelector("#btnMidiLearn")?.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const snap = captureScrollPositions(lastArmedScrollSnap);
      midiLearnActive = !midiLearnActive;
      notifyUser(
        midiLearnActive
          ? `MIDI LEARN activo en CH ${midiMappingChannel}, cuadro ${midiMappingSlot + 1}: toca una tecla o nota.`
          : "MIDI LEARN desactivado."
      );
      refreshMidiMappingBoxInPlace(snap);
    });

    box.querySelector("#btnMidiOctDown")?.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const snap = captureScrollPositions(lastArmedScrollSnap);
      if (typeof sty.stepMidiOctave === "function") {
        sty.stepMidiOctave(-1, audio);
      } else {
        sty.midiOctaveShift = Math.max(-48, (sty.midiOctaveShift || 0) - 12);
      }
      saveWorkDraft();
      refreshMidiMappingBoxInPlace(snap);
    });

    box.querySelector("#btnMidiOctUp")?.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const snap = captureScrollPositions(lastArmedScrollSnap);
      if (typeof sty.stepMidiOctave === "function") {
        sty.stepMidiOctave(1, audio);
      } else {
        sty.midiOctaveShift = Math.min(48, (sty.midiOctaveShift || 0) + 12);
      }
      saveWorkDraft();
      refreshMidiMappingBoxInPlace(snap);
    });

    box.querySelector("#btnMidiZoomOut")?.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      midiMappingZoom = Math.max(0.75, Number((midiMappingZoom - 0.15).toFixed(2)));
      applyMidiZoomToDom();
      saveWorkDraft();
    });

    box.querySelector("#btnMidiZoomIn")?.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      midiMappingZoom = Math.min(1.8, Number((midiMappingZoom + 0.15).toFixed(2)));
      applyMidiZoomToDom();
      saveWorkDraft();
    });

    box.querySelector("#lblMidiZoom")?.addEventListener("dblclick", (e) => {
      e.preventDefault();
      e.stopPropagation();
      midiMappingZoom = 1.0;
      applyMidiZoomToDom();
      saveWorkDraft();
      notifyUser("Zoom MIDI restablecido al 100%");
    });

    box.querySelector("#midiMapChSel")?.addEventListener("change", (e) => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      midiMappingChannel = Number(e.target.value);
      midiMappingSlot = 0;
      midiLearnActive = false;
      ensureMidiChannelMapSafe(midiMappingChannel);
      refreshMidiMappingBoxInPlace(snap);
    });

    box.querySelector("#midiMapSlotSel")?.addEventListener("change", (e) => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      midiMappingSlot = Number(e.target.value);
      refreshMidiMappingBoxInPlace(snap);
    });

    box.querySelector("#btnMidiAssignNote")?.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const noteInput = box.querySelector("#midiMapNoteInput");
      const rawVal = noteInput ? noteInput.value : 36;
      const assigned = setMappedNoteSafe(midiMappingChannel, midiMappingSlot, rawVal);
      midiLearnActive = false;
      saveWorkDraft();
      notifyUser(`CH ${midiMappingChannel} • ${assigned.label}: ${assigned.mappedNote} asignada`);
      refreshMidiMappingBoxInPlace(snap);
    });

    box.querySelector("#btnMidiClearOne")?.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const cleared = clearSingleMappedNoteSafe(midiMappingChannel, midiMappingSlot);
      midiLearnActive = false;
      saveWorkDraft();
      notifyUser(`Borrado cuadro ${cleared.label} en CH ${midiMappingChannel}`);
      refreshMidiMappingBoxInPlace(snap);
    });

    box.querySelectorAll("[data-midi-fire-slot]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const snap = captureScrollPositions(lastArmedScrollSnap);
        const slotIdx = Number(btn.dataset.midiFireSlot);
        midiMappingSlot = slotIdx;
        const slots = getC2ToC3SlotsForChannel(midiMappingChannel);
        const item = slots[slotIdx];
        if (item) {
          if (item.assigned && typeof item.mappedNote === "number") {
            if (midiMappingChannel === 9 || midiMappingChannel === 10) {
              play61KeyDrumNote(item.mappedNote, 0.92, 0, midiMappingChannel);
            } else {
              const prog = (sty.channelPrograms && sty.channelPrograms[midiMappingChannel]) ?? state.parts.r1.program ?? 0;
              playStyleMelodicNote(item.mappedNote, 0.35, 0.9, prog, midiMappingChannel);
            }
          }
        }
        refreshMidiMappingBoxInPlace(snap);
      });

      btn.addEventListener("dblclick", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const snap = captureScrollPositions(lastArmedScrollSnap);
        const slotIdx = Number(btn.dataset.midiFireSlot);
        midiMappingSlot = slotIdx;
        const cleared = clearSingleMappedNoteSafe(midiMappingChannel, slotIdx);
        saveWorkDraft();
        notifyUser(`Borrado cuadro ${cleared.label} en CH ${midiMappingChannel}`);
        refreshMidiMappingBoxInPlace(snap);
      });
    });
  }

  function buildMidiMappingBoxHTML() {
    const totalOctaves = Math.round(
      ((sty.midiOctaveShift || 0) +
        ((sty.midiChannelOctaves && sty.midiChannelOctaves[midiMappingChannel]) || 0) * 12) /
        12
    );
    const slots = getC2ToC3SlotsForChannel(midiMappingChannel);
    const activeSlotObj = slots[midiMappingSlot] || slots[0];

    const midiChannelSelect = Array.from({ length: 16 }, (_, idx) => {
      const ch = idx + 1;
      return `<option value="${ch}" ${ch === midiMappingChannel ? "selected" : ""}>MIDI CH ${ch}</option>`;
    }).join("");

    const midiSlotSelect = slots
      .map(
        (slot, idx) =>
          `<option value="${idx}" ${idx === midiMappingSlot ? "selected" : ""}>${slot.label} (${slot.assigned ? `Asig ${slot.mappedNote}` : "Libre"})</option>`
      )
      .join("");

    const midiQuickPadsHtml = slots
      .map(
        (slot, idx) => `
        <button type="button" class="hw-btn small ${idx === midiMappingSlot ? "led-blue active" : slot.assigned ? "led-amber" : ""}" data-midi-fire-slot="${idx}" title="${slot.assigned ? `Asignada ${slot.mappedNote} (doble toque para borrar)` : `Cuadro ${slot.label} libre`}">
          <span class="led-indicator ${slot.assigned ? "amber" : "blue"} ${idx === midiMappingSlot || slot.assigned ? "on" : ""}"></span>${slot.label}:${slot.assigned ? slot.mappedNote : "—"}
        </button>`
      )
      .join("");

    return `
      <div class="sx-tile-header">
        <span class="tft-ellipsis">MAPEO MIDI (C2–C3) • CH ${midiMappingChannel} • OCT ${totalOctaves >= 0 ? `+${totalOctaves}` : totalOctaves}</span>
        <div class="tft-inline-group">
          <button type="button" id="btnMidiLearn" class="hw-btn small ${midiLearnActive ? "led-red active" : ""}">${midiLearnActive ? "● ESCUCHANDO..." : "LEARN"}</button>
          <button type="button" id="btnMidiOctDown" class="hw-btn small">OCT -</button>
          <button type="button" id="btnMidiOctUp" class="hw-btn small led-blue active">OCT +</button>
          <button type="button" id="btnMidiZoomOut" class="hw-btn small">Z-</button>
          <span id="lblMidiZoom" title="Doble toque para 100%" style="font-size:10px;font-weight:700;color:#9ec2f5;cursor:pointer;">${Math.round(midiMappingZoom * 100)}%</span>
          <button type="button" id="btnMidiZoomIn" class="hw-btn small led-blue active">Z+</button>
        </div>
      </div>
      <div class="tft-btn-row" style="margin-bottom:4px;">
        <select id="midiMapChSel" class="tft-select-sm">${midiChannelSelect}</select>
        <select id="midiMapSlotSel" class="tft-select-sm">${midiSlotSelect}</select>
        <input id="midiMapNoteInput" type="number" min="0" max="127" value="${activeSlotObj?.assigned && typeof activeSlotObj?.mappedNote === "number" ? activeSlotObj.mappedNote : ""}" placeholder="Nota" style="width:58px;" />
        <button type="button" id="btnMidiAssignNote" class="hw-btn small led-amber active">ASIGNAR</button>
        <button type="button" id="btnMidiClearOne" class="hw-btn small led-red" title="Borrar nota de este cuadro">BORRAR 1</button>
      </div>
      <div class="midi-c2c3-pads" style="--midi-zoom:${midiMappingZoom};">${midiQuickPadsHtml}</div>
    `;
  }

  function refreshMidiMappingBoxInPlace(overrideSnap = null) {
    const box = document.getElementById("midiMappingBox");
    if (!box) return;
    const snap = captureScrollPositions(overrideSnap || lastArmedScrollSnap);
    const scrollEl = getActiveScrollElement();
    const prevTop = scrollEl ? scrollEl.scrollTop : snap.tabTop;
    const prevWinY = window.scrollY || window.pageYOffset || snap.winY || 0;

    box.innerHTML = buildMidiMappingBoxHTML();
    applyMidiZoomToDom();
    bindMidiMappingEvents();

    restoreScrollPositions(snap);
    if (scrollEl && typeof prevTop === "number") {
      scrollEl.scrollTop = prevTop;
    }
    if (prevWinY > 0) {
      window.scrollTo({ top: prevWinY, behavior: "instant" });
    }
  }

  function renderCreatorTab() {
    syncCreatorFullScreenLayout();
    const prevScrollCol = el.tabContent?.querySelector(".tft-scroll-col");
    const savedScrollTop = prevScrollCol ? prevScrollCol.scrollTop : 0;
    const prevGridScroll = el.tabContent?.querySelector(".seq-grid-scroll");
    const savedGridTop = prevGridScroll ? prevGridScroll.scrollTop : 0;
    const savedGridLeft = prevGridScroll ? prevGridScroll.scrollLeft : 0;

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
          <span class="led-indicator blue ${creatorChannel === item.ch ? "on" : ""}"></span>${item.label}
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
        <div class="creator-melodic-keys" style="--creator-zoom:${creatorZoomX};--creator-zoom-x:${creatorZoomX};--creator-zoom-y:${creatorZoomY};">
          ${rows
            .slice()
            .reverse()
            .map(
              (r) => `
              <button type="button" class="hw-btn small" data-melodic-pad-note="${r.note}">
                <span class="led-indicator blue"></span>${r.label.split(" ")[0]}
              </button>`
            )
            .join("")}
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
          </div>
        </div>`
        : "";

    const otherChannelEditBox =
      creatorChannel >= 13
        ? `
        <div class="sx-tile" style="margin-bottom:6px;padding:6px;">
          <div class="sx-tile-header">
            <span class="tft-ellipsis">${CHANNEL_ROLE_LABELS[creatorChannel] || `CH ${creatorChannel}`} EDIT • OCT ${chEditCfg.octave >= 0 ? `+${chEditCfg.octave}` : chEditCfg.octave} • FINO ${chEditCfg.pitchSemis >= 0 ? `+${chEditCfg.pitchSemis}` : chEditCfg.pitchSemis} st</span>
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
              <span>AFINACIÓN FINA <strong id="lblChPitch">${(chEditCfg.pitchSemis ?? 0) > 0 ? "+" : ""}${chEditCfg.pitchSemis ?? 0} st</strong></span>
              <input type="range" id="chPitchSlider" min="-24" max="24" step="1" value="${chEditCfg.pitchSemis ?? 0}" />
            </label>
            <label class="spd-control-item">
              <span>ATTACK <strong id="lblChAttack">${Math.round((chEditCfg.attack ?? 0.01) * 1000)} ms</strong></span>
              <input type="range" id="chAttackSlider" min="0.001" max="0.8" step="0.005" value="${chEditCfg.attack ?? 0.01}" />
            </label>
            <label class="spd-control-item">
              <span>RELEASE / COLA <strong id="lblChRelease">${Math.round((chEditCfg.release ?? 0.25) * 1000)} ms</strong></span>
              <input type="range" id="chReleaseSlider" min="0.05" max="1.5" step="0.01" value="${chEditCfg.release ?? 0.25}" />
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
              <span>DRIVE <strong id="lblChDrive">${Math.round((chEditCfg.driveAmount ?? 0) * 100)}%</strong></span>
              <input type="range" id="chDriveSlider" min="0" max="1" step="0.02" value="${chEditCfg.driveAmount ?? 0}" />
            </label>
            <label class="spd-control-item">
              <span>EQ LOW <strong id="lblChLow">${(chEditCfg.lowDb ?? 0) > 0 ? "+" : ""}${chEditCfg.lowDb ?? 0} dB</strong></span>
              <input type="range" id="chLowSlider" min="-12" max="12" step="0.5" value="${chEditCfg.lowDb ?? 0}" />
            </label>
            <label class="spd-control-item">
              <span>EQ HIGH <strong id="lblChHigh">${(chEditCfg.highDb ?? 0) > 0 ? "+" : ""}${chEditCfg.highDb ?? 0} dB</strong></span>
              <input type="range" id="chHighSlider" min="-12" max="12" step="0.5" value="${chEditCfg.highDb ?? 1}" />
            </label>
          </div>
        </div>`
        : "";

    const spd20Box =
      creatorChannel === 9 || creatorChannel === 10
        ? `
        <div class="sx-tile" style="margin-bottom:6px;padding:6px;">
          <div class="sx-tile-header">
            <span class="tft-ellipsis">SPD-20 • NOTA ${selectedSpdDrumNote} (${spdWavName})</span>
            <div class="tft-inline-group">
              <button type="button" id="btnSpdPreviewNote" class="hw-btn small led-blue active">▶ GOLPE</button>
              <button type="button" id="btnSpdResetNote" class="hw-btn small">RESET</button>
            </div>
          </div>
          <div class="spd-controls-grid">
            <label class="spd-control-item">
              <span>VOLUMEN <strong id="lblSpdVol">${Math.round(spdCfg.volume * 100)}%</strong></span>
              <input type="range" id="spdVolSlider" min="0" max="1.5" step="0.02" value="${spdCfg.volume}" />
            </label>
            <label class="spd-control-item">
              <span>PITCH <strong id="lblSpdPitch">${spdCfg.pitchSemis > 0 ? "+" : ""}${spdCfg.pitchSemis} st</strong></span>
              <input type="range" id="spdPitchSlider" min="-24" max="24" step="1" value="${spdCfg.pitchSemis}" />
            </label>
            <label class="spd-control-item">
              <span>INICIO (TRIM IN) <strong id="lblSpdTrimStart">${Math.round(spdCfg.trimStart * 100)}%</strong></span>
              <input type="range" id="spdTrimStartSlider" min="0" max="0.85" step="0.01" value="${spdCfg.trimStart}" />
            </label>
            <label class="spd-control-item">
              <span>FIN (TRIM OUT) <strong id="lblSpdTrimEnd">${Math.round(spdCfg.trimEnd * 100)}%</strong></span>
              <input type="range" id="spdTrimEndSlider" min="0.15" max="1" step="0.01" value="${spdCfg.trimEnd}" />
            </label>
            <label class="spd-control-item">
              <span>DELAY / ECHO <strong id="lblSpdDelay">${Math.round(spdCfg.delayMix * 100)}%</strong></span>
              <input type="range" id="spdDelaySlider" min="0" max="1" step="0.02" value="${spdCfg.delayMix}" />
            </label>
            <label class="spd-control-item">
              <span>REVERB / SALA <strong id="lblSpdReverb">${Math.round(spdCfg.reverbMix * 100)}%</strong></span>
              <input type="range" id="spdReverbSlider" min="0" max="1" step="0.02" value="${spdCfg.reverbMix}" />
            </label>
          </div>
        </div>`
        : "";

    const gridRowsHtml = rows
      .map((row) => {
        const cells = Array.from({ length: 16 }, (_, i) => {
          const stepIdx = startStep + i;
          const activeNotes = sty.patterns?.[sec]?.[creatorChannel]?.[stepIdx] || [];
          const hasNote = activeNotes.includes(row.note);
          const barBeatDivider = i > 0 && i % 4 === 0 ? " beat-divider" : "";
          return `<button type="button" class="seq-cell${barBeatDivider}${
            hasNote ? " has-note" : ""
          }" data-step-col="${stepIdx}" data-note="${row.note}" title="${row.label} • Paso ${
            stepIdx + 1
          }"></button>`;
        }).join("");

        return `
          <div class="seq-row">
            <div class="seq-row-label tft-ellipsis" title="${row.label}">${row.label}</div>
            <div class="seq-row-cells">${cells}</div>
          </div>`;
      })
      .join("");

    const barButtonsHtml = Array.from({ length: totalBars }, (_, bIdx) => {
      return `<button type="button" class="hw-btn small ${
        creatorBarView === bIdx ? "led-blue active" : ""
      }" data-creator-bar="${bIdx}"><span class="led-indicator blue ${creatorBarView === bIdx ? "on" : ""}"></span>C${bIdx + 1}</button>`;
    }).join("");

    const avgZoomPct = Math.round(((creatorZoomX + creatorZoomY) / 2) * 100);
    const zoomLabelText =
      Math.abs(creatorZoomX - creatorZoomY) < 0.04
        ? `${avgZoomPct}%`
        : `X${Math.round(creatorZoomX * 100)}% Y${Math.round(creatorZoomY * 100)}%`;

    el.tabContent.innerHTML = `
      <div class="tft-fixed-col">
        <div class="tft-scroll-col">
          <div class="sx-tile-header" style="margin-bottom:6px;flex-wrap:wrap;gap:6px;">
            <span class="tft-ellipsis"><span class="led-indicator amber on"></span> CREATOR • ${sec} • ${
              CHANNEL_ROLE_LABELS[creatorChannel] || `CH ${creatorChannel}`
            }</span>
            <div class="tft-inline-group" style="flex-wrap:wrap;">
              <button type="button" id="btnCreatorStartStop" class="hw-btn small ${
                isPlaying ? "led-red active" : "led-green active"
              }">${isPlaying ? "⏹ STOP" : "▶ START"}</button>
              <button type="button" id="btnCreatorExitFull" class="hw-btn small">SALIR</button>
              <button type="button" id="btnCreatorZoomOut" class="hw-btn small" title="Alejar">Z-</button>
              <span id="lblCreatorZoom" style="font-size:10.5px;font-weight:700;color:#9ec2f5;min-width:38px;text-align:center;">${zoomLabelText}</span>
              <button type="button" id="btnCreatorZoomIn" class="hw-btn small led-blue active" title="Acercar">Z+</button>
              <button type="button" id="btnCreatorZoomReset" class="hw-btn small" title="Restablecer zoom">100%</button>
            </div>
          </div>

          <div class="creator-ch-pills">${quickChannelButtonsHtml}</div>

          <div class="tft-btn-row" style="margin-bottom:6px;">
            <button type="button" id="btnCreatorRec" class="hw-btn small ${
              isRecording ? "led-red active" : ""
            }"><span class="led-indicator red ${isRecording ? "on" : ""}"></span>${isRecording ? "● REC" : "REC"}</button>
            <button type="button" id="btnCreatorQuantize" class="hw-btn small ${
              getQuantizeStateSafe().enabled ? "led-blue active" : ""
            }"><span class="led-indicator blue ${getQuantizeStateSafe().enabled ? "on" : ""}"></span>${getQuantizeButtonText()}</button>
            <button type="button" id="btnCreatorMuteCh" class="hw-btn small ${
              isChMuted ? "led-red active" : ""
            }"><span class="led-indicator red ${isChMuted ? "on" : ""}"></span>MUTE</button>
            <button type="button" id="btnCreatorSoloCh" class="hw-btn small ${
              isChSolo ? "led-amber active" : ""
            }"><span class="led-indicator amber ${isChSolo ? "on" : ""}"></span>SOLO</button>
            <button type="button" id="btnCreatorPreviewCh" class="hw-btn small led-blue active">▶ SOUND</button>
            <button type="button" id="btnCreatorClearCh" class="hw-btn small led-red">LIMPIAR</button>
            <button type="button" id="btnCreatorSaveStyle" class="hw-btn small led-green active">💾 GUARDAR</button>
          </div>

          <div class="tft-style-row" style="margin-bottom:6px;">
            <span class="tft-row-label">CARPETA:</span>
            <select id="creatorFolderSelect" class="tft-select-sm">
              ${folders
                .map(
                  (f) => `<option value="${f}" ${f === creatorStyleFolder ? "selected" : ""}>📁 ${f}</option>`
                )
                .join("")}
            </select>
            <button type="button" id="btnCreatorNewFolder" class="hw-btn small">+Carpeta</button>
            <span class="tft-row-label">ESTILO (${stylesInFolder.length}):</span>
            <select id="creatorSavedStyleSelect" class="tft-select-sm">
              <option value="">-- En edición --</option>
              ${stylesInFolder
                .map(
                  (s) => `<option value="${s.id}" ${s.id === sty.activePresetId ? "selected" : ""}>${s.name} (${s.bpm})</option>`
                )
                .join("")}
            </select>
            <button type="button" id="btnCreatorDeleteStyle" class="hw-btn small led-red" title="Eliminar estilo seleccionado">🗑</button>
          </div>

          <div class="tft-style-row" style="margin-bottom:6px;">
            <input id="creatorStyleName" type="text" class="tft-search-input" value="${
              sty.styleName || ""
            }" placeholder="Nombre del style..." />
            <label class="file-chip">.STY<input type="file" id="creatorImportStyFile" accept="*/*" /></label>
          </div>

          <div class="tft-style-row" style="margin-bottom:6px;">
            <span class="tft-row-label">SX CONV:</span>
            <select id="creatorPsrSxConverter" class="tft-select-sm">
              <option value="">-- Conversor PSR-SX --</option>
              ${Object.entries(PSR_SX_CONVERTER_MODES)
                .map(
                  ([key, mode]) =>
                    `<option value="${key}" ${selectedConverterMode === key ? "selected" : ""}>${mode.label}</option>`
                )
                .join("")}
            </select>
            <button type="button" id="btnApplyPsrSxConverter" class="hw-btn small led-amber active">CONVERTIR</button>
          </div>

          <div class="tft-style-row" style="margin-bottom:6px;">
            <span class="tft-row-label">${creatorChannel >= 11 ? "SONIDO:" : "PAD SPD:"}</span>
            ${chVoiceOrSpdBar}
          </div>

          <div class="tft-style-row" style="margin-bottom:6px;">
            <span class="tft-row-label">COMPÁS:</span>
            <div class="tft-btn-row">${barButtonsHtml}</div>
          </div>

          ${melodicTestKeyboardHtml}
          ${bassEditBox}
          ${guitarEditBox}
          ${otherChannelEditBox}
          ${spd20Box}
          ${buildKorgAndPadControlsHTML(targetPadForAssign)}

          <div id="midiMappingBox" class="sx-tile" style="margin-bottom:6px;padding:6px;">
            ${buildMidiMappingBoxHTML()}
          </div>

          <div class="seq-grid-scroll" style="--creator-zoom:${creatorZoomX};--creator-zoom-x:${creatorZoomX};--creator-zoom-y:${creatorZoomY};">
            ${gridRowsHtml}
          </div>
        </div>
      </div>
    `;

    const nextScrollCol = el.tabContent.querySelector(".tft-scroll-col");
    if (nextScrollCol) nextScrollCol.scrollTop = savedScrollTop;

    const nextGridScroll = el.tabContent.querySelector(".seq-grid-scroll");
    if (nextGridScroll) {
      nextGridScroll.scrollTop = savedGridTop;
      nextGridScroll.scrollLeft = savedGridLeft;
      bindPinchZoomToContainer(nextGridScroll);
    }

    const nextMelodicKeys = el.tabContent.querySelector(".creator-melodic-keys");
    if (nextMelodicKeys) {
      bindPinchZoomToContainer(nextMelodicKeys);
    }

    bindKorgAndPadControlsEvents(() => renderCreatorTab());

    document.getElementById("btnCreatorStartStop")?.addEventListener("click", () => {
      if (isPlaying) stopPlayback();
      else startPlayback();
    });

    document.getElementById("btnCreatorExitFull")?.addEventListener("click", () => {
      activeTab = "main";
      if (typeof sty.exitCreatorToNormal === "function") sty.exitCreatorToNormal();
      syncCreatorFullScreenLayout();
      document.querySelectorAll(".tft-tab").forEach((b) =>
        b.classList.toggle("active", b.dataset.tab === "main")
      );
      buildFsb61Keyboard();
      renderTab();
    });

    const clampZoom = (v) => Math.max(0.7, Math.min(2.4, Number(v.toFixed(2))));

    document.getElementById("btnCreatorZoomOut")?.addEventListener("click", () => {
      creatorZoomX = clampZoom(creatorZoomX - 0.15);
      creatorZoomY = clampZoom(creatorZoomY - 0.15);
      applyCreatorZoomToDom();
    });

    document.getElementById("btnCreatorZoomIn")?.addEventListener("click", () => {
      creatorZoomX = clampZoom(creatorZoomX + 0.15);
      creatorZoomY = clampZoom(creatorZoomY + 0.15);
      applyCreatorZoomToDom();
    });

    document.getElementById("btnCreatorZoomReset")?.addEventListener("click", () => {
      creatorZoomX = 1.0;
      creatorZoomY = 1.0;
      applyCreatorZoomToDom();
      notifyUser("Zoom restablecido al 100%");
    });

    document.querySelectorAll("[data-quick-creator-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        creatorChannel = Number(btn.dataset.quickCreatorCh);
        saveWorkDraft();
        buildFsb61Keyboard();
        renderCreatorTab();
        restoreScrollPositions(snap);
      });
    });

    document.getElementById("btnCreatorRec")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      isRecording = !isRecording;
      if (isRecording && !isPlaying) startPlayback();
      renderCreatorTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnCreatorQuantize")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      cycleQuantizeMode();
      renderCreatorTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnCreatorMuteCh")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      toggleChannelMute(creatorChannel);
      renderCreatorTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnCreatorSoloCh")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      toggleChannelSolo(creatorChannel);
      renderCreatorTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnCreatorPreviewCh")?.addEventListener("click", () => {
      previewStyleChannelSound(creatorChannel);
    });

    document.getElementById("btnCreatorClearCh")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      if (typeof sty.clearChannelSection === "function") {
        sty.clearChannelSection(sec, creatorChannel);
      } else if (sty.patterns?.[sec]?.[creatorChannel]) {
        sty.patterns[sec][creatorChannel] = sty.patterns[sec][creatorChannel].map(() => []);
      }
      saveCurrentStyleToFolder(creatorStyleFolder);
      renderCreatorTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnCreatorSaveStyle")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const nameInput = document.getElementById("creatorStyleName");
      if (nameInput && nameInput.value.trim()) {
        sty.styleName = nameInput.value.trim();
        if (el.lcdStyleName) el.lcdStyleName.textContent = sty.styleName;
      }
      const saved = saveCurrentStyleToFolder(creatorStyleFolder);
      notifyUser(`Guardado "${saved.name}" en carpeta "${saved.folder}"`);
      renderCreatorTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("creatorFolderSelect")?.addEventListener("change", (e) => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      creatorStyleFolder = e.target.value;
      renderCreatorTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnCreatorNewFolder")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const folderName = prompt("Nombre de nueva carpeta de styles:", creatorStyleFolder);
      if (folderName && folderName.trim()) {
        creatorStyleFolder = folderName.trim().slice(0, 24);
        saveCurrentStyleToFolder(creatorStyleFolder);
        renderCreatorTab();
        restoreScrollPositions(snap);
      }
    });

    document.getElementById("creatorSavedStyleSelect")?.addEventListener("change", (e) => {
      if (!e.target.value) return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      applyLibraryStyle(e.target.value, sec);
      notifyUser(`Estilo cargado: ${sty.styleName}`);
      renderCreatorTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnCreatorDeleteStyle")?.addEventListener("click", () => {
      const sel = document.getElementById("creatorSavedStyleSelect");
      const targetId = sel?.value || sty.activePresetId;
      if (!targetId) {
        notifyUser("Selecciona un estilo guardado para eliminar.");
        return;
      }
      const snap = captureScrollPositions(lastArmedScrollSnap);
      if (deleteCreatedStyle(targetId)) {
        notifyUser("Estilo eliminado.");
        renderCreatorTab();
        restoreScrollPositions(snap);
      } else {
        notifyUser("Solo se pueden eliminar estilos creados o importados.");
      }
    });

    document.getElementById("creatorStyleName")?.addEventListener("change", (e) => {
      const val = e.target.value.trim();
      if (!val) return;
      sty.styleName = val;
      if (el.lcdStyleName) el.lcdStyleName.textContent = sty.styleName;
      saveCurrentStyleToFolder(creatorStyleFolder);
    });

    document.getElementById("creatorImportStyFile")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file) return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      await handleImportedStyFile(file, { folder: creatorStyleFolder });
      notifyUser(`Archivo .STY importado en "${creatorStyleFolder}": ${sty.styleName}`);
      renderCreatorTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("creatorPsrSxConverter")?.addEventListener("change", (e) => {
      selectedConverterMode = e.target.value;
    });

    document.getElementById("btnApplyPsrSxConverter")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const modeVal = document.getElementById("creatorPsrSxConverter")?.value || selectedConverterMode;
      if (!modeVal || !PSR_SX_CONVERTER_MODES[modeVal]) {
        notifyUser("Selecciona un modo del conversor PSR-SX.");
        return;
      }
      applyPsrSxConverterPreset(modeVal);
      notifyUser(`Convertido a ${PSR_SX_CONVERTER_MODES[modeVal].label}`);
      renderCreatorTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("creatorChVoice")?.addEventListener("change", async (e) => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const rawVal = String(e.target.value || "");
      if (rawVal.startsWith("sf2:")) {
        const [, bankId, presetStr] = rawVal.split(":");
        const pIdx = Number(presetStr) || 0;
        if (typeof audio.setChannelSf2Preset === "function") {
          await audio.setChannelSf2Preset(creatorChannel, bankId, pIdx);
        }
        notifyUser(`CH ${creatorChannel} asignado a SF2 Preset ${pIdx + 1}`);
      } else if (rawVal.startsWith("wav:")) {
        const wavId = rawVal.slice(4);
        if (typeof audio.setChannelWavSample === "function") {
          audio.setChannelWavSample(creatorChannel, wavId);
        }
        notifyUser(`CH ${creatorChannel} asignado a sample WAV`);
      } else {
        const prog = rawVal.startsWith("gm:") ? Number(rawVal.slice(3)) : Number(rawVal);
        if (typeof audio.setChannelGmXgProgram === "function") {
          audio.setChannelGmXgProgram(creatorChannel, prog, { persist: true, clearSample: true });
        }
        sty.channelPrograms[creatorChannel] = prog;
      }
      saveCurrentStyleToFolder(creatorStyleFolder);
      renderCreatorTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("creatorChSf2File")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file || typeof audio.loadSf2File !== "function") return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      try {
        const bank = await audio.loadSf2File(file);
        if (typeof audio.setChannelSf2Preset === "function") {
          await audio.setChannelSf2Preset(creatorChannel, bank.id, 0);
        }
        saveCurrentStyleToFolder(creatorStyleFolder);
        notifyUser(`SF2 "${bank.name}" asignado a CH ${creatorChannel}`);
        renderCreatorTab();
        restoreScrollPositions(snap);
      } catch (err) {
        notifyUser("Error cargando SF2: " + err.message);
      }
    });

    document.getElementById("creatorChWavFile")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file || typeof audio.loadChannelWavFile !== "function") return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      try {
        const savedWav = await audio.loadChannelWavFile(creatorChannel, file);
        saveCurrentStyleToFolder(creatorStyleFolder);
        notifyUser(`WAV "${savedWav.name}" asignado a CH ${creatorChannel}`);
        renderCreatorTab();
        restoreScrollPositions(snap);
      } catch (err) {
        notifyUser("Error cargando WAV: " + err.message);
      }
    });

    document.getElementById("spdTargetDrumNote")?.addEventListener("change", (e) => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      selectedSpdDrumNote = Number(e.target.value);
      saveWorkDraft();
      renderCreatorTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("creatorSpdWavFile")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file) return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const targetNote = selectedSpdDrumNote;
      try {
        if (typeof audio.loadDrumPadWavFile === "function") {
          await audio.loadDrumPadWavFile(file, targetNote);
        } else if (typeof audio.loadAudioFile === "function") {
          await audio.loadAudioFile(file, "drum", targetNote);
        }
        play61KeyDrumNote(targetNote, 0.95, currentStep, creatorChannel);
        selectedSpdDrumNote = findNextFreeSpdDrumNote(targetNote);
        saveCurrentStyleToFolder(creatorStyleFolder, "SPD-20 WAV");
        notifyUser(`WAV asignado a nota ${targetNote}. Siguiente: ${selectedSpdDrumNote}`);
        renderCreatorTab();
        restoreScrollPositions(snap);
      } catch (err) {
        notifyUser("Error cargando WAV SPD-20: " + err.message);
      }
    });

    const syncSpd20Values = (audition = false) => {
      const vol = Number(document.getElementById("spdVolSlider")?.value ?? 1);
      const pitch = Number(document.getElementById("spdPitchSlider")?.value ?? 0);
      const trimStart = Number(document.getElementById("spdTrimStartSlider")?.value ?? 0);
      const trimEnd = Number(document.getElementById("spdTrimEndSlider")?.value ?? 1);
      const delayMix = Number(document.getElementById("spdDelaySlider")?.value ?? 0);
      const reverbMix = Number(document.getElementById("spdReverbSlider")?.value ?? 0.12);

      const safeTrimEnd = Math.max(trimEnd, Math.min(1, trimStart + 0.05));
      const updated = typeof sty.setSpd20NoteConfig === "function"
        ? sty.setSpd20NoteConfig(
            selectedSpdDrumNote,
            { volume: vol, pitchSemis: pitch, trimStart, trimEnd: safeTrimEnd, delayMix, reverbMix },
            audio
          )
        : { volume: vol, pitchSemis: pitch, trimStart, trimEnd: safeTrimEnd, delayMix, reverbMix };

      const lVol = document.getElementById("lblSpdVol");
      const lPitch = document.getElementById("lblSpdPitch");
      const lStart = document.getElementById("lblSpdTrimStart");
      const lEnd = document.getElementById("lblSpdTrimEnd");
      const lDelay = document.getElementById("lblSpdDelay");
      const lReverb = document.getElementById("lblSpdReverb");
      if (lVol) lVol.textContent = `${Math.round(updated.volume * 100)}%`;
      if (lPitch) lPitch.textContent = `${updated.pitchSemis > 0 ? "+" : ""}${updated.pitchSemis} st`;
      if (lStart) lStart.textContent = `${Math.round(updated.trimStart * 100)}%`;
      if (lEnd) lEnd.textContent = `${Math.round(updated.trimEnd * 100)}%`;
      if (lDelay) lDelay.textContent = `${Math.round(updated.delayMix * 100)}%`;
      if (lReverb) lReverb.textContent = `${Math.round(updated.reverbMix * 100)}%`;

      saveWorkDraft();
      if (audition) {
        play61KeyDrumNote(selectedSpdDrumNote, 0.92, currentStep, creatorChannel);
      }
    };

    [
      "spdVolSlider",
      "spdPitchSlider",
      "spdTrimStartSlider",
      "spdTrimEndSlider",
      "spdDelaySlider",
      "spdReverbSlider"
    ].forEach((id) => {
      const ctrl = document.getElementById(id);
      if (!ctrl) return;
      ctrl.addEventListener("input", () => syncSpd20Values(id !== "spdTrimStartSlider" && id !== "spdTrimEndSlider"));
      ctrl.addEventListener("change", () => syncSpd20Values(true));
    });

    document.getElementById("btnSpdPreviewNote")?.addEventListener("click", () => {
      play61KeyDrumNote(selectedSpdDrumNote, 0.95, currentStep, creatorChannel);
    });

    document.getElementById("btnSpdResetNote")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      if (typeof sty.resetSpd20NoteConfig === "function") {
        sty.resetSpd20NoteConfig(selectedSpdDrumNote, audio);
      }
      saveWorkDraft();
      renderCreatorTab();
      restoreScrollPositions(snap);
    });

    const syncBassValues = (audition = false) => {
      if (typeof audio.setBassEditConfig !== "function") return;
      const vol = Number(document.getElementById("bassVolSlider")?.value ?? 1);
      const sustain = Number(document.getElementById("bassSustainSlider")?.value ?? 0.65);
      const comp = Number(document.getElementById("bassCompSlider")?.value ?? 0.45);
      const low = Number(document.getElementById("bassLowSlider")?.value ?? 2.5);
      const mid = Number(document.getElementById("bassMidSlider")?.value ?? 0.5);
      const high = Number(document.getElementById("bassHighSlider")?.value ?? 1.5);

      const updated = audio.setBassEditConfig({
        volume: vol,
        sustainAmount: sustain,
        compAmount: comp,
        lowDb: low,
        midDb: mid,
        highDb: high
      });

      const lVol = document.getElementById("lblBassVol");
      const lSust = document.getElementById("lblBassSustain");
      const lComp = document.getElementById("lblBassComp");
      const lLow = document.getElementById("lblBassLow");
      const lMid = document.getElementById("lblBassMid");
      const lHigh = document.getElementById("lblBassHigh");
      if (lVol) lVol.textContent = `${Math.round((updated.volume ?? 1) * 100)}%`;
      if (lSust) lSust.textContent = `${Math.round((updated.sustainAmount ?? 0.65) * 100)}%`;
      if (lComp) lComp.textContent = `${Math.round((updated.compAmount ?? 0) * 100)}%`;
      if (lLow) lLow.textContent = `${(updated.lowDb ?? 0) > 0 ? "+" : ""}${updated.lowDb ?? 0} dB`;
      if (lMid) lMid.textContent = `${(updated.midDb ?? 0) > 0 ? "+" : ""}${updated.midDb ?? 0} dB`;
      if (lHigh) lHigh.textContent = `${(updated.highDb ?? 0) > 0 ? "+" : ""}${updated.highDb ?? 0} dB`;

      saveWorkDraft();
      if (audition) {
        const prog = (sty.channelPrograms && sty.channelPrograms[11]) ?? 33;
        playStyleMelodicNote(36, 0.45, 0.9, prog, 11);
      }
    };

    [
      "bassVolSlider",
      "bassSustainSlider",
      "bassCompSlider",
      "bassLowSlider",
      "bassMidSlider",
      "bassHighSlider"
    ].forEach((id) => {
      const ctrl = document.getElementById(id);
      if (!ctrl) return;
      ctrl.addEventListener("input", () => syncBassValues(false));
      ctrl.addEventListener("change", () => syncBassValues(true));
    });

    document.getElementById("btnBassOctDown")?.addEventListener("click", () => {
      if (typeof audio.stepBassOctave !== "function") return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      audio.stepBassOctave(-1);
      saveWorkDraft();
      renderCreatorTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnBassOctUp")?.addEventListener("click", () => {
      if (typeof audio.stepBassOctave !== "function") return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      audio.stepBassOctave(1);
      saveWorkDraft();
      renderCreatorTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnBassReset")?.addEventListener("click", () => {
      if (typeof audio.resetBassEditConfig !== "function") return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      audio.resetBassEditConfig();
      saveWorkDraft();
      renderCreatorTab();
      restoreScrollPositions(snap);
    });

    const syncGuitarValues = (audition = false) => {
      if (typeof audio.setGuitarEditConfig !== "function") return;
      const vol = Number(document.getElementById("guitarVolSlider")?.value ?? 1);
      const sustain = Number(document.getElementById("guitarSustainSlider")?.value ?? 0.65);
      const chorus = Number(document.getElementById("guitarChorusSlider")?.value ?? 0.25);
      const reverb = Number(document.getElementById("guitarReverbSlider")?.value ?? 0.24);
      const delay = Number(document.getElementById("guitarDelaySlider")?.value ?? 0.14);
      const drive = Number(document.getElementById("guitarDriveSlider")?.value ?? 0.12);

      const updated = audio.setGuitarEditConfig({
        volume: vol,
        sustainAmount: sustain,
        chorusMix: chorus,
        reverbMix: reverb,
        delayMix: delay,
        driveAmount: drive
      });

      const lVol = document.getElementById("lblGuitarVol");
      const lSust = document.getElementById("lblGuitarSustain");
      const lCho = document.getElementById("lblGuitarChorus");
      const lRev = document.getElementById("lblGuitarReverb");
      const lDel = document.getElementById("lblGuitarDelay");
      const lDrv = document.getElementById("lblGuitarDrive");
      if (lVol) lVol.textContent = `${Math.round((updated.volume ?? 1) * 100)}%`;
      if (lSust) lSust.textContent = `${Math.round((updated.sustainAmount ?? 0.65) * 100)}%`;
      if (lCho) lCho.textContent = `${Math.round((updated.chorusMix ?? 0) * 100)}%`;
      if (lRev) lRev.textContent = `${Math.round((updated.reverbMix ?? 0) * 100)}%`;
      if (lDel) lDel.textContent = `${Math.round((updated.delayMix ?? 0) * 100)}%`;
      if (lDrv) lDrv.textContent = `${Math.round((updated.driveAmount ?? 0) * 100)}%`;

      saveWorkDraft();
      if (audition) {
        const prog = (sty.channelPrograms && sty.channelPrograms[12]) ?? 27;
        playStyleMelodicNote(60, 0.45, 0.9, prog, 12);
      }
    };

    [
      "guitarVolSlider",
      "guitarSustainSlider",
      "guitarChorusSlider",
      "guitarReverbSlider",
      "guitarDelaySlider",
      "guitarDriveSlider"
    ].forEach((id) => {
      const ctrl = document.getElementById(id);
      if (!ctrl) return;
      ctrl.addEventListener("input", () => syncGuitarValues(false));
      ctrl.addEventListener("change", () => syncGuitarValues(true));
    });

    document.getElementById("btnGuitarOctDown")?.addEventListener("click", () => {
      if (typeof audio.stepGuitarOctave !== "function") return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      audio.stepGuitarOctave(-1);
      saveWorkDraft();
      renderCreatorTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnGuitarOctUp")?.addEventListener("click", () => {
      if (typeof audio.stepGuitarOctave !== "function") return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      audio.stepGuitarOctave(1);
      saveWorkDraft();
      renderCreatorTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnGuitarReset")?.addEventListener("click", () => {
      if (typeof audio.resetGuitarEditConfig !== "function") return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      audio.resetGuitarEditConfig();
      saveWorkDraft();
      renderCreatorTab();
      restoreScrollPositions(snap);
    });

    const syncOtherChannelValues = (audition = false) => {
      if (creatorChannel < 13 || typeof sty.setChannelEditConfig !== "function") return;
      const vol = Number(document.getElementById("chVolSlider")?.value ?? 1);
      const pitch = Number(document.getElementById("chPitchSlider")?.value ?? 0);
      const attack = Number(document.getElementById("chAttackSlider")?.value ?? 0.01);
      const release = Number(document.getElementById("chReleaseSlider")?.value ?? 0.25);
      const chorus = Number(document.getElementById("chChorusSlider")?.value ?? 0.15);
      const reverb = Number(document.getElementById("chReverbSlider")?.value ?? 0.20);
      const delay = Number(document.getElementById("chDelaySlider")?.value ?? 0);
      const drive = Number(document.getElementById("chDriveSlider")?.value ?? 0);
      const low = Number(document.getElementById("chLowSlider")?.value ?? 0);
      const high = Number(document.getElementById("chHighSlider")?.value ?? 1);

      const updated = sty.setChannelEditConfig(creatorChannel, {
        volume: vol,
        pitchSemis: pitch,
        attack,
        release,
        chorusMix: chorus,
        reverbMix: reverb,
        delayMix: delay,
        driveAmount: drive,
        lowDb: low,
        highDb: high
      });

      const setLbl = (id, txt) => {
        const elLbl = document.getElementById(id);
        if (elLbl) elLbl.textContent = txt;
      };
      setLbl("lblChVol", `${Math.round((updated.volume ?? 1) * 100)}%`);
      setLbl("lblChPitch", `${(updated.pitchSemis ?? 0) > 0 ? "+" : ""}${updated.pitchSemis ?? 0} st`);
      setLbl("lblChAttack", `${Math.round((updated.attack ?? 0.01) * 1000)} ms`);
      setLbl("lblChRelease", `${Math.round((updated.release ?? 0.25) * 1000)} ms`);
      setLbl("lblChChorus", `${Math.round((updated.chorusMix ?? 0) * 100)}%`);
      setLbl("lblChReverb", `${Math.round((updated.reverbMix ?? 0) * 100)}%`);
      setLbl("lblChDelay", `${Math.round((updated.delayMix ?? 0) * 100)}%`);
      setLbl("lblChDrive", `${Math.round((updated.driveAmount ?? 0) * 100)}%`);
      setLbl("lblChLow", `${(updated.lowDb ?? 0) > 0 ? "+" : ""}${updated.lowDb ?? 0} dB`);
      setLbl("lblChHigh", `${(updated.highDb ?? 0) > 0 ? "+" : ""}${updated.highDb ?? 0} dB`);

      saveWorkDraft();
      if (audition) {
        const prog = (sty.channelPrograms && sty.channelPrograms[creatorChannel]) ?? 27;
        playStyleMelodicNote(60, 0.42, 0.9, prog, creatorChannel);
      }
    };

    [
      "chVolSlider",
      "chPitchSlider",
      "chAttackSlider",
      "chReleaseSlider",
      "chChorusSlider",
      "chReverbSlider",
      "chDelaySlider",
      "chDriveSlider",
      "chLowSlider",
      "chHighSlider"
    ].forEach((id) => {
      const ctrl = document.getElementById(id);
      if (!ctrl) return;
      ctrl.addEventListener("input", () => syncOtherChannelValues(false));
      ctrl.addEventListener("change", () => syncOtherChannelValues(true));
    });

    document.getElementById("btnChOctDown")?.addEventListener("click", () => {
      if (typeof sty.stepChannelOctave !== "function") return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      sty.stepChannelOctave(creatorChannel, -1);
      saveWorkDraft();
      renderCreatorTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnChOctUp")?.addEventListener("click", () => {
      if (typeof sty.stepChannelOctave !== "function") return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      sty.stepChannelOctave(creatorChannel, 1);
      saveWorkDraft();
      renderCreatorTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnChEditReset")?.addEventListener("click", () => {
      if (typeof sty.resetChannelEditConfig !== "function") return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      sty.resetChannelEditConfig(creatorChannel);
      saveWorkDraft();
      renderCreatorTab();
      restoreScrollPositions(snap);
    });

    document.querySelectorAll("[data-creator-bar]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        creatorBarView = Number(btn.dataset.creatorBar);
        renderCreatorTab();
        restoreScrollPositions(snap);
      });
    });

    document.querySelectorAll("[data-melodic-pad-note]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        const note = Number(btn.dataset.melodicPadNote);
        const prog = (sty.channelPrograms && sty.channelPrograms[creatorChannel]) ?? (creatorChannel === 11 ? 33 : 27);
        playStyleMelodicNote(note, 0.35, 0.92, prog, creatorChannel);
        if (isRecording) {
          const totalSteps = typeof sty.getSectionLength === "function" ? sty.getSectionLength(sec) : 32;
          const rawStep = currentStep % totalSteps;
          const stepToWrite = getQuantizedLiveStep(rawStep, sec);
          const cellArr = ensurePatternCellArray(sec, creatorChannel, stepToWrite);
          if (!cellArr.includes(note)) {
            cellArr.push(note);
          }
          saveWorkDraft();
          renderCreatorTab();
          restoreScrollPositions(snap);
        }
      });
    });

    document.querySelectorAll(".seq-cell[data-step-col]").forEach((cell) => {
      cell.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const step = Number(cell.dataset.stepCol);
        const note = Number(cell.dataset.note);
        toggleGridStepNoteInPlace(cell, sec, creatorChannel, step, note);
      });
    });

    bindMidiMappingEvents();
  }

  function renderTab() {
    syncCreatorFullScreenLayout();
    const tabContainer = document.getElementById("tabContent") || el.tabContent;
    if (tabContainer) el.tabContent = tabContainer;
    if (!el.tabContent) return;
    if (activeTab === "main") renderMainTab();
    else if (activeTab === "sounds") renderSoundsTab();
    else if (activeTab === "mixer") renderMixerTab();
    else if (activeTab === "files") renderFilesTab();
    else if (activeTab === "creator") renderCreatorTab();
    else renderMainTab();
  }

  function buildFsb61Keyboard() {
    if (!el.keyboard) return;
    const isDrumMode = isDrumKeyboardActive();
    const drumList = getDrumList();
    const drumByNote = new Map(drumList.map((d) => [Number(d.note), d.short]));
    const activePad = getActiveBank()?.pads?.[state.activeOts];
    const activePadSound = activePad ? getSampleNameByUid(activePad.sampleUid, activePad) : "";
    const r1VoiceLabel = activePadSound && activePadSound !== "Sin Asignar"
      ? activePadSound
      : formatVoiceLabel(state.parts.r1.program, getVoiceMap()[state.parts.r1.program]).replace(/^\d+:\s*/, "");

    const blackOffsets = new Set([1, 3, 6, 8, 10]);
    const noteNames = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
    const startNote = 36;
    const count = 61;

    el.keyboard.innerHTML = "";

    for (let i = 0; i < count; i++) {
      const midi = startNote + i;
      const pc = midi % 12;
      const isBlack = blackOffsets.has(pc);
      const oct = Math.floor(midi / 12) - 1;
      const keyEl = document.createElement("button");
      keyEl.type = "button";
      keyEl.className = isBlack ? "key-black" : "key-white";
      keyEl.dataset.midi = String(midi);

      const labelEl = document.createElement("span");
      labelEl.className = "key-label";
      if (isDrumMode) {
        const dShort = drumByNote.get(midi);
        labelEl.textContent = dShort ? dShort.replace(/\s*\(\d+\)/, "") : `${noteNames[pc]}${oct} (${midi})`;
      } else if (midi >= 24 && midi <= 41) {
        labelEl.textContent = `${getChordFromC1ToF2(midi)} • ${noteNames[pc]}${oct}`;
      } else if (state.parts.r1.on) {
        labelEl.textContent = `${noteNames[pc]}${oct} • ${r1VoiceLabel}`;
      } else {
        labelEl.textContent = `${noteNames[pc]}${oct}`;
      }
      keyEl.appendChild(labelEl);

      const triggerKeyDown = (e) => {
        e.preventDefault();
        keyEl.classList.add("active");
        const voiceId = `kb:${midi}`;
        playLeadOrLeftNote(midi, 0.88, null, voiceId);

        if (isRecording && isDrumMode) {
          const sec = sty.currentSection || "MAIN A";
          const totalSteps = typeof sty.getSectionLength === "function" ? sty.getSectionLength(sec) : 32;
          const rawStep = currentStep % totalSteps;
          const stepToWrite = getQuantizedLiveStep(rawStep, sec);
          const cellArr = ensurePatternCellArray(sec, creatorChannel, stepToWrite);
          if (!cellArr.includes(midi)) {
            cellArr.push(midi);
          }
          saveWorkDraft();
          if (activeTab === "creator") {
            const snap = captureScrollPositions();
            renderCreatorTab();
            restoreScrollPositions(snap);
          }
        }
      };

      const triggerKeyUp = (e) => {
        e.preventDefault();
        keyEl.classList.remove("active");
        releaseLeadOrLeftNote(midi, null, `kb:${midi}`);
      };

      keyEl.addEventListener("pointerdown", triggerKeyDown);
      keyEl.addEventListener("pointerup", triggerKeyUp);
      keyEl.addEventListener("pointerleave", triggerKeyUp);
      keyEl.addEventListener("pointercancel", triggerKeyUp);

      el.keyboard.appendChild(keyEl);
    }
  }

  function bindEvents() {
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

    document.querySelectorAll(".style-sec").forEach((btn) => {
      btn.addEventListener("click", () => setSection(btn.dataset.section));
    });

    document.querySelectorAll(".chord-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        unlockAudioContextSync();
        const ch = btn.dataset.chord;
        setChord(ch);
        if (state.syncStart && !isPlaying && state.acmp) startPlayback();
      });
    });

    document.querySelectorAll(".ots-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        unlockAudioContextSync();
        applyOts(Number(btn.dataset.ots));
      });
    });

    document.getElementById("btnPrevBank")?.addEventListener("click", () => stepMemoryBank(-1));
    document.getElementById("btnNextBank")?.addEventListener("click", () => stepMemoryBank(1));

    document.querySelectorAll(".pad-btn").forEach((btn) => {
      btn.addEventListener("click", () => triggerMemoryPad(Number(btn.dataset.pad)));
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
      buildFsb61Keyboard();
    });
    document.getElementById("btnPartR2")?.addEventListener("click", (e) => {
      state.parts.r2.on = !state.parts.r2.on;
      e.currentTarget.classList.toggle("active", state.parts.r2.on);
    });
    document.getElementById("btnPartLeft")?.addEventListener("click", (e) => {
      state.parts.left.on = !state.parts.left.on;
      e.currentTarget.classList.toggle("active", state.parts.left.on);
    });

    const updateTransposeUi = () => {
      if (el.transposeVal) {
        el.transposeVal.textContent = state.transpose > 0 ? `+${state.transpose}` : String(state.transpose);
      }
    };
    document.getElementById("btnTransDown")?.addEventListener("click", () => {
      state.transpose = Math.max(-12, state.transpose - 1);
      updateTransposeUi();
    });
    document.getElementById("btnTransUp")?.addEventListener("click", () => {
      state.transpose = Math.min(12, state.transpose + 1);
      updateTransposeUi();
    });

    el.masterVolume?.addEventListener("input", (e) => {
      if (typeof audio.setMasterVolume === "function") {
        audio.setMasterVolume(Number(e.target.value));
      }
    });

    document.querySelectorAll(".tft-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = captureScrollPositions();
        activeTab = btn.dataset.tab;
        if (activeTab !== "creator" && typeof sty.exitCreatorToNormal === "function") {
          sty.exitCreatorToNormal();
        }
        syncCreatorFullScreenLayout();
        document.querySelectorAll(".tft-tab").forEach((b) => b.classList.toggle("active", b === btn));
        buildFsb61Keyboard();
        renderTab();
        restoreScrollPositions(snap);
      });
    });

    if (navigator.requestMIDIAccess) {
      navigator
        .requestMIDIAccess()
        .then((midiAccess) => {
          const handleMidiMessage = (msg) => {
            const [status, data1, data2] = msg.data || [];
            const cmd = status & 0xf0;
            const ch = (status & 0x0f) + 1;

            if (midiLearnActive && cmd === 0x90 && data2 > 0) {
              const snap = captureScrollPositions(lastArmedScrollSnap);
              const learned = setMappedNoteSafe(midiMappingChannel, midiMappingSlot, data1);
              midiLearnActive = false;
              saveWorkDraft();
              notifyUser(`MIDI LEARN: ${learned.label} ← nota ${learned.mappedNote} (CH ${midiMappingChannel})`);
              if (activeTab === "creator") {
                refreshMidiMappingBoxInPlace(snap);
              }
              return;
            }

            if (cmd === 0x90 && data2 > 0) {
              playLeadOrLeftNote(data1, data2 / 127, ch, `midi:${ch}:${data1}`);
            } else if (cmd === 0x80 || (cmd === 0x90 && data2 === 0)) {
              releaseLeadOrLeftNote(data1, ch, `midi:${ch}:${data1}`);
            } else if (cmd === 0xe0) {
              const bend14 = ((data2 & 0x7f) << 7) | (data1 & 0x7f);
              state.pitchBendSemis = ((bend14 - 8192) / 8192) * 2;
            }
          };

          const attachInputs = () => {
            const inputs = Array.from(midiAccess.inputs.values());
            if (el.midiStatus) {
              el.midiStatus.textContent = inputs.length > 0 ? `MIDI: ${inputs[0].name}` : "MIDI: Listo";
            }
            inputs.forEach((inp) => {
              inp.onmidimessage = handleMidiMessage;
            });
          };

          attachInputs();
          midiAccess.onstatechange = attachInputs;
        })
        .catch(() => {
          if (el.midiStatus) el.midiStatus.textContent = "MIDI: No disp.";
        });
    }
  }

  bindEvents();
  syncCreatorFullScreenLayout();
  syncActiveDrumKitFromEngine();
  syncOtsBankUi();
  buildFsb61Keyboard();
  renderTab();
})();
