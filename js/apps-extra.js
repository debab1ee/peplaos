/* =========================================================
   Extra apps: Peplaz Wrapped (both), Purple Photobooth + Bordi's Tarot (Sri Bish)
   ========================================================= */
(() => {
  const D = window.PEPLA;
  const { $, el, sleep, rand, esc, sfx } = OS;
  const n = (x) => Number(x || 0).toLocaleString("en-IN");
  const hour = (h) => `${h % 12 || 12} ${h < 12 ? "AM" : "PM"}`;

  /* ================= PEPLAZ WRAPPED ================= */
  function slidesFor() {
    const W = D.wrapped, her = OS.profileId === "chullu";
    if (!W) return [];
    const m = W.media || {};
    const bars = W.topPhrases.map((p, k) => `<li style="--w:${100 - k * 15}%"><span>${k + 1}</span><b>${esc(p)}</b></li>`).join("");
    return [
      { bg: "linear-gradient(160deg,#1db954,#0b3d20)", html: `<small>Peplaz Wrapped · ${esc(W.from)} – ${esc(W.to)}</small><h1>Your year in the group chat</h1><p>${esc(OS.user)}, we went through ${n(W.groupTotal)} messages. Here's what you did.</p>` },
      { bg: "linear-gradient(160deg,#ff6b6b,#5f0f40)", html: `<small>You sent</small><div class="wr-big">${n(W.messages)}</div><p>messages. That's <b>#${W.rank}</b> in the peplaz.</p><p class="wr-sub">${her ? "Number one. Of course. The group is basically your podcast." : "Number two. Sri Bish beat you. Again."}</p>` },
      { bg: "linear-gradient(160deg,#4361ee,#240046)", html: `<small>You showed up</small><div class="wr-big">${W.daysActive}<span>/${W.totalDays}</span></div><p>days. ${W.daysActive === W.totalDays ? "Every. Single. Day." : "You missed one day. We noticed."}</p>` },
      { bg: "linear-gradient(160deg,#f72585,#3a0ca3)", html: `<small>Your top phrases</small><ol class="wr-bars">${bars}</ol><p class="wr-sub">${her ? "The most supportive vocabulary in the group. Haa. Same. Ha re." : "Hyaa. A complete sentence, apparently."}</p>` },
      her
        ? { bg: "linear-gradient(160deg,#9d4edd,#10002b)", html: `<small>Voice notes sent</small><div class="wr-big">${n(m.voiceNotes)}</div><p>The resident singer doesn't type. She performs.</p><p class="wr-sub">Plus ${n(m.photos)} photos, ${n(m.videos)} videos and just ${n(m.stickers)} stickers. Classy.</p>` }
        : { bg: "linear-gradient(160deg,#ffbe0b,#fb5607)", html: `<small>Stickers sent</small><div class="wr-big">${n(m.stickers)}</div><p>That's about ${Math.round(m.stickers / W.daysActive)} stickers a day.</p><p class="wr-sub">Words are for people with fewer stickers.</p>` },
      { bg: "linear-gradient(160deg,#03045e,#000)", html: `<small>Your peak hour</small><div class="wr-big">${hour(W.peakHour)}</div><p>And <b>${n(W.lateNight)}</b> messages between midnight and 4 AM.</p><p class="wr-sub">${her ? "Go to sleep, Sristi. (We say this with love.)" : "The wine was talking. Probably."}</p>` },
      { bg: "linear-gradient(160deg,#06d6a0,#073b4c)", html: `<small>Your busiest day</small><div class="wr-big wr-mid">${esc(W.busiestDay)}</div><p><b>${n(W.busiestDayCount)}</b> messages in one day.</p><p class="wr-sub">${her ? "Punnu sent 367 that same day. Nobody remembers what happened on 13 May." : "Sri Bish sent 284 that same day. Nobody remembers what happened on 13 May."}</p>` },
      { bg: "linear-gradient(160deg,#ef476f,#7b2cbf)", html: `<small>Your most @-mentioned</small><div class="wr-big wr-mid">${esc(W.mostMentioned)}</div><p>You tagged ${esc(W.mostMentioned)} more than anyone else.</p><p class="wr-sub">He still hasn't replied.</p>` },
      { bg: "linear-gradient(160deg,#ffafcc,#cdb4db)", dark: true, html: her
        ? `<small>Love, in numbers</small><div class="wr-big">${W.goodMornings}</div><p>good mornings to the peplaz, and ${W.loveYous} "love you"s.</p><p class="wr-sub">The group's sunshine, officially.</p>`
        : `<small>Love, in numbers</small><div class="wr-big">${W.loveYous}</div><p>"love you"s, plus ${W.goodMornings} good mornings.</p><p class="wr-sub">Most of the love-yous arrived after the second glass of wine.</p>` },
      { bg: "linear-gradient(160deg,#111,#3a0ca3)", final: true, html: `<small>Your peplaz personality</small><div class="wr-badge">${ico(her ? "crown" : "sticker")}</div><h1>${esc(W.personality.title)}</h1><p>${esc(W.personality.text)}</p><div class="wr-sum"><span>${n(W.messages)} messages</span><span>#${W.rank} in the group</span><span>top phrase: ${esc(W.topPhrases[1] || W.topPhrases[0])}</span></div><button class="btn primary wr-copy">${ico("copy")} Copy my Wrapped</button><button class="btn wr-again">${ico("rotate-ccw")} Watch again</button>` },
    ];
  }

  OS.register("wrapped", {
    name: "Peplaz Wrapped", title: "Peplaz Wrapped 2026", icon: "chart-no-axes-column", color: "linear-gradient(135deg,#1db954,#191414)", dock: true, order: 45, w: 420, h: 720,
    render(body, win) {
      const slides = slidesFor();
      let i = 0, timer = null;
      body.innerHTML = `<div class="wr"><div class="wr-bars-top">${slides.map(() => "<i><b></b></i>").join("")}</div><div class="wr-slide"></div><button class="wr-tap wr-l" aria-label="Previous"></button><button class="wr-tap wr-r" aria-label="Next"></button></div>`;
      const wr = $(".wr", body), slide = $(".wr-slide", body), tops = [...body.querySelectorAll(".wr-bars-top i")];
      const show = () => {
        clearTimeout(timer);
        const s = slides[i];
        wr.style.background = s.bg; wr.classList.toggle("dark", !!s.dark);
        slide.innerHTML = s.html; slide.classList.remove("in"); void slide.offsetWidth; slide.classList.add("in");
        tops.forEach((t, k) => { t.className = k < i ? "done" : k === i ? "now" : ""; });
        sfx(s.final ? "unlock" : "pop");
        if (s.final) {
          OS.confetti(200, true);
          $(".wr-copy", slide).onclick = (e) => {
            e.stopPropagation();
            const W = D.wrapped, txt = `My Peplaz Wrapped 2026: ${W.messages} messages (#${W.rank}), top phrase "${W.topPhrases[1] || W.topPhrases[0]}", personality: ${W.personality.title}.`;
            if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(() => {});
            OS.notify("copy", "Copied", "Paste it in the group. Make them jealous.");
          };
          $(".wr-again", slide).onclick = (e) => { e.stopPropagation(); i = 0; show(); };
        } else timer = setTimeout(() => go(1), 5500);
      };
      const go = (d) => { const j = i + d; if (j < 0 || j >= slides.length) return; i = j; show(); };
      $(".wr-l", body).onclick = () => go(-1);
      $(".wr-r", body).onclick = () => go(1);
      win._stopWrapped = () => clearTimeout(timer);
      show();
    },
    onClose(win) { win._stopWrapped && win._stopWrapped(); return true; },
  });

  /* ================= PURPLE PHOTOBOOTH ================= */
  OS.register("booth", {
    users: ["chullu"], name: "Purple Photobooth", title: "Purple Photobooth", icon: "camera", color: "linear-gradient(135deg,#c77dff,#7b2cbf)", dock: true, w: 640, h: 640,
    render(body, win) {
      const FRAMES = [
        { id: "borahae", label: "borahae", top: "borahae", bottom: "I purple you", c1: "#9d6bff", c2: "#e0c3fc" },
        { id: "bordi", label: "amader bordi", top: "amader bordi", bottom: "pretty · hot · correct", c1: "#ff8fab", c2: "#ffe5ec" },
        { id: "late", label: "belated 25", top: "25 (belated)", bottom: "worth the wait", c1: "#ffb703", c2: "#fff3c4" },
      ];
      let frame = FRAMES[0], stream = null;
      body.innerHTML = `
        <div class="pb">
          <div class="pb-stage">
            <video playsinline muted></video>
            <canvas class="pb-shot"></canvas>
            <div class="pb-overlay"></div>
            <div class="pb-flash"></div>
            <div class="pb-msg">${ico("camera")}<b>Purple Photobooth</b><small>Your photo stays on this device. Nothing is uploaded.</small><button class="btn primary pb-start">${ico("camera")} Turn on camera</button></div>
          </div>
          <div class="pb-bar">
            <div class="pb-frames">${FRAMES.map((f, k) => `<button class="chip ${k ? "" : "on"}" data-f="${k}">${esc(f.label)}</button>`).join("")}</div>
            <div class="pb-acts">
              <button class="btn primary pb-snap" disabled>${ico("aperture")} Snap</button>
              <button class="btn pb-save" disabled>${ico("download")} Save</button>
              <button class="btn pb-retake" disabled>${ico("rotate-ccw")} Retake</button>
            </div>
          </div>
        </div>`;
      const video = $("video", body), shot = $(".pb-shot", body), overlay = $(".pb-overlay", body), msg = $(".pb-msg", body);
      const drawOverlay = () => {
        overlay.style.setProperty("--c1", frame.c1); overlay.style.setProperty("--c2", frame.c2);
        overlay.innerHTML = `<span class="pb-top">${esc(frame.top)}</span><span class="pb-bot">${esc(frame.bottom)}</span><span class="pb-st s1">${ico("heart")}</span><span class="pb-st s2">${ico("sparkles")}</span><span class="pb-st s3">${ico("flower-2")}</span><span class="pb-st s4">25</span>`;
      };
      body.querySelectorAll("[data-f]").forEach((b) => (b.onclick = () => { sfx("click"); frame = FRAMES[+b.dataset.f]; body.querySelectorAll("[data-f]").forEach((x) => x.classList.toggle("on", x === b)); drawOverlay(); }));
      drawOverlay();
      $(".pb-start", body).onclick = async () => {
        try {
          stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 1080 }, height: { ideal: 1080 } }, audio: false });
          video.srcObject = stream; await video.play().catch(() => {});
          msg.classList.add("hidden");
          $(".pb-snap", body).disabled = false;
        } catch {
          msg.querySelector("small").textContent = "Camera blocked or not available. Allow the camera and try again.";
        }
      };
      const S = 1080;
      $(".pb-snap", body).onclick = async () => {
        for (const c of ["3", "2", "1"]) { msg.classList.remove("hidden"); msg.innerHTML = `<b class="pb-count">${c}</b>`; sfx("key"); await sleep(600); }
        msg.classList.add("hidden");
        shot.width = S; shot.height = S;
        const cx = shot.getContext("2d");
        const vw = video.videoWidth || S, vh = video.videoHeight || S, side = Math.min(vw, vh);
        cx.save(); cx.translate(S, 0); cx.scale(-1, 1);
        cx.drawImage(video, (vw - side) / 2, (vh - side) / 2, side, side, 0, 0, S, S);
        cx.restore();
        // frame
        const pad = 60;
        cx.fillStyle = frame.c2; cx.fillRect(0, 0, S, pad); cx.fillRect(0, S - pad * 2.2, S, pad * 2.2); cx.fillRect(0, 0, pad / 2, S); cx.fillRect(S - pad / 2, 0, pad / 2, S);
        cx.fillStyle = frame.c1; cx.textAlign = "center";
        cx.font = "600 56px Caveat, cursive"; cx.fillText(frame.top, S / 2, S - pad * 1.05);
        cx.font = "700 26px Inter, sans-serif"; cx.fillText(frame.bottom.toUpperCase(), S / 2, S - pad * 0.45);
        cx.font = "800 30px Inter, sans-serif"; cx.fillText("PeplaOS · 25", S / 2, 42);
        const heart = (x, y, r) => { cx.beginPath(); cx.moveTo(x, y + r * .3); cx.bezierCurveTo(x, y - r * .3, x - r, y - r * .3, x - r, y + r * .25); cx.bezierCurveTo(x - r, y + r * .8, x, y + r * 1.1, x, y + r * 1.4); cx.bezierCurveTo(x, y + r * 1.1, x + r, y + r * .8, x + r, y + r * .25); cx.bezierCurveTo(x + r, y - r * .3, x, y - r * .3, x, y + r * .3); cx.fill(); };
        cx.fillStyle = frame.c1; heart(120, 110, 40); heart(S - 130, S - 300, 34); heart(S - 90, 150, 22);
        video.classList.add("hidden"); shot.classList.add("show");
        const fl = $(".pb-flash", body); fl.classList.remove("go"); void fl.offsetWidth; fl.classList.add("go");
        sfx("party");
        $(".pb-save", body).disabled = false; $(".pb-retake", body).disabled = false; $(".pb-snap", body).disabled = true;
      };
      $(".pb-retake", body).onclick = () => { shot.classList.remove("show"); video.classList.remove("hidden"); $(".pb-snap", body).disabled = false; $(".pb-save", body).disabled = true; };
      $(".pb-save", body).onclick = () => {
        const a = document.createElement("a"); a.href = shot.toDataURL("image/jpeg", 0.92); a.download = `sristi-photobooth-${frame.id}.jpg`; a.click();
        OS.notify("download", "Saved", "Your photobooth picture is in your downloads.");
      };
      win._stopBooth = () => stream && stream.getTracks().forEach((t) => t.stop());
    },
    onClose(win) { win._stopBooth && win._stopBooth(); return true; },
  });

  /* ================= BORDI'S TAROT ================= */
  const DECK = [
    { name: "The Bordi", icon: "crown", text: "You look after everyone. This card says: let someone look after you for once." },
    { name: "The Roaster", icon: "flame", text: "Your words are sharp because your eyes are clear. Use them, then forgive generously." },
    { name: "The Purple Heart", icon: "heart", text: "Love that lasts. Borahae energy surrounds you." },
    { name: "The Late Gift", icon: "gift", text: "Good things arrive late sometimes. They still arrive." },
    { name: "The Sleepy Reader", icon: "book-open", text: "Chapter 48 can wait. Your dreams can't." },
    { name: "The Singer", icon: "mic-vocal", text: "Your voice is meant to be heard. Sing more, worry less." },
    { name: "The Yarn", icon: "spline", text: "Slow, steady, one stitch at a time. Something beautiful is being made." },
    { name: "The Safe Cake", icon: "cake", text: "Choose what is good for you. Your body will thank you, and so will we." },
    { name: "The Office Baddie", icon: "briefcase", text: "Your work is seen. Ask for what you're worth." },
    { name: "The Good Morning", icon: "sun", text: "New beginnings. Someone is glad you're awake today." },
    { name: "The Second Lead", icon: "tv", text: "Root for yourself the way you root for the second lead." },
    { name: "The Peplaz", icon: "users", text: "Four idiots who would fight anyone for you. That is a fortune in itself." },
  ];
  OS.register("tarot", {
    users: ["chullu"], name: "Bordi's Tarot", title: "Bordi's Tarot — past, present, future", icon: "moon-star", color: "linear-gradient(135deg,#240046,#c77dff)", dock: true, w: 720, h: 560,
    render(body) {
      body.innerHTML = `
        <div class="tt">
          <header><small>a gentle reading for amader bordi</small><h2>${ico("moon-star")} Bordi's Tarot</h2><p class="muted">Take a breath. Tap each card to turn it over.</p></header>
          <div class="tt-spread"></div>
          <div class="tt-foot"><button class="btn primary tt-draw">${ico("sparkles")} Draw three cards</button></div>
        </div>`;
      const spread = $(".tt-spread", body);
      const draw = () => {
        sfx("swap");
        const pick = DECK.slice().sort(() => Math.random() - 0.5).slice(0, 3);
        spread.innerHTML = pick.map((c, k) => `
          <div class="tt-card" style="--d:${k * 0.12}s">
            <div class="tt-in">
              <div class="tt-back">${ico("moon-star")}<span>${["past", "present", "future"][k]}</span></div>
              <div class="tt-face"><small>${["past", "present", "future"][k]}</small><div class="tt-ico">${ico(c.icon)}</div><b>${esc(c.name)}</b><p>${esc(c.text)}</p></div>
            </div>
          </div>`).join("");
        spread.querySelectorAll(".tt-card").forEach((c) => (c.onclick = () => {
          if (c.classList.contains("flip")) return;
          c.classList.add("flip"); sfx("magic");
          if (spread.querySelectorAll(".tt-card.flip").length === 3) setTimeout(() => OS.notify("moon-star", "Your reading", "The cards agree: you are loved, and you should sleep earlier."), 700);
        }));
      };
      $(".tt-draw", body).onclick = draw;
      draw();
    },
  });
})();
