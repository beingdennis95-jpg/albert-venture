// Lilith — AI Assistant for Albert Venture Design
(function () {
  'use strict';

  // ─────────────────────────────────────────────────────────────────────────
  //  CSS
  // ─────────────────────────────────────────────────────────────────────────
  var CSS = [
    '#lilith-widget{position:fixed;bottom:104px;right:24px;z-index:9998;font-family:"Inter","SF Pro Display","Segoe UI",Arial,sans-serif;font-size:14px;}',

    /* Trigger */
    '#lilith-trigger{position:relative;width:62px;height:62px;border-radius:50%;border:1.5px solid rgba(255,118,104,.38);background:linear-gradient(145deg,#1c0504,#0a0100);box-shadow:0 18px 44px rgba(0,0,0,.72);cursor:pointer;display:flex;align-items:center;justify-content:center;transition:transform .3s ease,box-shadow .3s ease,border-color .3s ease;animation:lilithRing 3.2s ease-in-out infinite;padding:0;}',
    '#lilith-trigger:hover{transform:scale(1.09);border-color:rgba(255,79,60,.7);box-shadow:0 0 0 6px rgba(255,49,40,.1),0 22px 52px rgba(0,0,0,.74);}',
    '#lilith-trigger svg{width:40px;height:40px;display:block;}',
    '@keyframes lilithRing{0%,100%{box-shadow:0 0 0 0 rgba(255,49,40,.28),0 18px 44px rgba(0,0,0,.72);}50%{box-shadow:0 0 0 9px rgba(255,49,40,.07),0 18px 44px rgba(0,0,0,.72);}}',

    /* Notif badge */
    '#lilith-notif{position:absolute;top:1px;right:1px;width:15px;height:15px;border-radius:50%;background:#ff3128;border:2.5px solid #000;box-shadow:0 0 10px rgba(255,49,40,.9);font-size:8px;font-weight:700;color:#fff;display:flex;align-items:center;justify-content:center;animation:lilithNotif 2.2s ease-in-out infinite;}',
    '@keyframes lilithNotif{0%,100%{transform:scale(1);}55%{transform:scale(1.18);}}',

    /* Panel */
    '#lilith-panel{position:absolute;bottom:78px;right:0;width:370px;max-height:570px;border-radius:22px;border:1px solid rgba(255,118,104,.22);background:linear-gradient(160deg,rgba(16,3,2,.98),rgba(5,1,1,.99));box-shadow:0 36px 90px rgba(0,0,0,.84),0 0 0 1px rgba(255,255,255,.035);backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px);display:flex;flex-direction:column;overflow:hidden;transform-origin:bottom right;transform:scale(.9) translateY(14px);opacity:0;pointer-events:none;transition:transform .34s cubic-bezier(.19,1,.22,1),opacity .28s ease;}',
    '#lilith-panel.lil-open{transform:scale(1) translateY(0);opacity:1;pointer-events:all;}',

    /* Header */
    '.lil-hdr{display:flex;align-items:center;gap:11px;padding:16px 16px 13px;border-bottom:1px solid rgba(255,255,255,.06);background:linear-gradient(135deg,rgba(38,7,4,.92),rgba(8,2,1,.92));flex-shrink:0;}',
    '.lil-hdr-av{width:40px;height:40px;border-radius:50%;border:1.5px solid rgba(255,49,40,.42);box-shadow:0 0 20px rgba(255,49,40,.22);flex-shrink:0;overflow:hidden;}',
    '.lil-hdr-av svg{width:100%;height:100%;display:block;}',
    '.lil-hdr-info{flex:1;min-width:0;}',
    '.lil-hdr-info strong{display:block;color:#fff;font-size:15px;font-weight:700;letter-spacing:.02em;}',
    '.lil-status{display:inline-flex;align-items:center;gap:6px;color:rgba(255,255,255,.52);font-size:11.5px;margin-top:2px;}',
    '.lil-dot{width:7px;height:7px;border-radius:50%;background:#4ef0a0;box-shadow:0 0 9px rgba(78,240,160,.85);flex-shrink:0;animation:lilithDot 2.2s ease-in-out infinite;}',
    '@keyframes lilithDot{0%,100%{opacity:1;}50%{opacity:.45;}}',
    '.lil-hdr-btns{display:flex;gap:7px;flex-shrink:0;}',
    '.lil-ibtn{width:34px;height:34px;border-radius:10px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.045);color:rgba(255,255,255,.68);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:background .22s,border-color .22s,color .22s;flex-shrink:0;}',
    '.lil-ibtn:hover{background:rgba(255,49,40,.16);border-color:rgba(255,49,40,.44);color:#ff3128;}',
    '.lil-ibtn svg{width:16px;height:16px;}',

    /* Messages */
    '#lil-msgs{flex:1;overflow-y:auto;padding:16px 14px 8px;display:flex;flex-direction:column;gap:10px;scrollbar-width:thin;scrollbar-color:rgba(255,49,40,.28) transparent;}',
    '#lil-msgs::-webkit-scrollbar{width:3px;}',
    '#lil-msgs::-webkit-scrollbar-thumb{background:rgba(255,49,40,.35);border-radius:99px;}',
    '.lil-msg{display:flex;align-items:flex-end;gap:8px;max-width:90%;animation:lilMsgIn .28s cubic-bezier(.19,1,.22,1) both;}',
    '@keyframes lilMsgIn{from{opacity:0;transform:translateY(8px);}to{opacity:1;transform:translateY(0);}}',
    '.lil-msg-bot{align-self:flex-start;}',
    '.lil-msg-usr{align-self:flex-end;flex-direction:row-reverse;}',
    '.lil-msg-av{width:26px;height:26px;border-radius:50%;border:1px solid rgba(255,49,40,.28);overflow:hidden;flex-shrink:0;}',
    '.lil-msg-av svg{width:100%;height:100%;display:block;}',
    '.lil-bubble{padding:10px 13px;border-radius:16px;font-size:13px;line-height:1.54;white-space:pre-wrap;word-break:break-word;}',
    '.lil-msg-bot .lil-bubble{background:linear-gradient(145deg,rgba(36,9,6,.9),rgba(10,3,2,.88));border:1px solid rgba(255,118,104,.17);color:rgba(255,255,255,.88);border-bottom-left-radius:4px;}',
    '.lil-msg-usr .lil-bubble{background:linear-gradient(145deg,#d42d24,#b82018);border:1px solid rgba(255,110,95,.22);color:#fff;border-bottom-right-radius:4px;box-shadow:0 4px 16px rgba(185,28,18,.28);}',

    /* Typing */
    '.lil-typing{display:flex;align-self:flex-start;gap:8px;align-items:flex-end;animation:lilMsgIn .28s ease both;}',
    '.lil-typing-bub{padding:12px 15px;border-radius:16px 16px 16px 4px;background:linear-gradient(145deg,rgba(36,9,6,.9),rgba(10,3,2,.88));border:1px solid rgba(255,118,104,.17);display:flex;gap:5px;align-items:center;}',
    '.lil-td{width:6px;height:6px;border-radius:50%;background:rgba(255,49,40,.72);}',
    '.lil-td:nth-child(1){animation:lilTd 1.1s ease infinite 0s;}',
    '.lil-td:nth-child(2){animation:lilTd 1.1s ease infinite .2s;}',
    '.lil-td:nth-child(3){animation:lilTd 1.1s ease infinite .4s;}',
    '@keyframes lilTd{0%,80%,100%{transform:translateY(0);opacity:.45;}40%{transform:translateY(-5px);opacity:1;}}',

    /* CTA inside bubble */
    '.lil-cta{display:inline-block;margin-top:11px;padding:9px 18px;border-radius:999px;background:linear-gradient(180deg,#ff3d34,#f63026);color:#fff!important;font-size:12.5px;font-weight:600;font-family:inherit;border:1px solid rgba(255,156,142,.18);box-shadow:0 0 22px rgba(255,68,23,.32),inset 0 1px 0 rgba(255,255,255,.22);cursor:pointer;text-decoration:none!important;transition:filter .22s;}',
    '.lil-cta:hover{filter:saturate(1.12) brightness(1.08);}',

    /* Quick replies */
    '#lil-quick{padding:5px 14px 9px;display:flex;flex-wrap:wrap;gap:7px;flex-shrink:0;}',
    '.lil-qbtn{padding:6px 13px;border-radius:999px;border:1px solid rgba(255,118,104,.24);background:rgba(255,49,40,.07);color:rgba(255,255,255,.76);font-size:12.5px;font-family:inherit;cursor:pointer;transition:background .2s,border-color .2s,color .2s;white-space:nowrap;}',
    '.lil-qbtn:hover{background:rgba(255,49,40,.18);border-color:rgba(255,79,60,.55);color:#fff;}',

    /* Input */
    '.lil-input-row{padding:11px 13px 13px;border-top:1px solid rgba(255,255,255,.055);display:flex;gap:9px;align-items:center;flex-shrink:0;background:rgba(4,1,1,.85);}',
    '#lil-input{flex:1;min-width:0;height:40px;padding:0 14px;border-radius:999px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.05);color:#fff;font-family:inherit;font-size:13.5px;outline:none;transition:border-color .22s,background .22s;}',
    '#lil-input:focus{border-color:rgba(255,79,60,.5);background:rgba(255,255,255,.07);}',
    '#lil-input::placeholder{color:rgba(255,255,255,.3);}',
    '#lil-send{width:40px;height:40px;border-radius:50%;border:none;background:linear-gradient(180deg,#ff3d34,#f63026);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;box-shadow:0 6px 18px rgba(255,48,35,.34);transition:transform .22s,filter .22s;padding:0;}',
    '#lil-send:hover{transform:scale(1.09);filter:brightness(1.1);}',
    '#lil-send svg{width:17px;height:17px;}',

    /* Call modal */
    '#lil-call{position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,.92);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0;pointer-events:none;transition:opacity .32s ease;}',
    '#lil-call.lil-call-on{opacity:1;pointer-events:all;}',
    '.lil-call-orb{position:absolute;top:50%;left:50%;width:520px;height:520px;border-radius:50%;background:radial-gradient(circle,rgba(255,49,40,.16),transparent 64%);transform:translate(-50%,-50%);animation:lilCallOrb 4.2s ease-in-out infinite alternate;pointer-events:none;}',
    '@keyframes lilCallOrb{from{opacity:.6;transform:translate(-50%,-50%) scale(1);}to{opacity:1;transform:translate(-50%,-50%) scale(1.2);}}',
    '.lil-call-rings{position:relative;width:134px;height:134px;margin-bottom:30px;flex-shrink:0;}',
    '.lil-call-ring{position:absolute;inset:0;border-radius:50%;border:1.5px solid rgba(255,49,40,.42);animation:lilCallRing 2.6s ease-out infinite;}',
    '.lil-call-ring:nth-child(2){animation-delay:.86s;}',
    '.lil-call-ring:nth-child(3){animation-delay:1.72s;}',
    '@keyframes lilCallRing{from{transform:scale(1);opacity:.8;}to{transform:scale(1.85);opacity:0;}}',
    '.lil-call-av{position:absolute;inset:12px;border-radius:50%;border:2px solid rgba(255,49,40,.5);overflow:hidden;background:linear-gradient(145deg,#1c0504,#080100);box-shadow:0 0 44px rgba(255,49,40,.28),0 0 0 4px rgba(255,49,40,.1);}',
    '.lil-call-av svg{width:100%;height:100%;display:block;}',
    '.lil-call-name{position:relative;z-index:1;font-size:30px;font-weight:600;color:#fff;letter-spacing:.01em;text-align:center;}',
    '.lil-call-sub{position:relative;z-index:1;margin-top:8px;font-size:15px;color:rgba(255,255,255,.5);text-align:center;}',
    '.lil-wave{position:relative;z-index:1;display:flex;align-items:center;gap:4px;height:38px;margin:22px 0;opacity:0;transition:opacity .5s ease;}',
    '.lil-wave.lil-show{opacity:1;}',
    '.lil-wb{width:4px;border-radius:2px;background:#ff3128;animation:lilWave 1s ease-in-out infinite;}',
    '.lil-wb:nth-child(1){height:10px;animation-delay:0s;}',
    '.lil-wb:nth-child(2){height:22px;animation-delay:.1s;}',
    '.lil-wb:nth-child(3){height:32px;animation-delay:.2s;}',
    '.lil-wb:nth-child(4){height:18px;animation-delay:.3s;}',
    '.lil-wb:nth-child(5){height:28px;animation-delay:.4s;}',
    '.lil-wb:nth-child(6){height:14px;animation-delay:.5s;}',
    '.lil-wb:nth-child(7){height:24px;animation-delay:.3s;}',
    '.lil-wb:nth-child(8){height:12px;animation-delay:.15s;}',
    '@keyframes lilWave{0%,100%{transform:scaleY(.45);opacity:.55;}50%{transform:scaleY(1);opacity:1;}}',
    '.lil-call-msg{position:relative;z-index:1;max-width:310px;text-align:center;color:rgba(255,255,255,.7);font-size:14px;line-height:1.56;margin-top:18px;opacity:0;transition:opacity .5s ease .2s;}',
    '.lil-call-msg.lil-show{opacity:1;}',
    '.lil-call-acts{position:relative;z-index:1;display:flex;gap:18px;margin-top:22px;align-items:center;flex-wrap:wrap;justify-content:center;}',
    '.lil-ca-btn{display:flex;align-items:center;justify-content:center;cursor:pointer;border:none;font-family:inherit;transition:transform .25s,filter .25s;}',
    '.lil-ca-btn:hover{transform:scale(1.1);filter:brightness(1.12);}',
    '.lil-end-btn{width:66px;height:66px;border-radius:50%;background:linear-gradient(145deg,#cc1f1f,#a81414);box-shadow:0 8px 28px rgba(170,18,18,.52);color:#fff;}',
    '.lil-end-btn svg{width:27px;height:27px;}',
    '.lil-book-btn{height:46px;border-radius:999px;padding:0 22px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18)!important;color:#fff;font-size:13px;font-weight:600;opacity:0;pointer-events:none;transition:opacity .5s ease,transform .25s,filter .25s;}',
    '.lil-book-btn.lil-show{opacity:1;pointer-events:all;}',

    /* Responsive */
    '@media(max-width:480px){#lilith-widget{bottom:100px;right:12px;}#lilith-panel{width:calc(100vw - 24px);bottom:74px;right:0;}}',
  ].join('');

  // ─────────────────────────────────────────────────────────────────────────
  //  Avatar SVG
  // ─────────────────────────────────────────────────────────────────────────
  var AV = '<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<circle cx="24" cy="24" r="24" fill="#0e0303"/>' +
    '<circle cx="24" cy="24" r="21.5" fill="none" stroke="rgba(255,49,40,.22)" stroke-width=".6"/>' +
    '<line x1="8" y1="24" x2="12.5" y2="24" stroke="rgba(255,49,40,.3)" stroke-width=".7"/>' +
    '<line x1="35.5" y1="24" x2="40" y2="24" stroke="rgba(255,49,40,.3)" stroke-width=".7"/>' +
    '<line x1="24" y1="8" x2="24" y2="12.5" stroke="rgba(255,49,40,.3)" stroke-width=".7"/>' +
    '<rect x="15" y="19" width="6" height="3" rx="1.5" fill="#ff3128"/>' +
    '<rect x="27" y="19" width="6" height="3" rx="1.5" fill="#ff3128"/>' +
    '<line x1="24" y1="22.5" x2="24" y2="26.5" stroke="rgba(255,49,40,.38)" stroke-width=".9"/>' +
    '<path d="M18 29.5 Q24 34 30 29.5" stroke="#ff3128" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
    '<path d="M20.5 13.5 L24 9.5 L27.5 13.5" stroke="rgba(255,49,40,.5)" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<circle cx="24" cy="9.5" r="1.6" fill="#ff3128" opacity=".85"/>' +
    '</svg>';

  // ─────────────────────────────────────────────────────────────────────────
  //  Intent / Response database
  // ─────────────────────────────────────────────────────────────────────────
  var INTENTS = [
    {
      kw: ['hello','hi ','hey ','greetings','good morning','good evening','good afternoon','howdy','sup '],
      text: 'Hello! Great to meet you.\n\nI can tell you about our services, share case study results, or connect you with the Albert Venture Design team for a consultation.\n\nWhat are you working on?'
    },
    {
      kw: ['service','offer','what do you do','capabilit','provide','what can'],
      text: 'Albert Venture Design offers six core services:\n\n• AI Product Strategy — roadmaps & launch plans\n• Intelligent Automation — workflows & AI agents\n• AI Websites & Apps — cinematic digital products\n• Custom GPT Systems — bespoke AI assistants\n• Decision Dashboards — executive analytics views\n• Growth Intelligence — funnels & insight engines\n\nWhich area interests you most?'
    },
    {
      kw: ['price','cost','budget','how much','pricing','rate','investment','fee','charge'],
      text: 'Investment ranges depend on scope and timeline:\n\n💡 Strategy Sprint — from $10k\n⚙️ Automation Build — $10k – $50k\n🌐 Website or App — $25k – $75k+\n🚀 Full AI System — $75k+\n\nThe fastest path to an accurate number is a 30-minute discovery call. Shall I connect you?',
      cta: { label: 'Book a Discovery Call', href: 'consultation.html' }
    },
    {
      kw: ['process','how do you work','how does it work','approach','phase','step','engage'],
      text: 'Our process runs in five stages:\n\n01 Discover — map business, users & AI opportunity\n02 Strategize — define architecture & launch path\n03 Build — design, prototype & develop\n04 Deploy — launch with QA & analytics\n05 Optimize — improve with real usage data\n\nEvery engagement starts with a focused 30-minute discovery call.',
      cta: { label: 'Start the Discovery', href: 'discovery-call.html' }
    },
    {
      kw: ['case stud','result','outcome','example','portfolio','proof','past work','achieve'],
      text: 'Some standout outcomes from recent engagements:\n\n📊 70% less manual work — ops workflow automation\n⚡ 2.5x productivity lift — enterprise command system\n🚀 40% faster launch — AI strategy sprint\n💬 85% support automated — custom GPT system\n📈 3x conversion rate — cinematic product redesign\n\nWant to see the full breakdown?',
      cta: { label: 'View Case Studies', href: 'case-studies.html' }
    },
    {
      kw: ['automat','crm','workflow','repetit','agent','manual work'],
      text: 'Intelligent Automation is one of our most impactful services. We build:\n\n• CRM automation & lead workflows\n• AI agents for support & internal ops\n• Document processing & routing\n• System integrations (Slack, HubSpot, Notion…)\n• Automated reporting & insight delivery\n\nMost clients see 60–80% reduction in manual work within 90 days.',
      cta: { label: 'Explore Automation', href: 'intelligent-automation.html' }
    },
    {
      kw: ['strateg','roadmap','product plan','product idea','vision','concept','mvp'],
      text: 'AI Product Strategy is where most engagements begin. We help you:\n\n• Map the highest-value AI opportunity\n• Define product architecture & model touchpoints\n• Build a phased launch roadmap\n• Specify the MVP before any code is written\n\nIf you have an idea but aren\'t sure how to execute it, this is the right starting point.',
      cta: { label: 'Explore Strategy', href: 'ai-product-strategy.html' }
    },
    {
      kw: ['dashboard','kpi','data','report','metric','executive','analytics'],
      text: 'Decision Dashboards give leadership real-time visibility without the noise:\n\n• KPI rooms tailored per team (sales, ops, growth)\n• AI-generated summaries & anomaly detection\n• Real-time alerts before problems escalate\n• Board-ready executive scorecards\n\nOne client reduced weekly reporting effort by 80% in their first month.',
      cta: { label: 'Explore Dashboards', href: 'decision-dashboards.html' }
    },
    {
      kw: ['website','web design','app ','landing page','saas','interface','ui ','ux ','design'],
      text: 'Our AI Websites & Apps service covers everything from marketing sites to complex product portals:\n\n• Brand-forward, conversion-focused websites\n• SaaS dashboards & product portals\n• AI-enhanced interactions baked into the UX\n• Mobile-first, performance-optimized builds\n\nCinematic on the surface — intelligent underneath.',
      cta: { label: 'Explore Web & Apps', href: 'ai-websites-apps.html' }
    },
    {
      kw: ['gpt','chatbot','chat bot','copilot','custom ai','knowledge','support bot','llm'],
      text: 'Custom GPT Systems are one of our most popular offerings:\n\n• Knowledge assistants trained on your docs\n• Sales agents that qualify & route leads\n• Support bots that resolve tickets automatically\n• Internal copilots for ops teams\n\nOne client automated 85% of support tickets with a custom GPT we built in 6 weeks.',
      cta: { label: 'Explore GPT Systems', href: 'services.html' }
    },
    {
      kw: ['growth','lead scor','funnel','conversion','marketing','acquisition','experiment'],
      text: 'Growth Intelligence turns your data into a competitive edge:\n\n• AI lead scoring & qualification\n• Personalized funnel experiences\n• Experimentation & A/B systems\n• Real-time insight engines\n\nWe don\'t just build the system — we help you read and act on what it tells you.'
    },
    {
      kw: ['contact','reach','email','speak to','talk to','human','team member'],
      text: 'You can reach the Albert Venture Design team at:\n\n📧 hello@albertventure.design\n\nOr book a consultation directly — it\'s the fastest path to a focused conversation.',
      cta: { label: 'Book a Consultation', href: 'consultation.html' }
    },
    {
      kw: ['book','schedule','appointment','consultation','meeting','talk','call'],
      text: 'I\'ll connect you with the booking form — it takes about 3 minutes and gives our team everything they need to prepare a high-quality first call for you.',
      cta: { label: 'Book a Consultation', href: 'consultation.html' }
    },
    {
      kw: ['thank','thanks','appreciate','helpful','great'],
      text: 'Happy to help! If there\'s anything else you\'d like to explore — services, case studies, or getting a call booked — I\'m right here.'
    },
    {
      kw: ['who are you','what are you','your name','lilith','about you','are you ai','are you a bot'],
      text: 'I\'m Lilith — the AI assistant for Albert Venture Design. I\'m here to help you understand our services, find relevant case studies, and connect you with the team when you\'re ready to move forward.\n\nThink of me as your first point of contact before the consultation.'
    },
    {
      kw: ['launch support','after launch','post launch','support after'],
      text: 'Our Launch Support service keeps your system performing after go-live:\n\n• QA and edge-case testing before release\n• Team training & operating documentation\n• Performance monitoring & alerting\n• Post-launch iteration cycles\n\nWe don\'t ship and disappear.',
      cta: { label: 'Explore Launch Support', href: 'launch-support.html' }
    }
  ];

  var FALLBACKS = [
    'I want to make sure I give you the most relevant answer. Could you share a bit more context about what you\'re trying to build or solve?',
    'That\'s a great question. For a tailored answer, the fastest path is a 30-minute discovery call with our team. Want to book one?',
    'Let me point you to the right resource. You can browse our services, read case studies, or book a discovery call — whatever fits best right now.'
  ];
  var fbIdx = 0;

  function respond(text) {
    var lower = text.toLowerCase();
    for (var i = 0; i < INTENTS.length; i++) {
      var intent = INTENTS[i];
      for (var j = 0; j < intent.kw.length; j++) {
        if (lower.indexOf(intent.kw[j]) !== -1) {
          return { text: intent.text, cta: intent.cta };
        }
      }
    }
    var fb = { text: FALLBACKS[fbIdx % FALLBACKS.length] };
    fbIdx++;
    return fb;
  }

  // ─────────────────────────────────────────────────────────────────────────
  //  Mount
  // ─────────────────────────────────────────────────────────────────────────
  function mount() {
    // Inject CSS
    var s = document.createElement('style');
    s.textContent = CSS;
    document.head.appendChild(s);

    // Build widget HTML
    var root = document.createElement('div');
    root.innerHTML = [
      '<div id="lilith-widget">',
        '<button id="lilith-trigger" aria-label="Chat with Lilith, AI Assistant" aria-expanded="false">',
          AV,
          '<span id="lilith-notif" aria-hidden="true">1</span>',
        '</button>',
        '<div id="lilith-panel" role="dialog" aria-label="Lilith AI Assistant">',
          '<div class="lil-hdr">',
            '<div class="lil-hdr-av">' + AV + '</div>',
            '<div class="lil-hdr-info">',
              '<strong>Lilith</strong>',
              '<div class="lil-status"><span class="lil-dot"></span>AI Assistant &middot; Online</div>',
            '</div>',
            '<div class="lil-hdr-btns">',
              '<button class="lil-ibtn" id="lil-call-trig" title="Start a call">',
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.95 10.5a19.79 19.79 0 01-3-8.61A2 2 0 012.9 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11l-1.27 1.27a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>',
              '</button>',
              '<button class="lil-ibtn" id="lil-close" title="Close">',
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
              '</button>',
            '</div>',
          '</div>',
          '<div id="lil-msgs" role="log" aria-live="polite"></div>',
          '<div id="lil-quick"></div>',
          '<div class="lil-input-row">',
            '<input id="lil-input" type="text" placeholder="Message Lilith…" autocomplete="off" maxlength="500"/>',
            '<button id="lil-send" title="Send">',
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
            '</button>',
          '</div>',
        '</div>',
      '</div>',

      /* Call modal */
      '<div id="lil-call" role="dialog" aria-label="Call with Lilith" aria-modal="true">',
        '<div class="lil-call-orb"></div>',
        '<div class="lil-call-rings">',
          '<div class="lil-call-ring"></div>',
          '<div class="lil-call-ring"></div>',
          '<div class="lil-call-ring"></div>',
          '<div class="lil-call-av">' + AV + '</div>',
        '</div>',
        '<div class="lil-call-name">Lilith</div>',
        '<div class="lil-call-sub" id="lil-call-sub">Connecting…</div>',
        '<div class="lil-wave" id="lil-wave">',
          '<div class="lil-wb"></div><div class="lil-wb"></div><div class="lil-wb"></div>',
          '<div class="lil-wb"></div><div class="lil-wb"></div><div class="lil-wb"></div>',
          '<div class="lil-wb"></div><div class="lil-wb"></div>',
        '</div>',
        '<div class="lil-call-msg" id="lil-call-msg">',
          'Hi, I\'m Lilith. I\'m your direct line to Albert Venture Design. Ready to book a focused consultation with the team?',
        '</div>',
        '<div class="lil-call-acts">',
          '<button class="lil-ca-btn lil-book-btn" id="lil-book-btn">Book a Consultation</button>',
          '<button class="lil-ca-btn lil-end-btn" id="lil-end-btn" title="End call">',
            '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/></svg>',
          '</button>',
        '</div>',
      '</div>'
    ].join('');

    document.body.appendChild(root);

    // ── DOM refs
    var trigger   = document.getElementById('lilith-trigger');
    var panel     = document.getElementById('lilith-panel');
    var closeBtn  = document.getElementById('lil-close');
    var msgs      = document.getElementById('lil-msgs');
    var quickWrap = document.getElementById('lil-quick');
    var inp       = document.getElementById('lil-input');
    var sendBtn   = document.getElementById('lil-send');
    var notif     = document.getElementById('lilith-notif');
    var callTrig  = document.getElementById('lil-call-trig');
    var callModal = document.getElementById('lil-call');
    var callSub   = document.getElementById('lil-call-sub');
    var callWave  = document.getElementById('lil-wave');
    var callMsg   = document.getElementById('lil-call-msg');
    var bookBtn   = document.getElementById('lil-book-btn');
    var endBtn    = document.getElementById('lil-end-btn');

    var isOpen   = false;
    var isBusy   = false;
    var QUICK    = ['Our Services', 'Pricing Info', 'Case Studies', 'Book a Call'];

    // ── Open / Close panel
    function openPanel() {
      isOpen = true;
      panel.classList.add('lil-open');
      trigger.setAttribute('aria-expanded', 'true');
      notif.style.display = 'none';
      setTimeout(function(){ inp.focus(); }, 340);
    }
    function closePanel() {
      isOpen = false;
      panel.classList.remove('lil-open');
      trigger.setAttribute('aria-expanded', 'false');
    }
    trigger.addEventListener('click', function() { isOpen ? closePanel() : openPanel(); });
    closeBtn.addEventListener('click', closePanel);

    // ── Greeting (delayed for realism)
    setTimeout(function () {
      addBot('Hi there! I\'m Lilith, your AI guide at Albert Venture Design. Ask me anything about our services, results, or how to get started.');
      renderQuick();
    }, 600);

    // ── Message helpers
    function addBot(text, cta) {
      var wrap = document.createElement('div');
      wrap.className = 'lil-msg lil-msg-bot';

      var av = document.createElement('div');
      av.className = 'lil-msg-av';
      av.innerHTML = AV;

      var bub = document.createElement('div');
      bub.className = 'lil-bubble';
      bub.textContent = text;

      if (cta) {
        var a = document.createElement('a');
        a.className = 'lil-cta';
        a.textContent = cta.label;
        a.href = cta.href;
        bub.appendChild(document.createElement('br'));
        bub.appendChild(document.createElement('br'));
        bub.appendChild(a);
      }

      wrap.appendChild(av);
      wrap.appendChild(bub);
      msgs.appendChild(wrap);
      scroll();
    }

    function addUser(text) {
      var wrap = document.createElement('div');
      wrap.className = 'lil-msg lil-msg-usr';
      var bub = document.createElement('div');
      bub.className = 'lil-bubble';
      bub.textContent = text;
      wrap.appendChild(bub);
      msgs.appendChild(wrap);
      scroll();
    }

    function showTyping() {
      isBusy = true;
      var t = document.createElement('div');
      t.className = 'lil-typing';
      t.id = 'lil-typing';
      var av = document.createElement('div');
      av.className = 'lil-msg-av';
      av.innerHTML = AV;
      var bub = document.createElement('div');
      bub.className = 'lil-typing-bub';
      bub.innerHTML = '<div class="lil-td"></div><div class="lil-td"></div><div class="lil-td"></div>';
      t.appendChild(av);
      t.appendChild(bub);
      msgs.appendChild(t);
      scroll();
    }

    function hideTyping() {
      isBusy = false;
      var t = document.getElementById('lil-typing');
      if (t) t.parentNode.removeChild(t);
    }

    function scroll() {
      msgs.scrollTop = msgs.scrollHeight;
    }

    function renderQuick() {
      quickWrap.innerHTML = '';
      QUICK.forEach(function (label) {
        var b = document.createElement('button');
        b.className = 'lil-qbtn';
        b.textContent = label;
        b.addEventListener('click', function () { send(label); });
        quickWrap.appendChild(b);
      });
    }

    // ── Send
    function send(rawText) {
      var text = rawText.trim();
      if (!text || isBusy) return;
      quickWrap.innerHTML = '';
      addUser(text);
      inp.value = '';
      showTyping();
      var delay = 700 + Math.random() * 600;
      setTimeout(function () {
        hideTyping();
        var r = respond(text);
        addBot(r.text, r.cta);
      }, delay);
    }

    sendBtn.addEventListener('click', function () { send(inp.value); });
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(inp.value); }
    });

    // ── Call flow
    function resetCall() {
      callSub.textContent = 'Connecting…';
      callWave.classList.remove('lil-show');
      callMsg.classList.remove('lil-show');
      bookBtn.classList.remove('lil-show');
    }

    callTrig.addEventListener('click', function () {
      // Try to open the ElevenLabs voice agent widget first
      var elWidget = document.querySelector('elevenlabs-convai');
      if (elWidget) {
        try {
          // Attempt to click the widget's internal trigger button
          if (elWidget.shadowRoot) {
            var elBtn = elWidget.shadowRoot.querySelector('button');
            if (elBtn) { elBtn.click(); return; }
          }
          // Some versions expose an open/expand method
          if (typeof elWidget.expand === 'function') { elWidget.expand(); return; }
          if (typeof elWidget.open   === 'function') { elWidget.open();   return; }
        } catch (e) { /* fall through */ }
      }
      // Fallback: simulated call modal (if ElevenLabs widget not loaded yet)
      resetCall();
      callModal.classList.add('lil-call-on');
      setTimeout(function () {
        callSub.textContent = 'Connected';
        callWave.classList.add('lil-show');
      }, 2400);
      setTimeout(function () {
        callMsg.classList.add('lil-show');
        bookBtn.classList.add('lil-show');
      }, 4200);
    });

    function endCall() {
      callModal.classList.remove('lil-call-on');
    }

    endBtn.addEventListener('click', endCall);
    bookBtn.addEventListener('click', function () {
      endCall();
      window.location.href = 'consultation.html';
    });
    callModal.addEventListener('click', function (e) {
      if (e.target === callModal) endCall();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
