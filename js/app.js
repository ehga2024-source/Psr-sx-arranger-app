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
        max-height: 58dvh;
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
  let copiedBarData = null;
  const creatorUndoStack = [];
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

  let barTripletMap = {};
  let sectionExtraBarsMap = {};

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

  function setChannelEqConfig(ch, patch = {}) {
    const channel = Number(ch);
    const cur = getChannelEqConfig(channel);
    const next = {
      low: Math.max(-12, Math.min(12, Number(patch.low ?? cur.low) || 0)),
      mid: Math.max(-12, Math.min(12, Number(patch.mid ?? cur.mid) || 0)),
      high: Math.max(-12, Math.min(12, Number(patch.high ?? cur.high) || 0)),
      vol: Math.max(0, Math.min(1.5, Number(patch.vol ?? cur.vol) ?? 1.0))
    };
    sty.channelEditSettings[channel] = next;
    return next;
  }

  function getEffectiveSectionBars(sec = sty.currentSection) {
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

    creatorBarView = newTotalBars - 1;
    saveWorkDraft();
    notifyUser(`Compás C${newTotalBars} agregado a ${sec}.`);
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
    } else {
      arr.push({ triplet: Number(subIdx), note: numericNote });
    }

    const isNowActive = !wasActive;
    if (cellEl) {
      cellEl.classList.toggle("has-note", isNowActive);
    }

    if (isNowActive) {
      if (ch === 9 || ch === 10) {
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
      const drumCfg =
        typeof audio.getDrumWavParams === "function"
          ? audio.getDrumWavParams(selectedSpdDrumNote)
          : {};
      sampleUid = "";
      sourceType = "wav";
      customProg = null;
      customName = `[EDIT DRUM ${selectedSpdDrumNote}] ${
        audio.drumWavNames?.[selectedSpdDrumNote] || "WAV"
      }`;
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

    const assigned = typeof audio.getChannelSample === "function" ? audio.getChannelSample(ch) : null;
    const options =
      typeof audio.getChannelSoundOptions === "function"
        ? audio.getChannelSoundOptions(ch, gmList)
        : gmList.map((g) => ({
            value: `gm:${g.program}`,
            label: g.label,
            kind: "gm",
            program: g.program
          }));

    const extraSf2FromLib = (Array.isArray(audio.sampleLibrary) ? audio.sampleLibrary : [])
      .filter((s) => s.kind === "sf2_preset" || s.uid?.startsWith("sf2:"))
      .map((s) => {
        const cleanUid = s.uid.startsWith("sf2:") ? s.uid.slice(4) : s.uid;
        return { value: `sf2:${cleanUid}`, label: `[SF2] ${s.name}` };
      });

    const extraWavFromEngine = (Array.isArray(audio.channelWavSamples) ? audio.channelWavSamples : [])
      .map((w) => ({ value: `wav:${w.id}`, label: `[WAV] ${w.name || w.id}` }));

    const existingVals = new Set(options.map((o) => o.value));
    [...extraWavFromEngine, ...extraSf2FromLib].forEach((ex) => {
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
    const chEq = getChannelEqConfig(channel);
    const isDownbeat = stepIndex % 4 === 0;
    const isBackbeat = stepIndex % 8 === 4;
    const dynamicVel = Math.min(
      1.0,
      velocity * (isDownbeat ? 1.0 : isBackbeat ? 0.95 : 0.85) * (chEq.vol ?? 1.0)
    );
    const midiVel = Math.max(1, Math.min(127, Math.round(dynamicVel * 127)));

    if (
      typeof audio.playAssignedDrumWav === "function" &&
      audio.playAssignedDrumWav(note, midiVel, channel)
    ) {
      return;
    }
    if (typeof audio.playDrum === "function") {
      audio.playDrum(note, midiVel, channel);
    }
  }

  function play61KeyDrumNote(keyNote, velocity = 0.88, stepIndex = 0, channel = 10) {
    unlockAudioContextSync();
    const chEq = getChannelEqConfig(channel);
    const midiVel = Math.max(
      1,
      Math.min(127, Math.round(velocity * (chEq.vol ?? 1.0) * 127))
    );
    if (typeof audio.play61KeyDrum === "function") {
      return audio.play61KeyDrum(keyNote, midiVel, channel);
    }
    playProDrumNote(keyNote, velocity, stepIndex, channel);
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

    if (audio.channelSampleMap?.[ch] && typeof audio.playChannelSample === "function") {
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

    if (typeof sty.toggleStepNote === "function") {
      sty.toggleStepNote(sec, ch, step, numericNote);
    }

    const currentArr = ensurePatternCellArray(sec, ch, step);
    if (wasPresent && currentArr.includes(numericNote)) {
      const idx = currentArr.indexOf(numericNote);
      if (idx >= 0) currentArr.splice(idx, 1);
    } else if (
      !wasPresent &&
      !currentArr.includes(numericNote) &&
      typeof sty.toggleStepNote !== "function"
    ) {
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
    const spdCfg =
      typeof sty.getSpd20NoteConfig === "function"
        ? sty.getSpd20NoteConfig(selectedSpdDrumNote)
        : null;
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
      typeof audio.getChannelSample === "function" ? audio.getChannelSample(creatorChannel) : null;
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
        const activeChSample =
          typeof audio.getChannelSample === "function"
            ? audio.getChannelSample(creatorChannel)
            : null;
        const wavEntry =
          activeChSample?.type === "wav"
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

    const activeOtsPad = bank.pads[state.activeOts];
    const activeOtsLabel = activeOtsPad
      ? `OTS ${state.activeOts + 1} ← ${activeOtsPad.label}: ${getSampleNameByUid(
          activeOtsPad.sampleUid,
          activeOtsPad
        )}`
      : state.otsPresets[state.activeOts].label;

    const otsSelectorOptions = [0, 1, 2, 3]
      .map(
        (i) =>
          `<option value="${i}" ${i === state.activeOts ? "selected" : ""}>OTS ${i + 1}</option>`
      )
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
                <button type="button" id="btnTogglePadAssignMode" class="hw-btn small ${
                  padAssignMode ? "led-blue active" : ""
                }">PAD EDIT</button>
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
                  ? `<select id="selSf2R1" class="tft-select-sm">${buildSf2PresetOptions(
                      audio.sf2Enabled ? audio.sf2Assignments?.r1 ?? -1 : -1
                    )}</select>`
                  : `<select id="selVoiceR1" class="tft-select-sm">${buildVoiceOptions(
                      state.parts.r1.program
                    )}</select>`
              }
            </div>
            <div class="sx-tile-sub tft-ellipsis">Style Bank: <strong>${getStyleNameById(
              bank.styleId
            )}</strong></div>
          </div>

          <div class="sx-tile">
            <div class="sx-tile-header"><span>AUDIO SONG</span><span>WAV / MP3</span></div>
            <div class="sx-tile-title tft-ellipsis">${
              audio.songBuffer ? audio.songBuffer.name : "Sin canción cargada"
            }</div>
            <div class="tft-btn-row">
              <button type="button" id="btnPlaySong" class="hw-btn small">▶ PLAY</button>
              <button type="button" id="btnLoopSong" class="hw-btn small">🔁 LOOP</button>
              <button type="button" id="btnStopSong" class="hw-btn small">⏹ STOP</button>
            </div>
          </div>
        </div>
      </div>
    `;

    removeMultiPadDomSections();
    bindKorgAndPadControlsEvents(() => renderTab());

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
      : [
          { id: "roland_xp10", label: "XP-10 / N364" },
          { id: "gm_xg", label: "GM / XG" }
        ];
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
          `<option value="${idx}" ${
            idx === state.activeMemoryBank ? "selected" : ""
          }>${b.id}: ${b.name}</option>`
      )
      .join("");

    const padPills = bank.pads
      .map(
        (p, idx) =>
          `<button type="button" class="hw-btn small ${
            idx === targetPadForAssign ? "led-blue active" : ""
          }" data-snd-pad-slot="${idx}"><span class="led-indicator blue ${
            idx === targetPadForAssign ? "on" : ""
          }"></span>${p.label}</button>`
      )
      .join("");

    el.tabContent.innerHTML = `
      <div class="tft-fixed-col">
        <div class="sx-tile-header">
          <span class="tft-ellipsis">PAD &amp; VOICE — ${bank.id}</span>
          <div class="tft-inline-group">
            <button type="button" id="btnSoundsAssignToOts" class="hw-btn small led-green active">→ OTS ${
              state.activeOts + 1
            }</button>
            <select id="sndBankSelect" class="tft-select-sm">${bankSelectOptions}</select>
            <button type="button" id="btnSaveSoundsBank" class="hw-btn small led-amber active">💾</button>
          </div>
        </div>

        <div class="tft-pad-bar">
          <div class="tft-btn-row">${padPills}</div>
          <div class="tft-pad-current tft-ellipsis">${
            activePad.label
          }: ${getSampleNameByUid(activePad.sampleUid, activePad)}</div>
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
                      <button type="button" class="hw-btn small" data-preview-prog="${
                        snd.program
                      }" data-preview-note="${snd.previewNote}" data-preview-drum="${
                    snd.isDrum ? 1 : 0
                  }">▶</button>
                      <button type="button" class="hw-btn small led-amber active" data-use-r1="${
                        snd.program
                      }">R1</button>
                      <button type="button" class="hw-btn small" data-use-left="${
                        snd.program
                      }">L</button>
                      <button type="button" class="hw-btn small led-blue active" data-assign-pad="${
                        snd.program
                      }" data-assign-name="${snd.name}" data-assign-note="${
                    snd.previewNote
                  }" data-assign-drum="${snd.isDrum ? 1 : 0}">→${activePad.label}</button>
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
        <div class="console-channel-strip ${isSolo ? "is-solo" : ""} ${
          isMuted ? "is-muted" : ""
        }">
          <span class="console-ch-title"><span class="led-indicator ${ledColor} ${
          ledOn ? "on" : ""
        }"></span>${labels[ch]}</span>
          <div class="console-fader-well">
            <input type="range" class="vertical-fader" min="0" max="127" value="${
              state.channelVolumes[ch]
            }" data-mix-ch="${ch}" aria-label="${labels[ch]} volumen" />
          </div>
          <span class="console-fader-val" id="mixVal_${ch}">${state.channelVolumes[ch]}</span>
          <div class="console-sm-switches">
            <button type="button" class="hw-btn small ${
              isSolo ? "led-amber active" : ""
            }" data-mix-solo="${ch}" title="Solo CH ${ch}">SOLO</button>
            <button type="button" class="hw-btn small ${
              isMuted ? "led-red active" : ""
            }" data-mix-mute="${ch}" title="Mute CH ${ch}">MUTE</button>
          </div>
        </div>`;
      })
      .join("");

    const bassCfg =
      typeof audio.getBassEditConfig === "function"
        ? audio.getBassEditConfig()
        : audio.bassEditConfig;
    const guitarCfg =
      typeof audio.getGuitarEditConfig === "function"
        ? audio.getGuitarEditConfig()
        : audio.guitarEditConfig;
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
            <button type="button" id="btnEngineAssignOts" class="hw-btn small led-green active">→ OTS ${
              state.activeOts + 1
            }</button>
            <button type="button" id="btnMuteEngine" class="hw-btn small ${
              audio.isMuted ? "led-red active" : ""
            }">${audio.isMuted ? "UNMUTE" : "MUTE ALL"}</button>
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
              <input type="range" min="0" max="1.5" step="0.02" value="${
                audio.drumVolume ?? 0.92
              }" id="engBusDrums" />
            </label>
            <label class="spd-control-item">
              <span>ACCOMP BUS <strong>${engineVols.acc}%</strong></span>
              <input type="range" min="0" max="1.5" step="0.02" value="${
                audio.accompanimentVolume ?? 0.78
              }" id="engBusAcc" />
            </label>
            <label class="spd-control-item">
              <span>LEAD BUS <strong>${engineVols.lead}%</strong></span>
              <input type="range" min="0" max="1.5" step="0.02" value="${
                audio.leadVolume ?? 0.88
              }" id="engBusLead" />
            </label>
            <label class="spd-control-item">
              <span>REVERB / DELAY <strong>${engineVols.rev}% / ${engineVols.del}%</strong></span>
              <div class="tft-inline-group">
                <input type="range" min="0" max="1" step="0.02" value="${
                  audio.reverbAmount ?? 0.22
                }" id="engFxRev" style="flex:1;" />
                <input type="range" min="0" max="1" step="0.02" value="${
                  audio.delayAmount ?? 0.14
                }" id="engFxDel" style="flex:1;" />
              </div>
            </label>
          </div>
        </div>

        <div class="sx-tile" style="margin-bottom:6px;">
          <div class="sx-tile-header"><span>BASS &amp; GUITAR ENGINE (FUERA DE CREATOR)</span><span>OCT / COMP / FX</span></div>
          <div class="spd-controls-grid">
            <label class="spd-control-item">
              <span>BASS VOL / COMP <strong>${Math.round(
                (bassCfg.volume ?? 1) * 100
              )}% / ${Math.round((bassCfg.compAmount ?? 0.45) * 100)}%</strong></span>
              <div class="tft-inline-group">
                <input type="range" min="0" max="1.5" step="0.02" value="${
                  bassCfg.volume ?? 1
                }" id="engBassVol" style="flex:1;" />
                <input type="range" min="0" max="1" step="0.02" value="${
                  bassCfg.compAmount ?? 0.45
                }" id="engBassComp" style="flex:1;" />
              </div>
            </label>
            <label class="spd-control-item">
              <span>GUITAR DRIVE / CHORUS <strong>${Math.round(
                (guitarCfg.driveAmount ?? 0.12) * 100
              )}% / ${Math.round((guitarCfg.chorusMix ?? 0.25) * 100)}%</strong></span>
              <div class="tft-inline-group">
                <input type="range" min="0" max="1" step="0.02" value="${
                  guitarCfg.driveAmount ?? 0.12
                }" id="engGtrDrive" style="flex:1;" />
                <input type="range" min="0" max="1" step="0.02" value="${
                  guitarCfg.chorusMix ?? 0.25
                }" id="engGtrChorus" style="flex:1;" />
              </div>
            </label>
          </div>
        </div>

        <div class="sx-tile">
          <div class="sx-tile-header"><span>MASTER EQ (dB)</span><span>LOW / MID / HIGH</span></div>
          <div class="eq-grid">
            <label>LOW <strong>${state.eq.low}</strong><input type="range" min="-12" max="12" value="${
              state.eq.low
            }" id="eqLow" /></label>
            <label>MID <strong>${state.eq.mid}</strong><input type="range" min="-12" max="12" value="${
              state.eq.mid
            }" id="eqMid" /></label>
            <label>HIGH <strong>${state.eq.high}</strong><input type="range" min="-12" max="12" value="${
              state.eq.high
            }" id="eqHigh" /></label>
          </div>
        </div>
      </div>
    `;

    document.getElementById("btnEngineAssignOts")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      assignEditedSampleToOts(state.activeOts, targetPadForAssign);
      buildFsb61Keyboard();
      renderTab();
      restoreScrollPositions(snap);
    });

    document.querySelectorAll("[data-mix-ch]").forEach((slider) => {
      slider.addEventListener("input", (e) => {
        const ch = Number(e.target.dataset.mixCh);
        const val = Number(e.target.value);
        state.channelVolumes[ch] = val;
        const lbl = document.getElementById(`mixVal_${ch}`);
        if (lbl) lbl.textContent = String(val);
        if (typeof audio.setChannelVolume === "function") audio.setChannelVolume(ch, val);
        saveWorkDraft();
        syncOtsBankUi();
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

    document.querySelectorAll("[data-mix-mute]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        toggleChannelMute(Number(btn.dataset.mixMute));
        renderTab();
        restoreScrollPositions(snap);
      });
    });

    const syncEngineBusesAndFx = () => {
      const d = Number(document.getElementById("engBusDrums")?.value ?? 0.92);
      const a = Number(document.getElementById("engBusAcc")?.value ?? 0.78);
      const l = Number(document.getElementById("engBusLead")?.value ?? 0.88);
      const r = Number(document.getElementById("engFxRev")?.value ?? 0.22);
      const dl = Number(document.getElementById("engFxDel")?.value ?? 0.14);
      if (typeof audio.setBusVolumes === "function") {
        audio.setBusVolumes({ drums: d, accompaniment: a, lead: l });
      }
      if (typeof audio.setEffectsMix === "function") {
        audio.setEffectsMix({ reverb: r, delay: dl });
      }
      saveWorkDraft();
      syncOtsBankUi();
    };

    ["engBusDrums", "engBusAcc", "engBusLead", "engFxRev", "engFxDel"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", () => {
        syncEngineBusesAndFx();
      });
      document.getElementById(id)?.addEventListener("change", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        syncEngineBusesAndFx();
        renderTab();
        restoreScrollPositions(snap);
      });
    });

    const syncBassGuitarEng = () => {
      const bVol = Number(document.getElementById("engBassVol")?.value ?? 1);
      const bComp = Number(document.getElementById("engBassComp")?.value ?? 0.45);
      const gDrv = Number(document.getElementById("engGtrDrive")?.value ?? 0.12);
      const gChr = Number(document.getElementById("engGtrChorus")?.value ?? 0.25);
      if (typeof audio.setBassEditConfig === "function") {
        audio.setBassEditConfig({ volume: bVol, compAmount: bComp });
      }
      if (typeof audio.setGuitarEditConfig === "function") {
        audio.setGuitarEditConfig({ driveAmount: gDrv, chorusMix: gChr });
      }
      saveWorkDraft();
    };

    ["engBassVol", "engBassComp", "engGtrDrive", "engGtrChorus"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", syncBassGuitarEng);
      document.getElementById(id)?.addEventListener("change", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        syncBassGuitarEng();
        renderTab();
        restoreScrollPositions(snap);
      });
    });

    document.getElementById("btnMuteEngine")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      if (typeof audio.setMuted === "function") audio.setMuted(!audio.isMuted);
      renderTab();
      restoreScrollPositions(snap);
    });

    const syncEq = () => {
      const low = Number(document.getElementById("eqLow")?.value || 0);
      const mid = Number(document.getElementById("eqMid")?.value || 0);
      const high = Number(document.getElementById("eqHigh")?.value || 0);
      state.eq = { low, mid, high };
      if (typeof audio.setEq === "function") audio.setEq(low, mid, high);
    };
    ["eqLow", "eqMid", "eqHigh"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", () => {
        syncEq();
        const lbl = document.getElementById(id)?.previousElementSibling;
        if (lbl) lbl.textContent = document.getElementById(id).value;
      });
    });

    document.getElementById("btnResetMixEq")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      state.eq = { low: 0, mid: 0, high: 0 };
      [9, 10, 11, 12, 13, 14, 15, 16].forEach((ch) => {
        state.channelVolumes[ch] = 100;
        state.channelMuted[ch] = false;
        state.channelSolo[ch] = false;
        if (typeof audio.setChannelVolume === "function") audio.setChannelVolume(ch, 100);
      });
      if (typeof audio.setEq === "function") audio.setEq(0, 0, 0);
      saveWorkDraft();
      syncOtsBankUi();
      renderTab();
      restoreScrollPositions(snap);
    });
  }

  function renderFilesTab() {
    syncOtsBankUi();
    const folders = getStyleFolders();
    const styles = getFilteredStyles();
    const bank = getActiveBank();
    const sampleLib = Array.isArray(audio.sampleLibrary) ? audio.sampleLibrary : [];
    const sf2Items = sampleLib.filter((s) => s.kind === "sf2_preset");
    const wavItems = sampleLib.filter((s) => s.kind === "wav_sample");

    const customIds = new Set(createdStyles.map((c) => c.id));
    const folderButtons = folders
      .map(
        (f) =>
          `<button type="button" class="hw-btn small ${
            libraryFilter === f ? "led-blue active" : ""
          }" data-sty-folder="${f}">${f === "ALL" ? "ALL" : f}</button>`
      )
      .join("");

    el.tabContent.innerHTML = `
      <div class="tft-scroll-col">
        <div class="sx-tile-header">
          <span class="tft-ellipsis">FILES &amp; STYLES — ${bank.id}: ${bank.name}</span>
          <div class="tft-inline-group">
            <button type="button" id="btnDownloadBackup" class="hw-btn small led-amber active">⬇ RESPALDO</button>
            <label class="file-chip">⬆ RESTAURAR<input type="file" id="restoreBackupFile" accept=".json,application/json" /></label>
            <label class="file-chip">📁 .STY<input type="file" id="filesTabSty" accept="*/*" /></label>
            <label class="file-chip">SF2<input type="file" id="filesTabSf2" accept=".sf2" /></label>
            <label class="file-chip">WAV<input type="file" id="filesTabWav" accept=".wav,audio/wav,audio/x-wav,audio/*" /></label>
            <label class="file-chip">SONG<input type="file" id="filesTabSong" accept=".wav,.mp3,audio/*" /></label>
          </div>
        </div>

        <div class="tft-btn-row" style="margin-bottom:6px;flex-wrap:wrap;">
          ${folderButtons}
        </div>

        <div class="library-list">
          ${styles
            .map((st) => {
              const isCustom = customIds.has(st.id) || Boolean(audio.styleDocuments?.[st.id]);
              return `
              <div class="library-item">
                <div>
                  <strong>${st.name}</strong>
                  <small>${st.bpm} BPM • ${st.folder || st.category || "Style"}</small>
                </div>
                <div class="tft-inline-group">
                  <button type="button" class="hw-btn small led-green active" data-lib-load="${
                    st.id
                  }">CARGAR</button>
                  <button type="button" class="hw-btn small" data-lib-to-bank="${
                    st.id
                  }">→${bank.id}</button>
                  ${
                    isCustom
                      ? `<button type="button" class="hw-btn small led-red" data-lib-delete="${st.id}" title="Eliminar style">🗑</button>`
                      : ""
                  }
                </div>
              </div>`;
            })
            .join("")}
        </div>

        <div class="sx-tile" style="margin-top:8px;">
          <div class="sx-tile-header"><span>SF2 &amp; WAV SAMPLES</span><span>${
            sf2Items.length
          } SF2 • ${wavItems.length} WAV</span></div>
          <div class="tft-btn-row">
            <select id="filesSamplePicker" class="tft-select" style="flex:1;">
              <option value="">Selecciona SF2 o WAV...</option>
              ${sampleLib
                .map((s) => `<option value="${s.uid}">${s.name}</option>`)
                .join("")}
            </select>
            <button type="button" id="btnPreviewSampleLib" class="hw-btn small">▶</button>
            <button type="button" id="btnAssignSampleToPad" class="hw-btn small led-blue active">→${
              bank.pads[targetPadForAssign]?.label || "PAD 1"
            }</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById("btnDownloadBackup")?.addEventListener("click", async () => {
      await downloadPersonalBackup();
    });

    document.getElementById("restoreBackupFile")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file) return;
      try {
        await restorePersonalBackupFromFile(file);
        notifyUser("Respaldo completo restaurado.");
      } catch (err) {
        notifyUser("Error al restaurar: " + err.message);
      }
    });

    document.querySelectorAll("[data-sty-folder]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        libraryFilter = btn.dataset.styFolder;
        renderTab();
        restoreScrollPositions(snap);
      });
    });

    document.getElementById("filesTabSty")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file) return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      await handleImportedStyFile(file);
      notifyUser(`Style cargado: ${sty.styleName}`);
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("filesTabSf2")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file || typeof audio.loadSf2File !== "function") return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      try {
        const bSf2 = await audio.loadSf2File(file);
        assignSf2PresetToOtsAndSave(
          state.activeOts,
          bSf2.id,
          0,
          bSf2.presets?.[0]?.name || ""
        );
        buildFsb61Keyboard();
        notifyUser(`SF2 cargado: ${bSf2.name}`);
        renderTab();
        restoreScrollPositions(snap);
      } catch (err) {
        notifyUser(err.message);
      }
    });

    document.getElementById("filesTabWav")?.addEventListener("change", async (e) => {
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

    document.getElementById("filesTabSong")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file || typeof audio.loadAudioFile !== "function") return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      try {
        await audio.loadAudioFile(file, "song", 0);
        notifyUser(`Canción cargada: ${file.name}`);
        renderTab();
        restoreScrollPositions(snap);
      } catch (err) {
        notifyUser("No se pudo cargar la canción: " + err.message);
      }
    });

    document.querySelectorAll("[data-lib-load]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLibraryStyle(btn.dataset.libLoad);
      });
    });

    document.querySelectorAll("[data-lib-to-bank]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        const stId = btn.dataset.libToBank;
        const b = getActiveBank();
        b.styleId = stId;
        saveMemoryBanks();
        applyLibraryStyle(stId, b.section || "MAIN A");
        renderTab();
        restoreScrollPositions(snap);
      });
    });

    document.querySelectorAll("[data-lib-delete]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        const stId = btn.dataset.libDelete;
        const targetStyle = getAllAvailableStyles().find((s) => s.id === stId);
        const label = targetStyle ? targetStyle.name : stId;
        if (!confirm(`¿Eliminar el style "${label}"?`)) return;
        if (deleteCreatedStyle(stId)) {
          notifyUser(`Style "${label}" eliminado.`);
          renderTab();
          restoreScrollPositions(snap);
        }
      });
    });

    document.getElementById("btnPreviewSampleLib")?.addEventListener("click", () => {
      const uid = document.getElementById("filesSamplePicker")?.value;
      if (uid && typeof audio.playSampleLibraryItem === "function") {
        unlockAudioContextSync();
        audio.playSampleLibraryItem(uid, 60, 0.5, 0.95);
      }
    });

    document.getElementById("btnAssignSampleToPad")?.addEventListener("click", () => {
      const uid = document.getElementById("filesSamplePicker")?.value;
      if (!uid) return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const item = sampleLib.find((s) => s.uid === uid);
      const b = getActiveBank();
      if (b.pads[targetPadForAssign]) {
        b.pads[targetPadForAssign].sourceType = uid.startsWith("sf2:") ? "sf2" : "wav";
        b.pads[targetPadForAssign].sampleUid = uid;
        b.pads[targetPadForAssign].customSoundProgram = null;
        b.pads[targetPadForAssign].customSoundName = item ? item.name : "Sample";
        b.pads[targetPadForAssign].customSoundNote = 60;
        b.pads[targetPadForAssign].customIsDrum = false;
        saveMemoryBanks();
        saveWorkDraft();
        syncOtsBankUi();
        renderTab();
        restoreScrollPositions(snap);
      }
    });
  }

  function renderMidiTab() {
    const ch = midiMappingChannel;
    const mappedList = getMappedNotesSafe(ch);
    const activeSlotObj = mappedList[midiMappingSlot] || mappedList[0];
    const chOct = sty.midiChannelOctaves?.[ch] || 0;
    const globalOct = sty.midiOctaveShift || 0;
    const activeAssignedNote =
      activeSlotObj?.assigned && typeof activeSlotObj.mappedNote === "number"
        ? activeSlotObj.mappedNote
        : null;

    const channelButtons = Array.from({ length: 16 }, (_, idx) => idx + 1)
      .map(
        (c) =>
          `<button type="button" class="hw-btn small ${
            c === ch ? "led-blue active" : ""
          }" data-midi-ch-btn="${c}">CH ${c}</button>`
      )
      .join("");

    const c2c3Pads = mappedList
      .map((item, idx) => {
        const isSel = idx === midiMappingSlot;
        const hasCustom = Boolean(item.assigned && typeof item.mappedNote === "number");
        const badgeText = hasCustom ? `${item.label}→${item.mappedNote}` : `${item.label} (—)`;
        return `<button type="button" class="hw-btn small ${
          isSel ? "led-amber active" : hasCustom ? "led-green active" : ""
        }" data-midi-slot-btn="${idx}" title="Tecla ${item.label} (MIDI ${
          item.note
        })">${badgeText}</button>`;
      })
      .join("");

    el.tabContent.innerHTML = `
      <div class="tft-scroll-col">
        <div class="sx-tile-header">
          <span class="tft-ellipsis"><span class="led-indicator green on"></span> MIDI C2–C3 • CH ${ch} • ${
            activeSlotObj.label
          } (${
            activeAssignedNote !== null ? `Nota ${activeAssignedNote}` : "Sin asignar"
          })</span>
          <div class="tft-inline-group">
            <button type="button" id="btnMidiAssignOts" class="hw-btn small led-green active">→ OTS ${
              state.activeOts + 1
            }</button>
            <button type="button" id="btnMidiZoomOut" class="hw-btn small" title="Reducir">A-</button>
            <span id="lblMidiZoom" style="font-size:11px;min-width:38px;text-align:center;">${Math.round(
              midiMappingZoom * 100
            )}%</span>
            <button type="button" id="btnMidiZoomIn" class="hw-btn small" title="Ampliar">A+</button>
          </div>
        </div>

        <div class="tft-btn-row" style="margin-bottom:6px;flex-wrap:wrap;">
          ${channelButtons}
        </div>

        <div class="midi-c2c3-pads" style="margin-bottom:6px;">
          ${c2c3Pads}
        </div>

        <div class="sx-tile" style="margin-bottom:6px;padding:6px;">
          <div class="sx-tile-header">
            <span>ASIGNAR NOTA A ${activeSlotObj.label} (CH ${ch})</span>
            <div class="tft-inline-group">
              <button type="button" id="btnMidiLearnToggle" class="hw-btn small ${
                midiLearnActive ? "led-red active" : "led-amber active"
              }">${midiLearnActive ? "● ESCUCHANDO..." : "LEARN MIDI"}</button>
              <button type="button" id="btnMidiTestSlot" class="hw-btn small led-blue active">▶ PROBAR</button>
              <button type="button" id="btnMidiClearSlot" class="hw-btn small led-red">LIMPIAR</button>
            </div>
          </div>

          <div class="spd-controls-grid">
            <label class="spd-control-item">
              <span>NOTA MIDI ASIGNADA (0–127) <strong>${
                activeAssignedNote !== null ? activeAssignedNote : "—"
              }</strong></span>
              <div class="tft-inline-group">
                <button type="button" id="btnMidiNoteMinus" class="hw-btn small">-</button>
                <input type="number" id="midiSlotTargetNoteInput" min="0" max="127" value="${
                  activeAssignedNote ?? activeSlotObj.note
                }" style="width:66px;text-align:center;" />
                <button type="button" id="btnMidiNotePlus" class="hw-btn small">+</button>
              </div>
            </label>

            <label class="spd-control-item">
              <span>OCTAVA CANAL ${ch} <strong>${
                chOct > 0 ? "+" : ""
              }${chOct} OCT</strong></span>
              <div class="tft-inline-group">
                <button type="button" id="btnMidiChOctMinus" class="hw-btn small">-1 OCT</button>
                <button type="button" id="btnMidiChOctPlus" class="hw-btn small">+1 OCT</button>
              </div>
            </label>

            <label class="spd-control-item">
              <span>OCTAVA GLOBAL <strong>${
                globalOct > 0 ? "+" : ""
              }${globalOct} ST</strong></span>
              <div class="tft-inline-group">
                <button type="button" id="btnMidiGlobalOctMinus" class="hw-btn small">-12</button>
                <button type="button" id="btnMidiGlobalOctPlus" class="hw-btn small">+12</button>
              </div>
            </label>

            <div class="spd-control-item" style="justify-content:flex-end;">
              <button type="button" id="btnMidiResetChannel" class="hw-btn small led-red">RESET CH ${ch}</button>
            </div>
          </div>
        </div>
      </div>
    `;

    applyMidiZoomToDom();

    document.getElementById("btnMidiAssignOts")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      assignEditedSampleToOts(state.activeOts, targetPadForAssign);
      buildFsb61Keyboard();
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnMidiZoomOut")?.addEventListener("click", () => {
      midiMappingZoom = Math.max(0.75, Number((midiMappingZoom - 0.12).toFixed(2)));
      applyMidiZoomToDom();
      saveWorkDraft();
    });

    document.getElementById("btnMidiZoomIn")?.addEventListener("click", () => {
      midiMappingZoom = Math.min(1.8, Number((midiMappingZoom + 0.12).toFixed(2)));
      applyMidiZoomToDom();
      saveWorkDraft();
    });

    document.querySelectorAll("[data-midi-ch-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        midiMappingChannel = Number(btn.dataset.midiChBtn);
        midiMappingSlot = 0;
        midiLearnActive = false;
        renderTab();
        restoreScrollPositions(snap);
      });
    });

    document.querySelectorAll("[data-midi-slot-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        midiMappingSlot = Number(btn.dataset.midiSlotBtn);
        const list = getMappedNotesSafe(midiMappingChannel);
        const sl = list[midiMappingSlot];
        const noteToPlay =
          sl?.assigned && typeof sl.mappedNote === "number" ? sl.mappedNote : sl?.note ?? 60;
        if (sl) {
          unlockAudioContextSync();
          if (midiMappingChannel === 9 || midiMappingChannel === 10) {
            play61KeyDrumNote(noteToPlay, 0.9, currentStep, midiMappingChannel);
          } else {
            const prog =
              (sty.channelPrograms && sty.channelPrograms[midiMappingChannel]) ?? 0;
            playStyleMelodicNote(noteToPlay, 0.35, 0.88, prog, midiMappingChannel);
          }
        }
        renderTab();
        restoreScrollPositions(snap);
      });
    });

    document.getElementById("btnMidiLearnToggle")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      midiLearnActive = !midiLearnActive;
      renderTab();
      restoreScrollPositions(snap);
    });

    const applySlotNoteValue = (val) => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      setMappedNoteSafe(midiMappingChannel, midiMappingSlot, val);
      saveWorkDraft();
      renderTab();
      restoreScrollPositions(snap);
    };

    document.getElementById("midiSlotTargetNoteInput")?.addEventListener("change", (e) => {
      applySlotNoteValue(Number(e.target.value));
    });

    document.getElementById("btnMidiNoteMinus")?.addEventListener("click", () => {
      const cur = Number(document.getElementById("midiSlotTargetNoteInput")?.value ?? 60);
      applySlotNoteValue(cur - 1);
    });

    document.getElementById("btnMidiNotePlus")?.addEventListener("click", () => {
      const cur = Number(document.getElementById("midiSlotTargetNoteInput")?.value ?? 60);
      applySlotNoteValue(cur + 1);
    });

    document.getElementById("btnMidiTestSlot")?.addEventListener("click", () => {
      const list = getMappedNotesSafe(midiMappingChannel);
      const sl = list[midiMappingSlot];
      const noteVal =
        sl?.assigned && typeof sl.mappedNote === "number"
          ? sl.mappedNote
          : Number(document.getElementById("midiSlotTargetNoteInput")?.value ?? 60);
      unlockAudioContextSync();
      if (midiMappingChannel === 9 || midiMappingChannel === 10) {
        play61KeyDrumNote(noteVal, 0.95, currentStep, midiMappingChannel);
      } else {
        const prog = (sty.channelPrograms && sty.channelPrograms[midiMappingChannel]) ?? 0;
        playStyleMelodicNote(noteVal, 0.45, 0.9, prog, midiMappingChannel);
      }
    });

    document.getElementById("btnMidiClearSlot")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      clearSingleMappedNoteSafe(midiMappingChannel, midiMappingSlot);
      saveWorkDraft();
      renderTab();
      restoreScrollPositions(snap);
    });

    const shiftChannelOct = (deltaOct) => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      if (!sty.midiChannelOctaves || typeof sty.midiChannelOctaves !== "object") {
        sty.midiChannelOctaves = {};
      }
      const curOct = sty.midiChannelOctaves[midiMappingChannel] || 0;
      const nextOct = Math.max(-4, Math.min(4, curOct + deltaOct));
      sty.midiChannelOctaves[midiMappingChannel] = nextOct;
      if (typeof audio.setMidiChannelOctave === "function") {
        audio.setMidiChannelOctave(midiMappingChannel, nextOct);
      }
      saveWorkDraft();
      renderTab();
      restoreScrollPositions(snap);
    };

    document.getElementById("btnMidiChOctMinus")?.addEventListener("click", () => shiftChannelOct(-1));
    document.getElementById("btnMidiChOctPlus")?.addEventListener("click", () => shiftChannelOct(1));

    const shiftGlobalOct = (deltaSemi) => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      sty.midiOctaveShift = Math.max(-48, Math.min(48, (sty.midiOctaveShift || 0) + deltaSemi));
      if (typeof audio.setMidiOctaveShift === "function") {
        audio.setMidiOctaveShift(sty.midiOctaveShift);
      }
      saveWorkDraft();
      renderTab();
      restoreScrollPositions(snap);
    };

    document.getElementById("btnMidiGlobalOctMinus")?.addEventListener("click", () => shiftGlobalOct(-12));
    document.getElementById("btnMidiGlobalOctPlus")?.addEventListener("click", () => shiftGlobalOct(12));

    document.getElementById("btnMidiResetChannel")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      if (typeof sty.resetChannelMidiMapping === "function") {
        sty.resetChannelMidiMapping(midiMappingChannel, audio);
      }
      sty.midiChannelNotes[midiMappingChannel] = MIDI_C2_TO_C3_NOTES.map((item) => ({
        note: item.note,
        mappedNote: null,
        assigned: false,
        label: item.label
      }));
      if (sty.midiChannelOctaves) {
        sty.midiChannelOctaves[midiMappingChannel] = 0;
      }
      if (typeof audio.setMidiChannelOctave === "function") {
        audio.setMidiChannelOctave(midiMappingChannel, 0);
      }
      saveWorkDraft();
      renderTab();
      restoreScrollPositions(snap);
    });
  }

  function getCreatorNotesForChannel(ch) {
    if (ch === 9 || ch === 10) {
      return getDrumList().map((d) => ({ note: d.note, label: d.short }));
    }
    const startNote = ch === 11 ? 36 : 48;
    const noteNames = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
    const out = [];
    for (let i = 0; i < 16; i++) {
      const midi = startNote + i;
      const oct = Math.floor(midi / 12) - 1;
      out.push({ note: midi, label: `${noteNames[midi % 12]}${oct} (${midi})` });
    }
    return out;
  }

  function highlightCreatorStep(stepIndex, isTripletBar = false, activeBarIdx = 0, subIdx = -1) {
    document
      .querySelectorAll(".seq-cell.step-playhead")
      .forEach((cell) => cell.classList.remove("step-playhead"));
    if (stepIndex < 0) return;

    if (isTripletBar && subIdx >= 0) {
      document
        .querySelectorAll(`.seq-cell[data-bar-idx="${activeBarIdx}"][data-triplet-sub="${subIdx}"]`)
        .forEach((cell) => cell.classList.add("step-playhead"));
      return;
    }

    const stepInBar = stepIndex % 16;
    document
      .querySelectorAll(`.seq-cell[data-bar-idx="${activeBarIdx}"][data-step-in-bar="${stepInBar}"]`)
      .forEach((cell) => cell.classList.add("step-playhead"));
  }

  function renderCreatorSoundSubTab() {
    const ch = creatorChannel;
    const isDrumCh = ch === 9 || ch === 10;
    const chProg = (sty.channelPrograms && sty.channelPrograms[ch]) ?? (ch === 11 ? 33 : 27);
    const chBank = (sty.channelBanks && sty.channelBanks[ch]) || { msb: 0, lsb: 0, program: chProg };
    const assignedSample =
      typeof audio.getChannelSample === "function" ? audio.getChannelSample(ch) : null;
    const chEq = getChannelEqConfig(ch);

    const sf2BanksList = Array.isArray(audio.sf2Banks) ? audio.sf2Banks : [];
    const sampleLib = Array.isArray(audio.sampleLibrary) ? audio.sampleLibrary : [];
    const sf2PresetsFromLib = sampleLib.filter(
      (s) => s.kind === "sf2_preset" || s.uid?.startsWith("sf2:")
    );

    const activeSf2BankObj =
      sf2BanksList.find((b) => b.id === assignedSample?.bankId) || sf2BanksList[0] || null;
    const activeSf2Presets = Array.isArray(activeSf2BankObj?.presets)
      ? activeSf2BankObj.presets
      : Array.isArray(audio.sf2Presets)
      ? audio.sf2Presets
      : [];

    const sf2BankOptions = sf2BanksList
      .map(
        (b) =>
          `<option value="${b.id}" ${
            activeSf2BankObj?.id === b.id ? "selected" : ""
          }>${b.name || b.id}</option>`
      )
      .join("");

    const sf2PresetSelectHtml =
      activeSf2Presets.length > 0
        ? activeSf2Presets
            .map((p, idx) => {
              const selected =
                assignedSample?.type === "sf2" && Number(assignedSample.presetIndex) === idx;
              return `<option value="${idx}" ${selected ? "selected" : ""}>${String(
                idx + 1
              ).padStart(3, "0")}: ${p.name || `Preset ${idx + 1}`}</option>`;
            })
            .join("")
        : sf2PresetsFromLib
            .map((s) => {
              const rawUid = s.uid?.startsWith("sf2:") ? s.uid.slice(4) : s.uid;
              return `<option value="uid:${rawUid}">${s.name}</option>`;
            })
            .join("");

    const wavSamplesList = Array.isArray(audio.channelWavSamples) ? audio.channelWavSamples : [];
    const wavOptionsHtml = wavSamplesList
      .map((w) => {
        const selected = assignedSample?.type === "wav" && assignedSample.wavId === w.id;
        return `<option value="${w.id}" ${selected ? "selected" : ""}>${
          w.name || w.id
        }</option>`;
      })
      .join("");

    const activeSourceSummary =
      assignedSample?.type === "wav"
        ? `WAV: ${assignedSample.name || assignedSample.wavId}`
        : assignedSample?.type === "sf2"
        ? `SF2: ${assignedSample.presetName || `Preset ${(assignedSample.presetIndex ?? 0) + 1}`}`
        : isDrumCh
        ? `Kit Percusión (MSB ${chBank.msb ?? 127}, LSB ${chBank.lsb ?? 0}, Kit ${(chBank.program ?? 0) + 1})`
        : formatVoiceLabel(chProg, getVoiceMap()[chProg]);

    const converterOptions = Object.entries(PSR_SX_CONVERTER_MODES)
      .map(
        ([key, cfg]) =>
          `<option value="${key}" ${
            selectedConverterMode === key ? "selected" : ""
          }>${cfg.label}</option>`
      )
      .join("");

    return `
      <div class="sx-tile" style="margin-bottom:6px;">
        <div class="sx-tile-header">
          <span>SONIDO CANAL ${ch} — ${CHANNEL_ROLE_LABELS[ch] || `CH ${ch}`}</span>
          <button type="button" id="btnPreviewCreatorCh" class="hw-btn small led-blue active">▶ PROBAR</button>
        </div>

        <div class="tft-pad-current tft-ellipsis" style="margin-bottom:6px;color:#9ee8ff;">
          Fuente activa CH ${ch}: <strong>${activeSourceSummary}</strong>
        </div>

        ${
          isDrumCh
            ? `
              <div class="spd-controls-grid" style="margin-bottom:8px;">
                <label class="spd-control-item">
                  <span>KIT BANK MSB (0–127)</span>
                  <input type="number" id="creatorDrumMsb" min="0" max="127" value="${
                    chBank.msb ?? 127
                  }" />
                </label>
                <label class="spd-control-item">
                  <span>KIT BANK LSB (0–127)</span>
                  <input type="number" id="creatorDrumLsb" min="0" max="127" value="${
                    chBank.lsb ?? 0
                  }" />
                </label>
                <label class="spd-control-item">
                  <span>DRUM KIT PROGRAM (1–128)</span>
                  <input type="number" id="creatorDrumProg" min="1" max="128" value="${
                    (chBank.program ?? 0) + 1
                  }" />
                </label>
                <div class="spd-control-item" style="justify-content:flex-end;">
                  <button type="button" id="btnApplyCreatorDrumKit" class="hw-btn small led-green active">APLICAR KIT</button>
                </div>
              </div>
            `
            : `
              <div class="tft-btn-row" style="margin-bottom:6px;">
                <select id="creatorChannelSoundSel" class="tft-select" style="flex:1;">
                  ${buildUnifiedChannelOptions(ch, chProg)}
                </select>
                <button type="button" id="btnApplyCreatorChannelSound" class="hw-btn small led-green active">ASIGNAR</button>
              </div>
            `
        }

        <div style="margin-top:6px;padding-top:6px;border-top:1px solid #26344d;margin-bottom:8px;">
          <div class="sx-tile-header" style="margin-bottom:4px;">
            <span>ASIGNAR ARCHIVO .WAV AL CANAL ${ch}</span>
            <label class="file-chip">+ CARGAR .WAV<input type="file" id="creatorChWavFile" accept=".wav,audio/wav,audio/x-wav,audio/*" /></label>
          </div>
          <div class="tft-btn-row">
            <select id="creatorChWavSelect" class="tft-select" style="flex:1;">
              <option value="">-- WAV cargados --</option>
              ${wavOptionsHtml}
            </select>
            <button type="button" id="btnAssignCreatorChWav" class="hw-btn small led-green active">→ CH ${ch}</button>
          </div>
        </div>

        <div style="margin-top:6px;padding-top:6px;border-top:1px solid #26344d;margin-bottom:8px;">
          <div class="sx-tile-header" style="margin-bottom:4px;">
            <span>ASIGNAR SOUNDFONT .SF2 AL CANAL ${ch}</span>
            <label class="file-chip">+ CARGAR .SF2<input type="file" id="creatorChSf2File" accept=".sf2" /></label>
          </div>
          <div class="tft-btn-row" style="margin-bottom:4px;">
            ${
              sf2BankOptions
                ? `<select id="creatorChSf2BankSel" class="tft-select-sm">${sf2BankOptions}</select>`
                : ""
            }
            <select id="creatorChSf2PresetSel" class="tft-select" style="flex:1;">
              <option value="">-- Preset .SF2 --</option>
              ${sf2PresetSelectHtml}
            </select>
            <button type="button" id="btnAssignCreatorChSf2" class="hw-btn small led-amber active">→ CH ${ch}</button>
          </div>
        </div>

        <div style="margin-top:6px;padding-top:6px;border-top:1px solid #26344d;margin-bottom:8px;">
          <div class="sx-tile-header" style="margin-bottom:4px;">
            <span>EDIT Q — CANAL ${ch} (${CHANNEL_ROLE_LABELS[ch] || `CH ${ch}`})</span>
            <button type="button" id="btnResetChEditQ" class="hw-btn small">RESET Q</button>
          </div>
          <div class="spd-controls-grid">
            <label class="spd-control-item">
              <span>LOW Q <strong id="lblChEqLow">${
                chEq.low > 0 ? "+" : ""
              }${chEq.low} dB</strong></span>
              <input type="range" id="chEqLowSlider" min="-12" max="12" step="1" value="${
                chEq.low
              }" />
            </label>
            <label class="spd-control-item">
              <span>MID Q <strong id="lblChEqMid">${
                chEq.mid > 0 ? "+" : ""
              }${chEq.mid} dB</strong></span>
              <input type="range" id="chEqMidSlider" min="-12" max="12" step="1" value="${
                chEq.mid
              }" />
            </label>
            <label class="spd-control-item">
              <span>HIGH Q <strong id="lblChEqHigh">${
                chEq.high > 0 ? "+" : ""
              }${chEq.high} dB</strong></span>
              <input type="range" id="chEqHighSlider" min="-12" max="12" step="1" value="${
                chEq.high
              }" />
            </label>
            <label class="spd-control-item">
              <span>TRIM VOL <strong id="lblChEqVol">${Math.round(
                (chEq.vol ?? 1) * 100
              )}%</strong></span>
              <input type="range" id="chEqVolSlider" min="0" max="1.5" step="0.02" value="${
                chEq.vol ?? 1
              }" />
            </label>
          </div>
        </div>

        <div class="tft-btn-row">
          <select id="creatorConverterPresetSel" class="tft-select" style="flex:1;">
            <option value="">Conversor PSR-SX / GM / XG...</option>
            ${converterOptions}
          </select>
          <button type="button" id="btnApplyCreatorConverter" class="hw-btn small led-amber active">CONVERTIR</button>
        </div>
      </div>
    `;
  }

  function renderCreatorGridSubTab() {
    const sec = sty.currentSection || "MAIN A";
    const ch = creatorChannel;
    const maxBars = getEffectiveSectionBars(sec);
    if (creatorBarView >= maxBars) creatorBarView = 0;
    const isTripletBar = isBarTriplet(sec, creatorBarView);
    const subdivisions = isTripletBar ? 12 : 16;

    const barButtons = Array.from({ length: maxBars }, (_, i) => i)
      .map(
        (bIdx) =>
          `<button type="button" class="hw-btn small ${
            bIdx === creatorBarView ? "led-amber active" : ""
          }" data-creator-bar="${bIdx}">C${bIdx + 1}${
            isBarTriplet(sec, bIdx) ? " (3)" : ""
          }</button>`
      )
      .join("");

    const notes = getCreatorNotesForChannel(ch);
    const headerCells = Array.from({ length: subdivisions }, (_, idx) => {
      const isBeatStart = isTripletBar ? idx % 3 === 0 : idx % 4 === 0;
      const label = isTripletBar
        ? `${Math.floor(idx / 3) + 1}.${(idx % 3) + 1}`
        : `${idx + 1}`;
      return `<div class="seq-head-cell ${isBeatStart ? "is-beat-start" : ""}">${label}</div>`;
    }).join("");

    const rowsHtml = notes
      .map((item) => {
        const cells = Array.from({ length: subdivisions }, (_, subIdx) => {
          const isBeatStart = isTripletBar ? subIdx % 3 === 0 : subIdx % 4 === 0;
          let active = false;
          if (isTripletBar) {
            const subNotes = getNotesAtTripletSubStep(sec, ch, creatorBarView, subIdx);
            active = subNotes.includes(Number(item.note));
          } else {
            const absStep = creatorBarView * 16 + subIdx;
            const stepNotes = sty.patterns?.[sec]?.[ch]?.[absStep] || [];
            active = stepNotes.includes(Number(item.note));
          }

          if (isTripletBar) {
            return `<div class="seq-cell ${isBeatStart ? "is-beat-start" : ""} ${
              active ? "has-note" : ""
            }" data-bar-idx="${creatorBarView}" data-triplet-sub="${subIdx}" data-seq-note="${
              item.note
            }" title="${item.label} • 3-TPL ${subIdx + 1}"></div>`;
          }

          const absStep = creatorBarView * 16 + subIdx;
          return `<div class="seq-cell ${isBeatStart ? "is-beat-start" : ""} ${
            active ? "has-note" : ""
          }" data-bar-idx="${creatorBarView}" data-step-in-bar="${subIdx}" data-seq-step="${absStep}" data-seq-note="${
            item.note
          }" title="${item.label} • Paso ${subIdx + 1}"></div>`;
        }).join("");

        return `
          <div class="seq-row">
            <div class="seq-row-label" title="${item.label}">${item.label}</div>
            <div class="seq-row-cells">${cells}</div>
          </div>
        `;
      })
      .join("");

    const quickKeysHtml = notes
      .slice(0, 13)
      .map(
        (item) =>
          `<button type="button" class="hw-btn small" data-creator-audition-note="${item.note}">${
            item.label.split(" ")[0]
          }</button>`
      )
      .join("");

    return `
      <div class="tft-btn-row" style="margin-bottom:6px;flex-wrap:wrap;gap:4px;">
        ${barButtons}
        <button type="button" id="btnCreatorAddBar" class="hw-btn small led-blue active" title="Agregar un compás más a ${sec}">+ COMPÁS</button>
        <button type="button" id="btnCreatorTripletToggle" class="hw-btn small ${
          isTripletBar ? "led-amber active" : ""
        }" title="Activar o desactivar tresillo (12 pasos) en C${creatorBarView + 1}">3-TPL ${
          isTripletBar ? "ON" : "OFF"
        }</button>
        <button type="button" id="btnCreatorLoopBar" class="hw-btn small ${
          creatorLoopBar ? "led-green active" : ""
        }">LOOP C${creatorBarView + 1}</button>
        <button type="button" id="btnCreatorCopyBar" class="hw-btn small">COPIAR</button>
        <button type="button" id="btnCreatorPasteBar" class="hw-btn small">PEGAR</button>
      </div>

      <div class="creator-melodic-keys" aria-label="Notas del canal">
        ${quickKeysHtml}
      </div>

      <div class="seq-grid-scroll" id="creatorSeqGrid">
        <div class="seq-grid-header">
          <div class="seq-row-label">NOTA / PASO</div>
          <div class="seq-row-cells">${headerCells}</div>
        </div>
        ${rowsHtml}
      </div>
    `;
  }

  function renderCreatorTab() {
    syncCreatorFullScreenLayout();
    const sections = Array.isArray(sty.sections)
      ? sty.sections
      : ["INTRO A", "MAIN A", "MAIN B", "FILL A", "BREAK", "ENDING A"];
    const sec = sty.currentSection || "MAIN A";
    const maxBars = getEffectiveSectionBars(sec);
    const folders = getStyleFolders().filter((f) => f !== "ALL");
    if (!folders.includes(creatorStyleFolder)) {
      folders.unshift(creatorStyleFolder);
    }

    const folderOptions = folders
      .map(
        (f) =>
          `<option value="${f}" ${f === creatorStyleFolder ? "selected" : ""}>${f}</option>`
      )
      .join("");

    const sectionButtons = sections
      .map(
        (s) =>
          `<button type="button" class="hw-btn small ${
            s === sec ? "led-green active" : ""
          }" data-creator-sec="${s}">${s}</button>`
      )
      .join("");

    const chButtons = CHANNEL_SHORT_BUTTONS.map(
      (c) =>
        `<button type="button" class="hw-btn small ${
          c.ch === creatorChannel ? "led-amber active" : ""
        }" data-creator-ch="${c.ch}">${c.label}</button>`
    ).join("");

    const subTabBody =
      creatorSubTab === "sound" ? renderCreatorSoundSubTab() : renderCreatorGridSubTab();

    el.tabContent.innerHTML = `
      <div class="tft-fixed-col">
        <div class="creator-top-bar">
          <div class="creator-top-title">
            <span class="led-indicator amber on"></span>
            <span>CREATOR • ${sec} (${maxBars}C) • CH ${creatorChannel}</span>
          </div>
          <div class="creator-top-actions">
            <button type="button" id="btnCreatorStartStop" class="hw-btn small ${
              isPlaying ? "led-red active" : "led-green active"
            }">${isPlaying ? "⏹ STOP" : "▶ START"}</button>
            <button type="button" id="btnCreatorRec" class="hw-btn small ${
              isRecording ? "led-red active" : ""
            }">● REC</button>
            <button type="button" id="btnCreatorQuantize" class="hw-btn small ${
              getQuantizeStateSafe().enabled ? "led-blue active" : ""
            }">${getQuantizeButtonText()}</button>
            <button type="button" id="btnCreatorUndo" class="hw-btn small">↶</button>
            <button type="button" id="btnCreatorClearCh" class="hw-btn small led-red">CLR</button>
            <button type="button" id="btnCreatorZoomOut" class="hw-btn small" title="Reducir">Z-</button>
            <span id="lblCreatorZoom" style="font-size:10px;min-width:34px;text-align:center;">${Math.round(
              ((creatorZoomX + creatorZoomY) / 2) * 100
            )}%</span>
            <button type="button" id="btnCreatorZoomIn" class="hw-btn small" title="Ampliar">Z+</button>
            <button type="button" id="btnCreatorExitFull" class="hw-btn small led-blue active" title="Salir de pantalla completa">⛶</button>
          </div>
        </div>

        <div class="creator-name-row">
          <span class="tft-row-label">STYLE:</span>
          <input id="creatorStyleNameInput" type="text" class="tft-search-input" value="${
            sty.styleName || "Nuevo Style"
          }" placeholder="Nombre del style..." />
          <select id="creatorFolderSelect" class="tft-select-sm">${folderOptions}</select>
          <button type="button" id="btnSaveCreatorStyle" class="hw-btn small led-green active">💾 GUARDAR</button>
        </div>

        <div class="tft-btn-row" style="margin-bottom:6px;flex-wrap:wrap;gap:4px;">
          ${sectionButtons}
          <button type="button" id="btnCreatorSubGrid" class="hw-btn small ${
            creatorSubTab === "grid" ? "led-blue active" : ""
          }">GRID</button>
          <button type="button" id="btnCreatorSubSound" class="hw-btn small ${
            creatorSubTab === "sound" ? "led-blue active" : ""
          }">SOUND / EQ</button>
        </div>

        <div class="creator-ch-pills">${chButtons}</div>

        <div class="tft-scroll-col">
          ${subTabBody}
        </div>
      </div>
    `;

    applyCreatorZoomToDom();
    const gridEl = document.getElementById("creatorSeqGrid");
    if (gridEl) bindPinchZoomToContainer(gridEl);

    document.getElementById("btnCreatorStartStop")?.addEventListener("click", () => {
      if (isPlaying) stopPlayback();
      else startPlayback();
    });

    document.getElementById("btnCreatorRec")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      isRecording = !isRecording;
      if (isRecording && !isPlaying) startPlayback();
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnCreatorQuantize")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      cycleQuantizeMode();
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnCreatorUndo")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      if (applyCreatorUndo()) {
        renderTab();
        restoreScrollPositions(snap);
      }
    });

    document.getElementById("btnCreatorClearCh")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      pushCreatorUndoSnapshot();
      const totalSteps = Math.max(
        typeof sty.getSectionLength === "function" ? sty.getSectionLength(sec) : 32,
        getEffectiveSectionBars(sec) * 16
      );
      if (!sty.patterns[sec]) sty.patterns[sec] = {};
      sty.patterns[sec][creatorChannel] = Array.from({ length: totalSteps }, () => []);
      saveWorkDraft();
      notifyUser(`Canal ${creatorChannel} limpiado en ${sec}.`);
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnCreatorZoomOut")?.addEventListener("click", () => {
      creatorZoomX = Math.max(0.7, Number((creatorZoomX - 0.12).toFixed(2)));
      creatorZoomY = Math.max(0.7, Number((creatorZoomY - 0.12).toFixed(2)));
      applyCreatorZoomToDom();
    });

    document.getElementById("btnCreatorZoomIn")?.addEventListener("click", () => {
      creatorZoomX = Math.min(2.4, Number((creatorZoomX + 0.12).toFixed(2)));
      creatorZoomY = Math.min(2.4, Number((creatorZoomY + 0.12).toFixed(2)));
      applyCreatorZoomToDom();
    });

    document.getElementById("btnCreatorExitFull")?.addEventListener("click", () => {
      activeTab = "main";
      syncCreatorFullScreenLayout();
      document.querySelectorAll(".tft-tab").forEach((b) =>
        b.classList.toggle("active", b.dataset.tab === "main")
      );
      buildFsb61Keyboard();
      renderTab();
    });

    document.getElementById("creatorStyleNameInput")?.addEventListener("change", (e) => {
      sty.styleName = e.target.value.trim() || "Nuevo Style";
      if (el.lcdStyleName) el.lcdStyleName.textContent = sty.styleName;
      saveWorkDraft();
      syncOtsBankUi();
    });

    document.getElementById("creatorFolderSelect")?.addEventListener("change", (e) => {
      creatorStyleFolder = e.target.value;
      saveWorkDraft();
    });

    document.getElementById("btnSaveCreatorStyle")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const nameInp = document.getElementById("creatorStyleNameInput");
      if (nameInp && nameInp.value.trim()) {
        sty.styleName = nameInp.value.trim();
        if (el.lcdStyleName) el.lcdStyleName.textContent = sty.styleName;
      }
      const saved = saveCurrentStyleToFolder(creatorStyleFolder, "Style creado en Style Creator");
      notifyUser(`Style "${saved.name}" guardado en ${saved.folder}.`);
      renderTab();
      restoreScrollPositions(snap);
    });

    document.querySelectorAll("[data-creator-sec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setSection(btn.dataset.creatorSec, true);
      });
    });

    document.getElementById("btnCreatorSubGrid")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      creatorSubTab = "grid";
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnCreatorSubSound")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      creatorSubTab = "sound";
      renderTab();
      restoreScrollPositions(snap);
    });

    document.querySelectorAll("[data-creator-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        creatorChannel = Number(btn.dataset.creatorCh);
        saveWorkDraft();
        buildFsb61Keyboard();
        renderTab();
        restoreScrollPositions(snap);
      });
    });

    document.querySelectorAll("[data-creator-bar]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        creatorBarView = Number(btn.dataset.creatorBar);
        renderTab();
        restoreScrollPositions(snap);
      });
    });

    document.getElementById("btnCreatorAddBar")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      addExtraBarToSection(sec);
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnCreatorTripletToggle")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      pushCreatorUndoSnapshot();
      const nextTriplet = !isBarTriplet(sec, creatorBarView);
      setBarTriplet(sec, creatorBarView, nextTriplet);
      saveWorkDraft();
      notifyUser(
        `Compás C${creatorBarView + 1}: Tresillo ${nextTriplet ? "ON (12 pasos)" : "OFF (16 pasos)"}`
      );
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnCreatorLoopBar")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      creatorLoopBar = !creatorLoopBar;
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnCreatorCopyBar")?.addEventListener("click", () => {
      copyCurrentBar(sec, creatorChannel, creatorBarView);
    });

    document.getElementById("btnCreatorPasteBar")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      pasteIntoCurrentBar(sec, creatorChannel, creatorBarView);
      renderTab();
      restoreScrollPositions(snap);
    });

    document.querySelectorAll("[data-creator-audition-note]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const n = Number(btn.dataset.creatorAuditionNote);
        unlockAudioContextSync();
        if (creatorChannel === 9 || creatorChannel === 10) {
          play61KeyDrumNote(n, 0.92, currentStep, creatorChannel);
        } else {
          const prog = (sty.channelPrograms && sty.channelPrograms[creatorChannel]) ?? 27;
          playStyleMelodicNote(n, 0.35, 0.9, prog, creatorChannel);
        }
        recordNoteIntoCreator(n);
      });
    });

    document.querySelectorAll(".seq-cell[data-triplet-sub]").forEach((cell) => {
      cell.addEventListener("click", () => {
        pushCreatorUndoSnapshot();
        const bIdx = Number(cell.dataset.barIdx);
        const subIdx = Number(cell.dataset.tripletSub);
        const note = Number(cell.dataset.seqNote);
        toggleTripletSubStepNote(cell, sec, creatorChannel, bIdx, subIdx, note);
      });
    });

    document.querySelectorAll(".seq-cell[data-seq-step]").forEach((cell) => {
      cell.addEventListener("click", () => {
        pushCreatorUndoSnapshot();
        const step = Number(cell.dataset.seqStep);
        const note = Number(cell.dataset.seqNote);
        toggleGridStepNoteInPlace(cell, sec, creatorChannel, step, note);
      });
    });

    document.getElementById("btnPreviewCreatorCh")?.addEventListener("click", () => {
      previewStyleChannelSound(creatorChannel);
    });

    document.getElementById("btnApplyCreatorChannelSound")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const rawVal = String(document.getElementById("creatorChannelSoundSel")?.value || "");
      if (rawVal.startsWith("wav:")) {
        const wId = rawVal.slice(4);
        if (typeof audio.assignWavToChannel === "function") {
          audio.assignWavToChannel(creatorChannel, wId);
        }
      } else if (rawVal.startsWith("sf2:")) {
        const parts = rawVal.slice(4).split(":");
        const bId = parts[0];
        const pIdx = Number(parts[1]) || 0;
        if (typeof audio.assignSf2PresetToChannel === "function") {
          audio.assignSf2PresetToChannel(creatorChannel, bId, pIdx);
        }
      } else {
        const prog = Number(rawVal.startsWith("gm:") ? rawVal.slice(3) : rawVal) || 0;
        sty.channelPrograms[creatorChannel] = prog;
        if (typeof audio.setChannelGmXgProgram === "function") {
          audio.setChannelGmXgProgram(creatorChannel, prog, {
            persist: false,
            clearSample: true
          });
        }
      }
      saveWorkDraft();
      previewStyleChannelSound(creatorChannel);
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("creatorChannelSoundSel")?.addEventListener("change", (e) => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const rawVal = String(e.target.value || "");
      if (rawVal.startsWith("wav:")) {
        const wId = rawVal.slice(4);
        if (typeof audio.assignWavToChannel === "function") {
          audio.assignWavToChannel(creatorChannel, wId);
        }
      } else if (rawVal.startsWith("sf2:")) {
        const parts = rawVal.slice(4).split(":");
        const bId = parts[0];
        const pIdx = Number(parts[1]) || 0;
        if (typeof audio.assignSf2PresetToChannel === "function") {
          audio.assignSf2PresetToChannel(creatorChannel, bId, pIdx);
        }
      } else {
        const prog = Number(rawVal.startsWith("gm:") ? rawVal.slice(3) : rawVal) || 0;
        sty.channelPrograms[creatorChannel] = prog;
        if (typeof audio.setChannelGmXgProgram === "function") {
          audio.setChannelGmXgProgram(creatorChannel, prog, {
            persist: false,
            clearSample: true
          });
        }
      }
      saveWorkDraft();
      previewStyleChannelSound(creatorChannel);
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("creatorChWavFile")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file || typeof audio.loadAudioFile !== "function") return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      try {
        const loaded = await audio.loadAudioFile(file, "channel", creatorChannel);
        if (loaded?.id && typeof audio.assignWavToChannel === "function") {
          audio.assignWavToChannel(creatorChannel, loaded.id);
        }
        saveWorkDraft();
        notifyUser(`WAV "${file.name}" asignado a CH ${creatorChannel}`);
        previewStyleChannelSound(creatorChannel);
        renderTab();
        restoreScrollPositions(snap);
      } catch (err) {
        notifyUser("Error al cargar WAV: " + err.message);
      }
    });

    document.getElementById("btnAssignCreatorChWav")?.addEventListener("click", () => {
      const wId = String(document.getElementById("creatorChWavSelect")?.value || "");
      if (!wId) {
        notifyUser("Selecciona un archivo .WAV primero.");
        return;
      }
      const snap = captureScrollPositions(lastArmedScrollSnap);
      if (typeof audio.assignWavToChannel === "function") {
        audio.assignWavToChannel(creatorChannel, wId);
      }
      saveWorkDraft();
      notifyUser(`WAV asignado a CH ${creatorChannel}`);
      previewStyleChannelSound(creatorChannel);
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("creatorChSf2File")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file || typeof audio.loadSf2File !== "function") return;
      const snap = captureScrollPositions(lastArmedScrollSnap);
      try {
        const sf2Bank = await audio.loadSf2File(file);
        if (sf2Bank?.id && typeof audio.assignSf2PresetToChannel === "function") {
          audio.assignSf2PresetToChannel(creatorChannel, sf2Bank.id, 0);
        }
        saveWorkDraft();
        notifyUser(`SF2 "${sf2Bank.name}" asignado a CH ${creatorChannel}`);
        previewStyleChannelSound(creatorChannel);
        renderTab();
        restoreScrollPositions(snap);
      } catch (err) {
        notifyUser("Error al cargar SF2: " + err.message);
      }
    });

    document.getElementById("creatorChSf2BankSel")?.addEventListener("change", (e) => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const bId = String(e.target.value || "");
      if (bId && typeof audio.activateSf2Bank === "function") {
        audio.activateSf2Bank(bId, true);
      }
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnAssignCreatorChSf2")?.addEventListener("click", () => {
      const rawPreset = String(document.getElementById("creatorChSf2PresetSel")?.value || "");
      if (!rawPreset) {
        notifyUser("Selecciona un preset .SF2 primero.");
        return;
      }
      const snap = captureScrollPositions(lastArmedScrollSnap);
      if (rawPreset.startsWith("uid:")) {
        const uidParts = rawPreset.slice(4).split(":");
        const bId = uidParts[0];
        const pIdx = Number(uidParts[1]) || 0;
        if (typeof audio.assignSf2PresetToChannel === "function") {
          audio.assignSf2PresetToChannel(creatorChannel, bId, pIdx);
        }
      } else {
        const pIdx = Number(rawPreset) || 0;
        const bId =
          String(document.getElementById("creatorChSf2BankSel")?.value || "") ||
          audio.activeSf2BankId ||
          audio.sf2Banks?.[0]?.id ||
          "";
        if (bId && typeof audio.assignSf2PresetToChannel === "function") {
          audio.assignSf2PresetToChannel(creatorChannel, bId, pIdx);
        }
      }
      saveWorkDraft();
      notifyUser(`Preset SF2 asignado a CH ${creatorChannel}`);
      previewStyleChannelSound(creatorChannel);
      renderTab();
      restoreScrollPositions(snap);
    });

    const syncChannelEqUi = (audition = false) => {
      const low = Number(document.getElementById("chEqLowSlider")?.value ?? 0);
      const mid = Number(document.getElementById("chEqMidSlider")?.value ?? 0);
      const high = Number(document.getElementById("chEqHighSlider")?.value ?? 0);
      const vol = Number(document.getElementById("chEqVolSlider")?.value ?? 1);

      const savedEq = setChannelEqConfig(creatorChannel, { low, mid, high, vol });

      const lEl = document.getElementById("lblChEqLow");
      const mEl = document.getElementById("lblChEqMid");
      const hEl = document.getElementById("lblChEqHigh");
      const vEl = document.getElementById("lblChEqVol");
      if (lEl) lEl.textContent = `${savedEq.low > 0 ? "+" : ""}${savedEq.low} dB`;
      if (mEl) mEl.textContent = `${savedEq.mid > 0 ? "+" : ""}${savedEq.mid} dB`;
      if (hEl) hEl.textContent = `${savedEq.high > 0 ? "+" : ""}${savedEq.high} dB`;
      if (vEl) vEl.textContent = `${Math.round(savedEq.vol * 100)}%`;

      saveWorkDraft();
      if (audition) previewStyleChannelSound(creatorChannel);
    };

    ["chEqLowSlider", "chEqMidSlider", "chEqHighSlider", "chEqVolSlider"].forEach((id) => {
      const ctrl = document.getElementById(id);
      if (!ctrl) return;
      ctrl.addEventListener("input", () => syncChannelEqUi(false));
      ctrl.addEventListener("change", () => syncChannelEqUi(true));
    });

    document.getElementById("btnResetChEditQ")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      setChannelEqConfig(creatorChannel, { low: 0, mid: 0, high: 0, vol: 1.0 });
      saveWorkDraft();
      notifyUser(`Edit Q del canal ${creatorChannel} reiniciado.`);
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnApplyCreatorDrumKit")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const msb = Math.max(0, Math.min(127, Number(document.getElementById("creatorDrumMsb")?.value ?? 127)));
      const lsb = Math.max(0, Math.min(127, Number(document.getElementById("creatorDrumLsb")?.value ?? 0)));
      const prog1Based = Math.max(1, Math.min(128, Number(document.getElementById("creatorDrumProg")?.value ?? 1)));
      const prog0Based = prog1Based - 1;

      if (!sty.channelBanks || typeof sty.channelBanks !== "object") sty.channelBanks = {};
      sty.channelBanks[creatorChannel] = { msb, lsb, program: prog0Based };
      syncActiveDrumKitFromEngine();
      saveWorkDraft();
      previewStyleChannelSound(creatorChannel);
      renderTab();
      restoreScrollPositions(snap);
    });

    document.getElementById("btnApplyCreatorConverter")?.addEventListener("click", () => {
      const snap = captureScrollPositions(lastArmedScrollSnap);
      const modeVal = document.getElementById("creatorConverterPresetSel")?.value;
      if (!modeVal) {
        notifyUser("Selecciona un modo de conversión PSR-SX.");
        return;
      }
      applyPsrSxConverterPreset(modeVal);
      notifyUser(`Convertido a ${PSR_SX_CONVERTER_MODES[modeVal].label}`);
      renderTab();
      restoreScrollPositions(snap);
    });
  }

  function renderTab() {
    removeMultiPadDomSections();
    if (!el.tabContent) el.tabContent = document.getElementById("tabContent");
    if (!el.tabContent) return;

    syncCreatorFullScreenLayout();

    if (activeTab === "main") renderMainTab();
    else if (activeTab === "sounds") renderSoundsTab();
    else if (activeTab === "mixer") renderMixerTab();
    else if (activeTab === "creator") renderCreatorTab();
    else if (activeTab === "midi") renderMidiTab();
    else if (activeTab === "files") renderFilesTab();

    syncOtsBankUi();
  }

  function buildFsb61Keyboard() {
    if (!el.keyboard) el.keyboard = document.getElementById("keyboard");
    if (!el.keyboard) return;
    el.keyboard.innerHTML = "";
    const isBlack = [1, 3, 6, 8, 10];
    const noteNames = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
    const drumMode = isDrumKeyboardActive();

    const sf2Presets = Array.isArray(audio.sf2Presets) ? audio.sf2Presets : [];
    const hasSf2 = sf2Presets.length > 0;
    const activeSf2Preset =
      audio.sf2Enabled &&
      hasSf2 &&
      audio.sf2Assignments?.r1 >= 0 &&
      sf2Presets[audio.sf2Assignments.r1]
        ? sf2Presets[audio.sf2Assignments.r1]
        : null;
    const voiceTitle = activeSf2Preset
      ? activeSf2Preset.name
      : (
          formatVoiceLabel(state.parts.r1.program, getVoiceMap()[state.parts.r1.program]) ||
          "Voice"
        ).replace(/^\d+:\s*/, "");

    const activePointers = new Map();

    const releasePointerKey = (pointerId) => {
      const entry = activePointers.get(pointerId);
      if (!entry) return;
      activePointers.delete(pointerId);
      entry.keyEl.classList.remove("active");
      releaseLeadOrLeftNote(entry.midi, null, entry.voiceId);
    };

    for (let i = 0; i < 61; i++) {
      const midi = 36 + i;
      const semitone = midi % 12;
      const octave = Math.floor(midi / 12) - 1;
      const black = isBlack.includes(semitone);
      const keyEl = document.createElement("div");
      keyEl.className = black ? "key-black" : "key-white";
      keyEl.dataset.midi = String(midi);

      const labelEl = document.createElement("span");
      labelEl.className = "key-label";
      const baseNoteName = `${noteNames[semitone]}${octave}`;

      if (drumMode) {
        labelEl.textContent = `${baseNoteName} • N${midi}`;
      } else if (midi >= 24 && midi <= 41) {
        labelEl.textContent = `${getChordFromC1ToF2(midi)} • ${baseNoteName}`;
      } else {
        labelEl.textContent = `${baseNoteName} • ${voiceTitle}`;
      }
      keyEl.appendChild(labelEl);

      keyEl.addEventListener("pointerdown", (e) => {
        if (e.button !== undefined && e.button !== 0 && e.pointerType === "mouse") return;
        e.preventDefault();
        unlockAudioContextSync();

        if (activePointers.has(e.pointerId)) {
          releasePointerKey(e.pointerId);
        }

        const vel =
          typeof e.pressure === "number" && e.pressure > 0 && e.pressure < 1
            ? Math.max(0.35, Math.min(1, e.pressure))
            : 0.9;
        const voiceId = `kb:${e.pointerId}:${midi}:${performance.now()}`;

        activePointers.set(e.pointerId, { keyEl, midi, voiceId });
        keyEl.classList.add("active");

        playLeadOrLeftNote(midi, vel, null, voiceId);
        recordNoteIntoCreator(midi);
      });

      el.keyboard.appendChild(keyEl);
    }

    const handlePointerUpOrCancel = (e) => {
      releasePointerKey(e.pointerId);
    };
    window.addEventListener("pointerup", handlePointerUpOrCancel);
    window.addEventListener("pointercancel", handlePointerUpOrCancel);
    el.keyboard.addEventListener("pointerleave", (e) => {
      if (e.pointerType === "mouse") releasePointerKey(e.pointerId);
    });
  }

  function bindEvents() {
    document.querySelectorAll(".tft-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        const snap = captureScrollPositions(lastArmedScrollSnap);
        activeTab = btn.dataset.tab;
        if (activeTab !== "creator") {
          isRecording = false;
        }
        document.querySelectorAll(".tft-tab").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        syncCreatorFullScreenLayout();
        buildFsb61Keyboard();
        renderTab();
        restoreScrollPositions(snap);
      });
    });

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
        for (let i = 1; i < tapTimes.length; i++) intervals.push(tapTimes[i] - tapTimes[i - 1]);
        const avgMs = intervals.reduce((a, b) => a + b, 0) / intervals.length;
        setGlobalTempoBpm(60000 / avgMs);
      }
    });

    el.inputTempo?.addEventListener("change", (e) => {
      setGlobalTempoBpm(e.target.value);
    });

    document.querySelectorAll(".style-sec").forEach((btn) => {
      btn.addEventListener("click", () => setSection(btn.dataset.section));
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
        const idx = Number(btn.dataset.ots);
        if (!Number.isNaN(idx)) applyOts(idx);
      });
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
    document.getElementById("btnLeftHold")?.addEventListener("click", (e) => {
      state.leftHold = !state.leftHold;
      e.currentTarget.classList.toggle("active", state.leftHold);
    });
    document.getElementById("btnHarmony")?.addEventListener("click", (e) => {
      state.harmony = !state.harmony;
      e.currentTarget.classList.toggle("active", state.harmony);
    });

    const syncTransposeLabel = () => {
      if (el.transposeVal) {
        el.transposeVal.textContent = `${state.transpose > 0 ? "+" : ""}${state.transpose}`;
      }
    };
    document.getElementById("btnTransposeDown")?.addEventListener("click", () => {
      state.transpose = Math.max(-12, state.transpose - 1);
      syncTransposeLabel();
    });
    document.getElementById("btnTransposeUp")?.addEventListener("click", () => {
      state.transpose = Math.min(12, state.transpose + 1);
      syncTransposeLabel();
    });

    el.masterVolume?.addEventListener("input", (e) => {
      if (typeof audio.setMasterVolume === "function") {
        audio.setMasterVolume(Number(e.target.value));
      }
    });

    if (navigator.requestMIDIAccess) {
      navigator
        .requestMIDIAccess()
        .then((midiAccess) => {
          const updateMidiStatus = () => {
            const inputs = Array.from(midiAccess.inputs.values());
            if (el.midiStatus) {
              el.midiStatus.textContent =
                inputs.length > 0 ? `MIDI: ${inputs[0].name}` : "MIDI: Listo";
            }
          };
          updateMidiStatus();
          midiAccess.onstatechange = updateMidiStatus;

          const handleMidiMessage = (msg) => {
            const [status, data1, data2] = msg.data || [];
            const cmd = status & 0xf0;
            const ch = (status & 0x0f) + 1;

            if (cmd === 0x90 && data2 > 0) {
              if (midiLearnActive && activeTab === "midi") {
                const snap = captureScrollPositions(lastArmedScrollSnap);
                midiMappingChannel = ch;
                setMappedNoteSafe(ch, midiMappingSlot, data1);
                midiLearnActive = false;
                saveWorkDraft();
                renderTab();
                restoreScrollPositions(snap);
                return;
              }
              const voiceId = `midi:${ch}:${data1}:${performance.now()}`;
              playLeadOrLeftNote(data1, data2 / 127, ch, voiceId);
              recordNoteIntoCreator(data1);
            } else if (cmd === 0x80 || (cmd === 0x90 && data2 === 0)) {
              releaseLeadOrLeftNote(data1, ch, null);
            } else if (cmd === 0xe0) {
              const bend14 = ((data2 & 0x7f) << 7) | (data1 & 0x7f);
              const normalized = (bend14 - 8192) / 8192;
              state.pitchBendSemis = normalized * 2;
              if (typeof audio.setPitchBend === "function") {
                audio.setPitchBend(normalized);
              }
            }
          };

          midiAccess.inputs.forEach((input) => {
            input.onmidimessage = handleMidiMessage;
          });
          midiAccess.onstatechange = () => {
            updateMidiStatus();
            midiAccess.inputs.forEach((input) => {
              input.onmidimessage = handleMidiMessage;
            });
          };
        })
        .catch(() => {
          if (el.midiStatus) el.midiStatus.textContent = "MIDI: No disponible";
        });
    }
  }

  removeMultiPadDomSections();
  bindEvents();
  syncActiveDrumKitFromEngine();
  syncOtsBankUi();
  buildFsb61Keyboard();
  renderTab();
})();
