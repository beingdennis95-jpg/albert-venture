// widget-brand.js — AVD Branded Voice Widget for Albert Venture Design
(function () {
  'use strict';

  // ─────────────────────────────────────────────────────────────────────────
  //  CSS — hides default ElevenLabs button, mounts branded widget
  // ─────────────────────────────────────────────────────────────────────────
  var CSS = [
    /* Push the ElevenLabs custom element off-screen — it stays in DOM so
       JS can still dispatch events into its shadow root                   */
    'elevenlabs-convai{position:fixed!important;bottom:-400px!important;right:0!important;width:60px!important;height:60px!important;opacity:0!important;pointer-events:none!important;z-index:9990!important;}',

    /* ── Widget shell ── */
    '#avd-widget{position:fixed;bottom:24px;right:24px;z-index:9997;width:238px;border:1px solid rgba(255,118,104,.24);border-radius:22px;overflow:hidden;',
    'background:radial-gradient(circle at 76% 18%,rgba(255,49,40,.18),transparent 54%),',
    'linear-gradient(152deg,rgba(22,4,2,.97),rgba(5,1,1,.99));',
    'box-shadow:0 0 0 1px rgba(255,255,255,.04),0 30px 68px rgba(0,0,0,.76),0 0 52px rgba(255,52,20,.12);',
    'backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);',
    'font-family:"Inter","SF Pro Display","Segoe UI",Arial,sans-serif;',
    'transition:box-shadow .34s ease,transform .34s ease;}',

    '#avd-widget:hover{box-shadow:0 0 0 1px rgba(255,90,70,.1),0 34px 76px rgba(0,0,0,.8),0 0 70px rgba(255,60,20,.2);transform:translateY(-3px);}',

    /* Circuit grid overlay — matches .section::before */
    '#avd-widget::before{content:"";position:absolute;inset:0;pointer-events:none;z-index:0;',
    'background:linear-gradient(90deg,rgba(255,255,255,.022) 1px,transparent 1px),',
    'linear-gradient(rgba(255,255,255,.016) 1px,transparent 1px);',
    'background-size:28px 28px;',
    'mask-image:radial-gradient(circle at 50% 38%,black,transparent 72%);}',

    /* Top red accent line */
    '#avd-widget::after{content:"";position:absolute;top:0;left:20%;right:20%;height:1px;',
    'background:linear-gradient(90deg,transparent,rgba(255,80,40,.55),transparent);pointer-events:none;z-index:0;}',

    /* ── Inner padding ── */
    '.avd-inner{position:relative;z-index:1;padding:18px 20px 20px;}',

    /* ── Status row ── */
    '.avd-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;}',

    '.avd-pill{display:inline-flex;align-items:center;gap:6px;padding:4px 10px 4px 8px;',
    'border-radius:999px;border:1px solid rgba(78,240,160,.22);background:rgba(78,240,160,.07);}',

    '.avd-dot{width:6px;height:6px;border-radius:50%;background:#4ef0a0;',
    'box-shadow:0 0 9px rgba(78,240,160,.9);animation:avdDot 2.3s ease-in-out infinite;}',
    '@keyframes avdDot{0%,100%{opacity:1;}55%{opacity:.3;}}',

    '.avd-dot-lbl{color:rgba(78,240,160,.88);font-size:10px;font-weight:700;',
    'text-transform:uppercase;letter-spacing:.07em;}',

    '.avd-brand{color:rgba(255,255,255,.25);font-size:9.5px;font-weight:700;',
    'text-transform:uppercase;letter-spacing:.09em;}',

    /* ── Heading ── */
    '.avd-heading{margin:0 0 4px;color:#fff;font-size:19px;font-weight:600;',
    'letter-spacing:-.014em;line-height:1.18;',
    'text-shadow:0 2px 16px rgba(0,0,0,.72);}',

    '.avd-sub{margin:0 0 16px;color:rgba(255,255,255,.44);font-size:12px;line-height:1.4;}',

    /* ── Call button — mirrors .button-hot ── */
    '.avd-btn{width:100%;height:46px;display:flex;align-items:center;justify-content:center;gap:8px;',
    'border:1px solid rgba(255,156,142,.2);border-radius:999px;',
    'background:linear-gradient(180deg,#ff3d34,#f63026);color:#fff;',
    'font-family:inherit;font-size:14px;font-weight:600;letter-spacing:.01em;cursor:pointer;',
    'box-shadow:0 0 32px rgba(255,60,20,.44),inset 0 1px 0 rgba(255,255,255,.26);',
    'transition:filter .25s ease,transform .22s ease,box-shadow .25s ease;}',

    '.avd-btn:hover{filter:brightness(1.1) saturate(1.08);transform:translateY(-1px);',
    'box-shadow:0 0 46px rgba(255,60,20,.6),inset 0 1px 0 rgba(255,255,255,.26);}',

    '.avd-btn:active{transform:translateY(0);filter:brightness(.95);}',

    '.avd-btn svg{width:15px;height:15px;flex-shrink:0;}',

    /* ── Divider + footer ── */
    '.avd-divider{width:100%;height:1px;background:rgba(255,255,255,.06);margin:14px 0 12px;}',

    '.avd-footer{display:flex;align-items:center;gap:6px;color:rgba(255,255,255,.28);font-size:10.5px;}',

    '.avd-footer svg{width:10px;height:10px;flex-shrink:0;color:rgba(255,80,40,.55);}',

    /* ── Responsive ── */
    '@media(max-width:480px){',
    '#avd-widget{bottom:16px;right:16px;width:calc(100vw - 32px);max-width:280px;}',
    '}',
  ].join('');

  // ─────────────────────────────────────────────────────────────────────────
  //  Mount
  // ─────────────────────────────────────────────────────────────────────────
  function mount() {
    // Inject CSS
    var st = document.createElement('style');
    st.id = 'avd-widget-style';
    st.textContent = CSS;
    document.head.appendChild(st);

    // Build widget HTML
    var wrap = document.createElement('div');
    wrap.id = 'avd-widget';
    wrap.setAttribute('role', 'complementary');
    wrap.setAttribute('aria-label', 'AI voice assistant');
    wrap.innerHTML = [
      '<div class="avd-inner">',
        '<div class="avd-top">',
          '<div class="avd-pill">',
            '<span class="avd-dot"></span>',
            '<span class="avd-dot-lbl">AI Online</span>',
          '</div>',
          '<span class="avd-brand">AVD</span>',
        '</div>',
        '<p class="avd-heading">Need help?</p>',
        '<p class="avd-sub">Speak with our AI assistant instantly.</p>',
        '<button class="avd-btn" id="avd-call-btn" aria-label="Start a voice call with the AI assistant">',
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">',
            '<path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.95 10.5a19.79 19.79 0 01-3-8.61A2 2 0 012.9 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.86 5.1a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>',
          '</svg>',
          'Start a call',
        '</button>',
        '<div class="avd-divider"></div>',
        '<div class="avd-footer">',
          '<svg viewBox="0 0 24 24" fill="currentColor">',
            '<circle cx="12" cy="12" r="2.5"/>',
            '<path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12"/>',
          '</svg>',
          'Albert Venture AI',
        '</div>',
      '</div>',
    ].join('');
    document.body.appendChild(wrap);

    // ── Wire call button → ElevenLabs shadow DOM ──────────────────────────
    var btn = document.getElementById('avd-call-btn');
    if (!btn) return;

    btn.addEventListener('click', function () {
      var el = document.querySelector('elevenlabs-convai');
      if (!el) return;

      // Temporarily restore pointer-events so the dispatch registers
      el.style.setProperty('pointer-events', 'all', 'important');

      var dispatched = false;

      // Strategy 1: click the shadow DOM button
      try {
        var root = el.shadowRoot;
        if (root) {
          // Try common button selectors
          var selectors = ['button', '[role="button"]', 'button[type="button"]', '.convai-button', '#convai-button'];
          for (var i = 0; i < selectors.length; i++) {
            var inner = root.querySelector(selectors[i]);
            if (inner) {
              inner.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window }));
              dispatched = true;
              break;
            }
          }
        }
      } catch (e) {}

      // Strategy 2: call known element methods
      if (!dispatched) {
        var methods = ['startSession', 'startCall', 'open', 'expand', 'show'];
        for (var m = 0; m < methods.length; m++) {
          if (typeof el[methods[m]] === 'function') {
            try { el[methods[m]](); dispatched = true; break; } catch (e) {}
          }
        }
      }

      // Strategy 3: dispatch custom events the widget might listen for
      if (!dispatched) {
        var evts = ['open', 'start', 'activate', 'convai:open'];
        for (var v = 0; v < evts.length; v++) {
          el.dispatchEvent(new CustomEvent(evts[v], { bubbles: true, cancelable: true }));
        }
      }

      // Re-hide pointer events after a brief window
      setTimeout(function () {
        el.style.setProperty('pointer-events', 'none', 'important');
      }, 800);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
