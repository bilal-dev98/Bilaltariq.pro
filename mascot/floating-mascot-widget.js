(() => {
  if (document.getElementById("bilal-mascot-root")) return;

  const scriptEl = document.currentScript;
  const baseUrl = scriptEl && scriptEl.src
    ? scriptEl.src.substring(0, scriptEl.src.lastIndexOf("/") + 1)
    : "/";
  const imgSrc = (scriptEl && scriptEl.dataset.img) || (baseUrl + "mascot-cutout.png");

  const qaKnowledge = [
    {
      keys: ["video", "make", "ugc", "service", "brand", "do", "edit", "reel", "whiteboard", "gaming", "documentary", "health", "ai"],
      a: "I offer Video Editing (Whiteboard, Motion Graphics, Gaming, Talking Head, Documentary & Health), Reels Editing, high-converting UGC Ads, and Personal Branding with AI Content Automation — backed by 200+ edited videos and 50M+ views."
    },
    {
      keys: ["9:16", "16:9", "format", "ratio", "tiktok", "instagram", "youtube", "vertical", "short", "long"],
      a: "Yes! I deliver 9:16 vertical cuts for Instagram Reels, TikTok & YouTube Shorts, plus 16:9 widescreen edits for YouTube long-form, whiteboard explainers, and landing pages."
    },
    {
      keys: ["fast", "turnaround", "time", "long", "days", "deliver"],
      a: "Typical turnaround is 48 to 72 hours after receiving your brief or raw footage, including hook pacing, kinetic captions, color grading, and clean sound design."
    },
    {
      keys: ["book", "start", "dm", "contact", "price", "cost", "hire", "email", "whatsapp", "call", "quote"],
      a: "Reach out anytime at Mrbilalgfx@gmail.com or WhatsApp / call +923099162733 (or use the Quick Project Brief form below) with your video links and goals for a custom quote!"
    }
  ];

  const host = document.createElement("div");
  host.id = "bilal-mascot-root";
  host.style.cssText = "position:fixed;right:22px;bottom:22px;z-index:999999;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;";
  const shadow = host.attachShadow({ mode: "open" });

  shadow.innerHTML = `
    <style>
      * { box-sizing: border-box; margin: 0; padding: 0; }
      .serif-italic { font-family: Georgia, "Times New Roman", serif; font-style: italic; font-weight: 400; }

      .launcher-wrap { display: flex; align-items: center; gap: 10px; justify-content: flex-end; }
      .tooltip {
        padding: 8px 14px; border-radius: 999px;
        background: rgba(255,255,255,0.88); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
        border: 1px solid rgba(0,0,0,0.08); color: #0A0A0A; font-size: 13px; font-weight: 600;
        box-shadow: 0 12px 28px rgba(0,0,0,0.12); cursor: pointer; transition: transform .18s ease, opacity .18s ease;
      }
      .tooltip:hover { transform: translateY(-2px); }

      .launcher {
        position: relative; width: 78px; height: 78px; border-radius: 999px; cursor: pointer;
        background: radial-gradient(circle at 50% 35%, #FFFFFF 0%, #EDEEEC 80%);
        border: 2px solid rgba(255,255,255,0.95);
        box-shadow: 0 18px 40px rgba(0,0,0,0.22), inset 0 1px 2px #fff;
        overflow: hidden; perspective: 500px; transition: transform .18s ease, box-shadow .18s ease;
      }
      .launcher:hover { transform: scale(1.06) translateY(-2px); box-shadow: 0 22px 46px rgba(0,0,0,0.26); }
      .launcher-rig { width: 100%; height: 100%; position: relative; animation: breathe 4s ease-in-out infinite; }
      .launcher img { width: 100%; height: 100%; object-fit: cover; object-position: center 12%; display: block; pointer-events: none; }
      .badge-dot {
        position: absolute; top: 5px; right: 5px; width: 12px; height: 12px; border-radius: 999px;
        background: #D07759; border: 2px solid #FFFFFF; z-index: 5;
        animation: pulse 1.8s infinite;
      }

      .panel {
        position: absolute; right: 0; bottom: 92px; width: 356px; max-width: calc(100vw - 32px);
        background: linear-gradient(155deg, rgba(255,255,255,0.88), rgba(246,246,246,0.78));
        backdrop-filter: blur(24px) saturate(170%); -webkit-backdrop-filter: blur(24px) saturate(170%);
        border: 1.5px solid rgba(255,255,255,0.95); border-radius: 26px;
        box-shadow: 0 28px 64px rgba(0,0,0,0.22), inset 0 1px 1px #fff;
        padding: 16px; color: #0A0A0A;
        opacity: 0; transform: translateY(16px) scale(0.96); pointer-events: none;
        transition: all 0.24s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .panel.open { opacity: 1; transform: translateY(0) scale(1); pointer-events: auto; }

      .panel-head {
        display: flex; align-items: center; gap: 12px; padding-bottom: 12px;
        border-bottom: 1px solid rgba(0,0,0,0.08);
      }
      .avatar-stage {
        position: relative; width: 68px; height: 68px; border-radius: 18px; flex-shrink: 0;
        background: radial-gradient(circle at 50% 40%, #fff 0%, #EDEEEC 85%);
        border: 1px solid rgba(0,0,0,0.06); overflow: hidden; perspective: 400px;
      }
      .avatar-rig { width: 100%; height: 100%; position: relative; animation: breathe 4s ease-in-out infinite; }
      .avatar-rig.talking { animation: talkBob 0.32s ease-in-out infinite alternate; }
      .avatar-rig img { width: 100%; height: 100%; object-fit: cover; object-position: center 10%; display: block; }
      .face-svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }

      .head-meta { flex: 1; min-width: 0; }
      .head-title { font-size: 16px; font-weight: 800; letter-spacing: -0.02em; }
      .head-sub { font-size: 12px; color: #6B7280; margin-top: 2px; }
      .head-btns { display: flex; align-items: center; gap: 6px; }
      .icon-btn {
        border: 1px solid rgba(0,0,0,0.1); background: rgba(255,255,255,0.85); color: #0A0A0A;
        border-radius: 999px; font-size: 11px; font-weight: 600; padding: 5px 9px; cursor: pointer;
      }
      .icon-btn.on { background: #050505; color: #fff; border-color: #050505; }

      .answer-box {
        margin: 12px 0; padding: 12px 14px; border-radius: 16px;
        background: rgba(255,255,255,0.86); border: 1px solid rgba(0,0,0,0.06);
        font-size: 13px; line-height: 1.5; color: #18181B; min-height: 76px;
      }
      .chips { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
      .chip {
        padding: 6px 10px; border-radius: 999px; font-size: 11.5px; font-weight: 600;
        border: 1px solid rgba(0,0,0,0.1); background: rgba(255,255,255,0.85); color: #0A0A0A;
        cursor: pointer; transition: all 0.15s ease;
      }
      .chip:hover, .chip.active { background: #050505; color: #fff; border-color: #050505; }

      .ask-row { display: flex; gap: 6px; }
      .ask-input {
        flex: 1; padding: 9px 12px; border-radius: 12px; font-size: 12.5px;
        border: 1px solid rgba(0,0,0,0.12); background: rgba(255,255,255,0.92); outline: none;
      }
      .ask-input:focus { border-color: #D07759; }
      .ask-btn {
        padding: 9px 14px; border-radius: 12px; border: none; background: #D07759;
        color: #fff; font-size: 12.5px; font-weight: 700; cursor: pointer;
      }

      @keyframes breathe { 0%,100%{transform:translateY(0) scale(1)} 50%{transform:translateY(-2.5px) scale(1.015)} }
      @keyframes talkBob { 0%{transform:translateY(0) rotate(-1deg) scale(1.02)} 100%{transform:translateY(-3px) rotate(1deg) scale(1.03)} }
      @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(1.22)} }
    </style>

    <div class="panel" id="panel">
      <div class="panel-head">
        <div class="avatar-stage">
          <div class="avatar-rig" id="rig">
            <img src="${imgSrc}" alt="Bilal 3D Mascot" />
            <svg class="face-svg" viewBox="0 0 600 600">
              <g id="eyelids" opacity="0">
                <path d="M244 174 Q266 156 288 174 Q266 186 244 174 Z" fill="#E39C7B"/>
                <path d="M245 175 Q266 184 287 175" stroke="#1B110D" stroke-width="3.2" fill="none" stroke-linecap="round"/>
                <path d="M313 172 Q335 154 357 172 Q335 184 313 172 Z" fill="#E39C7B"/>
                <path d="M314 173 Q335 182 356 173" stroke="#1B110D" stroke-width="3.2" fill="none" stroke-linecap="round"/>
              </g>
              <g id="talkMouth" opacity="0">
                <path id="mouthOuter" d="M282 234 Q301 232 320 234 Q301 248 282 234 Z" fill="#2A110E" stroke="#C87E62" stroke-width="2.4"/>
                <path id="mouthTeeth" d="M288 234 Q301 233 314 234 Q301 239 288 234 Z" fill="#F9F4F0"/>
              </g>
            </svg>
          </div>
        </div>
        <div class="head-meta">
          <div class="head-title">Bilal <span class="serif-italic" style="color:#D07759;">AI</span></div>
          <div class="head-sub" id="statusText">Ask about UGC &amp; edits</div>
        </div>
        <div class="head-btns">
          <button class="icon-btn" id="voiceBtn">Sound: Off</button>
          <button class="icon-btn" id="closeBtn">✕</button>
        </div>
      </div>

      <div class="answer-box" id="answerBox">
        Hey! I'm Bilal's 3D assistant. Pick a question below or ask your own!
      </div>

      <div class="chips">
        <button class="chip" data-q="What videos do you make?">What videos do you make?</button>
        <button class="chip" data-q="9:16 and 16:9 formats?">9:16 &amp; 16:9?</button>
        <button class="chip" data-q="How fast is turnaround?">Turnaround?</button>
        <button class="chip" data-q="How to book you?">How to book?</button>
      </div>

      <form class="ask-row" id="askForm">
        <input class="ask-input" id="askInput" type="text" placeholder="Ask a question..." />
        <button class="ask-btn" type="submit">Ask →</button>
      </form>
    </div>

    <div class="launcher-wrap">
      <div class="tooltip" id="tooltip">Ask Bilal ✦</div>
      <div class="launcher" id="launcher" title="Chat with Bilal's 3D Mascot">
        <span class="badge-dot"></span>
        <div class="launcher-rig">
          <img src="${imgSrc}" alt="Bilal 3D Mascot" />
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(host);

  const panel = shadow.getElementById("panel");
  const launcher = shadow.getElementById("launcher");
  const tooltip = shadow.getElementById("tooltip");
  const closeBtn = shadow.getElementById("closeBtn");
  const voiceBtn = shadow.getElementById("voiceBtn");
  const rig = shadow.getElementById("rig");
  const eyelids = shadow.getElementById("eyelids");
  const talkMouth = shadow.getElementById("talkMouth");
  const mouthOuter = shadow.getElementById("mouthOuter");
  const mouthTeeth = shadow.getElementById("mouthTeeth");
  const answerBox = shadow.getElementById("answerBox");
  const statusText = shadow.getElementById("statusText");

  let isOpen = false, voiceEnabled = false, talkTimer = null, typeTimer = null;

  function togglePanel(force) {
    isOpen = typeof force === "boolean" ? force : !isOpen;
    panel.classList.toggle("open", isOpen);
    tooltip.style.display = isOpen ? "none" : "block";
  }

  launcher.onclick = () => togglePanel();
  tooltip.onclick = () => togglePanel(true);
  closeBtn.onclick = () => togglePanel(false);

  voiceBtn.onclick = () => {
    voiceEnabled = !voiceEnabled;
    voiceBtn.textContent = voiceEnabled ? "Sound: On" : "Sound: Off";
    voiceBtn.classList.toggle("on", voiceEnabled);
    if (!voiceEnabled && window.speechSynthesis) speechSynthesis.cancel();
  };

  (function blinkLoop() {
    setTimeout(() => {
      eyelids.setAttribute("opacity", "1");
      setTimeout(() => {
        eyelids.setAttribute("opacity", "0");
        blinkLoop();
      }, 145);
    }, 2600 + Math.random() * 2000);
  })();

  function stopTalking() {
    clearInterval(talkTimer);
    clearInterval(typeTimer);
    rig.classList.remove("talking");
    talkMouth.setAttribute("opacity", "0");
    statusText.textContent = "Ask about UGC & edits";
  }

  function answerQuestion(q) {
    stopTalking();
    const lower = q.toLowerCase();
    const match = qaKnowledge.find(item => item.keys.some(k => lower.includes(k)));
    const reply = match
      ? match.a
      : "I specialize in long-form YouTube edits, motion graphics, Reels, and high-converting UGC Ads. Email Mrbilalgfx@gmail.com or message +923099162733 on WhatsApp to get started!";

    rig.classList.add("talking");
    statusText.textContent = "Answering...";
    answerBox.textContent = "";

    let i = 0;
    typeTimer = setInterval(() => {
      i += 2;
      answerBox.textContent = reply.slice(0, i);
      if (i >= reply.length) {
        clearInterval(typeTimer);
        setTimeout(stopTalking, 350);
      }
    }, 26);

    let phase = 0;
    talkTimer = setInterval(() => {
      phase += 0.7;
      const open = 3 + Math.abs(Math.sin(phase)) * 10;
      mouthOuter.setAttribute("d", `M283 234 Q301 232 319 234 Q301 ${(234 + open).toFixed(1)} 283 234 Z`);
      mouthTeeth.setAttribute("d", `M288 234 Q301 233 314 234 Q301 ${(234 + open * 0.45).toFixed(1)} 288 234 Z`);
      talkMouth.setAttribute("opacity", "0.95");
    }, 75);

    if (voiceEnabled && window.speechSynthesis) {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(reply);
      u.rate = 1.03;
      speechSynthesis.speak(u);
    }
  }

  shadow.querySelectorAll(".chip").forEach(btn => {
    btn.onclick = () => {
      shadow.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
      btn.classList.add("active");
      answerQuestion(btn.dataset.q);
    };
  });

  shadow.getElementById("askForm").onsubmit = (e) => {
    e.preventDefault();
    const input = shadow.getElementById("askInput");
    const val = input.value.trim();
    if (!val) return;
    shadow.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
    answerQuestion(val);
    input.value = "";
  };
})();
