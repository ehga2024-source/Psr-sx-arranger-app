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

      .multipad-section,
      .multi-pad-control,
      [data-section="multipad"],
      [id*="multiPad" i],
      [id*="multipad" i],
      [class*="multipad" i] {
        display: none !important;
      }

      #otsBankScreen,
      #btnBankPrev,
      #btnBankNext,
      .ots-bank-selector-legacy,
      .bank-nav-group {
        display: none !important;
      }

      .inline-transport-dock {
        display: grid;
        grid-template-columns: 1.25fr 1fr auto;
        gap: 6px;
        align-items: stretch;
        width: 100%;
        margin: 6px 0 8px;
        padding: 6px;
        border-radius: 10px;
        background: linear-gradient(180deg, #162033 0%, #0c121e 100%);
        border: 1px solid #354c73;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 4px 12px rgba(0, 0, 0, 0.45);
      }

      .inline-transport-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-height: 40px;
        padding: 6px 10px;
        border-radius: 8px;
        border: 1px solid #3c5682;
        background: linear-gradient(165deg, #1b2840 0%, #0f1726 100%);
        color: #eaf2ff;
        font-size: 11px;
        font-weight: 900;
        letter-spacing: 0.4px;
        cursor: pointer;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 3px 8px rgba(0, 0, 0, 0.4);
        -webkit-tap-highlight-color: transparent;
        transition: transform 0.07s ease, border-color 0.14s ease, box-shadow 0.14s ease;
      }

      .inline-transport-btn:active {
        transform: translateY(1px) scale(0.98);
      }

      .inline-transport-btn.is-playing {
        border-color: #ff3b5c;
        background: linear-gradient(165deg, #421420 0%, #210a10 100%);
        box-shadow: 0 0 14px rgba(255, 59, 92, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.2);
      }

      .inline-tempo-pad {
        display: flex;
        align-items: center;
        gap: 4px;
        background: #090e17;
        border: 1px solid #263652;
        border-radius: 8px;
        padding: 3px 5px;
      }

      .inline-tempo-step {
        width: 34px;
        height: 34px;
        border-radius: 6px;
        border: 1px solid #3c5682;
        background: linear-gradient(165deg, #1b2840 0%, #0f1726 100%);
        color: #eaf2ff;
        font-size: 16px;
        font-weight: 900;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        -webkit-tap-highlight-color: transparent;
      }

      .inline-tempo-step:active {
        border-color: #ffd166;
        color: #ffd166;
        transform: scale(0.96);
      }

      .inline-tempo-readout {
        min-width: 46px;
        text-align: center;
        font-size: 11px;
        font-weight: 900;
        color: #ffd166;
        line-height: 1.1;
        font-variant-numeric: tabular-nums;
      }

      .inline-tempo-readout small {
        display: block;
        font-size: 8.5px;
        color: #9cb4d8;
        font-weight: 700;
      }

      .ots-pro-console {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 46px;
        gap: 8px;
        align-items: stretch;
        width: 100%;
        margin: 4px 0 10px;
      }

      .ots-lcd-bezel {
        position: relative;
        border-radius: 11px;
        padding: 4px;
        background: linear-gradient(180deg, #1b2434 0%, #0b1019 100%);
        border: 1px solid #3c5378;
        box-shadow:
          inset 0 1px 0 rgba(255, 255, 255, 0.14),
          0 6px 16px rgba(0, 0, 0, 0.55);
      }

      .ots-yellow-lcd {
        position: relative;
        border-radius: 8px;
        padding: 9px 11px;
        background:
          radial-gradient(circle at 50% 0%, rgba(255, 255, 255, 0.55), transparent 65%),
          linear-gradient(180deg, #fff5b8 0%, #f7dc6f 55%, #ecc94b 100%);
        border: 1px solid #9c7212;
        color: #1c1503;
        box-shadow:
          inset 0 2px 6px rgba(92, 66, 6, 0.38),
          inset 0 -1px 0 rgba(255, 255, 255, 0.65);
        user-select: none;
        pointer-events: none;
        overflow: hidden;
      }

      .ots-yellow-lcd::before {
        content: "";
        position: absolute;
        inset: 0;
        background-image:
          linear-gradient(rgba(120, 88, 10, 0.05) 1px, transparent 1px),
          linear-gradient(90deg, rgba(120, 88, 10, 0.05) 1px, transparent 1px);
        background-size: 3px 3px;
        pointer-events: none;
      }

      .ots-yellow-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        padding-bottom: 6px;
        margin-bottom: 7px;
        border-bottom: 1px solid rgba(112, 81, 8, 0.32);
      }

      .ots-lcd-bank-badge {
        flex-shrink: 0;
        font-size: 10px;
        font-weight: 900;
        padding: 2px 6px;
        border-radius: 4px;
        background: #241b04;
        color: #ffe875;
        letter-spacing: 0.4px;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
      }

      .ots-yellow-style {
        flex: 1;
        min-width: 0;
        font-size: 12px;
        font-weight: 900;
        color: #171102;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        letter-spacing: 0.2px;
      }

      .ots-yellow-bpm {
        flex-shrink: 0;
        font-size: 10.5px;
        font-weight: 900;
        padding: 2px 7px;
        border-radius: 4px;
        background: rgba(36, 27, 4, 0.12);
        border: 1px solid rgba(36, 27, 4, 0.32);
        color: #171102;
        font-variant-numeric: tabular-nums;
      }

      .ots-yellow-meters {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 7px;
        margin-bottom: 7px;
        font-size: 10px;
        font-weight: 900;
        color: #2e2204;
      }

      .ots-meter-pill {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        padding: 3px 7px;
        border-radius: 5px;
        background: rgba(255, 253, 235, 0.58);
        border: 1px solid rgba(138, 101, 12, 0.34);
      }

      .ots-meter-bar {
        flex: 1;
        height: 6px;
        border-radius: 3px;
        background: rgba(36, 27, 4, 0.16);
        overflow: hidden;
      }

      .ots-meter-fill {
        height: 100%;
        background: linear-gradient(90deg, #b86b00 0%, #d97706 100%);
        border-radius: 3px;
      }

      .ots-mini-samples {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 5px;
      }

      .ots-mini-chip {
        display: flex;
        align-items: center;
        gap: 5px;
        padding: 4px 7px;
        border-radius: 5px;
        background: rgba(255, 253, 235, 0.52);
        border: 1px solid rgba(138, 101, 12, 0.32);
        font-size: 10px;
        line-height: 1.2;
        color: #241b04;
        min-width: 0;
      }

      .ots-mini-chip.is-active {
        background: #241b04;
        border-color: #241b04;
        color: #fff6bf;
        box-shadow: 0 2px 5px rgba(36, 27, 4, 0.35);
        font-weight: 800;
      }

      .ots-mini-idx {
        font-weight: 900;
        color: #9e4700;
        flex-shrink: 0;
      }

      .ots-mini-chip.is-active .ots-mini-idx {
        color: #ffd166;
      }

      .ots-mini-name {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .ots-vertical-steppers {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 6px;
      }

      .ots-vpad-btn {
        position: relative;
        flex: 1;
        min-height: 42px;
        border-radius: 9px;
        border: 1px solid #3c5682;
        background: linear-gradient(165deg, #1b2840 0%, #0f1726 100%);
        color: #eaf2ff;
        font-size: 16px;
        font-weight: 900;
        line-height: 1;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 4px 10px rgba(0, 0, 0, 0.45);
        transition: transform 0.07s ease, border-color 0.14s ease, box-shadow 0.14s ease;
        -webkit-tap-highlight-color: transparent;
      }

      .ots-vpad-btn::after {
        content: "";
        width: 16px;
        height: 4px;
        border-radius: 999px;
        background: #38f285;
        box-shadow: 0 0 8px #38f285, 0 0 14px rgba(56, 242, 133, 0.75);
      }

      .ots-vpad-btn:active {
        transform: translateY(1px) scale(0.98);
        border-color: #38f285;
        box-shadow: 0 0 14px rgba(56, 242, 133, 0.45);
      }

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

      .seq-grid-scroll {
        --creator-zoom: 1;
        --creator-zoom-x: var(--creator-zoom, 1);
        --creator-zoom-y: var(--creator-zoom, 1);
        position: relative;
        width: 100%;
        min-height: 220px;
        max-height: 56dvh;
        overflow-y: auto !important;
        overflow-x: auto !important;
        -webkit-overflow-scrolling: touch !important;
        touch-action: pan-y pan-x !important;
        background: #090e17;
        border: 1px solid #263652;
        border-radius: 8px;
        margin-top: 6px;
        box-sizing: border-box;
      }
      .seq-grid-header,
      .seq-row {
        display: flex !important;
        flex-direction: row !important;
        align-items: stretch !important;
        width: max-content !important;
        min-width: 100% !important;
        box-sizing: border-box;
      }
      .seq-grid-header {
        position: sticky;
        top: 0;
        z-index: 4;
        height: 24px;
        background: #10192b;
        border-bottom: 1px solid #2c3e5e;
      }
      .seq-row {
        min-height: calc(30px * var(--creator-zoom-y, var(--creator-zoom, 1))) !important;
        height: calc(30px * var(--creator-zoom-y, var(--creator-zoom, 1))) !important;
        border-bottom: 1px solid rgba(38, 54, 82, 0.7);
      }
      .seq-row-label {
        position: sticky;
        left: 0;
        z-index: 3;
        flex: 0 0 calc(82px * var(--creator-zoom-x, var(--creator-zoom, 1))) !important;
        width: calc(82px * var(--creator-zoom-x, var(--creator-zoom, 1))) !important;
        min-width: calc(82px * var(--creator-zoom-x, var(--creator-zoom, 1))) !important;
        display: flex !important;
        align-items: center !important;
        padding: 0 6px !important;
        background: #0d1524;
        border-right: 1px solid #2a3b59;
        color: #cfe0ff;
        font-size: calc(10px * min(var(--creator-zoom-x, 1), var(--creator-zoom-y, 1))) !important;
        font-weight: 700;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        box-sizing: border-box;
      }
      .seq-row-cells {
        display: flex !important;
        flex-direction: row !important;
        align-items: stretch !important;
        flex: 0 0 auto !important;
      }
      .seq-head-cell,
      .seq-cell {
        flex: 0 0 calc(26px * var(--creator-zoom-x, var(--creator-zoom, 1))) !important;
        width: calc(26px * var(--creator-zoom-x, var(--creator-zoom, 1))) !important;
        min-width: calc(26px * var(--creator-zoom-x, var(--creator-zoom, 1))) !important;
        height: 100% !important;
        box-sizing: border-box;
      }
      .seq-head-cell {
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        font-size: 9px;
        color: #9cb4d8;
        border-right: 1px solid rgba(58, 82, 122, 0.45);
      }
      .seq-head-cell.is-beat-start {
        border-left: 1px solid rgba(108, 229, 255, 0.45);
        color: #ffd166;
        font-weight: 800;
      }
      .seq-cell {
        background: #0c1320;
        border-right: 1px solid rgba(42, 59, 89, 0.75);
        cursor: pointer;
        touch-action: manipulation !important;
        user-select: none !important;
        -webkit-user-select: none !important;
        -webkit-tap-highlight-color: transparent !important;
      }
      .seq-cell.is-beat-start {
        border-left: 1px solid rgba(108, 229, 255, 0.32);
        background: #101a2c;
      }
      .seq-cell.has-note {
        background: linear-gradient(180deg, #ffb703 0%, #fb5607 100%) !important;
        border-color: #ffd166 !important;
        box-shadow: inset 0 0 6px rgba(255, 255, 255, 0.35), 0 0 8px rgba(255, 183, 3, 0.5) !important;
      }
      .seq-cell.step-playhead {
        outline: 2px solid #38f285;
        outline-offset: -2px;
        box-shadow: 0 0 12px rgba(56, 242, 133, 0.75) !important;
      }

      .creator-top-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 4px;
        padding: 4px 2px 6px;
        border-bottom: 1px solid rgba(68, 175, 235, 0.2);
        margin-bottom: 6px;
        flex-wrap: wrap;
      }
      .creator-top-title {
        display: flex;
        align-items: center;
        gap: 5px;
        min-width: 0;
        flex: 1 1 140px;
        font-size: 10.5px;
        font-weight: 800;
        color: #eef6ff;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .creator-top-actions {
        display: flex;
        align-items: center;
        gap: 3px;
        flex-wrap: wrap;
      }
      .creator-top-actions .hw-btn.small {
        padding: 3px 6px;
        font-size: 9.5px;
        min-height: 25px;
      }
      .creator-name-row {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr) minmax(90px, 0.72fr) auto;
        align-items: center;
        gap: 5px;
        margin-bottom: 6px;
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
        align-items: center;
        overflow-x: auto;
        overflow-y: visible;
        -webkit-overflow-scrolling: touch;
        touch-action: pan-x !important;
        gap: 6px;
        margin-bottom: 6px;
        padding: 7px 6px;
        min-height: 48px;
        height: auto;
        background: #101827;
        border-radius: 7px;
        border: 1px solid #2a3a57;
        box-sizing: border-box;
      }
      .creator-melodic-keys .hw-btn.small {
        flex: 0 0 auto;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
        min-width: calc(52px * var(--creator-zoom-x, var(--creator-zoom, 1)));
        min-height: 36px;
        height: auto;
        padding: 6px 10px;
        line-height: 1.2;
        white-space: nowrap;
        font-size: 11px;
        font-weight: 800;
        box-sizing: border-box;
      }

      .creator-drum-dock {
        margin-bottom: 6px;
        padding: 7px 8px;
        border-radius: 8px;
        background: linear-gradient(180deg, #131d30 0%, #0b111d 100%);
        border: 1px solid #354c73;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
      }
      .creator-drum-dock-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        flex-wrap: wrap;
      }
      .creator-drum-piece-badge {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        font-size: 11px;
        font-weight: 900;
        color: #ffd166;
        min-width: 0;
        flex-wrap: wrap;
      }
      .creator-drum-wav-tag {
        display: inline-block;
        padding: 2px 6px;
        border-radius: 4px;
        font-size: 9.5px;
        font-weight: 800;
        background: rgba(56, 242, 133, 0.14);
        border: 1px solid rgba(56, 242, 133, 0.45);
        color: #7effb2;
        max-width: 165px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .creator-drum-wav-list-row {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-top: 6px;
        padding-top: 6px;
        border-top: 1px dashed rgba(68, 175, 235, 0.25);
        font-size: 10.5px;
        color: #b8d0f5;
      }
      .creator-drum-edit-drawer {
        margin-top: 7px;
        padding-top: 7px;
        border-top: 1px solid rgba(68, 175, 235, 0.24);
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

      .tft-pad-card {
        position: relative;
        border-radius: 10px !important;
        border: 1px solid #426399 !important;
        background: linear-gradient(155deg, #1d2d4a 0%, #10192b 100%) !important;
        box-shadow: inset 0 1px 0 rgba(255,255,255,0.16), 0 5px 14px rgba(0,0,0,0.5) !important;
        transition: transform 0.07s ease, box-shadow 0.14s ease, border-color 0.14s ease !important;
      }
      .tft-pad-card.is-editing {
        border-color: #ff9f1c !important;
        background: linear-gradient(155deg, #3b2610 0%, #1d1309 100%) !important;
        box-shadow: 0 0 16px rgba(255, 159, 28, 0.45), inset 0 1px 0 rgba(255,255,255,0.25) !important;
      }
      .tft-pad-card.is-editing .led-indicator {
        background: #ff9f1c !important;
        color: #ff9f1c !important;
        box-shadow: 0 0 9px #ff9f1c, 0 0 18px #ff9f1c !important;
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

  function removeMultiPadDomSections() {
    const candidates = document.querySelectorAll("section, div, .control-block, .sx-tile");
    candidates.forEach((node) => {
      if (node.id === "tabContent" || node.classList.contains("workstation-shell")) return;
      const txt = (node.textContent || "").toUpperCase();
      const hasMultiPadHeading =
        txt.includes("MULTI PAD CONTROL") && !txt.includes("ONE TOUCH SETTING");
      if (hasMultiPadHeading) {
        node.remove();
      }
    });
  }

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
    return ctx;
  }

  // ===== RESOLUCIÓN REAL DE WAV EN BATERÍA Y EN CANALES =====
  if (!audio.drumWavMap || typeof audio.drumWavMap !== "object") audio.drumWavMap = {};
  if (!audio.drumWavNames || typeof audio.drumWavNames !== "object") audio.drumWavNames = {};
  if (!audio.channelSampleMap || typeof audio.channelSampleMap !== "object") audio.channelSampleMap = {};
  if (!Array.isArray(audio.channelWavSamples)) audio.channelWavSamples = [];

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

    if (directBuf) {
      return {
        note: n,
        buffer: directBuf,
        name: directName || `WAV_${n}.wav`
      };
    }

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

    if (directName) {
      return { note: n, buffer: null, name: directName };
    }

    return null;
  }

  function getAllAssignedDrumWavs() {
    const map = new Map();
    const collect = (rawNote, buf, name) => {
      const n = Number(rawNote);
      if (!Number.isFinite(n) || n < 0 || n > 127) return;
      if (!buf && !name) return;
      map.set(n, {
        note: n,
        buffer: buf || map.get(n)?.buffer || null,
        name: name || map.get(n)?.name || `WAV_${n}.wav`
      });
    };

    Object.entries(audio.drumWavMap || {}).forEach(([k, buf]) =>
      collect(k, buf, audio.drumWavNames?.[k])
    );
    Object.entries(audio.drumWavNames || {}).forEach(([k, name]) =>
      collect(k, audio.drumWavMap?.[k], name)
    );
    Object.entries(audio.drumBuffers || {}).forEach(([k, buf]) =>
      collect(k, buf, audio.drumWavNames?.[k])
    );
    Object.entries(audio.drumSamples || {}).forEach(([k, obj]) =>
      collect(k, obj?.buffer, obj?.name)
    );

    return Array.from(map.values()).sort((a, b) => a.note - b.note);
  }

  async function assignWavFileToDrumPiece(note, file) {
    const n = Number(note) || 36;
    if (!file) return null;
    const ctx = unlockAudioContextSync();

    if (typeof audio.loadDrumWavSample === "function") {
      try {
        await audio.loadDrumWavSample(n, file);
      } catch (_) {}
    }

    let decoded =
      audio.drumWavMap?.[n] ||
      audio.drumBuffers?.[n] ||
      audio.drumSamples?.[n]?.buffer ||
      null;

    if (!decoded && ctx && typeof ctx.decodeAudioData === "function") {
      const arrBuf = await file.arrayBuffer();
      decoded = await ctx.decodeAudioData(arrBuf.slice(0));
    }

    if (decoded) {
      audio.drumWavMap[n] = decoded;
      if (audio.drumBuffers && typeof audio.drumBuffers === "object") {
        audio.drumBuffers[n] = decoded;
      }
    }
    audio.drumWavNames[n] = file.name;

    if (typeof audio.registerChannelWavBuffer === "function" && decoded) {
      try {
        audio.registerChannelWavBuffer(`drum_${n}`, file.name, decoded);
      } catch (_) {}
    }

    return getDrumPieceWavEntry(n);
  }

  function playRawWebAudioBuffer(buffer, {
    playbackRate = 1,
    volume = 1,
    pan = 0,
    trimStart = 0,
    trimEnd = 1,
    decay = 0.5,
    cutoffHz = 18000,
    resonance = 1.0,
    duration = null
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
      const targetGain = Math.max(0, Math.min(1.5, volume));
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(targetGain, now + 0.004);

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
      try {
        await audio.loadChannelWavFile(channel, file, { persist: true });
      } catch (_) {}
    }

    let assigned =
      typeof audio.getChannelSample === "function"
        ? audio.getChannelSample(channel)
        : audio.channelSampleMap?.[channel];

    if (!assigned || assigned.type !== "wav") {
      let decoded = null;
      if (ctx && typeof ctx.decodeAudioData === "function") {
        const arrBuf = await file.arrayBuffer();
        decoded = await ctx.decodeAudioData(arrBuf.slice(0));
      }
      const wavId = `ch${channel}_${Date.now()}`;
      if (decoded) {
        audio.channelWavSamples = [
          { id: wavId, name: file.name, buffer: decoded, rootKey: 60 },
          ...(audio.channelWavSamples || []).filter((w) => w.id !== wavId)
        ];
      }
      audio.channelSampleMap[channel] = {
        type: "wav",
        wavId,
        name: file.name,
        rootKey: 60
      };
      assigned = audio.channelSampleMap[channel];
    }

    return assigned;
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
    { note: 36, label: "C2" }, { note: 37, label: "C#2" }, { note: 38, label: "D2" },
    { note: 39, label: "D#2" }, { note: 40, label: "E2" }, { note: 41, label: "F2" },
    { note: 42, label: "F#2" }, { note: 43, label: "G2" }, { note: 44, label: "G#2" },
    { note: 45, label: "A2" }, { note: 46, label: "A#2" }, { note: 47, label: "B2" },
    { note: 48, label: "C3" }
  ];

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

  let barTripletMap = {};
  let sectionExtraBarsMap = {};
  let drumPieceEditMap = {};

  const BANK_COUNT = 15;
  const STORAGE_BANKS_KEY = "psr_sx_memory_banks_15_v1_cmaj";
  const STORAGE_CREATED_STYLES_KEY = "psr_sx_created_styles_v2";
  const STORAGE_WORK_DRAFT_KEY = "psr_sx_active_work_draft_v1";
  const STORAGE_FULL_BACKUP_KEY = "psr_sx_personal_full_backup_v1";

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
  if (!sty.channelEditSettings || typeof sty.channelEditSettings !== "object") {
    sty.channelEditSettings = {};
  }

  function getChannelEqConfig(ch) {
    const channel = Number(ch);
    if (!sty.channelEditSettings || typeof sty.channelEditSettings !== "object") {
      sty.channelEditSettings = {};
    }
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
    const baseSpd =
      typeof sty.getSpd20NoteConfig === "function"
        ? sty.getSpd20NoteConfig(n)
        : { volume: 1.0, pan: 0, pitchSemis: 0, decay: 0.4, mute: false };
    const wavParams =
      typeof audio.getDrumWavParams === "function" ? audio.getDrumWavParams(n) : {};
    const extra = drumPieceEditMap[n] || {};
    const sampleCfg =
      typeof audio.getSampleEditConfig === "function"
        ? audio.getSampleEditConfig(`drum:${n}`)
        : {};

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
    if (next.trimEnd <= next.trimStart + 0.04) {
      next.trimEnd = Math.min(1.0, next.trimStart + 0.05);
    }

    drumPieceEditMap[n] = next;

    if (typeof sty.setSpd20NoteConfig === "function") {
      sty.setSpd20NoteConfig(n, {
        volume: next.volume,
        pan: next.pan,
        pitchSemis: next.pitchSemis,
        decay: next.decay,
        mute: next.mute
      });
      if (typeof sty.applySpd20ConfigToAudio === "function") {
        sty.applySpd20ConfigToAudio(audio);
      }
    }

    if (typeof audio.setDrumWavParams === "function") {
      audio.setDrumWavParams(n, next);
    }
    if (typeof audio.setSampleEditConfig === "function") {
      audio.setSampleEditConfig(`drum:${n}`, {
        decay: next.decay,
        release: next.decay,
        cutoffHz: next.cutoffHz,
        resonance: next.resonance,
        pitchSemis: next.pitchSemis,
        trimStart: next.trimStart,
        trimEnd: next.trimEnd,
        pan: next.pan,
        rootKey: n
      });
    }

    return next;
  }

  function isSectionInTripletMode(sec = sty.currentSection) {
    const mapForSec = barTripletMap?.[sec];
    if (!mapForSec || typeof mapForSec !== "object") return false;
    return Object.values(mapForSec).some(Boolean);
  }

  function getEffectiveSectionBars(sec = sty.currentSection) {
    if (isSectionInTripletMode(sec)) {
      const extraTrip = Math.max(0, Number(sectionExtraBarsMap?.[sec] || 0));
      return 2 + extraTrip;
    }
    const baseSteps = typeof sty.getSectionLength === "function" ? sty.getSectionLength(sec) : 32;
    const baseBars = Math.max(1, Math.floor(baseSteps / 16));
    const extraBars = Math.max(0, Number(sectionExtraBarsMap?.[sec] || 0));
    return baseBars + extraBars;
  }

  function addExtraBarToSection(sec = sty.currentSection) {
    const nextExtra = Math.max(0, Number(sectionExtraBarsMap?.[sec] || 0)) + 1;
    sectionExtraBarsMap[sec] = nextExtra;
    const newTotalBars = getEffectiveSectionBars(sec);
    const requiredSteps = newTotalBars * 16;

    if (!sty.patterns || typeof sty.patterns !== "object") sty.patterns = {};
    if (!sty.patterns[sec] || typeof sty.patterns[sec] !== "object") sty.patterns[sec] = {};

    [9, 10, 11, 12, 13, 14, 15, 16].forEach((ch) => {
      if (!Array.isArray(sty.patterns[sec][ch])) {
        sty.patterns[sec][ch] = Array.from({ length: requiredSteps }, () => []);
      } else {
        while (sty.patterns[sec][ch].length < requiredSteps) {
          sty.patterns[sec][ch].push([]);
        }
      }
    });

    if (isSectionInTripletMode(sec)) {
      setBarTriplet(sec, newTotalBars - 1, true);
    }

    creatorBarView = newTotalBars - 1;
    saveWorkDraft();
    notifyUser(`Compás extra C${newTotalBars} agregado a ${sec}.`);
    return newTotalBars;
  }

  function isBarTriplet(sec = sty.currentSection, barIdx = creatorBarView) {
    return Boolean(barTripletMap?.[sec]?.[Number(barIdx) || 0]);
  }

  function setBarTriplet(sec, barIdx, enabled) {
    if (!barTripletMap[sec] || typeof barTripletMap[sec] !== "object") {
      barTripletMap[sec] = {};
    }
    barTripletMap[sec][Number(barIdx) || 0] = Boolean(enabled);
  }

  function toggleTripletModeForSection(sec = sty.currentSection) {
    const currentlyTriplet = isSectionInTripletMode(sec);
    if (!currentlyTriplet) {
      barTripletMap[sec] = { 0: true, 1: true };
      const extraBars = Math.max(0, Number(sectionExtraBarsMap?.[sec] || 0));
      for (let i = 2; i < 2 + extraBars; i++) {
        barTripletMap[sec][i] = true;
      }
      if (creatorBarView >= 2 + extraBars) creatorBarView = 0;
      notifyUser(`Tresillo ON: C1 y C2 (12 pasos) + botón 1+.`);
    } else {
      barTripletMap[sec] = {};
      notifyUser(`Tresillo OFF: 4/4 (16 pasos).`);
    }
  }

  function deleteSingleTripletSubStepNote(cellEl, sec, ch, barIdx, subIdx, note) {
    const snap = captureScrollPositions();
    const chArr = sty.patterns?.[sec]?.[ch];
    let removed = false;
    if (Array.isArray(chArr)) {
      const targetSub = Number(subIdx);
      const numericNote = Number(note);
      chArr.forEach((cell) => {
        if (!Array.isArray(cell)) return;
        for (let i = cell.length - 1; i >= 0; i--) {
          const entry = cell[i];
          if (
            entry &&
            typeof entry === "object" &&
            Number(entry.triplet) === targetSub &&
            Number(entry.note) === numericNote
          ) {
            cell.splice(i, 1);
            removed = true;
          }
        }
      });
    }
    if (cellEl) cellEl.classList.remove("has-note");
    saveWorkDraft();
    restoreScrollPositions(snap);
    return removed;
  }

  function toggleTripletSubStepNote(cellEl, sec, ch, barIdx, subIdx, note) {
    unlockAudioContextSync();
    const snap = captureScrollPositions();
    if (!sty.patterns || typeof sty.patterns !== "object") sty.patterns = {};
    if (!sty.patterns[sec] || typeof sty.patterns[sec] !== "object") sty.patterns[sec] = {};
    const totalSteps = Math.max(
      typeof sty.getSectionLength === "function" ? sty.getSectionLength(sec) : 32,
      getEffectiveSectionBars(sec) * 16
    );
    if (!Array.isArray(sty.patterns[sec][ch])) {
      sty.patterns[sec][ch] = Array.from({ length: totalSteps }, () => []);
    }
    const anchorStep = Math.min(
      totalSteps - 1,
      (Number(barIdx) || 0) * 16 + Math.floor((Number(subIdx) || 0) * (16 / 12))
    );
    if (!Array.isArray(sty.patterns[sec][ch][anchorStep])) {
      sty.patterns[sec][ch][anchorStep] = [];
    }

    const numericNote = Number(note);
    const arr = sty.patterns[sec][ch][anchorStep];

    const existingIdx = arr.findIndex(
      (entry) =>
        entry &&
        typeof entry === "object" &&
        entry.triplet === Number(subIdx) &&
        Number(entry.note) === numericNote
    );

    const wasActive = existingIdx >= 0;
    if (wasActive) {
      arr.splice(existingIdx, 1);
    } else if (!creatorDeleteOneMode) {
      arr.push({ triplet: Number(subIdx), note: numericNote });
    }

    const isNowActive = !wasActive && !creatorDeleteOneMode;
    if (cellEl) {
      cellEl.classList.toggle("has-note", isNowActive);
    }

    if (isNowActive) {
      if (ch === 9 || ch === 10) {
        selectedSpdDrumNote = numericNote;
        play61KeyDrumNote(numericNote, 0.92, Number(subIdx), ch);
      } else {
        const prog = (sty.channelPrograms && sty.channelPrograms[ch]) ?? (ch === 11 ? 33 : 27);
        playStyleMelodicNote(numericNote, 0.32, 0.9, prog, ch);
      }
    }

    saveWorkDraft();
    restoreScrollPositions(snap);
  }

  function getNotesAtTripletSubStep(sec, ch, barIdx, subIdx) {
    const chArr = sty.patterns?.[sec]?.[ch];
    if (!Array.isArray(chArr)) return [];
    const targetSub = Number(subIdx);
    const result = [];
    chArr.forEach((cell) => {
      if (!Array.isArray(cell)) return;
      cell.forEach((entry) => {
        if (
          entry &&
          typeof entry === "object" &&
          Number(entry.triplet) === targetSub &&
          typeof entry.note === "number"
        ) {
          result.push(entry.note);
        }
      });
    });
    return result;
  }

  function pushCreatorUndoSnapshot() {
    const sec = sty.currentSection || "MAIN A";
    const ch = creatorChannel;
    const rawSteps = sty.patterns?.[sec]?.[ch] || [];
    creatorUndoStack.push({
      sec,
      ch,
      triplet: JSON.parse(JSON.stringify(barTripletMap?.[sec] || {})),
      extraBars: Number(sectionExtraBarsMap?.[sec] || 0),
      steps: JSON.parse(JSON.stringify(rawSteps))
    });
    if (creatorUndoStack.length > 20) creatorUndoStack.shift();
  }

  function applyCreatorUndo() {
    const snap = creatorUndoStack.pop();
    if (!snap) {
      notifyUser("Nada que deshacer.");
      return false;
    }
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
    const isTrip = isBarTriplet(sec, barIdx);
    if (isTrip) {
      for (let sub = 11; sub >= 0; sub--) {
        const notes = getNotesAtTripletSubStep(sec, ch, barIdx, sub);
        if (notes.length > 0) {
          const lastNote = notes[notes.length - 1];
          deleteSingleTripletSubStepNote(null, sec, ch, barIdx, sub, lastNote);
          saveWorkDraft();
          notifyUser(`Borrado 1 cuadrito (3-TPL ${sub + 1}).`);
          return true;
        }
      }
      notifyUser("No hay cuadritos activos en este compás.");
      return false;
    }

    const chArr = sty.patterns?.[sec]?.[ch];
    if (Array.isArray(chArr)) {
      const startStep = barIdx * 16;
      const endStep = Math.min(chArr.length - 1, startStep + 15);
      for (let s = endStep; s >= startStep; s--) {
        if (Array.isArray(chArr[s]) && chArr[s].length > 0) {
          chArr[s].pop();
          saveWorkDraft();
          notifyUser(`Borrado 1 cuadrito (paso ${(s % 16) + 1}).`);
          return true;
        }
      }
    }
    notifyUser("No hay cuadritos activos en este compás.");
    return false;
  }

  function clearCurrentBarCompletely(sec, ch, barIdx) {
    pushCreatorUndoSnapshot();
    const isTrip = isBarTriplet(sec, barIdx);
    if (isTrip) {
      const chArr = sty.patterns?.[sec]?.[ch];
      if (Array.isArray(chArr)) {
        chArr.forEach((cell, idx) => {
          if (Array.isArray(cell)) {
            chArr[idx] = cell.filter((entry) => !(entry && typeof entry === "object" && "triplet" in entry));
          }
        });
      }
    } else {
      const chArr = sty.patterns?.[sec]?.[ch];
      if (Array.isArray(chArr)) {
        const startStep = barIdx * 16;
        for (let s = startStep; s < Math.min(chArr.length, startStep + 16); s++) {
          chArr[s] = [];
        }
      }
    }
    saveWorkDraft();
    notifyUser(`Compás C${barIdx + 1} borrado completo.`);
  }

  function copyCurrentBar(sec, ch, barIdx) {
    const isTrip = isBarTriplet(sec, barIdx);
    const len = isTrip ? 12 : 16;
    const items = [];
    for (let i = 0; i < len; i++) {
      if (isTrip) {
        items.push(getNotesAtTripletSubStep(sec, ch, barIdx, i));
      } else {
        const absStep = barIdx * 16 + i;
        items.push([...(sty.patterns?.[sec]?.[ch]?.[absStep] || [])]);
      }
    }
    copiedBarData = { isTriplet: isTrip, items };
    notifyUser(`Compás C${barIdx + 1} copiado.`);
  }

  function pasteIntoCurrentBar(sec, ch, barIdx) {
    if (!copiedBarData || !Array.isArray(copiedBarData.items)) {
      notifyUser("No hay compás copiado.");
      return;
    }
    pushCreatorUndoSnapshot();
    setBarTriplet(sec, barIdx, copiedBarData.isTriplet);

    const totalSteps = Math.max(
      typeof sty.getSectionLength === "function" ? sty.getSectionLength(sec) : 32,
      getEffectiveSectionBars(sec) * 16
    );
    if (!Array.isArray(sty.patterns[sec][ch])) {
      sty.patterns[sec][ch] = Array.from({ length: totalSteps }, () => []);
    }

    const startStep = barIdx * 16;
    for (let s = startStep; s < Math.min(totalSteps, startStep + 16); s++) {
      sty.patterns[sec][ch][s] = [];
    }

    copiedBarData.items.forEach((notesList, idx) => {
      if (!Array.isArray(notesList) || notesList.length === 0) return;
      if (copiedBarData.isTriplet) {
        notesList.forEach((n) => {
          const anchorStep = Math.min(totalSteps - 1, barIdx * 16 + Math.floor(idx * (16 / 12)));
          sty.patterns[sec][ch][anchorStep].push({ triplet: idx, note: Number(n) });
        });
      } else {
        const absStep = barIdx * 16 + idx;
        if (absStep < totalSteps) {
          sty.patterns[sec][ch][absStep] = [...notesList];
        }
      }
    });

    saveWorkDraft();
    notifyUser(`Compás pegado en C${barIdx + 1}.`);
  }

  function getCreatorRecordedStep(sec, barIdx, isTriplet) {
    const totalSteps = Math.max(
      typeof sty.getSectionLength === "function" ? sty.getSectionLength(sec) : 32,
      getEffectiveSectionBars(sec) * 16
    );
    if (isTriplet) {
      const subIdx = ((currentStep % 12) + 12) % 12;
      const anchorStep = Math.min(totalSteps - 1, barIdx * 16 + Math.floor(subIdx * (16 / 12)));
      return { isTriplet: true, anchorStep, subIdx };
    }
    const qStep = getQuantizedLiveStep(currentStep, sec);
    const stepInBar = ((qStep % 16) + 16) % 16;
    const absStep = Math.min(totalSteps - 1, barIdx * 16 + stepInBar);
    return { isTriplet: false, absStep };
  }

  function recordNoteIntoCreator(note) {
    if (!isRecording || activeTab !== "creator") return;
    const sec = sty.currentSection || "MAIN A";
    const isTrip = isBarTriplet(sec, creatorBarView);
    const target = getCreatorRecordedStep(sec, creatorBarView, isTrip);

    pushCreatorUndoSnapshot();

    if (target.isTriplet) {
      const arr = ensurePatternCellArray(sec, creatorChannel, target.anchorStep);
      const existsIdx = arr.findIndex(
        (entry) =>
          entry &&
          typeof entry === "object" &&
          Number(entry.triplet) === target.subIdx &&
          Number(entry.note) === Number(note)
      );
      if (existsIdx >= 0) arr.splice(existsIdx, 1);
      else arr.push({ triplet: target.subIdx, note: Number(note) });
    } else {
      const arr = ensurePatternCellArray(sec, creatorChannel, target.absStep);
      const idx = arr.indexOf(Number(note));
      if (idx >= 0) arr.splice(idx, 1);
      else arr.push(Number(note));
    }

    saveWorkDraft();
    if (creatorSubTab === "grid") {
      const snap = captureScrollPositions();
      renderTab();
      restoreScrollPositions(snap);
    }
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
      cols: scrollCols.map((col, idx) => ({ idx, top: col.scrollTop })),
      grids: grids.map((g, idx) => ({ idx, top: g.scrollTop, left: g.scrollLeft }))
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
    if (
      !Array.isArray(sty.midiChannelNotes[channel]) ||
      sty.midiChannelNotes[channel].length !== MIDI_C2_TO_C3_NOTES.length
    ) {
      const existing = Array.isArray(sty.midiChannelNotes[channel]) ? sty.midiChannelNotes[channel] : [];
      sty.midiChannelNotes[channel] = MIDI_C2_TO_C3_NOTES.map((item, idx) => {
        const prev = existing[idx];
        const isAssigned =
          prev && typeof prev.assigned === "boolean"
            ? prev.assigned
            : prev && typeof prev.mappedNote === "number" && prev.mappedNote !== item.note;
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

    const updatedItem = { note: fb.note, mappedNote: note, assigned: true, label: fb.label };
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

    const clearedItem = { note: fb.note, mappedNote: null, assigned: false, label: fb.label };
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
            const targetNote =
              item?.assigned && typeof item.mappedNote === "number" ? item.mappedNote : item?.note;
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
    const editCfg =
      typeof audio.getSampleEditConfig === "function" ? audio.getSampleEditConfig(editKey) : null;

    let sampleUid = padCfg.sampleUid || "";
    let sourceType = padCfg.sourceType || "gm";
    let customProg = padCfg.customSoundProgram ?? null;
    let customName = padCfg.customSoundName || "";
    let customNote = editCfg?.rootKey ?? padCfg.customSoundNote ?? 60;
    let customIsDrum = Boolean(padCfg.customIsDrum);

    const drumWavEntry = getDrumPieceWavEntry(selectedSpdDrumNote);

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
    } else if (drumWavEntry) {
      const drumCfg = getDrumPieceFullConfig(selectedSpdDrumNote);
      sampleUid = "";
      sourceType = "wav";
      customProg = null;
      customName = `[EDIT DRUM ${selectedSpdDrumNote}] ${drumWavEntry.name}`;
      customNote = Math.max(0, Math.min(127, selectedSpdDrumNote + (drumCfg.pitchSemis || 0)));
      customIsDrum = true;
    } else if (!customName) {
      const prog =
        (sty.channelPrograms && sty.channelPrograms[creatorChannel]) ?? state.parts.r1.program ?? 0;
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
      label: bank.pads[oIdx]?.label || `PAD ${pIdx + 1}`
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
    if (btn) {
      btn.classList.toggle("active", isPlaying);
      btn.classList.toggle("led-red", isPlaying);
      btn.classList.toggle("led-green", !isPlaying);
      btn.textContent = isPlaying ? "⏹ STOP" : "▶ START";
    }
    syncInlineTransportDockUi();
  }

  function saveWorkDraft() {
    try {
      const payload = {
        styleName: sty.styleName,
        tempo: Number(el.inputTempo?.value) || sty.tempo || 100,
        currentSection: sty.currentSection,
        creatorChannel,
        selectedSpdDrumNote,
        drumPieceEditMap: JSON.parse(JSON.stringify(drumPieceEditMap || {})),
        drumWavNames: JSON.parse(JSON.stringify(audio.drumWavNames || {})),
        barTripletMap: JSON.parse(JSON.stringify(barTripletMap || {})),
        sectionExtraBarsMap: JSON.parse(JSON.stringify(sectionExtraBarsMap || {})),
        patterns: sty.patterns,
        channelPrograms: sty.channelPrograms,
        channelBanks: sty.channelBanks,
        channelSampleMap: audio.channelSampleMap || {},
        channelInstrumentMap: audio.channelInstrumentMap || {},
        spd20Settings: sty.spd20Settings,
        channelEditSettings: sty.channelEditSettings || {},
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
      const data = raw
        ? JSON.parse(raw)
        : typeof audio.getStyleCreatorDraft === "function"
        ? audio.getStyleCreatorDraft()
        : null;
      if (!data) return;
      if (data.styleName) sty.styleName = data.styleName;
      if (data.tempo) sty.tempo = data.tempo;
      if (data.currentSection) sty.currentSection = data.currentSection;
      if (data.creatorChannel) creatorChannel = Number(data.creatorChannel);
      if (data.selectedSpdDrumNote) selectedSpdDrumNote = Number(data.selectedSpdDrumNote);
      if (data.drumWavNames && typeof data.drumWavNames === "object") {
        audio.drumWavNames = { ...audio.drumWavNames, ...data.drumWavNames };
      }
      if (data.drumPieceEditMap && typeof data.drumPieceEditMap === "object") {
        drumPieceEditMap = JSON.parse(JSON.stringify(data.drumPieceEditMap));
        Object.entries(drumPieceEditMap).forEach(([n, cfg]) => {
          setDrumPieceFullConfig(Number(n), cfg);
        });
      }
      if (data.barTripletMap && typeof data.barTripletMap === "object") {
        barTripletMap = JSON.parse(JSON.stringify(data.barTripletMap));
      }
      if (data.sectionExtraBarsMap && typeof data.sectionExtraBarsMap === "object") {
        sectionExtraBarsMap = JSON.parse(JSON.stringify(data.sectionExtraBarsMap));
      }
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
      drumPieceEditMap: JSON.parse(JSON.stringify(drumPieceEditMap || {})),
      drumWavNames: JSON.parse(JSON.stringify(audio.drumWavNames || {})),
      barTripletMap: JSON.parse(JSON.stringify(barTripletMap || {})),
      sectionExtraBarsMap: JSON.parse(JSON.stringify(sectionExtraBarsMap || {})),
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
    if (data.drumWavNames && typeof data.drumWavNames === "object") {
      audio.drumWavNames = { ...audio.drumWavNames, ...data.drumWavNames };
    }
    if (data.drumPieceEditMap && typeof data.drumPieceEditMap === "object") {
      drumPieceEditMap = JSON.parse(JSON.stringify(data.drumPieceEditMap));
      Object.entries(drumPieceEditMap).forEach(([n, cfg]) => {
        setDrumPieceFullConfig(Number(n), cfg);
      });
    }
    if (data.barTripletMap && typeof data.barTripletMap === "object") {
      barTripletMap = JSON.parse(JSON.stringify(data.barTripletMap));
    }
    if (data.sectionExtraBarsMap && typeof data.sectionExtraBarsMap === "object") {
      sectionExtraBarsMap = JSON.parse(JSON.stringify(data.sectionExtraBarsMap));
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
    const xgAll =
      window.SoundLibrary && typeof window.SoundLibrary.getSoundsInFolder === "function"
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

    const assigned =
      typeof audio.getChannelSample === "function"
        ? audio.getChannelSample(ch)
        : audio.channelSampleMap?.[ch] || null;
    const options =
      typeof audio.getChannelSoundOptions === "function"
        ? audio.getChannelSoundOptions(ch, gmList)
        : gmList.map((g) => ({
            value: `gm:${g.program}`,
            label: g.label,
            kind: "gm",
            program: g.program
          }));

    const extraSf2FromBanks = [];
    (Array.isArray(audio.sf2Banks) ? audio.sf2Banks : []).forEach((b) => {
      (Array.isArray(b.presets) ? b.presets : []).forEach((p, idx) => {
        extraSf2FromBanks.push({
          value: `sf2:${b.id}:${idx}`,
          label: `[SF2] ${b.name} • ${p.name || `Preset ${idx + 1}`}`
        });
      });
    });

    const extraSf2FromLib = (Array.isArray(audio.sampleLibrary) ? audio.sampleLibrary : [])
      .filter((s) => s.kind === "sf2_preset" || s.uid?.startsWith("sf2:"))
      .map((s) => {
        const cleanUid = s.uid.startsWith("sf2:") ? s.uid.slice(4) : s.uid;
        return { value: `sf2:${cleanUid}`, label: `[SF2] ${s.name}` };
      });

    const extraWavFromEngine = (Array.isArray(audio.channelWavSamples) ? audio.channelWavSamples : [])
      .map((w) => ({ value: `wav:${w.id}`, label: `[WAV] ${w.name || w.id}` }));

    const existingVals = new Set(options.map((o) => o.value));
    [...extraWavFromEngine, ...extraSf2FromBanks, ...extraSf2FromLib].forEach((ex) => {
      if (!existingVals.has(ex.value)) {
        options.unshift(ex);
        existingVals.add(ex.value);
      }
    });

    let activeVal = `gm:${Number(selectedProg) || 0}`;
    if (assigned?.type === "sf2") {
      activeVal = `sf2:${assigned.bankId}:${assigned.presetIndex}`;
    } else if (assigned?.type === "wav") {
      activeVal = `wav:${assigned.wavId}`;
    }

    return options
      .map(
        (opt) =>
          `<option value="${opt.value}" ${opt.value === activeVal ? "selected" : ""}>${opt.label}</option>`
      )
      .join("");
  }

  function sanitizeStyleChannelPrograms(programsObj = {}) {
    const clean = { 11: 33, 12: 27, 13: 0, 14: 48, 15: 61, 16: 21 };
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
        name: i === 0 ? "EVER SAMPLES" : `BANK ${String(i + 1).padStart(2, "0")}`,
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
    channelVolumes: { 9: 108, 10: 116, 11: 112, 12: 88, 13: 84, 14: 78, 15: 88, 16: 88 },
    channelMuted: { 9: false, 10: false, 11: false, 12: false, 13: false, 14: false, 15: false, 16: false },
    channelSolo: { 9: false, 10: false, 11: false, 12: false, 13: false, 14: false, 15: false, 16: false },
    eq: { low: 2, mid: 0, high: 2 }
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
        if (pointers.size === 2) updateMetrics();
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
      if (pointers.size < 2) pinchActive = false;
    };

    container.addEventListener("pointerup", onPointerEnd);
    container.addEventListener("pointercancel", onPointerEnd);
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
    const numericNote = Number(note) || 36;
    const pieceCfg = getDrumPieceFullConfig(numericNote);
    if (pieceCfg.mute) return;

    const chEq = getChannelEqConfig(channel);
    const isDownbeat = stepIndex % 4 === 0;
    const isBackbeat = stepIndex % 8 === 4;
    const dynamicVel = Math.min(
      1.25,
      velocity *
        (isDownbeat ? 1.0 : isBackbeat ? 0.95 : 0.85) *
        (chEq.vol ?? 1.0) *
        (pieceCfg.volume ?? 1.0)
    );
    const midiVel = Math.max(1, Math.min(127, Math.round(dynamicVel * 127)));

    const wavEntry = getDrumPieceWavEntry(numericNote);
    if (wavEntry?.buffer) {
      if (typeof audio.playEditedSampleBuffer === "function") {
        audio.playEditedSampleBuffer(wavEntry.buffer, numericNote, pieceCfg.decay || 0.4, midiVel, {
          attack: 0.002,
          decay: pieceCfg.decay || 0.4,
          sustain: 0.9,
          release: Math.min(1.5, (pieceCfg.decay || 0.4) * 0.6),
          cutoffHz: pieceCfg.cutoffHz ?? 16000,
          resonance: pieceCfg.resonance ?? 1.0,
          pitchSemis: pieceCfg.pitchSemis ?? 0,
          rootKey: numericNote,
          trimStart: pieceCfg.trimStart ?? 0,
          trimEnd: pieceCfg.trimEnd ?? 1,
          pan: pieceCfg.pan ?? 0
        });
        return;
      }
      const rate = Math.pow(2, (pieceCfg.pitchSemis || 0) / 12);
      if (
        playRawWebAudioBuffer(wavEntry.buffer, {
          playbackRate: rate,
          volume: dynamicVel,
          pan: pieceCfg.pan ?? 0,
          trimStart: pieceCfg.trimStart ?? 0,
          trimEnd: pieceCfg.trimEnd ?? 1,
          decay: pieceCfg.decay || 0.4,
          cutoffHz: pieceCfg.cutoffHz ?? 16000,
          resonance: pieceCfg.resonance ?? 1.0
        })
      ) {
        return;
      }
    }

    if (
      typeof audio.playAssignedDrumWav === "function" &&
      audio.playAssignedDrumWav(numericNote, midiVel, channel)
    ) {
      return;
    }
    if (typeof audio.playDrum === "function") {
      audio.playDrum(numericNote, midiVel, channel);
    }
  }

  function play61KeyDrumNote(keyNote, velocity = 0.88, stepIndex = 0, channel = 10) {
    unlockAudioContextSync();
    const numericNote = Number(keyNote) || 36;
    const pieceCfg = getDrumPieceFullConfig(numericNote);
    if (pieceCfg.mute) return;

    if (getDrumPieceWavEntry(numericNote)) {
      playProDrumNote(numericNote, velocity, stepIndex, channel);
      return;
    }

    const chEq = getChannelEqConfig(channel);
    const midiVel = Math.max(
      1,
      Math.min(127, Math.round(velocity * (chEq.vol ?? 1.0) * (pieceCfg.volume ?? 1.0) * 127))
    );
    if (typeof audio.play61KeyDrum === "function") {
      return audio.play61KeyDrum(numericNote, midiVel, channel);
    }
    playProDrumNote(numericNote, velocity, stepIndex, channel);
  }

  function playStyleMelodicNote(midiNote, duration, velocity, program, channel = 11, voiceId = null) {
    unlockAudioContextSync();
    const ch = Number(channel);
    const chEq = getChannelEqConfig(ch);
    const prog =
      typeof audio.getChannelProgram === "function"
        ? audio.getChannelProgram(ch, program)
        : Number(program) || 0;
    const isOtherCh = ch >= 13 && typeof sty.getChannelEditConfig === "function";
    const chCfg = isOtherCh ? sty.getChannelEditConfig(ch) : null;

    let shiftedNote = isOtherCh
      ? Math.max(
          0,
          Math.min(127, Number(midiNote) + (chCfg.octave || 0) * 12 + (chCfg.pitchSemis || 0))
        )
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
    const baseVolFactor = isOtherCh ? (chCfg.volume ?? 1) : 1.0;
    const scaledVel = Math.max(
      0.15,
      Math.min(1.25, (Number(velocity) || 0.85) * baseVolFactor * (chEq.vol ?? 1.0))
    );
    const midiVel = Math.max(10, Math.min(127, Math.round(scaledVel * 127)));
    const busType = "accompaniment";

    const assignedSample =
      typeof audio.getChannelSample === "function"
        ? audio.getChannelSample(ch)
        : audio.channelSampleMap?.[ch] || null;

    if (assignedSample?.type === "wav") {
      if (typeof audio.playChannelSample === "function") {
        const played = audio.playChannelSample(
          ch,
          shiftedNote,
          finalDuration,
          midiVel,
          prog,
          busType,
          voiceId
        );
        if (played) return;
      }
      const wavBuf = findChannelWavBufferById(assignedSample.wavId);
      if (wavBuf) {
        const editCfg =
          typeof audio.getSampleEditConfig === "function"
            ? audio.getSampleEditConfig(`wav:${assignedSample.wavId}`)
            : null;
        const rootK = Number(editCfg?.rootKey ?? assignedSample.rootKey ?? 60);
        const pitchSemis = Number(editCfg?.pitchSemis ?? 0);
        const rate = Math.pow(2, (shiftedNote - rootK + pitchSemis) / 12);

        if (typeof audio.playEditedSampleBuffer === "function" && editCfg) {
          audio.playEditedSampleBuffer(wavBuf, shiftedNote, finalDuration, midiVel, editCfg);
          return;
        }
        if (
          playRawWebAudioBuffer(wavBuf, {
            playbackRate: rate,
            volume: scaledVel,
            pan: editCfg?.pan ?? 0,
            trimStart: editCfg?.trimStart ?? 0,
            trimEnd: editCfg?.trimEnd ?? 1,
            decay: editCfg?.decay ?? finalDuration,
            cutoffHz: editCfg?.cutoffHz ?? 16000,
            resonance: editCfg?.resonance ?? 1.0,
            duration: finalDuration
          })
        ) {
          return;
        }
      }
    }

    if (assignedSample?.type === "sf2") {
      const bankId = assignedSample.bankId;
      const presetIdx = Number(assignedSample.presetIndex) || 0;
      if (bankId && typeof audio.activateSf2Bank === "function" && audio.activeSf2BankId !== bankId) {
        audio.activateSf2Bank(bankId, true);
      }
      if (typeof audio.playSf2Note === "function") {
        const ok = audio.playSf2Note(shiftedNote, finalDuration, midiVel, presetIdx, busType, voiceId);
        if (ok) return;
      }
      if (typeof audio.playChannelSample === "function") {
        const played = audio.playChannelSample(
          ch,
          shiftedNote,
          finalDuration,
          midiVel,
          presetIdx,
          busType,
          voiceId
        );
        if (played) return;
      }
      if (typeof audio.playSynthInstrument === "function") {
        const prevEnabled = audio.sf2Enabled;
        const prevAssign = audio.sf2Assignments?.r1;
        audio.sf2Enabled = true;
        if (audio.sf2Assignments) audio.sf2Assignments.r1 = presetIdx;
        try {
          audio.playSynthInstrument(presetIdx, shiftedNote, finalDuration, midiVel, "r1", ch, voiceId);
          return;
        } catch (_) {
        } finally {
          audio.sf2Enabled = prevEnabled;
          if (audio.sf2Assignments) audio.sf2Assignments.r1 = prevAssign;
        }
      }
    }

    if (assignedSample && typeof audio.playChannelSample === "function") {
      const played = audio.playChannelSample(
        ch,
        shiftedNote,
        finalDuration,
        midiVel,
        prog,
        busType,
        voiceId
      );
      if (played) return;
    }

    if (typeof audio.playSynthInstrument === "function") {
      try {
        audio.playSynthInstrument(prog, shiftedNote, finalDuration, midiVel, busType, ch, voiceId);
        return;
      } catch (_) {}
    }

    if (typeof audio.playNote === "function") {
      audio.playNote(
        shiftedNote,
        finalDuration,
        scaledVel,
        prog,
        ch === 11 ? "left" : "r1",
        voiceId
      );
    }
  }

  function ensurePatternCellArray(sec, ch, step) {
    if (!sty.patterns || typeof sty.patterns !== "object") sty.patterns = {};
    if (!sty.patterns[sec] || typeof sty.patterns[sec] !== "object") sty.patterns[sec] = {};
    const totalSteps = Math.max(
      typeof sty.getSectionLength === "function" ? sty.getSectionLength(sec) : 32,
      getEffectiveSectionBars(sec) * 16
    );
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

    if (wasPresent || creatorDeleteOneMode) {
      const idx = cellArr.indexOf(numericNote);
      if (idx >= 0) cellArr.splice(idx, 1);
    } else if (!cellArr.includes(numericNote)) {
      cellArr.push(numericNote);
    }

    const isNowActive = cellArr.includes(numericNote);

    if (cellEl) {
      cellEl.classList.toggle("has-note", isNowActive);
    }

    if (isNowActive) {
      if (ch === 9 || ch === 10) {
        selectedSpdDrumNote = numericNote;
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
    const id =
      sty.activePresetId && createdStyles.some((s) => s.id === sty.activePresetId)
        ? sty.activePresetId
        : `sty_${Date.now()}`;

    const record = {
      id,
      name: sty.styleName || "Style Creado",
      folder: cleanFolder,
      category: cleanFolder,
      bpm,
      description: extraDesc || `Carpeta ${cleanFolder}`,
      drumPieceEditMap: JSON.parse(JSON.stringify(drumPieceEditMap || {})),
      drumWavNames: JSON.parse(JSON.stringify(audio.drumWavNames || {})),
      barTripletMap: JSON.parse(JSON.stringify(barTripletMap || {})),
      sectionExtraBarsMap: JSON.parse(JSON.stringify(sectionExtraBarsMap || {})),
      patterns: JSON.parse(JSON.stringify(sty.patterns || {})),
      channelPrograms: sanitizeStyleChannelPrograms(sty.channelPrograms),
      channelBanks: JSON.parse(JSON.stringify(sty.channelBanks || {})),
      channelSampleMap: JSON.parse(JSON.stringify(audio.channelSampleMap || {})),
      channelInstrumentMap: JSON.parse(JSON.stringify(audio.channelInstrumentMap || {})),
      channelEditSettings: JSON.parse(JSON.stringify(sty.channelEditSettings || {})),
      casmConfig: { ...(sty.casmConfig || {}) },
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
        audio.setChannelGmXgProgram(Number(chStr), Number(progVal), {
          persist: false,
          clearSample: false
        });
      }
    });
    if (el.lcdStyleName && sty.styleName) {
      el.lcdStyleName.textContent = `${sty.styleName} • ${preset.label}`;
    }
    saveCurrentStyleToFolder(creatorStyleFolder, preset.label);
  }

  function isChannelAudible(ch) {
    const anySolo = Object.values(state.channelSolo).some(Boolean);
    if (anySolo) return Boolean(state.channelSolo[ch]);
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
      play61KeyDrumNote(selectedSpdDrumNote || 36, 0.92, 0, ch);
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
    if (padCfg && padCfg.customSoundName) return padCfg.customSoundName;
    return "Sin Asignar";
  }

  function getStyleNameById(styleId) {
    if (!styleId) return "Sin Style";
    const found = getAllAvailableStyles().find((st) => st.id === styleId);
    return found ? found.name : sty.styleName;
  }

  function getOtsSlotDisplayInfo(index) {
    const bank = getActiveBank();
    const padCfg = bank?.pads?.[index];
    const assignedName = padCfg ? getSampleNameByUid(padCfg.sampleUid, padCfg) : "Sin Asignar";
    if (assignedName && assignedName !== "Sin Asignar") return assignedName;
    const preset = state.otsPresets[index];
    if (preset?.label) return preset.label.replace(/^OTS\s*\d+:\s*/i, "");
    return "Sin Asignar";
  }

  function getStyleVolumePercent() {
    const chVols = [10, 11, 12, 13, 14, 15, 16].map((ch) => state.channelVolumes[ch] ?? 100);
    const avgCh = chVols.reduce((a, b) => a + b, 0) / chVols.length;
    const busAcc =
      typeof audio.accompanimentVolume === "number" ? audio.accompanimentVolume : 0.78;
    return Math.max(0, Math.min(100, Math.round((avgCh / 127) * busAcc * 125)));
  }

  function getSamplesVolumePercent() {
    const padLayers =
      typeof audio.getPadLayers === "function" ? audio.getPadLayers(state.activeOts) : [];
    if (Array.isArray(padLayers) && padLayers.length > 0) {
      const activeLayers = padLayers.filter((l) => !l.mute);
      const list = activeLayers.length > 0 ? activeLayers : padLayers;
      const avg = list.reduce((acc, l) => acc + (Number(l.volume) || 0.85), 0) / list.length;
      return Math.max(0, Math.min(100, Math.round((avg / 1.5) * 100)));
    }
    const spdCfg = getDrumPieceFullConfig(selectedSpdDrumNote);
    if (spdCfg && typeof spdCfg.volume === "number") {
      return Math.max(0, Math.min(100, Math.round((spdCfg.volume / 1.5) * 100)));
    }
    return Math.max(0, Math.min(100, Math.round((audio.leadVolume ?? 0.88) * 100)));
  }

  function renderOtsYellowLcdHtml() {
    const bank = getActiveBank();
    const bankLabel = bank ? `${bank.id} • ${bank.name}` : "B01";
    const styleTitle = sty.styleName || getStyleNameById(bank?.styleId) || "Nuevo Style";
    const sectionName = sty.currentSection || "MAIN A";
    const bpmVal = Number(el.inputTempo?.value) || sty.tempo || 100;
    const styleVolPct = getStyleVolumePercent();
    const samplesVolPct = getSamplesVolumePercent();

    const miniItems = [0, 1, 2, 3]
      .map((idx) => {
        const sName = getOtsSlotDisplayInfo(idx);
        const isAct = idx === state.activeOts;
        return `
          <div class="ots-mini-chip ${isAct ? "is-active" : ""}">
            <span class="ots-mini-idx">OTS${idx + 1}</span>
            <span class="ots-mini-name">${sName}</span>
          </div>
        `;
      })
      .join("");

    return `
      <div class="ots-pro-console" id="otsProYellowConsole">
        <div class="ots-lcd-bezel">
          <div class="ots-yellow-lcd" aria-label="Pantalla informativa OTS">
            <div class="ots-yellow-top">
              <span class="ots-lcd-bank-badge" title="${bankLabel}">${bank?.id || "B01"}</span>
              <span class="ots-yellow-style">${styleTitle} • ${sectionName}</span>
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
          <button type="button" id="btnOtsBankPlus" class="ots-vpad-btn" title="Banco siguiente (+)">+</button>
          <button type="button" id="btnOtsBankMinus" class="ots-vpad-btn" title="Banco anterior (-)">-</button>
        </div>
      </div>
    `;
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

  function syncInlineTransportDockUi() {
    const btn = document.getElementById("btnInlineStartStop");
    const led = document.getElementById("ledInlineStartStop");
    const txt = document.getElementById("txtInlineStartStop");
    const bpmVal = document.getElementById("inlineDockBpmVal");
    const currentBpm = Number(el.inputTempo?.value) || sty.tempo || 100;

    if (bpmVal) bpmVal.textContent = String(currentBpm);
    if (btn) btn.classList.toggle("is-playing", isPlaying);
    if (led) {
      led.classList.toggle("red", isPlaying);
      led.classList.toggle("green", !isPlaying);
      led.classList.add("on");
    }
    if (txt) txt.textContent = isPlaying ? "STOP" : "START";
  }

  function mountInlineTransportDock(otsSectionCard) {
    if (!otsSectionCard || !otsSectionCard.parentElement) return;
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
        <div class="inline-tempo-pad" aria-label="Control de Tempo">
          <button type="button" id="btnInlineTempoMinus" class="inline-tempo-step" title="Bajar Tempo (-1 BPM)">-</button>
          <div class="inline-tempo-readout">
            <span id="inlineDockBpmVal">${currentBpm}</span>
            <small>BPM</small>
          </div>
          <button type="button" id="btnInlineTempoPlus" class="inline-tempo-step" title="Subir Tempo (+1 BPM)">+</button>
        </div>
      `;

      otsSectionCard.parentElement.insertBefore(dock, otsSectionCard);

      document.getElementById("btnInlineStartStop")?.addEventListener("click", () => {
        if (isPlaying) stopPlayback();
        else startPlayback();
      });

      document.getElementById("btnInlineTapTempo")?.addEventListener("click", () => {
        unlockAudioContextSync();
        const now = performance.now();
        tapTimes = tapTimes.filter((t) => now - t < 2500);
        tapTimes.push(now);
        if (tapTimes.length >= 2) {
          const intervals = [];
          for (let i = 1; i < tapTimes.length; i++) intervals.push(tapTimes[i] - tapTimes[i - 1]);
          const avgMs = intervals.reduce((a, b) => a + b, 0) / intervals.length;
          setGlobalTempoBpm(60000 / avgMs);
        }
      });

      document.getElementById("btnInlineTempoMinus")?.addEventListener("click", () => {
        const cur = Number(el.inputTempo?.value) || sty.tempo || 100;
        setGlobalTempoBpm(cur - 1);
      });

      document.getElementById("btnInlineTempoPlus")?.addEventListener("click", () => {
        const cur = Number(el.inputTempo?.value) || sty.tempo || 100;
        setGlobalTempoBpm(cur + 1);
      });
    }

    syncInlineTransportDockUi();
  }

  function mountOtsYellowLcdInHost() {
    removeMultiPadDomSections();
    const bankScreenEl = document.getElementById("otsBankScreen");
    if (!bankScreenEl) return;

    const legacyWrapper = bankScreenEl.parentElement;
    const otsSectionCard = legacyWrapper?.parentElement || legacyWrapper;
    if (legacyWrapper && legacyWrapper !== otsSectionCard) {
      legacyWrapper.style.display = "none";
    }
    if (otsSectionCard) {
      otsSectionCard.style.display = "flex";
      otsSectionCard.style.flexDirection = "column";
      otsSectionCard.style.width = "100%";
    }

    const temp = document.createElement("div");
    temp.innerHTML = renderOtsYellowLcdHtml();
    const newConsoleEl = temp.firstElementChild;

    const existingConsole = document.getElementById("otsProYellowConsole");
    if (existingConsole) {
      existingConsole.replaceWith(newConsoleEl);
    } else if (otsSectionCard) {
      const otsButtonsRow = otsSectionCard.querySelector(".ots-btn, [data-ots]")?.parentElement;
      if (otsButtonsRow && otsButtonsRow.parentElement === otsSectionCard) {
        otsSectionCard.insertBefore(newConsoleEl, otsButtonsRow);
      } else {
        otsSectionCard.prepend(newConsoleEl);
      }
    }

    document.getElementById("btnOtsBankPlus")?.addEventListener("click", (e) => {
      e.preventDefault();
      unlockAudioContextSync();
      stepMemoryBank(1);
    });

    document.getElementById("btnOtsBankMinus")?.addEventListener("click", (e) => {
      e.preventDefault();
      unlockAudioContextSync();
      stepMemoryBank(-1);
    });

    mountInlineTransportDock(otsSectionCard);
  }

  function syncOtsBankUi() {
    removeMultiPadDomSections();
    const bank = getActiveBank();
    const screen = document.getElementById("otsBankScreen");
    if (screen && bank) {
      screen.textContent = `${bank.id} • ${bank.name}`;
    }

    document.querySelectorAll(".ots-btn, [data-ots]").forEach((btn) => {
      const idx = Number(btn.dataset.ots);
      if (Number.isNaN(idx)) return;
      const soundLabel = getOtsSlotDisplayInfo(idx);
      if (soundLabel) btn.title = `OTS ${idx + 1}: ${soundLabel}`;
      btn.classList.toggle("active", idx === state.activeOts);
    });

    mountOtsYellowLcdInHost();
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
    const activeBar = Math.floor(currentStep / 16);
    const subdivisionsPerBar = isBarTriplet(sty.currentSection, activeBar) ? 12 : 16;
    return (60000 / bpm) / (subdivisionsPerBar / 4);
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

  function triggerSectionChannelNotes(sec, ch, notesToPlay, subIndex, isTripletBar) {
    if (!Array.isArray(notesToPlay) || notesToPlay.length === 0) return;
    if (!isChannelAudible(ch)) return;
    const transposeFn =
      typeof sty.transposeNote === "function" ? sty.transposeNote.bind(sty) : (n) => n;

    if (ch === 9 || ch === 10) {
      const vol = (state.channelVolumes[ch] ?? 112) / 127;
      const tripletBoost =
        isTripletBar && subIndex % 3 === 0 ? 1.0 : isTripletBar ? 0.86 : 0.85;
      notesToPlay.forEach((n) => playProDrumNote(n, vol * tripletBoost, subIndex, ch));
      return;
    }

    if (!state.acmp) return;

    if (ch === 11) {
      const bassVol = (state.channelVolumes[11] ?? 112) / 127;
      const bassProg = (sty.channelPrograms && sty.channelPrograms[11]) ?? 33;
      notesToPlay.forEach((n) => {
        let transposed = transposeFn(n, sty.currentChord) + state.transpose;
        while (transposed > 52) transposed -= 12;
        while (transposed < 28) transposed += 12;
        playStyleMelodicNote(
          transposed,
          isTripletBar ? 0.22 : 0.28,
          bassVol * 0.88,
          bassProg,
          11
        );
      });
      return;
    }

    const vol = (state.channelVolumes[ch] ?? 86) / 127;
    const prog = (sty.channelPrograms && sty.channelPrograms[ch]) ?? 27;
    notesToPlay.forEach((n) => {
      let transposed = transposeFn(n, sty.currentChord) + state.transpose;
      while (transposed < 48) transposed += 12;
      while (transposed > 79) transposed -= 12;
      playStyleMelodicNote(transposed, isTripletBar ? 0.19 : 0.24, vol * 0.68, prog, ch);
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

    const barIdx = Math.floor(stepIndex / 16);
    const tripletActive = isBarTriplet(sec, barIdx);

    if (tripletActive) {
      const subIdx = stepIndex % 12;
      [9, 10, 11, 12, 13, 14, 15, 16].forEach((ch) => {
        const notes = getNotesAtTripletSubStep(sec, ch, barIdx, subIdx);
        triggerSectionChannelNotes(sec, ch, notes, subIdx, true);
      });
      highlightCreatorStep(stepIndex, true, barIdx, subIdx);
      return;
    }

    [9, 10, 11, 12, 13, 14, 15, 16].forEach((ch) => {
      const notes = (secData[ch]?.[stepIndex] || []).filter((n) => typeof n === "number");
      triggerSectionChannelNotes(sec, ch, notes, stepIndex, false);
    });

    highlightCreatorStep(stepIndex, false, barIdx, -1);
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

      const nextBarIdx = Math.min(
        maxBars - 1,
        Math.floor(((currentStep + 1) % maxPlaybackSteps) / barSpan)
      );
      const nextSpan = isBarTriplet(sty.currentSection, nextBarIdx) ? 12 : 16;
      const nextMaxSteps = maxBars * nextSpan;
      currentStep = (currentStep + 1) % nextMaxSteps;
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
    const sections = Array.isArray(sty.sections)
      ? sty.sections
      : ["INTRO A", "MAIN A", "MAIN B", "FILL A", "BREAK", "ENDING A"];
    if (!sections.includes(sectionName)) return;

    if (
      !skipAutoFill &&
      state.autoFill &&
      isPlaying &&
      sectionName === "MAIN B" &&
      sty.currentSection === "MAIN A"
    ) {
      sty.currentSection = "FILL A";
    } else {
      sty.currentSection = sectionName;
    }

    const maxBars = getEffectiveSectionBars(sty.currentSection);
    if (creatorBarView >= maxBars) creatorBarView = 0;

    if (el.lcdSectionBadge) el.lcdSectionBadge.textContent = `${sty.currentSection} (${maxBars}B)`;
    document.querySelectorAll(".style-sec").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.section === sty.currentSection);
    });
    saveWorkDraft();
    syncOtsBankUi();
    if (activeTab === "main" || activeTab === "creator") renderTab();
  }

  function applyLibraryStyle(styleId, section = null) {
    if (!styleId) return;
    const savedCustom = createdStyles.find((s) => s.id === styleId);
    if (savedCustom) {
      sty.styleName = savedCustom.name;
      sty.tempo = savedCustom.bpm || 100;
      if (savedCustom.drumWavNames && typeof savedCustom.drumWavNames === "object") {
        audio.drumWavNames = { ...audio.drumWavNames, ...savedCustom.drumWavNames };
      }
      if (savedCustom.drumPieceEditMap && typeof savedCustom.drumPieceEditMap === "object") {
        drumPieceEditMap = JSON.parse(JSON.stringify(savedCustom.drumPieceEditMap));
        Object.entries(drumPieceEditMap).forEach(([n, cfg]) => {
          setDrumPieceFullConfig(Number(n), cfg);
        });
      }
      if (savedCustom.barTripletMap && typeof savedCustom.barTripletMap === "object") {
        barTripletMap = JSON.parse(JSON.stringify(savedCustom.barTripletMap));
      } else {
        barTripletMap = {};
      }
      if (savedCustom.sectionExtraBarsMap && typeof savedCustom.sectionExtraBarsMap === "object") {
        sectionExtraBarsMap = JSON.parse(JSON.stringify(savedCustom.sectionExtraBarsMap));
      } else {
        sectionExtraBarsMap = {};
      }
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
      syncOtsBankUi();
      setSection(section || "MAIN A", true);
      return;
    }

    const item =
      typeof sty.selectLibraryStyle === "function" ? sty.selectLibraryStyle(styleId) : null;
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

    const importedRecord = {
      id,
      name: sty.styleName || cleanBase,
      folder: folderTarget,
      category: folderTarget,
      bpm,
      description: `Archivo .STY (${file.name})`,
      drumPieceEditMap: JSON.parse(JSON.stringify(drumPieceEditMap || {})),
      drumWavNames: JSON.parse(JSON.stringify(audio.drumWavNames || {})),
      barTripletMap: JSON.parse(JSON.stringify(barTripletMap || {})),
      sectionExtraBarsMap: JSON.parse(JSON.stringify(sectionExtraBarsMap || {})),
      patterns: JSON.parse(JSON.stringify(sty.patterns || {})),
      channelPrograms: { ...sty.channelPrograms },
      channelBanks: JSON.parse(JSON.stringify(sty.channelBanks || {})),
      channelSampleMap: JSON.parse(JSON.stringify(audio.channelSampleMap || {})),
      channelInstrumentMap: JSON.parse(JSON.stringify(audio.channelInstrumentMap || {})),
      channelEditSettings: JSON.parse(JSON.stringify(sty.channelEditSettings || {})),
      casmConfig: { ...(sty.casmConfig || {}) },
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

    syncOtsBankUi();
    if (activeTab === "main") {
      renderTab();
      restoreScrollPositions(snap);
    }
  }

  function applyPadConfigToVoice(padCfg) {
    if (!padCfg) return false;

    if (
      padCfg.sampleEditKey &&
      padCfg.sampleEditSnapshot &&
      typeof audio.setSampleEditConfig === "function"
    ) {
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
      if (typeof sty.assignOts === "function")
        sty.assignOts(state.activeOts, { ...padCfg, silent: true });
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
      if (typeof sty.assignOts === "function")
        sty.assignOts(state.activeOts, { ...padCfg, silent: true });
      return true;
    }

    if (padCfg.customSoundProgram !== null && padCfg.customSoundProgram !== undefined) {
      const prog = Number(padCfg.customSoundProgram);
      if (typeof audio.selectGmXgProgram === "function") audio.selectGmXgProgram(prog, "r1");
      state.parts.r1.program = prog;
      state.parts.r1.on = true;
      document.getElementById("btnPartR1")?.classList.add("active");
      if (typeof sty.assignOts === "function")
        sty.assignOts(state.activeOts, { ...padCfg, silent: true });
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
      if (typeof sty.assignOts === "function")
        sty.assignOts(index, { ...preset, silent: true });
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
    const pitchClassNames = [
      "C", "Db", "D", "Eb", "E", "F", "F#", "G", "Ab", "Am", "Bb", "Bdim"
    ];
    return pitchClassNames[((midiNote % 12) + 12) % 12] || "C";
  }

  function resolveIncomingMidiNote(midiChannel, rawNote) {
    const ch = Number(midiChannel);
    const note = Number(rawNote);
    const mappedList = getMappedNotesSafe(ch);
    const exactMatch = mappedList.find((item) => Number(item.note) === note);
    if (exactMatch && item.assigned && typeof item.mappedNote === "number") {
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
    const finalNote = Math.max(
      0,
      Math.min(127, baseResolved + state.transpose + state.pitchBendSemis)
    );

    if (midiChannel === 9 || midiChannel === 10 || (!isExternalMidi && isDrumKeyboardActive())) {
      const drumCh = midiChannel === 9 || midiChannel === 10 ? midiChannel : creatorChannel;
      play61KeyDrumNote(finalNote, velocity, currentStep, drumCh);
      return;
    }

    if (isExternalMidi && midiChannel >= 11 && midiChannel <= 16) {
      const prog =
        (sty.channelPrograms && sty.channelPrograms[midiChannel]) ?? state.parts.r1.program ?? 0;
      playStyleMelodicNote(finalNote, 0.45, velocity, prog, midiChannel, voiceId);
      return;
    }

    if (!isExternalMidi && activeTab === "creator" && creatorChannel >= 11 && creatorChannel <= 16) {
      const prog =
        (sty.channelPrograms && sty.channelPrograms[creatorChannel]) ?? state.parts.r1.program ?? 0;
      playStyleMelodicNote(finalNote, 0.45, velocity, prog, creatorChannel, voiceId);
      return;
    }

    if (midiNote >= 24 && midiNote <= 41) {
      setChord(getChordFromC1ToF2(midiNote));
      if (state.syncStart && !isPlaying && state.acmp) startPlayback();
      if (state.parts.left.on && typeof audio.playNote === "function") {
        audio.playNote(
          finalNote,
          state.leftHold ? 0.9 : 0.4,
          velocity * 0.8,
          state.parts.left.program,
          "left",
          voiceId
        );
      }
      return;
    }

    if (state.parts.r1.on && typeof audio.playNote === "function") {
      audio.playNote(
        finalNote,
        0.45,
        velocity * 0.85,
        state.parts.r1.program,
        "r1",
        voiceId ? `${voiceId}:r1` : null
      );
    }
    if (state.parts.r2.on && typeof audio.playNote === "function") {
      audio.playNote(
        finalNote,
        0.48,
        velocity * 0.6,
        state.parts.r2.program,
        "r2",
        voiceId ? `${voiceId}:r2` : null
      );
    }
    if (state.harmony && typeof audio.playNote === "function") {
      audio.playNote(
        finalNote - 5,
        0.4,
        velocity * 0.5,
        state.parts.r1.program,
        "r1",
        voiceId ? `${voiceId}:harm` : null
      );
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
          `<option value="${prog}" ${
            Number(prog) === Number(selectedProg) ? "selected" : ""
          }>${formatVoiceLabel(prog, entry)}</option>`
      )
      .join("");
  }

  function buildSf2PresetOptions(selectedIdx) {
    const presets = Array.isArray(audio.sf2Presets) ? audio.sf2Presets : [];
    const base = `<option value="-1" ${
      selectedIdx < 0 ? "selected" : ""
    }>Internal GM/XG Engine</option>`;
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
    const totalSteps = Math.max(
      typeof sty.getSectionLength === "function" ? sty.getSectionLength(secName) : 32,
      getEffectiveSectionBars(secName) * 16
    );
    const q = getQuantizeStateSafe();
    if (
      !q.enabled ||
      !q.quantizeLiveInput ||
      typeof audio.quantizeStepIndex !== "function"
    ) {
      return rawStep;
    }
    return audio.quantizeStepIndex(rawStep, totalSteps, q);
  }

  function playPadWithMultiLayers(padIdx, midiNote = 60, velocity = 105) {
    if (
      typeof audio.getPadLayers !== "function" ||
      typeof audio.triggerMultiSamplePad !== "function"
    ) {
      return false;
    }
    const layers = audio.getPadLayers(padIdx);
    if (!Array.isArray(layers) || layers.length === 0) return false;
    return audio.triggerMultiSamplePad(padIdx, midiNote, velocity);
  }

  function getActiveCreatorEditKey() {
    const activeChSample =
      typeof audio.getChannelSample === "function"
        ? audio.getChannelSample(creatorChannel)
        : audio.channelSampleMap?.[creatorChannel] || null;
    if (activeChSample?.type === "wav" && activeChSample.wavId) {
      return `wav:${activeChSample.wavId}`;
    }
    if (activeChSample?.type === "sf2" && activeChSample.bankId !== undefined) {
      return `sf2:${activeChSample.bankId}:${activeChSample.presetIndex ?? 0}`;
    }
    return `ch:${creatorChannel}`;
  }

  function buildCreatorDrumDockHTML() {
    if (creatorChannel !== 9 && creatorChannel !== 10) return "";
    const drumList = getDrumList();
    const curPiece =
      drumList.find((d) => Number(d.note) === Number(selectedSpdDrumNote)) || {
        note: selectedSpdDrumNote,
        short: `Pieza (${selectedSpdDrumNote})`
      };
    const wavEntry = getDrumPieceWavEntry(selectedSpdDrumNote);
    const wavAssignedName = wavEntry?.name || "";
    const allDrumWavs = getAllAssignedDrumWavs();
    const cfg = getDrumPieceFullConfig(selectedSpdDrumNote);

    const assignedWavsSelectorHtml =
      allDrumWavs.length > 0
        ? `
          <div class="creator-drum-wav-list-row">
            <span style="white-space:nowrap;font-weight:800;color:#7effb2;">WAVs EN SET (${allDrumWavs.length}):</span>
            <select id="creatorAssignedDrumWavSel" class="tft-select-sm" style="flex:1;">
              ${allDrumWavs
                .map((item) => {
                  const pInfo = drumList.find((d) => Number(d.note) === item.note);
                  const pTitle = pInfo ? pInfo.short : `Nota ${item.note}`;
                  return `<option value="${item.note}" ${
                    Number(item.note) === Number(selectedSpdDrumNote) ? "selected" : ""
                  }>${pTitle} → ${item.name}</option>`;
                })
                .join("")}
            </select>
          </div>
        `
        : "";

    const drawerHtml = creatorDrumEditExpanded
      ? `
        <div class="creator-drum-edit-drawer">
          <div class="spd-controls-grid">
            <label class="spd-control-item">
              <span>VOLUMEN <strong id="lblCrDrumVol">${Math.round((cfg.volume ?? 1) * 100)}%</strong></span>
              <input type="range" id="crDrumVol" min="0" max="1.5" step="0.02" value="${cfg.volume ?? 1}" />
            </label>
            <label class="spd-control-item">
              <span>PAN <strong id="lblCrDrumPan">${Number(cfg.pan ?? 0).toFixed(2)}</strong></span>
              <input type="range" id="crDrumPan" min="-1" max="1" step="0.05" value="${cfg.pan ?? 0}" />
            </label>
            <label class="spd-control-item">
              <span>AFINACIÓN <strong id="lblCrDrumPitch">${(cfg.pitchSemis ?? 0) > 0 ? "+" : ""}${cfg.pitchSemis ?? 0} st</strong></span>
              <input type="range" id="crDrumPitch" min="-24" max="24" step="1" value="${cfg.pitchSemis ?? 0}" />
            </label>
            <label class="spd-control-item">
              <span>DECAY <strong id="lblCrDrumDecay">${Math.round((cfg.decay ?? 0.4) * 1000)} ms</strong></span>
              <input type="range" id="crDrumDecay" min="0.03" max="2.5" step="0.02" value="${cfg.decay ?? 0.4}" />
            </label>
            <label class="spd-control-item">
              <span>CORTE WAV IN <strong id="lblCrDrumTrimS">${Math.round((cfg.trimStart ?? 0) * 100)}%</strong></span>
              <input type="range" id="crDrumTrimStart" min="0" max="0.9" step="0.01" value="${cfg.trimStart ?? 0}" />
            </label>
            <label class="spd-control-item">
              <span>CORTE WAV OUT <strong id="lblCrDrumTrimE">${Math.round((cfg.trimEnd ?? 1) * 100)}%</strong></span>
              <input type="range" id="crDrumTrimEnd" min="0.1" max="1" step="0.01" value="${cfg.trimEnd ?? 1}" />
            </label>
            <label class="spd-control-item">
              <span>FILTER CUT <strong id="lblCrDrumCut">${Math.round(cfg.cutoffHz ?? 16000)} Hz</strong></span>
              <input type="range" id="crDrumCut" min="120" max="20000" step="50" value="${cfg.cutoffHz ?? 16000}" />
            </label>
            <label class="spd-control-item">
              <span>RESONANCE <strong id="lblCrDrumRes">${Number(cfg.resonance ?? 1.0).toFixed(1)}</strong></span>
              <input type="range" id="crDrumRes" min="0.5" max="12" step="0.1" value="${cfg.resonance ?? 1.0}" />
            </label>
          </div>
          <div class="tft-btn-row" style="margin-top:6px;flex-wrap:wrap;">
            <button type="button" id="btnCrDrumMute" class="hw-btn small ${cfg.mute ? "led-red active" : ""}">
              <span class="led-indicator red ${cfg.mute ? "on" : ""}"></span>${cfg.mute ? "UNMUTE PIEZA" : "MUTE PIEZA"}
            </button>
            <button type="button" id="btnCrDrumReset" class="hw-btn small">RESET EDIT</button>
            ${
              wavAssignedName
                ? `<button type="button" id="btnCrDrumClearWav" class="hw-btn small led-red">QUITAR WAV</button>`
                : ""
            }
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
            <span class="creator-drum-wav-tag" title="${wavAssignedName || "Kit Interno GM/XG"}">
              ${wavAssignedName ? `WAV: ${wavAssignedName}` : "KIT INTERNO"}
            </span>
          </div>
          <div class="tft-inline-group">
            <label class="file-chip" title="Asignar archivo WAV a ${curPiece.short}">
              WAV PIEZA
              <input type="file" id="creatorPieceWavInput" accept=".wav,audio/wav,audio/x-wav,audio/*" />
            </label>
            <button type="button" id="btnCrDrumHit" class="hw-btn small led-blue active" title="Probar pieza">▶</button>
            <button type="button" id="btnToggleCrDrumEdit" class="hw-btn small ${
              creatorDrumEditExpanded ? "led-amber active" : ""
            }">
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
    const dock = document.getElementById("creatorDrumDock");
    if (!dock) return;

    document.getElementById("creatorAssignedDrumWavSel")?.addEventListener("change", (e) => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      selectedSpdDrumNote = Number(e.target.value) || 36;
      play61KeyDrumNote(selectedSpdDrumNote, 0.96, currentStep, creatorChannel);
      if (typeof rerenderCallback === "function") rerenderCallback();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnToggleCrDrumEdit")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      creatorDrumEditExpanded = !creatorDrumEditExpanded;
      if (typeof rerenderCallback === "function") rerenderCallback();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnCrDrumHit")?.addEventListener("click", () => {
      play61KeyDrumNote(selectedSpdDrumNote, 0.98, currentStep, creatorChannel);
    });

    document.getElementById("creatorPieceWavInput")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file) return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      try {
        await assignWavFileToDrumPiece(selectedSpdDrumNote, file);
        saveWorkDraft();
        play61KeyDrumNote(selectedSpdDrumNote, 0.95, currentStep, creatorChannel);
        notifyUser(`WAV "${file.name}" asignado a pieza ${selectedSpdDrumNote}`);
        if (typeof rerenderCallback === "function") rerenderCallback();
        restoreScrollPositions(snap);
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

      const setTxt = (id, text) => {
        const node = document.getElementById(id);
        if (node) node.textContent = text;
      };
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

      if (audition) {
        play61KeyDrumNote(selectedSpdDrumNote, 0.95, currentStep, creatorChannel);
      }
    };

    [
      "crDrumVol",
      "crDrumPan",
      "crDrumPitch",
      "crDrumDecay",
      "crDrumTrimStart",
      "crDrumTrimEnd",
      "crDrumCut",
      "crDrumRes"
    ].forEach((id) => {
      const inp = document.getElementById(id);
      if (!inp) return;
      inp.addEventListener("input", () => syncLiveDrumEdit(false));
      inp.addEventListener("change", () => syncLiveDrumEdit(true));
    });

    document.getElementById("btnCrDrumMute")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const cur = getDrumPieceFullConfig(selectedSpdDrumNote);
      setDrumPieceFullConfig(selectedSpdDrumNote, { mute: !cur.mute });
      saveWorkDraft();
      if (typeof rerenderCallback === "function") rerenderCallback();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnCrDrumReset")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      setDrumPieceFullConfig(selectedSpdDrumNote, {
        volume: 1.0,
        pan: 0,
        pitchSemis: 0,
        decay: 0.4,
        trimStart: 0,
        trimEnd: 1.0,
        cutoffHz: 16000,
        resonance: 1.0,
        mute: false
      });
      saveWorkDraft();
      play61KeyDrumNote(selectedSpdDrumNote, 0.95, currentStep, creatorChannel);
      if (typeof rerenderCallback === "function") rerenderCallback();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnCrDrumClearWav")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      if (audio.drumWavMap) delete audio.drumWavMap[selectedSpdDrumNote];
      if (audio.drumWavNames) delete audio.drumWavNames[selectedSpdDrumNote];
      if (audio.drumBuffers) delete audio.drumBuffers[selectedSpdDrumNote];
      saveWorkDraft();
      notifyUser(`WAV eliminado de pieza ${selectedSpdDrumNote}`);
      if (typeof rerenderCallback === "function") rerenderCallback();
      restoreScrollPositions(snap);
    });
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
        (w) =>
          `<option value="${w.id}" ${
            editCfg.zoneA?.wavId === w.id ? "selected" : ""
          }>${w.name || w.id}</option>`
      )
    ].join("");

    const wavOptionsB = [
      `<option value="">-- WAV actual --</option>`,
      ...wavList.map(
        (w) =>
          `<option value="${w.id}" ${
            editCfg.zoneB?.wavId === w.id ? "selected" : ""
          }>${w.name || w.id}</option>`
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
            <span class="tft-ellipsis" title="${l.name}"><span class="led-indicator ${
          l.mute ? "red" : "green"
        } on"></span> <strong>L${slot + 1}:</strong> ${l.name}</span>
            <label style="display:flex;align-items:center;gap:4px;">
              <span>Vol</span>
              <input type="range" min="0" max="1.5" step="0.02" value="${
                l.volume ?? 0.85
              }" data-korg-layer-vol="${l.id}" data-pad-idx="${pIdx}" style="width:100%;" />
            </label>
            <button type="button" class="hw-btn small ${
              l.mute ? "led-red active" : "led-green active"
            }" data-korg-layer-mute="${l.id}" data-pad-idx="${pIdx}">${l.mute ? "MUTE" : "ON"}</button>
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
            <button type="button" id="btnKorgToOts" class="hw-btn small led-amber active" title="Asignar sample editado a OTS">→ OTS ${
              state.activeOts + 1
            }</button>
            <button type="button" id="btnKorgTestEdit" class="hw-btn small led-blue active">▶ TEST</button>
          </div>
        </div>

        <div class="spd-controls-grid">
          <label class="spd-control-item">
            <span>ATTACK <strong id="lblKorgAtk">${Math.round(
              (editCfg.attack ?? 0.005) * 1000
            )} ms</strong></span>
            <input type="range" id="korgAtkSlider" min="0.001" max="1.5" step="0.005" value="${
              editCfg.attack ?? 0.005
            }" />
          </label>
          <label class="spd-control-item">
            <span>DECAY <strong id="lblKorgDec">${Math.round(
              (editCfg.decay ?? 0.25) * 1000
            )} ms</strong></span>
            <input type="range" id="korgDecSlider" min="0.01" max="2.0" step="0.01" value="${
              editCfg.decay ?? 0.25
            }" />
          </label>
          <label class="spd-control-item">
            <span>SUSTAIN <strong id="lblKorgSus">${Math.round(
              (editCfg.sustain ?? 0.85) * 100
            )}%</strong></span>
            <input type="range" id="korgSusSlider" min="0" max="1" step="0.02" value="${
              editCfg.sustain ?? 0.85
            }" />
          </label>
          <label class="spd-control-item">
            <span>RELEASE <strong id="lblKorgRel">${Math.round(
              (editCfg.release ?? 0.22) * 1000
            )} ms</strong></span>
            <input type="range" id="korgRelSlider" min="0.01" max="2.5" step="0.01" value="${
              editCfg.release ?? 0.22
            }" />
          </label>
          <label class="spd-control-item">
            <span>FILTER CUT <strong id="lblKorgCut">${Math.round(
              editCfg.cutoffHz ?? 14000
            )} Hz</strong></span>
            <input type="range" id="korgCutSlider" min="120" max="20000" step="50" value="${
              editCfg.cutoffHz ?? 14000
            }" />
          </label>
          <label class="spd-control-item">
            <span>RESONANCE <strong id="lblKorgRes">${Number(
              editCfg.resonance ?? 1.2
            ).toFixed(1)}</strong></span>
            <input type="range" id="korgResSlider" min="0.5" max="12" step="0.1" value="${
              editCfg.resonance ?? 1.2
            }" />
          </label>
          <label class="spd-control-item">
            <span>PITCH <strong id="lblKorgPitch">${
              (editCfg.pitchSemis ?? 0) > 0 ? "+" : ""
            }${editCfg.pitchSemis ?? 0} st</strong></span>
            <input type="range" id="korgPitchSlider" min="-24" max="24" step="1" value="${
              editCfg.pitchSemis ?? 0
            }" />
          </label>
          <label class="spd-control-item">
            <span>ROOT KEY <strong id="lblKorgRoot">${editCfg.rootKey ?? 60}</strong></span>
            <input type="number" id="korgRootInput" min="0" max="127" value="${
              editCfg.rootKey ?? 60
            }" />
          </label>
          <label class="spd-control-item">
            <span>TRIM IN <strong id="lblKorgTrimS">${Math.round(
              (editCfg.trimStart ?? 0) * 100
            )}%</strong></span>
            <input type="range" id="korgTrimStartSlider" min="0" max="0.9" step="0.01" value="${
              editCfg.trimStart ?? 0
            }" />
          </label>
          <label class="spd-control-item">
            <span>TRIM OUT <strong id="lblKorgTrimE">${Math.round(
              (editCfg.trimEnd ?? 1) * 100
            )}%</strong></span>
            <input type="range" id="korgTrimEndSlider" min="0.1" max="1" step="0.01" value="${
              editCfg.trimEnd ?? 1
            }" />
          </label>
          <label class="spd-control-item">
            <span>PAN <strong id="lblKorgPan">${Number(editCfg.pan ?? 0).toFixed(2)}</strong></span>
            <input type="range" id="korgPanSlider" min="-1" max="1" step="0.05" value="${
              editCfg.pan ?? 0
            }" />
          </label>
          <label class="spd-control-item" style="justify-content:center;">
            <span>LOOP SAMPLE</span>
            <input type="checkbox" id="korgLoopToggle" ${
              editCfg.loopEnabled ? "checked" : ""
            } />
          </label>
        </div>

        <div id="korgSplitPanel" style="display:${
          editCfg.splitEnabled ? "block" : "none"
        };margin-top:6px;padding:6px;border-radius:6px;background:#0d1422;border:1px solid #2b3c58;">
          <div class="spd-controls-grid">
            <label class="spd-control-item">
              <span>SPLIT KEY (A / B) <strong id="lblKorgSplitPt">${
                editCfg.splitPoint ?? 60
              }</strong></span>
              <input type="range" id="korgSplitPtSlider" min="24" max="96" step="1" value="${
                editCfg.splitPoint ?? 60
              }" />
            </label>
            <label class="spd-control-item">
              <span>ZONA A ROOT</span>
              <input type="number" id="korgZoneARoot" min="0" max="127" value="${
                editCfg.zoneA?.rootKey ?? 48
              }" />
            </label>
            <label class="spd-control-item">
              <span>ZONA A WAV</span>
              <select id="korgZoneAWav" class="tft-select-sm">${wavOptions}</select>
            </label>
            <label class="spd-control-item">
              <span>ZONA B WAV / ROOT</span>
              <div class="tft-inline-group">
                <select id="korgZoneBWav" class="tft-select-sm" style="flex:1;">${wavOptionsB}</select>
                <input type="number" id="korgZoneBRoot" min="0" max="127" value="${
                  editCfg.zoneB?.rootKey ?? 72
                }" style="width:52px;" />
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
                  (n) =>
                    `<button type="button" class="hw-btn small ${
                      n === pIdx ? "led-amber active" : ""
                    }" data-korg-pick-pad="${n}">P${n + 1}</button>`
                )
                .join("")}
            </div>
          </div>
          <div class="tft-btn-row">
            <select id="korgNewLayerSource" class="tft-select-sm" style="flex:1;">${addableChoices}</select>
            <button type="button" id="btnKorgTriggerPad" class="hw-btn small led-green active">▶ PAD ${
              pIdx + 1
            }</button>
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
        attack: atk, decay: dec, sustain: sus, release: rel,
        cutoffHz: cut, resonance: res, pitchSemis: pitch, rootKey: root,
        trimStart: trimS, trimEnd: trimE, pan, loopEnabled: loopEn,
        splitEnabled: splitEn, splitPoint: splitPt,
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
      syncOtsBankUi();

      if (audition) {
        const prog = (sty.channelPrograms && sty.channelPrograms[creatorChannel]) ?? 27;
        playStyleMelodicNote(60, 0.4, 0.9, prog, creatorChannel);
      }
    };

    [
      "korgAtkSlider", "korgDecSlider", "korgSusSlider", "korgRelSlider",
      "korgCutSlider", "korgResSlider", "korgPitchSlider", "korgRootInput",
      "korgTrimStartSlider", "korgTrimEndSlider", "korgPanSlider", "korgLoopToggle",
      "korgSplitToggle", "korgSplitPtSlider", "korgZoneAWav", "korgZoneARoot",
      "korgZoneBWav", "korgZoneBRoot"
    ].forEach((id) => {
      const elCtrl = document.getElementById(id);
      if (!elCtrl) return;
      elCtrl.addEventListener("input", () =>
        syncKorgValues(id !== "korgTrimStartSlider" && id !== "korgTrimEndSlider")
      );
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
      if (!res?.ok) {
        notifyUser(res?.reason || "Máximo 3 samples por pad.");
        return;
      }
      saveWorkDraft();
      syncOtsBankUi();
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
          syncOtsBankUi();
        }
      });
    });

    box.querySelectorAll("[data-korg-layer-mute]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (
          typeof audio.updatePadLayer !== "function" ||
          typeof audio.getPadLayers !== "function"
        )
          return;
        const snap = captureScrollPositions(lastArmedScrollSnap);
        const padI = Number(btn.dataset.padIdx);
        const lId = btn.dataset.korgLayerMute;
        const cur = audio.getPadLayers(padI).find((x) => x.id === lId);
        audio.updatePadLayer(padI, lId, { mute: !cur?.mute });
        saveWorkDraft();
        syncOtsBankUi();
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
          syncOtsBankUi();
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

    const targetRenameIdx =
      renamingBankIndex !== null ? renamingBankIndex : state.activeMemoryBank;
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
          <div class="arranger-bank-row ${
            isSelected ? "is-selected" : ""
          }" data-mem-bank="${idx}" role="button" tabindex="0">
            <span class="arranger-bank-badge">${b.id}</span>
            <span class="arranger-bank-row-name" title="${b.name}">${b.name}</span>
            <span class="arranger-bank-meta">${metaText}</span>
            <button type="button" class="arranger-row-rename-btn" data-rename-bank-idx="${idx}" title="Renombrar ${
          b.id
        }">✎</button>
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
            `<option value="${st.id}" ${
              st.id === bank.styleId ? "selected" : ""
            }>[${st.folder || st.category || "Style"}] ${st.name} (${st.bpm})</option>`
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
              <div class="tft-pad-title"><span class="led-indicator ${
                isEditing ? "amber" : "blue"
              } ${hasSound || isEditing ? "on" : ""}"></span>${
          p.label
        } <span class="tft-tag">[${tag}]</span></div>
              <div class="tft-pad-sub">${sName}</div>
            </button>
            <div class="tft-pad-actions">
              <button type="button" class="hw-btn small led-amber active" data-assign-edited-to-ots="${idx}" title="Enviar sample editado de este pad a OTS ${
          state.activeOts + 1
        }">→OTS</button>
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
        ([prog, entry]) =>
          `<option value="gm:${prog}">${formatVoiceLabel(prog, entry)}</option>`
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
            <span><span class="led-indicator amber on"></span> ASIGNAR → ${
              bank.id
            } / ${editingPad.label} (SILENCIOSO)</span>
            <div class="tft-inline-group">
              <button type="button" id="btnQuickAssignToOts" class="hw-btn small led-green active">→ OTS ${
                state.activeOts + 1
              }</button>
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
      audio.sf2Enabled &&
      hasSf2 &&
      audio.sf2Assignments?.r1 >= 0 &&
      sf2Presets[audio.sf2Assignments.r1]
        ? `[SF2] ${sf2Presets[audio.sf2Assignments.r1].name}`
        : formatVoiceLabel(state.parts.r1.program, voices[state.parts.r1.program]);

    el.tabContent.innerHTML = `
      <div class="tft-scroll-col">
        <div class="arranger-lcd-module">
          <div class="arranger-lcd-bezel">
            <div class="arranger-lcd-topbar">
              <div class="arranger-lcd-brand">
                <span class="led-indicator green on"></span>
                <span class="arranger-lcd-title">REG. BANK</span>
                <div class="arranger-lcd-active-readout">
                  <span class="arranger-lcd-bank-code">${bank.id}</span>
                  <span class="arranger-lcd-bank-name">${bank.name}</span>
                </div>
              </div>
              <div class="arranger-lcd-actions">
                <button type="button" id="btnRenameMemBank" class="hw-btn small led-amber" title="Renombrar banco activo">RENOMBRAR</button>
                <button type="button" id="btnSaveMemBank" class="hw-btn small led-green active" title="Guardar configuración en ${
                  bank.id
                }">GUARDAR</button>
              </div>
            </div>
            ${renameInlineHtml}
            <div class="arranger-bank-list" id="arrangerBankList">
              ${bankListRows}
            </div>
          </div>
        </div>

        <div class="sx-tile">
          <div class="sx-tile-header">
            <span><span class="led-indicator ${
              bank.styleId ? "green" : ""
            } ${bank.styleId ? "on" : ""}"></span>STYLE → ${bank.id}</span>
            <label class="file-chip">+ .STY<input type="file" id="mainStyImport" accept=".sty,.prs,.bcs,.mid,.midi" /></label>
          </div>
          <select id="bankStyleAssignSel" class="tft-select">${styleSelectOptions}</select>
        </div>

        <div class="sx-tile">
          <div class="sx-tile-header">
            <span><span class="led-indicator blue on"></span>SAMPLES PADS (${
              bank.id
            }) • C2–C3</span>
            <button type="button" id="btnPadAssignMode" class="hw-btn small ${
              padAssignMode ? "led-amber active" : ""
            }">ASIGNAR</button>
          </div>
          <div class="tft-pad-grid">${padSlotsHtml}</div>
          ${quickAssignBox}
        </div>

        <div class="sx-tile">
          <div class="sx-tile-header">
            <span><span class="led-indicator green on"></span>R1: ${r1Name}</span>
            <div class="tft-inline-group">
              <label class="file-chip">SF2<input type="file" id="sf2FileInput" accept=".sf2" /></label>
              <label class="file-chip">WAV<input type="file" id="wavPadInput" accept=".wav,audio/wav,audio/x-wav,audio/*" /></label>
            </div>
          </div>
          <div class="tft-grid-2">
            <select id="selR1" class="tft-select">${buildVoiceOptions(
              state.parts.r1.program
            )}</select>
            <select id="selSf2R1" class="tft-select">${buildSf2PresetOptions(
              audio.sf2Assignments?.r1 ?? -1
            )}</select>
          </div>
        </div>
      </div>
    `;

    el.tabContent.querySelectorAll("[data-mem-bank]").forEach((row) => {
      const selectBank = async () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        const idx = Number(row.dataset.memBank);
        if (renamingBankIndex !== null && renamingBankIndex !== idx) {
          renamingBankIndex = null;
        }
        state.activeMemoryBank = idx;
        const chosen = getActiveBank();
        if (chosen.styleId) applyLibraryStyle(chosen.styleId, chosen.section || "MAIN A");
        syncOtsBankUi();
        buildFsb61Keyboard();
        renderTab();
        restoreScrollPositions(snap);
      };
      row.addEventListener("click", (e) => {
        if (e.target.closest("[data-rename-bank-idx]")) return;
        selectBank();
      });
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectBank();
        }
      });
    });

    el.tabContent.querySelectorAll("[data-rename-bank-idx]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const snap = captureScrollPositions(lastArmedScrollSnap);
        const idx = Number(btn.dataset.renameBankIdx);
        state.activeMemoryBank = idx;
        renamingBankIndex = idx;
        syncOtsBankUi();
        renderTab();
        restoreScrollPositions(snap);
        requestAnimationFrame(() => {
          const inp = document.getElementById("bankRenameInlineInput");
          if (inp) {
            inp.focus({ preventScroll: true });
            inp.select();
          }
        });
      });
    });

    document.getElementById("btnRenameMemBank")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      renamingBankIndex =
        renamingBankIndex === state.activeMemoryBank ? null : state.activeMemoryBank;
      renderTab();
      restoreScrollPositions(snap);
      if (renamingBankIndex !== null) {
        requestAnimationFrame(() => {
          const inp = document.getElementById("bankRenameInlineInput");
          if (inp) {
            inp.focus({ preventScroll: true });
            inp.select();
          }
        });
      }
    });

    document.getElementById("btnConfirmBankRename")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const inp = document.getElementById("bankRenameInlineInput");
      if (inp && applyBankRename(targetRenameIdx, inp.value)) {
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

    document.getElementById("bankRenameInlineInput")?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        const snap = captureScrollPositions(lastArmedScrollSnap);
        if (applyBankRename(targetRenameIdx, e.target.value)) {
          renderTab();
          restoreScrollPositions(snap);
        }
      } else if (e.key === "Escape") {
        e.preventDefault();
        const snap = captureScrollPositions(lastArmedScrollSnap);
        renamingBankIndex = null;
        renderTab();
        restoreScrollPositions(snap);
      }
    });

    document.getElementById("btnSaveMemBank")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const b = getActiveBank();
      b.styleId = sty.activePresetId || b.styleId || "";
      b.section = sty.currentSection || "MAIN A";
      saveMemoryBanks();
      saveWorkDraft();
      syncOtsBankUi();
      notifyUser(`Guardado en ${b.id} • ${b.name}`);
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("bankStyleAssignSel")?.addEventListener("change", (e) => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const b = getActiveBank();
      b.styleId = e.target.value;
      saveMemoryBanks();
      if (b.styleId) applyLibraryStyle(b.styleId, b.section || "MAIN A");
      syncOtsBankUi();
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("mainStyImport")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      try {
        await handleImportedStyFile(file, { folder: "Archivos .STY" });
        renderTab();
        restoreScrollPositions(snap);
      } catch (err) {
        notifyUser("Error .STY: " + err.message);
      }
    });

    document.getElementById("btnPadAssignMode")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      padAssignMode = !padAssignMode;
      renderTab();
      restoreScrollPositions(snap);
    });

    el.tabContent.querySelectorAll("[data-open-pad-samples]").forEach((btn) => {
      btn.addEventListener("click", () =>
        openPadSampleSelector(Number(btn.dataset.openPadSamples))
      );
    });

    el.tabContent.querySelectorAll("[data-assign-edited-to-ots]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        const padIdx = Number(btn.dataset.assignEditedToOts);
        targetPadForAssign = padIdx;
        assignEditedSampleToOts(state.activeOts, padIdx);
        renderTab();
        restoreScrollPositions(snap);
      });
    });

    el.tabContent.querySelectorAll("[data-lcd-pad]").forEach((btn) => {
      btn.addEventListener("click", () => triggerMemoryPad(Number(btn.dataset.lcdPad)));
    });

    document.getElementById("btnQuickAssignToOts")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      assignEditedSampleToOts(state.activeOts, targetPadForAssign);
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnClosePadQuick")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      padQuickAssignOpen = false;
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("quickPadSampleSel")?.addEventListener("change", (e) => {
      const val = e.target.value;
      if (!val) return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const b = getActiveBank();
      const slot = b.pads[targetPadForAssign];
      if (!slot) return;

      if (val.startsWith("gm:")) {
        const prog = Number(val.slice(3));
        slot.sourceType = "gm";
        slot.sampleUid = "";
        slot.customSoundProgram = prog;
        slot.customSoundName = formatVoiceLabel(prog, voices[prog]);
        slot.customSoundNote = 60;
        slot.customIsDrum = false;
      } else if (val.startsWith("lib:")) {
        const uid = val.slice(4);
        const item = sampleLibrary.find((s) => s.uid === uid);
        slot.sourceType = uid.startsWith("sf2:") ? "sf2" : "wav";
        slot.sampleUid = uid;
        slot.customSoundProgram = null;
        slot.customSoundName = item ? item.name : "Sample";
        slot.customSoundNote = 60;
        slot.customIsDrum = false;
      }
      saveMemoryBanks();
      padQuickAssignOpen = false;
      padAssignMode = false;
      syncOtsBankUi();
      renderTab();
      restoreScrollPositions(snap);
    });

    const handleSf2Load = async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      try {
        unlockAudioContextSync();
        if (typeof audio.loadSf2File === "function") await audio.loadSf2File(file);
        const newBank = Array.isArray(audio.sf2Banks) ? audio.sf2Banks[0] : null;
        const firstPreset = newBank?.presets?.[0];
        if (newBank) {
          assignSf2PresetToOtsAndSave(
            state.activeOts,
            newBank.id,
            0,
            firstPreset?.name || file.name
          );
          const b = getActiveBank();
          const slot = b.pads[targetPadForAssign];
          if (slot) {
            slot.sourceType = "sf2";
            slot.sampleUid = `sf2:${newBank.id}:0`;
            slot.customSoundName = `[SF2] ${firstPreset?.name || file.name}`;
            saveMemoryBanks();
          }
        }
        padQuickAssignOpen = false;
        syncOtsBankUi();
        renderTab();
        restoreScrollPositions(snap);
      } catch (err) {
        notifyUser("Error SF2: " + err.message);
      }
    };

    const handleWavLoad = async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      try {
        unlockAudioContextSync();
        const b = getActiveBank();
        const slotIdx = findNextFreePadSlot(b, targetPadForAssign);
        targetPadForAssign = slotIdx;
        if (typeof audio.loadPadWavFile === "function") {
          await audio.loadPadWavFile(slotIdx, file);
        }
        const slot = b.pads[slotIdx];
        if (slot) {
          slot.sourceType = "wav";
          slot.sampleUid = `pad:${slotIdx}`;
          slot.customSoundProgram = null;
          slot.customSoundName = `[WAV] ${file.name}`;
          slot.customSoundNote = 60;
          slot.customIsDrum = false;
          saveMemoryBanks();
        }
        padQuickAssignOpen = false;
        syncOtsBankUi();
        renderTab();
        restoreScrollPositions(snap);
      } catch (err) {
        notifyUser("Error WAV: " + err.message);
      }
    };

    document.getElementById("sf2FileInput")?.addEventListener("change", handleSf2Load);
    document.getElementById("quickSf2File")?.addEventListener("change", handleSf2Load);
    document.getElementById("wavPadInput")?.addEventListener("change", handleWavLoad);
    document.getElementById("quickWavFile")?.addEventListener("change", handleWavLoad);

    document.getElementById("selR1")?.addEventListener("change", (e) => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const prog = Number(e.target.value);
      state.parts.r1.program = prog;
      if (typeof audio.selectGmXgProgram === "function") audio.selectGmXgProgram(prog, "r1");
      if (audio.sf2Assignments) audio.sf2Assignments.r1 = -1;
      syncOtsBankUi();
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("selSf2R1")?.addEventListener("change", (e) => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const pIdx = Number(e.target.value);
      const activeSf2Bank = Array.isArray(audio.sf2Banks) ? audio.sf2Banks[0] : null;
      if (pIdx >= 0 && activeSf2Bank) {
        const presetName = activeSf2Bank.presets?.[pIdx]?.name || `Preset ${pIdx + 1}`;
        assignSf2PresetToOtsAndSave(state.activeOts, activeSf2Bank.id, pIdx, presetName);
      } else {
        if (audio.sf2Assignments) audio.sf2Assignments.r1 = pIdx;
        audio.sf2Enabled = false;
      }
      syncOtsBankUi();
      renderTab();
      restoreScrollPositions(snap);
    });
  }

  function renderLibraryTab() {
    const folders = getStyleFolders();
    const filteredList = getFilteredStyles();
    const folderOptions = folders
      .map(
        (f) =>
          `<option value="${f}" ${f === libraryFilter ? "selected" : ""}>${
            f === "ALL" ? "Todas las carpetas" : f
          }</option>`
      )
      .join("");

    const cards = filteredList
      .map((item) => {
        const isCurrent = item.id === sty.activePresetId;
        const isUserCustom = createdStyles.some((s) => s.id === item.id);
        return `
          <div class="style-card ${isCurrent ? "active" : ""}">
            <div class="style-card-main" data-lib-id="${item.id}" role="button" tabindex="0">
              <div class="style-card-title"><span class="led-indicator ${
                isCurrent ? "green on" : ""
              }"></span>${item.name}</div>
              <div class="style-card-sub">${
                item.folder || item.category
              } • ${item.bpm} BPM</div>
            </div>
            <div class="style-card-actions">
              <button type="button" class="hw-btn small ${
                isCurrent ? "led-green active" : ""
              }" data-lib-id="${item.id}">Cargar</button>
              ${
                isUserCustom
                  ? `<button type="button" class="hw-btn small led-red" data-del-style-id="${item.id}" title="Borrar estilo creado">🗑</button>`
                  : ""
              }
            </div>
          </div>
        `;
      })
      .join("");

    el.tabContent.innerHTML = `
      <div class="tft-scroll-col">
        <div class="sx-tile">
          <div class="sx-tile-header">
            <span><span class="led-indicator green on"></span>BIBLIOTECA STYLES</span>
            <label class="file-chip">+ .STY<input type="file" id="libStyImport" accept=".sty,.prs,.bcs,.mid,.midi" /></label>
          </div>
          <div class="tft-btn-row" style="margin-bottom:6px;">
            <select id="selLibFolder" class="tft-select">${folderOptions}</select>
            <button type="button" id="btnNewFolder" class="hw-btn small">+ Carpeta</button>
          </div>
          <div class="style-grid">${
            cards || `<div class="empty-hint">No hay styles en esta carpeta.</div>`
          }</div>
        </div>
      </div>
    `;

    document.getElementById("selLibFolder")?.addEventListener("change", (e) => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      libraryFilter = e.target.value;
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnNewFolder")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const name = window.prompt("Nombre de la nueva carpeta de Styles:", "Cumbias Pro");
      if (!name || !name.trim()) return;
      libraryFilter = name.trim();
      creatorStyleFolder = libraryFilter;
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("libStyImport")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      try {
        const targetFolder = libraryFilter === "ALL" ? "Archivos .STY" : libraryFilter;
        await handleImportedStyFile(file, { folder: targetFolder });
        renderTab();
        restoreScrollPositions(snap);
      } catch (err) {
        notifyUser("Error .STY: " + err.message);
      }
    });

    el.tabContent.querySelectorAll("[data-lib-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        const chosenId = btn.dataset.libId;
        applyLibraryStyle(chosenId);
        const b = getActiveBank();
        b.styleId = chosenId;
        saveMemoryBanks();
        renderTab();
        restoreScrollPositions(snap);
      });
    });

    el.tabContent.querySelectorAll("[data-del-style-id]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const snap = captureScrollPositions(lastArmedScrollSnap);
        const targetId = btn.dataset.delStyleId;
        const targetObj = createdStyles.find((s) => s.id === targetId);
        const styleTitle = targetObj ? targetObj.name : "este estilo";
        if (!window.confirm(`¿Eliminar "${styleTitle}" de la biblioteca?`)) return;
        if (deleteCreatedStyle(targetId)) {
          notifyUser(`Estilo "${styleTitle}" eliminado.`);
          renderTab();
          restoreScrollPositions(snap);
        }
      });
    });
  }

  function renderMixerTab() {
    const channelNames = {
      9: "RHY1", 10: "RHY2", 11: "BASS", 12: "CHD1",
      13: "CHD2", 14: "PAD", 15: "PHR1", 16: "PHR2"
    };
    const strips = [9, 10, 11, 12, 13, 14, 15, 16]
      .map((ch) => {
        const isMuted = Boolean(state.channelMuted[ch]);
        const isSolo = Boolean(state.channelSolo[ch]);
        const isActive = isChannelAudible(ch);
        const volVal = state.channelVolumes[ch] ?? 100;
        return `
          <div class="console-channel-strip ${isSolo ? "is-solo" : ""} ${
          isMuted ? "is-muted" : ""
        }">
            <div class="console-ch-title">
              <span class="led-indicator ${
                isMuted ? "red on" : isSolo ? "amber on" : isActive ? "green on" : ""
              }"></span>
              <span>${channelNames[ch]}</span>
            </div>
            <div class="console-fader-well">
              <input
                type="range"
                class="vertical-fader"
                min="0"
                max="127"
                value="${volVal}"
                data-mix-ch="${ch}"
                aria-label="Volumen ${channelNames[ch]}"
              />
            </div>
            <span class="console-fader-val" id="mixVal_${ch}">${volVal}</span>
            <div class="console-sm-switches">
              <button type="button" class="hw-btn small ${
                isSolo ? "led-amber active" : ""
              }" data-solo-ch="${ch}" title="Solo ${channelNames[ch]}">S</button>
              <button type="button" class="hw-btn small ${
                isMuted ? "led-red active" : ""
              }" data-mute-ch="${ch}" title="Mute ${channelNames[ch]}">M</button>
            </div>
          </div>
        `;
      })
      .join("");

    el.tabContent.innerHTML = `
      <div class="tft-scroll-col">
        <div class="sx-tile">
          <div class="sx-tile-header">
            <span><span class="led-indicator green on"></span>CONSOLA MIXER 8 CANALES</span>
            <button type="button" id="btnResetMix" class="hw-btn small">RESET</button>
          </div>
          <div class="console-mixer-rack">${strips}</div>
        </div>
      </div>
    `;

    el.tabContent.querySelectorAll("[data-mix-ch]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const ch = Number(inp.dataset.mixCh);
        const val = Number(inp.value);
        state.channelVolumes[ch] = val;
        const lbl = document.getElementById(`mixVal_${ch}`);
        if (lbl) lbl.textContent = String(val);
        syncOtsBankUi();
      });
    });

    el.tabContent.querySelectorAll("[data-solo-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        toggleChannelSolo(Number(btn.dataset.soloCh));
        renderTab();
        restoreScrollPositions(snap);
      });
    });

    el.tabContent.querySelectorAll("[data-mute-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        toggleChannelMute(Number(btn.dataset.muteCh));
        renderTab();
        restoreScrollPositions(snap);
      });
    });

    document.getElementById("btnResetMix")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      [9, 10, 11, 12, 13, 14, 15, 16].forEach((c) => {
        state.channelMuted[c] = false;
        state.channelSolo[c] = false;
        state.channelVolumes[c] = 100;
      });
      syncOtsBankUi();
      renderTab();
      restoreScrollPositions(snap);
    });
  }

  function renderCreatorTab() {
    const sections = Array.isArray(sty.sections)
      ? sty.sections
      : ["INTRO A", "MAIN A", "MAIN B", "FILL A", "BREAK", "ENDING A"];
    const secOpts = sections
      .map(
        (s) =>
          `<option value="${s}" ${
            s === sty.currentSection ? "selected" : ""
          }>${s}</option>`
      )
      .join("");
    const chOpts = CHANNEL_SHORT_BUTTONS.map(
      (item) =>
        `<button type="button" class="hw-btn small ${
          creatorChannel === item.ch ? "led-green active" : ""
        }" data-cr-ch="${item.ch}">
          <span class="led-indicator ${
            creatorChannel === item.ch ? "green on" : ""
          }"></span>${item.label}
        </button>`
    ).join("");

    const totalBars = getEffectiveSectionBars(sty.currentSection);
    if (creatorBarView >= totalBars) creatorBarView = 0;

    const currentBarIsTriplet = isBarTriplet(sty.currentSection, creatorBarView);
    const barButtonsHtml = Array.from({ length: totalBars }, (_, bIdx) => {
      const bTrip = isBarTriplet(sty.currentSection, bIdx);
      return `<button type="button" class="hw-btn small ${
        creatorBarView === bIdx ? "led-amber active" : ""
      }" data-cr-bar="${bIdx}">C${bIdx + 1}${bTrip ? " •3" : ""}</button>`;
    }).join("");

    const folderChoices = getStyleFolders()
      .filter((f) => f !== "ALL")
      .map(
        (f) =>
          `<option value="${f}" ${
            f === creatorStyleFolder ? "selected" : ""
          }>${f}</option>`
      )
      .join("");

    let bodyHtml = "";

    if (creatorSubTab === "grid") {
      const isDrum = creatorChannel === 9 || creatorChannel === 10;
      const rows = isDrum
        ? getDrumList().map((d) => ({
            note: d.note,
            label: d.short,
            hasWav: Boolean(getDrumPieceWavEntry(d.note))
          }))
        : [
            { note: 60, label: "C4 (Do)" },
            { note: 59, label: "B3 (Si)" },
            { note: 57, label: "A3 (La)" },
            { note: 55, label: "G3 (Sol)" },
            { note: 53, label: "F3 (Fa)" },
            { note: 52, label: "E3 (Mi)" },
            { note: 50, label: "D3 (Re)" },
            { note: 48, label: "C3 (Do)" },
            { note: 43, label: "G2 (Sol)" },
            { note: 36, label: "C2 (Do)" }
          ];

      const stepCount = currentBarIsTriplet ? 12 : 16;
      const beatGroupSize = currentBarIsTriplet ? 3 : 4;

      const headerCells = Array.from({ length: stepCount }, (_, i) => {
        const beatNum = Math.floor(i / beatGroupSize) + 1;
        const subNum = (i % beatGroupSize) + 1;
        const label = currentBarIsTriplet
          ? subNum === 1
            ? `${beatNum}t`
            : `${subNum}`
          : subNum === 1
          ? `${beatNum}`
          : "·";
        return `<div class="seq-head-cell ${
          i % beatGroupSize === 0 ? "is-beat-start" : ""
        }">${label}</div>`;
      }).join("");

      const gridRows = rows
        .map((r) => {
          const cells = Array.from({ length: stepCount }, (_, s) => {
            if (currentBarIsTriplet) {
              const activeNotes = getNotesAtTripletSubStep(
                sty.currentSection,
                creatorChannel,
                creatorBarView,
                s
              );
              const active = activeNotes.includes(r.note);
              return `<div class="seq-cell ${
                s % 3 === 0 ? "is-beat-start" : ""
              } ${active ? "has-note" : ""}" data-trip-bar="${creatorBarView}" data-trip-sub="${s}" data-note="${
                r.note
              }"></div>`;
            }

            const absStep = creatorBarView * 16 + s;
            const active =
              sty.patterns?.[sty.currentSection]?.[creatorChannel]?.[
                absStep
              ]?.includes(r.note) || false;
            return `<div class="seq-cell ${
              s % 4 === 0 ? "is-beat-start" : ""
            } ${active ? "has-note" : ""}" data-step="${absStep}" data-note="${
              r.note
            }"></div>`;
          }).join("");

          const rowLedHtml =
            isDrum && r.hasWav
              ? `<span class="led-indicator green on" style="width:7px;height:7px;margin-right:4px;" title="WAV asignado"></span>`
              : "";

          return `<div class="seq-row"><div class="seq-row-label" data-audition-note="${r.note}" title="Tocar / Seleccionar ${r.label}">${rowLedHtml}${r.label}</div><div class="seq-row-cells">${cells}</div></div>`;
        })
        .join("");

      const melodicKeysHtml = !isDrum
        ? `<div class="creator-melodic-keys">${[
            { n: 36, t: "C2" }, { n: 43, t: "G2" }, { n: 48, t: "C3" }, { n: 50, t: "D3" },
            { n: 52, t: "E3" }, { n: 53, t: "F3" }, { n: 55, t: "G3" }, { n: 57, t: "A3" },
            { n: 59, t: "B3" }, { n: 60, t: "C4" }
          ]
            .map(
              (k) =>
                `<button type="button" class="hw-btn small" data-cr-key-note="${k.n}">${k.t}</button>`
            )
            .join("")}</div>`
        : "";

      const drumDockHtml = isDrum ? buildCreatorDrumDockHTML() : "";

      const korgExtensionHtml = buildKorgAndPadControlsHTML(targetPadForAssign);

      bodyHtml = `
        <div class="tft-btn-row" style="margin-bottom:6px;flex-wrap:wrap;">
          <select id="crSectionSel" class="tft-select-sm">${secOpts}</select>
          <div class="tft-inline-group">${barButtonsHtml}</div>
          <button type="button" id="btnAddExtraBar" class="hw-btn small led-blue active" title="Agregar compás extra (1+)">1+</button>
          <button type="button" id="btnTripletBar" class="hw-btn small ${
            currentBarIsTriplet ? "led-amber active" : ""
          }" title="Activar Tresillo (12 pasos: C1 y C2)">3-TPL</button>
          <button type="button" id="btnLoopCurrentBar" class="hw-btn small ${
            creatorLoopBar ? "led-green active" : ""
          }" title="Repetir solo el compás visible">LOOP C${creatorBarView + 1}</button>
        </div>

        <div class="tft-btn-row" style="margin-bottom:6px;flex-wrap:wrap;">
          <button type="button" id="btnDeleteOneStep" class="hw-btn small ${
            creatorDeleteOneMode ? "led-red active" : ""
          }" title="Borrar 1 cuadrito">1 PASO</button>
          <button type="button" id="btnClearFullBar" class="hw-btn small led-red" title="Borrar compás actual">BORRAR C${
            creatorBarView + 1
          }</button>
          <button type="button" id="btnCopyBar" class="hw-btn small">COPIAR</button>
          <button type="button" id="btnPasteBar" class="hw-btn small ${
            copiedBarData ? "led-blue active" : ""
          }">PEGAR</button>
          <button type="button" id="btnUndoCreator" class="hw-btn small">UNDO</button>
        </div>

        <div class="creator-ch-pills">${chOpts}</div>
        ${drumDockHtml}
        ${melodicKeysHtml}
        ${korgExtensionHtml}

        <div class="tft-btn-row" style="margin-bottom:6px;flex-wrap:wrap;">
          <button type="button" id="btnRecToggle" class="hw-btn small ${
            isRecording ? "led-red active" : ""
          }">● REC</button>
          <button type="button" id="btnQuantizeToggle" class="hw-btn small ${
            getQuantizeStateSafe().enabled ? "led-amber active" : ""
          }">${getQuantizeButtonText()}</button>
          <button type="button" id="btnCreatorZoomOut" class="hw-btn small">ZOOM -</button>
          <span id="lblCreatorZoom" style="font-size:11px;font-weight:700;color:#cfe0ff;">100%</span>
          <button type="button" id="btnCreatorZoomIn" class="hw-btn small">ZOOM +</button>
          <button type="button" id="btnCreatorZoomReset" class="hw-btn small">1:1</button>
        </div>

        <div class="seq-grid-scroll" id="creatorSeqGridScroll">
          <div class="seq-grid-header"><div class="seq-row-label">Nota / Drum</div>${headerCells}</div>
          ${gridRows}
        </div>
      `;
    } else if (creatorSubTab === "instruments") {
      const converterOptions =
        `<option value="">-- Modo Conversor PSR-SX --</option>` +
        Object.entries(PSR_SX_CONVERTER_MODES)
          .map(
            ([k, v]) =>
              `<option value="${k}" ${
                selectedConverterMode === k ? "selected" : ""
              }>${v.label}</option>`
          )
          .join("");

      const drumPieceOptions = getDrumList()
        .map(
          (d) =>
            `<option value="${d.note}" ${
              Number(d.note) === Number(selectedSpdDrumNote) ? "selected" : ""
            }>${d.short}${getDrumPieceWavEntry(d.note) ? " [WAV]" : ""}</option>`
        )
        .join("");

      const spdCfg = getDrumPieceFullConfig(selectedSpdDrumNote);
      const selectedDrumWav = getDrumPieceWavEntry(selectedSpdDrumNote);

      const channelRows = [11, 12, 13, 14, 15, 16]
        .map((ch) => {
          const curProg = (sty.channelPrograms && sty.channelPrograms[ch]) ?? 0;
          const isMuted = Boolean(state.channelMuted[ch]);
          const isSolo = Boolean(state.channelSolo[ch]);
          const eqCfg = getChannelEqConfig(ch);
          const assignedSample =
            typeof audio.getChannelSample === "function"
              ? audio.getChannelSample(ch)
              : audio.channelSampleMap?.[ch] || null;
          const sampleBadge =
            assignedSample?.type === "wav"
              ? `<span style="color:#7effb2;font-size:9.5px;">[WAV: ${assignedSample.name || assignedSample.wavId}]</span>`
              : assignedSample?.type === "sf2"
              ? `<span style="color:#ffd166;font-size:9.5px;">[SF2: ${assignedSample.name || "Preset"}]</span>`
              : "";

          return `
            <div class="sx-tile" style="margin-bottom:6px;padding:6px;">
              <div class="sx-tile-header">
                <span><span class="led-indicator ${
                  isMuted ? "red on" : isSolo ? "amber on" : "green on"
                }"></span>CH ${ch} • ${CHANNEL_ROLE_LABELS[ch] || ""} ${sampleBadge}</span>
                <div class="tft-inline-group">
                  <button type="button" class="hw-btn small ${
                    isSolo ? "led-amber active" : ""
                  }" data-inst-solo-ch="${ch}">S</button>
                  <button type="button" class="hw-btn small ${
                    isMuted ? "led-red active" : ""
                  }" data-inst-mute-ch="${ch}">M</button>
                  <button type="button" class="hw-btn small led-blue active" data-test-ch="${ch}">▶</button>
                </div>
              </div>
              <div class="tft-btn-row" style="margin-top:4px;">
                <select class="tft-select" data-ch-prog="${ch}" style="flex:1;">${buildUnifiedChannelOptions(
            ch,
            curProg
          )}</select>
                <label class="file-chip" title="Cargar WAV en CH ${ch}">WAV<input type="file" accept=".wav,audio/wav,audio/x-wav,audio/*" data-ch-wav-file="${ch}" /></label>
                <label class="file-chip" title="Cargar SF2 y asignar a CH ${ch}">SF2<input type="file" accept=".sf2" data-ch-sf2-file="${ch}" /></label>
              </div>
              <div class="spd-controls-grid" style="margin-top:5px;">
                <label class="spd-control-item">
                  <span>VOL <strong id="lblChEqVol_${ch}">${Math.round(
            eqCfg.vol * 100
          )}%</strong></span>
                  <input type="range" min="0.1" max="1.5" step="0.05" value="${
                    eqCfg.vol
                  }" data-ch-eq="${ch}" data-eq-param="vol" />
                </label>
                <label class="spd-control-item">
                  <span>LOW <strong id="lblChEqLow_${ch}">${
            eqCfg.low > 0 ? "+" : ""
          }${eqCfg.low} dB</strong></span>
                  <input type="range" min="-12" max="12" step="1" value="${
                    eqCfg.low
                  }" data-ch-eq="${ch}" data-eq-param="low" />
                </label>
                <label class="spd-control-item">
                  <span>MID <strong id="lblChEqMid_${ch}">${
            eqCfg.mid > 0 ? "+" : ""
          }${eqCfg.mid} dB</strong></span>
                  <input type="range" min="-12" max="12" step="1" value="${
                    eqCfg.mid
                  }" data-ch-eq="${ch}" data-eq-param="mid" />
                </label>
                <label class="spd-control-item">
                  <span>HIGH <strong id="lblChEqHigh_${ch}">${
            eqCfg.high > 0 ? "+" : ""
          }${eqCfg.high} dB</strong></span>
                  <input type="range" min="-12" max="12" step="1" value="${
                    eqCfg.high
                  }" data-ch-eq="${ch}" data-eq-param="high" />
                </label>
              </div>
            </div>
          `;
        })
        .join("");

      bodyHtml = `
        <div class="sx-tile">
          <div class="sx-tile-header">
            <span><span class="led-indicator amber on"></span>CONVERSOR PSR-SX / GM / XG</span>
            <button type="button" id="btnApplyPsrSxConv" class="hw-btn small led-amber active">APLICAR</button>
          </div>
          <select id="selPsrSxConverter" class="tft-select">${converterOptions}</select>
        </div>

        <div class="sx-tile">
          <div class="sx-tile-header">
            <span><span class="led-indicator ${
              selectedDrumWav ? "green" : "amber"
            } on"></span>SET BATERÍA • ${
        selectedDrumWav ? `WAV: ${selectedDrumWav.name}` : "KIT INTERNO"
      }</span>
            <div class="tft-inline-group">
              <label class="file-chip">WAV PIEZA<input type="file" id="spdDrumWavInput" accept=".wav,audio/wav,audio/x-wav,audio/*" /></label>
              <button type="button" id="btnTestSpdPiece" class="hw-btn small led-blue active">▶ PROBAR</button>
            </div>
          </div>
          <select id="selSpdDrumPiece" class="tft-select">${drumPieceOptions}</select>
          <div class="spd-controls-grid">
            <label class="spd-control-item">
              <span>Volumen (${Math.round((spdCfg.volume ?? 1) * 100)}%)</span>
              <input type="range" id="spdVolSlider" min="0" max="1.5" step="0.05" value="${
                spdCfg.volume ?? 1
              }" />
            </label>
            <label class="spd-control-item">
              <span>Pan (${Number(spdCfg.pan ?? 0).toFixed(2)})</span>
              <input type="range" id="spdPanSlider" min="-1" max="1" step="0.05" value="${
                spdCfg.pan ?? 0
              }" />
            </label>
            <label class="spd-control-item">
              <span>Pitch (${(spdCfg.pitchSemis ?? 0) > 0 ? "+" : ""}${
        spdCfg.pitchSemis ?? 0
      } st)</span>
              <input type="range" id="spdPitchSlider" min="-24" max="24" step="1" value="${
                spdCfg.pitchSemis ?? 0
              }" />
            </label>
            <label class="spd-control-item">
              <span>Decay (${Math.round((spdCfg.decay ?? 0.4) * 1000)} ms)</span>
              <input type="range" id="spdDecaySlider" min="0.03" max="2.5" step="0.02" value="${
                spdCfg.decay ?? 0.4
              }" />
            </label>
          </div>
        </div>

        <div class="sx-tile">
          <div class="sx-tile-header"><span><span class="led-indicator green on"></span>INSTRUMENTOS POR CANAL (WAV / SF2 / GM-XG)</span></div>
          ${channelRows}
        </div>
      `;
    } else if (creatorSubTab === "midi") {
      const midiChannels = [1, 2, 3, 4, 9, 10, 11, 12, 13, 14, 15, 16];
      const chOptions = midiChannels
        .map(
          (ch) =>
            `<option value="${ch}" ${
              ch === midiMappingChannel ? "selected" : ""
            }>CH ${ch} • ${
              CHANNEL_ROLE_LABELS[ch] || (ch === 1 ? "UPPER 1" : `PART ${ch}`)
            }</option>`
        )
        .join("");

      const currentOctave = sty.midiChannelOctaves?.[midiMappingChannel] ?? 0;
      const mappedNotes = getMappedNotesSafe(midiMappingChannel);
      const selectedItem =
        mappedNotes[midiMappingSlot] || {
          note: 36,
          mappedNote: null,
          assigned: false,
          label: "C2"
        };
      const isSlotAssigned = Boolean(
        selectedItem.assigned && typeof selectedItem.mappedNote === "number"
      );

      const notePads = mappedNotes
        .map((item, idx) => {
          const isSel = idx === midiMappingSlot;
          const itemAssigned = Boolean(
            item.assigned && typeof item.mappedNote === "number"
          );
          const badge = itemAssigned ? `→${item.mappedNote}` : "(LIBRE)";
          return `<button type="button" class="hw-btn small ${
            isSel ? "led-amber active" : itemAssigned ? "led-green" : ""
          }" data-midi-slot="${idx}">${item.label} ${badge}</button>`;
        })
        .join("");

      bodyHtml = `
        <div class="sx-tile">
          <div class="sx-tile-header">
            <span><span class="led-indicator blue on"></span>MAPEO MIDI POR CANAL</span>
            <button type="button" id="btnMidiLearnToggle" class="hw-btn small ${
              midiLearnActive ? "led-red active" : ""
            }">${midiLearnActive ? "● ESCUCHANDO" : "MIDI LEARN"}</button>
          </div>

          <div class="tft-grid-2" style="margin-bottom:6px;">
            <select id="selMidiMapChannel" class="tft-select">${chOptions}</select>
            <div class="tft-inline-group">
              <button type="button" id="btnMidiOctDown" class="hw-btn small">OCT -</button>
              <span style="font-size:11px;min-width:48px;text-align:center;">${
                currentOctave > 0 ? "+" : ""
              }${currentOctave} oct</span>
              <button type="button" id="btnMidiOctUp" class="hw-btn small">OCT +</button>
            </div>
          </div>

          <div class="tft-btn-row" style="margin-bottom:6px;flex-wrap:wrap;">
            <button type="button" id="btnMidiZoomOut" class="hw-btn small">ZOOM -</button>
            <span id="lblMidiZoom" style="font-size:11px;min-width:42px;text-align:center;">${Math.round(
              midiMappingZoom * 100
            )}%</span>
            <button type="button" id="btnMidiZoomIn" class="hw-btn small">ZOOM +</button>
            <button type="button" id="btnMidiClearSlot" class="hw-btn small ${
              isSlotAssigned ? "led-red" : ""
            }" title="Borrar nota asignada solo en esta tecla">BORRAR TECLA</button>
            <button type="button" id="btnMidiResetCh" class="hw-btn small">LIMPIAR CH</button>
          </div>

          <div class="midi-c2c3-pads" style="--midi-zoom:${midiMappingZoom};">${notePads}</div>

          <div class="tft-btn-row" style="margin-top:6px;">
            <span style="font-size:11px;">${selectedItem.label}:</span>
            <input type="number" id="inpMidiMappedNote" min="0" max="127" placeholder="Sin asignar" value="${
              isSlotAssigned ? selectedItem.mappedNote : ""
            }" style="width:76px;" />
            <button type="button" id="btnTestMidiMapped" class="hw-btn small led-blue active">▶ PROBAR</button>
          </div>
        </div>
      `;
    } else if (creatorSubTab === "casm") {
      const cfg = sty.casmConfig || {
        rootTransposition: "BYPASS",
        chordRule: "MAJOR_7TH",
        retriggerRule: "PITCH_SHIFT"
      };
      bodyHtml = `
        <div class="sx-tile">
          <div class="sx-tile-header"><span><span class="led-indicator amber on"></span>CASM / NTR / NTT</span></div>
          <div class="tft-grid-2">
            <select id="casmNtr" class="tft-select">
              <option value="BYPASS" ${
                cfg.rootTransposition === "BYPASS" ? "selected" : ""
              }>NTR: Root Fixed</option>
              <option value="ROOT_TRANS" ${
                cfg.rootTransposition === "ROOT_TRANS" ? "selected" : ""
              }>NTR: Root Trans</option>
            </select>
            <select id="casmNtt" class="tft-select">
              <option value="MAJOR_7TH" ${
                cfg.chordRule === "MAJOR_7TH" ? "selected" : ""
              }>NTT: Melody / Bass</option>
              <option value="CHORD_PARALLEL" ${
                cfg.chordRule === "CHORD_PARALLEL" ? "selected" : ""
              }>NTT: Chord Parallel</option>
            </select>
          </div>
        </div>
      `;
    } else if (creatorSubTab === "backup") {
      bodyHtml = `
        <div class="sx-tile">
          <div class="sx-tile-header"><span><span class="led-indicator green on"></span>RESPALDO PERSONAL (.JSON)</span></div>
          <div class="tft-btn-row">
            <button type="button" id="btnDownloadBackup" class="hw-btn small led-green active">DESCARGAR RESPALDO</button>
            <label class="file-chip">SUBIR RESPALDO<input type="file" id="inpRestoreBackup" accept=".json,application/json" /></label>
          </div>
        </div>
      `;
    }

    el.tabContent.innerHTML = `
      <div class="tft-fixed-col">
        <div class="creator-top-bar">
          <div class="creator-top-title">
            <span class="led-indicator amber on"></span>
            <span>CREATOR • ${sty.styleName || "Nuevo Style"}</span>
          </div>
          <div class="creator-top-actions">
            <button type="button" id="btnCreatorStartStop" class="hw-btn small ${
              isPlaying ? "led-red active" : "led-green"
            }">${isPlaying ? "⏹ STOP" : "▶ START"}</button>
            <button type="button" id="btnCreatorSave" class="hw-btn small led-amber active">GUARDAR</button>
            <button type="button" id="btnCreatorExit" class="hw-btn small">SALIR</button>
          </div>
        </div>

        <div class="tft-scroll-col">
          <div class="creator-name-row">
            <label class="file-chip" title="Importar estilo existente">+ .STY<input type="file" id="creatorImportSty" accept=".sty,.prs,.bcs,.mid,.midi" /></label>
            <input type="text" id="creatorStyleName" value="${
              sty.styleName || "Nuevo Style"
            }" placeholder="Nombre..." />
            <select id="creatorFolderSel" class="tft-select-sm">${folderChoices}</select>
            <button type="button" id="btnCreatorNewFolder" class="hw-btn small" title="Nueva carpeta">+ Carp</button>
          </div>

          <div class="tft-btn-row" style="margin-bottom:6px;flex-wrap:wrap;">
            <button type="button" class="hw-btn small ${
              creatorSubTab === "grid" ? "led-green active" : ""
            }" data-cr-sub="grid">1. SECUENCIA</button>
            <button type="button" class="hw-btn small ${
              creatorSubTab === "instruments" ? "led-green active" : ""
            }" data-cr-sub="instruments">2. INSTRUMENTOS</button>
            <button type="button" class="hw-btn small ${
              creatorSubTab === "midi" ? "led-green active" : ""
            }" data-cr-sub="midi">3. MAPEO MIDI</button>
            <button type="button" class="hw-btn small ${
              creatorSubTab === "casm" ? "led-green active" : ""
            }" data-cr-sub="casm">4. CASM</button>
            <button type="button" class="hw-btn small ${
              creatorSubTab === "backup" ? "led-green active" : ""
            }" data-cr-sub="backup">5. RESPALDO</button>
          </div>
          ${bodyHtml}
        </div>
      </div>
    `;

    applyCreatorZoomToDom();
    applyMidiZoomToDom();

    const seqGridContainer = document.getElementById("creatorSeqGridScroll");
    if (seqGridContainer) {
      bindPinchZoomToContainer(seqGridContainer);
    }

    document.getElementById("btnCreatorStartStop")?.addEventListener("click", () => {
      if (isPlaying) stopPlayback();
      else startPlayback();
    });

    document.getElementById("btnCreatorExit")?.addEventListener("click", () => {
      saveWorkDraft();
      setActiveTab("main");
    });

    document.getElementById("creatorImportSty")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      try {
        await handleImportedStyFile(file, { folder: creatorStyleFolder });
        renderTab();
        restoreScrollPositions(snap);
      } catch (err) {
        notifyUser("Error .STY: " + err.message);
      }
    });

    document.getElementById("creatorStyleName")?.addEventListener("input", (e) => {
      sty.styleName = e.target.value;
      if (el.lcdStyleName) el.lcdStyleName.textContent = sty.styleName;
      saveWorkDraft();
      syncOtsBankUi();
    });

    document.getElementById("creatorFolderSel")?.addEventListener("change", (e) => {
      creatorStyleFolder = e.target.value;
      saveWorkDraft();
    });

    document.getElementById("btnCreatorNewFolder")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const name = window.prompt("Nombre de nueva carpeta:", "Mis Ritmos");
      if (!name || !name.trim()) return;
      creatorStyleFolder = name.trim();
      libraryFilter = creatorStyleFolder;
      renderTab();
      restoreScrollPositions(snap);
    });

    el.tabContent.querySelectorAll("[data-cr-sub]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        creatorSubTab = btn.dataset.crSub;
        renderTab();
        restoreScrollPositions(snap);
      });
    });

    document.getElementById("crSectionSel")?.addEventListener("change", (e) => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      setSection(e.target.value, true);
      restoreScrollPositions(snap);
    });

    el.tabContent.querySelectorAll("[data-cr-bar]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        creatorBarView = Number(btn.dataset.crBar);
        renderTab();
        restoreScrollPositions(snap);
      });
    });

    document.getElementById("btnAddExtraBar")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      addExtraBarToSection(sty.currentSection);
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnTripletBar")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      pushCreatorUndoSnapshot();
      toggleTripletModeForSection(sty.currentSection);
      saveWorkDraft();
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnLoopCurrentBar")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      creatorLoopBar = !creatorLoopBar;
      if (creatorLoopBar) currentStep = 0;
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnDeleteOneStep")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      creatorDeleteOneMode = !creatorDeleteOneMode;
      if (creatorDeleteOneMode) {
        deleteOneStepInCurrentBar(sty.currentSection, creatorChannel, creatorBarView);
      }
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnClearFullBar")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      clearCurrentBarCompletely(sty.currentSection, creatorChannel, creatorBarView);
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnCopyBar")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      copyCurrentBar(sty.currentSection, creatorChannel, creatorBarView);
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnPasteBar")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      pasteIntoCurrentBar(sty.currentSection, creatorChannel, creatorBarView);
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnUndoCreator")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      if (applyCreatorUndo()) {
        renderTab();
        restoreScrollPositions(snap);
      }
    });

    el.tabContent.querySelectorAll("[data-cr-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        creatorChannel = Number(btn.dataset.crCh);
        previewStyleChannelSound(creatorChannel);
        saveWorkDraft();
        buildFsb61Keyboard();
        renderTab();
        restoreScrollPositions(snap);
      });
    });

    bindCreatorDrumDockEvents(() => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      renderTab();
      restoreScrollPositions(snap);
    });

    bindKorgAndPadControlsEvents(() => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      renderTab();
      restoreScrollPositions(snap);
    });

    el.tabContent.querySelectorAll("[data-cr-key-note]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const note = Number(btn.dataset.crKeyNote);
        const prog = (sty.channelPrograms && sty.channelPrograms[creatorChannel]) ?? 27;
        playStyleMelodicNote(note, 0.4, 0.9, prog, creatorChannel);
        recordNoteIntoCreator(note);
      });
    });

    document.getElementById("btnRecToggle")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      isRecording = !isRecording;
      if (isRecording && !isPlaying) startPlayback();
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnQuantizeToggle")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      cycleQuantizeMode();
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnCreatorZoomOut")?.addEventListener("click", () => {
      creatorZoomX = Math.max(0.7, Number((creatorZoomX - 0.15).toFixed(2)));
      creatorZoomY = Math.max(0.7, Number((creatorZoomY - 0.15).toFixed(2)));
      applyCreatorZoomToDom();
    });

    document.getElementById("btnCreatorZoomIn")?.addEventListener("click", () => {
      creatorZoomX = Math.min(2.2, Number((creatorZoomX + 0.15).toFixed(2)));
      creatorZoomY = Math.min(2.2, Number((creatorZoomY + 0.15).toFixed(2)));
      applyCreatorZoomToDom();
    });

    document.getElementById("btnCreatorZoomReset")?.addEventListener("click", () => {
      creatorZoomX = 1.0;
      creatorZoomY = 1.0;
      applyCreatorZoomToDom();
    });

    el.tabContent.querySelectorAll("[data-audition-note]").forEach((lbl) => {
      lbl.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        const note = Number(lbl.dataset.auditionNote);
        if (creatorChannel === 9 || creatorChannel === 10) {
          selectedSpdDrumNote = note;
          play61KeyDrumNote(note, 0.95, currentStep, creatorChannel);
          renderTab();
          restoreScrollPositions(snap);
        } else {
          const prog = (sty.channelPrograms && sty.channelPrograms[creatorChannel]) ?? 27;
          playStyleMelodicNote(note, 0.4, 0.9, prog, creatorChannel);
        }
      });
    });

    el.tabContent.querySelectorAll(".seq-cell").forEach((cell) => {
      cell.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        pushCreatorUndoSnapshot();
        const note = Number(cell.dataset.note);

        if (cell.dataset.tripSub !== undefined) {
          const bIdx = Number(cell.dataset.tripBar);
          const subIdx = Number(cell.dataset.tripSub);
          toggleTripletSubStepNote(cell, sty.currentSection, creatorChannel, bIdx, subIdx, note);
        } else {
          const step = Number(cell.dataset.step);
          toggleGridStepNoteInPlace(cell, sty.currentSection, creatorChannel, step, note);
        }

        if (
          (creatorChannel === 9 || creatorChannel === 10) &&
          Number(selectedSpdDrumNote) !== note
        ) {
          const snap = captureScrollPositions(lastArmedScrollSnap);
          selectedSpdDrumNote = note;
          renderTab();
          restoreScrollPositions(snap);
        }
      });
    });

    document.getElementById("selPsrSxConverter")?.addEventListener("change", (e) => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      applyPsrSxConverterPreset(e.target.value);
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnApplyPsrSxConv")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const val = document.getElementById("selPsrSxConverter")?.value;
      if (!val) return;
      applyPsrSxConverterPreset(val);
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("selSpdDrumPiece")?.addEventListener("change", (e) => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      selectedSpdDrumNote = Number(e.target.value);
      play61KeyDrumNote(selectedSpdDrumNote, 0.92, currentStep, 10);
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnTestSpdPiece")?.addEventListener("click", () => {
      play61KeyDrumNote(selectedSpdDrumNote, 0.96, currentStep, 10);
    });

    document.getElementById("spdDrumWavInput")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      try {
        await assignWavFileToDrumPiece(selectedSpdDrumNote, file);
        saveWorkDraft();
        play61KeyDrumNote(selectedSpdDrumNote, 0.96, currentStep, 10);
        notifyUser(`WAV "${file.name}" asignado a pieza ${selectedSpdDrumNote}`);
        renderTab();
        restoreScrollPositions(snap);
      } catch (err) {
        notifyUser("Error WAV Drum: " + err.message);
      }
    });

    const syncSpdSliders = () => {
      setDrumPieceFullConfig(selectedSpdDrumNote, {
        volume: Number(document.getElementById("spdVolSlider")?.value ?? 1),
        pan: Number(document.getElementById("spdPanSlider")?.value ?? 0),
        pitchSemis: Number(document.getElementById("spdPitchSlider")?.value ?? 0),
        decay: Number(document.getElementById("spdDecaySlider")?.value ?? 0.4)
      });
      saveWorkDraft();
      syncOtsBankUi();
      play61KeyDrumNote(selectedSpdDrumNote, 0.94, currentStep, 10);
    };

    ["spdVolSlider", "spdPanSlider", "spdPitchSlider", "spdDecaySlider"].forEach((id) => {
      document.getElementById(id)?.addEventListener("change", syncSpdSliders);
    });

    el.tabContent.querySelectorAll("[data-ch-prog]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        const ch = Number(sel.dataset.chProg);
        const rawVal = String(sel.value || "gm:0");

        if (rawVal.startsWith("gm:")) {
          const prog = Number(rawVal.slice(3)) || 0;
          if (!sty.channelPrograms) sty.channelPrograms = {};
          sty.channelPrograms[ch] = prog;
          if (audio.channelSampleMap) delete audio.channelSampleMap[ch];
          if (typeof audio.setChannelGmXgProgram === "function") {
            audio.setChannelGmXgProgram(ch, prog, { persist: true });
          }
        } else if (rawVal.startsWith("sf2:")) {
          const [, bankId, pIdxStr] = rawVal.split(":");
          const presetIdx = Number(pIdxStr) || 0;
          const bankObj = (Array.isArray(audio.sf2Banks) ? audio.sf2Banks : []).find(
            (b) => b.id === bankId
          );
          const pName = bankObj?.presets?.[presetIdx]?.name || `Preset ${presetIdx + 1}`;
          if (!audio.channelSampleMap) audio.channelSampleMap = {};
          audio.channelSampleMap[ch] = {
            type: "sf2",
            bankId,
            presetIndex: presetIdx,
            name: pName
          };
          if (typeof audio.assignChannelSf2Preset === "function") {
            audio.assignChannelSf2Preset(ch, bankId, presetIdx, { persist: true });
          }
        } else if (rawVal.startsWith("wav:")) {
          const wavId = rawVal.slice(4);
          const wObj = (audio.channelWavSamples || []).find((w) => w.id === wavId);
          if (!audio.channelSampleMap) audio.channelSampleMap = {};
          audio.channelSampleMap[ch] = {
            type: "wav",
            wavId,
            name: wObj?.name || wavId,
            rootKey: wObj?.rootKey ?? 60
          };
          if (typeof audio.assignChannelWavSample === "function") {
            audio.assignChannelWavSample(ch, wavId, { persist: true });
          }
        }

        saveWorkDraft();
        previewStyleChannelSound(ch);
        renderTab();
        restoreScrollPositions(snap);
      });
    });

    el.tabContent.querySelectorAll("[data-ch-wav-file]").forEach((inp) => {
      inp.addEventListener("change", async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const snap = captureScrollPositions(lastArmedScrollSnap);
        const ch = Number(inp.dataset.chWavFile);
        try {
          await assignWavFileToMelodicChannel(ch, file);
          saveWorkDraft();
          previewStyleChannelSound(ch);
          notifyUser(`WAV "${file.name}" cargado en CH ${ch}.`);
          renderTab();
          restoreScrollPositions(snap);
        } catch (err) {
          notifyUser("Error WAV Canal: " + err.message);
        }
      });
    });

    el.tabContent.querySelectorAll("[data-ch-sf2-file]").forEach((inp) => {
      inp.addEventListener("change", async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const snap = captureScrollPositions(lastArmedScrollSnap);
        const ch = Number(inp.dataset.chSf2File);
        try {
          unlockAudioContextSync();
          if (typeof audio.loadSf2File === "function") {
            await audio.loadSf2File(file);
          }
          const newBank = Array.isArray(audio.sf2Banks) ? audio.sf2Banks[0] : null;
          if (newBank) {
            const pName = newBank.presets?.[0]?.name || file.name;
            if (!audio.channelSampleMap) audio.channelSampleMap = {};
            audio.channelSampleMap[ch] = {
              type: "sf2",
              bankId: newBank.id,
              presetIndex: 0,
              name: pName
            };
            if (typeof audio.assignChannelSf2Preset === "function") {
              audio.assignChannelSf2Preset(ch, newBank.id, 0, { persist: true });
            }
          }
          saveWorkDraft();
          previewStyleChannelSound(ch);
          notifyUser(`SF2 "${file.name}" asignado a CH ${ch}.`);
          renderTab();
          restoreScrollPositions(snap);
        } catch (err) {
          notifyUser("Error SF2 Canal: " + err.message);
        }
      });
    });

    el.tabContent.querySelectorAll("[data-ch-eq]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const ch = Number(inp.dataset.chEq);
        const param = inp.dataset.eqParam;
        const val = Number(inp.value);
        const cfg = getChannelEqConfig(ch);
        cfg[param] = val;

        if (param === "vol") {
          const lbl = document.getElementById(`lblChEqVol_${ch}`);
          if (lbl) lbl.textContent = `${Math.round(val * 100)}%`;
        } else if (param === "low") {
          const lbl = document.getElementById(`lblChEqLow_${ch}`);
          if (lbl) lbl.textContent = `${val > 0 ? "+" : ""}${val} dB`;
        } else if (param === "mid") {
          const lbl = document.getElementById(`lblChEqMid_${ch}`);
          if (lbl) lbl.textContent = `${val > 0 ? "+" : ""}${val} dB`;
        } else if (param === "high") {
          const lbl = document.getElementById(`lblChEqHigh_${ch}`);
          if (lbl) lbl.textContent = `${val > 0 ? "+" : ""}${val} dB`;
        }

        if (typeof audio.setChannelEq === "function") {
          audio.setChannelEq(ch, cfg);
        }
        saveWorkDraft();
      });
    });

    el.tabContent.querySelectorAll("[data-test-ch]").forEach((btn) => {
      btn.addEventListener("click", () =>
        previewStyleChannelSound(Number(btn.dataset.testCh))
      );
    });

    el.tabContent.querySelectorAll("[data-inst-solo-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        toggleChannelSolo(Number(btn.dataset.instSoloCh));
        renderTab();
        restoreScrollPositions(snap);
      });
    });

    el.tabContent.querySelectorAll("[data-inst-mute-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        toggleChannelMute(Number(btn.dataset.instMuteCh));
        renderTab();
        restoreScrollPositions(snap);
      });
    });

    document.getElementById("selMidiMapChannel")?.addEventListener("change", (e) => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      midiMappingChannel = Number(e.target.value);
      midiMappingSlot = 0;
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnMidiOctDown")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      if (!sty.midiChannelOctaves) sty.midiChannelOctaves = {};
      const next = Math.max(-3, (sty.midiChannelOctaves[midiMappingChannel] ?? 0) - 1);
      sty.midiChannelOctaves[midiMappingChannel] = next;
      if (typeof audio.setMidiChannelOctave === "function") {
        audio.setMidiChannelOctave(midiMappingChannel, next);
      }
      saveWorkDraft();
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnMidiOctUp")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      if (!sty.midiChannelOctaves) sty.midiChannelOctaves = {};
      const next = Math.min(3, (sty.midiChannelOctaves[midiMappingChannel] ?? 0) + 1);
      sty.midiChannelOctaves[midiMappingChannel] = next;
      if (typeof audio.setMidiChannelOctave === "function") {
        audio.setMidiChannelOctave(midiMappingChannel, next);
      }
      saveWorkDraft();
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnMidiZoomOut")?.addEventListener("click", () => {
      midiMappingZoom = Math.max(0.75, Number((midiMappingZoom - 0.15).toFixed(2)));
      applyMidiZoomToDom();
      saveWorkDraft();
    });

    document.getElementById("btnMidiZoomIn")?.addEventListener("click", () => {
      midiMappingZoom = Math.min(1.8, Number((midiMappingZoom + 0.15).toFixed(2)));
      applyMidiZoomToDom();
      saveWorkDraft();
    });

    document.getElementById("btnMidiClearSlot")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const cleared = clearSingleMappedNoteSafe(midiMappingChannel, midiMappingSlot);
      saveWorkDraft();
      notifyUser(`Tecla ${cleared.label} (CH ${midiMappingChannel}) borrada.`);
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnMidiResetCh")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      if (sty.midiChannelNotes) delete sty.midiChannelNotes[midiMappingChannel];
      if (sty.midiChannelOctaves) delete sty.midiChannelOctaves[midiMappingChannel];
      ensureMidiChannelMapSafe(midiMappingChannel);
      if (typeof sty.resetChannelNoteMap === "function") {
        sty.resetChannelNoteMap(midiMappingChannel, audio);
      }
      saveWorkDraft();
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnMidiLearnToggle")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      midiLearnActive = !midiLearnActive;
      renderTab();
      restoreScrollPositions(snap);
    });

    el.tabContent.querySelectorAll("[data-midi-slot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        midiMappingSlot = Number(btn.dataset.midiSlot);
        const items = getMappedNotesSafe(midiMappingChannel);
        const picked = items[midiMappingSlot];
        const previewNote =
          picked?.assigned && typeof picked.mappedNote === "number"
            ? picked.mappedNote
            : picked?.note ?? 36;
        if (midiMappingChannel === 9 || midiMappingChannel === 10) {
          play61KeyDrumNote(previewNote, 0.9, currentStep, midiMappingChannel);
        } else {
          const prog =
            (sty.channelPrograms && sty.channelPrograms[midiMappingChannel]) ??
            state.parts.r1.program;
          playStyleMelodicNote(previewNote, 0.35, 0.85, prog, midiMappingChannel);
        }
        renderTab();
        restoreScrollPositions(snap);
      });
    });

    document.getElementById("inpMidiMappedNote")?.addEventListener("change", (e) => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const raw = String(e.target.value ?? "").trim();
      if (raw === "") {
        clearSingleMappedNoteSafe(midiMappingChannel, midiMappingSlot);
        saveWorkDraft();
        renderTab();
        restoreScrollPositions(snap);
        return;
      }
      const val = Math.max(0, Math.min(127, Number(raw) || 0));
      setMappedNoteSafe(midiMappingChannel, midiMappingSlot, val);
      saveWorkDraft();
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnTestMidiMapped")?.addEventListener("click", () => {
      const items = getMappedNotesSafe(midiMappingChannel);
      const picked = items[midiMappingSlot];
      const testNote =
        picked?.assigned && typeof picked.mappedNote === "number"
          ? picked.mappedNote
          : picked?.note ?? 36;
      if (midiMappingChannel === 9 || midiMappingChannel === 10) {
        play61KeyDrumNote(testNote, 0.95, currentStep, midiMappingChannel);
      } else {
        const prog =
          (sty.channelPrograms && sty.channelPrograms[midiMappingChannel]) ??
          state.parts.r1.program;
        playStyleMelodicNote(testNote, 0.4, 0.9, prog, midiMappingChannel);
      }
    });

    document.getElementById("casmNtr")?.addEventListener("change", (e) => {
      sty.casmConfig = { ...(sty.casmConfig || {}), rootTransposition: e.target.value };
      saveWorkDraft();
    });

    document.getElementById("casmNtt")?.addEventListener("change", (e) => {
      sty.casmConfig = { ...(sty.casmConfig || {}), chordRule: e.target.value };
      saveWorkDraft();
    });

    document.getElementById("btnDownloadBackup")?.addEventListener("click", async () => {
      try {
        await downloadPersonalBackup();
      } catch (err) {
        notifyUser("Error respaldo: " + err.message);
      }
    });

    document.getElementById("inpRestoreBackup")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        await restorePersonalBackupFromFile(file);
        notifyUser("Respaldo completo restaurado.");
      } catch (err) {
        notifyUser("Error al restaurar respaldo: " + err.message);
      }
    });

    document.getElementById("btnCreatorSave")?.addEventListener("click", () => {
      const saved = saveCurrentStyleToFolder(creatorStyleFolder, "Guardado en Creator");
      const b = getActiveBank();
      b.styleId = saved.id;
      saveMemoryBanks();
      if (el.lcdStyleName) el.lcdStyleName.textContent = saved.name;
      syncOtsBankUi();
      notifyUser(`Guardado en "${creatorStyleFolder}": ${saved.name}`);
    });
  }

  function renderSoundsTab() {
    const lib = window.SoundLibrary;
    const folders =
      lib && Array.isArray(lib.folders)
        ? lib.folders
        : [{ id: "gm_xg", label: "GM / XG / XP-10 / N364" }];
    const folderTabs = folders
      .map(
        (f) =>
          `<button type="button" class="hw-btn small ${
            activeSoundFolder === f.id ? "led-green active" : ""
          }" data-snd-folder="${f.id}">${f.label}</button>`
      )
      .join("");

    let items = [];
    if (lib && typeof lib.getSoundsInFolder === "function") {
      items = lib.getSoundsInFolder(activeSoundFolder, soundSearchQuery);
    } else {
      items = Object.entries(getVoiceMap()).map(([p, entry]) => ({
        program: Number(p),
        code: String(Number(p) + 1).padStart(3, "0"),
        name: formatVoiceLabel(p, entry),
        folder: "gm_xg"
      }));
    }

    const cards = items
      .slice(0, 60)
      .map(
        (item) => `
          <div class="sound-row">
            <div class="sound-row-info">
              <div class="sound-row-title">${item.name}</div>
              <div class="sound-row-sub">${item.code || "XG"}</div>
            </div>
            <div class="sound-row-actions">
              <button type="button" class="hw-btn small" data-snd-prog="${
                item.program
              }" data-snd-target="r1">R1</button>
              <button type="button" class="hw-btn small led-blue active" data-snd-prog="${
                item.program
              }" data-snd-target="pad">PAD</button>
            </div>
          </div>
        `
      )
      .join("");

    el.tabContent.innerHTML = `
      <div class="tft-scroll-col">
        <div class="sx-tile">
          <div class="sx-tile-header"><span><span class="led-indicator blue on"></span>SONIDOS ROLAND XP-10 / KORG N364 / XG</span></div>
          <div class="tft-btn-row" style="margin-bottom:6px;flex-wrap:wrap;">${folderTabs}</div>
          <input type="text" id="soundSearchInp" value="${soundSearchQuery}" placeholder="Buscar sonido..." style="margin-bottom:6px;" />
          <div class="sound-list">${cards}</div>
        </div>
      </div>
    `;

    el.tabContent.querySelectorAll("[data-snd-folder]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        activeSoundFolder = btn.dataset.sndFolder;
        renderTab();
        restoreScrollPositions(snap);
      });
    });

    document.getElementById("soundSearchInp")?.addEventListener("input", (e) => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      soundSearchQuery = e.target.value;
      renderTab();
      restoreScrollPositions(snap);
    });

    el.tabContent.querySelectorAll("[data-snd-prog]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        const prog = Number(btn.dataset.sndProg);
        const target = btn.dataset.sndTarget;
        if (target === "r1") {
          state.parts.r1.program = prog;
          if (typeof audio.selectGmXgProgram === "function")
            audio.selectGmXgProgram(prog, "r1");
          syncOtsBankUi();
          renderTab();
          restoreScrollPositions(snap);
        } else {
          const b = getActiveBank();
          const slot = b.pads[targetPadForAssign];
          if (slot) {
            slot.sourceType = "gm";
            slot.sampleUid = "";
            slot.customSoundProgram = prog;
            slot.customSoundName = formatVoiceLabel(prog, getVoiceMap()[prog]);
            saveMemoryBanks();
            syncOtsBankUi();
            setActiveTab("main");
          }
        }
      });
    });
  }

  function renderFilesTab() {
    el.tabContent.innerHTML = `
      <div class="tft-scroll-col">
        <div class="sx-tile">
          <div class="sx-tile-header"><span><span class="led-indicator amber on"></span>ARCHIVOS / EXPORTAR STY</span></div>
          <div class="tft-btn-row">
            <label class="file-chip">Importar .STY<input type="file" id="filesStyInput" accept=".sty,.prs,.bcs,.mid,.midi" /></label>
            <button type="button" id="btnExportSty" class="hw-btn small led-amber active">Exportar .STY</button>
          </div>
          <div class="tft-btn-row" style="margin-top:8px;">
            <button type="button" id="btnFilesBackupDown" class="hw-btn small led-green active">Respaldo Completo</button>
            <label class="file-chip">Cargar Respaldo<input type="file" id="filesBackupUp" accept=".json,application/json" /></label>
          </div>
        </div>
      </div>
    `;

    document.getElementById("filesStyInput")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      try {
        await handleImportedStyFile(file, { folder: "Archivos .STY" });
        renderTab();
        restoreScrollPositions(snap);
      } catch (err) {
        notifyUser("Error .STY: " + err.message);
      }
    });

    document.getElementById("btnExportSty")?.addEventListener("click", () => {
      const bytes =
        typeof sty.exportStyBinary === "function"
          ? sty.exportStyBinary()
          : new Uint8Array([0x4d, 0x54, 0x68, 0x64]);
      const blob = new Blob([bytes], { type: "application/octet-stream" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${(sty.styleName || "style")
        .toLowerCase()
        .replace(/[^a-z0-9]+/gi, "_")}.sty`;
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById("btnFilesBackupDown")?.addEventListener("click", async () => {
      try {
        await downloadPersonalBackup();
      } catch (err) {
        notifyUser("Error respaldo: " + err.message);
      }
    });

    document.getElementById("filesBackupUp")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        await restorePersonalBackupFromFile(file);
        notifyUser("Respaldo restaurado.");
      } catch (err) {
        notifyUser("Error respaldo: " + err.message);
      }
    });
  }

  function renderTab() {
    el.tabContent = document.getElementById("tabContent") || el.tabContent;
    if (!el.tabContent) return;
    syncCreatorFullScreenLayout();
    removeMultiPadDomSections();
    if (activeTab === "main") renderMainTab();
    else if (activeTab === "library") renderLibraryTab();
    else if (activeTab === "mixer") renderMixerTab();
    else if (activeTab === "creator") renderCreatorTab();
    else if (activeTab === "sounds") renderSoundsTab();
    else if (activeTab === "files") renderFilesTab();
  }

  function highlightCreatorStep(stepIndex, isTriplet = false, barIdx = 0, subIdx = -1) {
    if (activeTab !== "creator" || creatorSubTab !== "grid") return;
    const grid = document.getElementById("creatorSeqGridScroll");
    if (!grid) return;

    grid
      .querySelectorAll(".seq-cell.step-playhead")
      .forEach((cell) => cell.classList.remove("step-playhead"));
    if (stepIndex < 0) return;

    if (isTriplet && subIdx >= 0) {
      grid
        .querySelectorAll(
          `.seq-cell[data-trip-bar="${barIdx}"][data-trip-sub="${subIdx}"]`
        )
        .forEach((cell) => cell.classList.add("step-playhead"));
      return;
    }

    grid
      .querySelectorAll(`.seq-cell[data-step="${stepIndex}"]`)
      .forEach((cell) => cell.classList.add("step-playhead"));
  }

  function setActiveTab(tabName) {
    const snap = captureScrollPositions(lastArmedScrollSnap);
    activeTab = tabName;
    if (tabName === "creator") {
      if (typeof sty.enterCreatorFullScreen === "function") sty.enterCreatorFullScreen();
    } else if (typeof sty.exitCreatorToNormal === "function") {
      sty.exitCreatorToNormal();
    }
    syncCreatorFullScreenLayout();
    document
      .querySelectorAll(".tft-tab")
      .forEach((b) => b.classList.toggle("active", b.dataset.tab === tabName));
    buildFsb61Keyboard();
    renderTab();
    restoreScrollPositions(snap);
  }

  function buildFsb61Keyboard() {
    if (!el.keyboard) return;
    el.keyboard.innerHTML = "";
    const noteNames = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
    const drumNames =
      typeof audio.getDrumMapNames === "function" ? audio.getDrumMapNames() : {};
    const drumMode = isDrumKeyboardActive();

    for (let midi = 36; midi <= 96; midi++) {
      const pitchClass = midi % 12;
      const isBlack = [1, 3, 6, 8, 10].includes(pitchClass);
      const octave = Math.floor(midi / 12) - 1;
      const key = document.createElement("div");
      key.className = isBlack ? "key-black" : "key-white";
      key.dataset.midi = String(midi);

      const lbl = document.createElement("span");
      lbl.className = "key-label";
      if (drumMode) {
        const dWav = getDrumPieceWavEntry(midi);
        const shortName = dWav
          ? dWav.name.replace(/\.wav$/i, "")
          : drumNames[midi] || `D${midi}`;
        lbl.textContent = shortName;
        key.title = `${shortName} (${midi})`;
      } else {
        lbl.textContent = pitchClass === 0 ? `C${octave}` : noteNames[pitchClass];
        key.title = `${noteNames[pitchClass]}${octave}`;
      }
      key.appendChild(lbl);

      const press = (e) => {
        if (e.cancelable) e.preventDefault();
        unlockAudioContextSync();
        key.classList.add("active");
        playLeadOrLeftNote(midi, 0.9, null, `ui:${midi}`);
        if (drumMode) {
          selectedSpdDrumNote = midi;
        }
        recordNoteIntoCreator(midi);
      };

      const release = () => {
        key.classList.remove("active");
        releaseLeadOrLeftNote(midi, null, `ui:${midi}`);
      };

      key.addEventListener("pointerdown", press);
      key.addEventListener("pointerup", release);
      key.addEventListener("pointerleave", release);
      key.addEventListener("pointercancel", release);
      el.keyboard.appendChild(key);
    }
  }

  function handleIncomingMidiMessage(event) {
    const [status, data1, data2] = event.data || [];
    if (status === undefined) return;
    const cmd = status & 0xf0;
    const ch = (status & 0x0f) + 1;

    if (cmd === 0x90 && data2 > 0) {
      if (midiLearnActive && activeTab === "creator" && creatorSubTab === "midi") {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        midiMappingChannel = ch;
        setMappedNoteSafe(ch, midiMappingSlot, data1);
        midiLearnActive = false;
        saveWorkDraft();
        renderTab();
        restoreScrollPositions(snap);
        return;
      }

      if (ch === 1 && data1 >= 36 && data1 <= 48) {
        const padIdx = (data1 - 36) % 4;
        triggerMemoryPad(padIdx);
        return;
      }

      const resolvedNote = resolveIncomingMidiNote(ch, data1);
      if (ch === 9 || ch === 10) {
        selectedSpdDrumNote = resolvedNote;
      }
      recordNoteIntoCreator(resolvedNote);

      const keyEl = el.keyboard?.querySelector(`[data-midi="${resolvedNote}"]`);
      keyEl?.classList.add("active");
      playLeadOrLeftNote(data1, data2 / 127, ch, `midi:${ch}:${data1}`);
    } else if (cmd === 0x80 || (cmd === 0x90 && data2 === 0)) {
      const resolvedNote = resolveIncomingMidiNote(ch, data1);
      const keyEl = el.keyboard?.querySelector(`[data-midi="${resolvedNote}"]`);
      keyEl?.classList.remove("active");
      releaseLeadOrLeftNote(data1, ch, `midi:${ch}:${data1}`);
    }
  }

  function initWebMidi() {
    if (!navigator.midi) return;
    navigator.midi
      .requestMIDIAccess({ sysex: false })
      .then((access) => {
        const bindInputs = () => {
          let count = 0;
          access.inputs.forEach((input) => {
            count++;
            input.onmidimessage = handleIncomingMidiMessage;
          });
          if (el.midiStatus) {
            el.midiStatus.textContent =
              count > 0 ? `MIDI: ${count} CONECTADO` : "MIDI: DESCONECTADO";
            el.midiStatus.classList.toggle("connected", count > 0);
          }
        };
        bindInputs();
        access.onstatechange = bindInputs;
      })
      .catch(() => {});
  }

  function bindHardwareControls() {
    el.btnStartStop?.addEventListener("click", () => {
      if (isPlaying) stopPlayback();
      else startPlayback();
    });

    el.btnTapTempo?.addEventListener("click", () => {
      unlockAudioContextSync();
      const now = performance.now();
      tapTimes = tapTimes.filter((t) => now - t < 2500);
      tapTimes.push(now);
      if (tapTimes.length >= 2) {
        const intervals = [];
        for (let i = 1; i < tapTimes.length; i++)
          intervals.push(tapTimes[i] - tapTimes[i - 1]);
        const avgMs = intervals.reduce((a, b) => a + b, 0) / intervals.length;
        setGlobalTempoBpm(60000 / avgMs);
      }
    });

    el.inputTempo?.addEventListener("change", () => {
      setGlobalTempoBpm(Number(el.inputTempo.value) || 100);
    });

    document.querySelectorAll(".style-sec").forEach((btn) => {
      btn.addEventListener("click", () => setSection(btn.dataset.section));
    });

    document.querySelectorAll(".ots-btn, [data-ots]").forEach((btn) => {
      btn.addEventListener("click", () => applyOts(Number(btn.dataset.ots)));
    });

    document
      .getElementById("btnBankPrev")
      ?.addEventListener("click", () => stepMemoryBank(-1));
    document
      .getElementById("btnBankNext")
      ?.addEventListener("click", () => stepMemoryBank(1));

    document.querySelectorAll(".tft-tab").forEach((btn) => {
      btn.addEventListener("click", () => setActiveTab(btn.dataset.tab));
    });

    document.getElementById("btnTransposeDown")?.addEventListener("click", () => {
      state.transpose = Math.max(-12, state.transpose - 1);
      if (el.transposeVal) el.transposeVal.textContent = String(state.transpose);
    });

    document.getElementById("btnTransposeUp")?.addEventListener("click", () => {
      state.transpose = Math.min(12, state.transpose + 1);
      if (el.transposeVal) el.transposeVal.textContent = String(state.transpose);
    });

    el.masterVolume?.addEventListener("input", () => {
      if (typeof audio.setMasterVolume === "function") {
        audio.setMasterVolume(Number(el.masterVolume.value));
      }
    });
  }

  removeMultiPadDomSections();
  syncActiveDrumKitFromEngine();
  buildFsb61Keyboard();
  bindHardwareControls();
  syncOtsBankUi();
  setChord("C");
  setSection("MAIN A", true);
  renderTab();
  initWebMidi();
})();
