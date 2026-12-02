/* =========================================================
   Sri Bish's apps (only shown when she is logged in).
   Content lives in js/profiles/chullu.js.
   Tone: adoring. Gentle scolding only.
   ========================================================= */
(() => {
  const D = window.PEPLA;
  const { $, el, sleep, rand, esc, sfx } = OS;
  const ONLY = ["chullu"];
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  };

  /* ---------- borahae: the whole screen goes purple ---------- */
  OS.borahae = () => {
    const o = el("div", "borahae-flash", `<div>${ico("heart")}<b>borahae</b><small>I purple you</small></div>`);
    document.body.appendChild(o);
    sfx("magic");
    OS.confetti(240, true);
    setTimeout(() => o.classList.add("out"), 1800);
    setTimeout(() => o.remove(), 2600);
  };

  /* ---------- hand-drawn doodles for the affirmation cards ---------- */
  const DOODLES = {
    flower: '<path d="M12 12m-2.2 0a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0"/><path d="M12 9.8c-1-3.2 2-4.6 2.4-2.2M14.2 12c3.2-1 4.6 2 2.2 2.4M12 14.2c1 3.2-2 4.6-2.4 2.2M9.8 12c-3.2 1-4.6-2-2.2-2.4"/><path d="M12 16.5v5"/>',
    star: '<path d="M12 3.5l2.4 5 5.4.7-4 3.7 1 5.4-4.8-2.6-4.8 2.6 1-5.4-4-3.7 5.4-.7z"/>',
    heart: '<path d="M12 20s-7-4.3-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.7-7 10-7 10z"/>',
    sun: '<circle cx="12" cy="12" r="3.6"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"/>',
    cloud: '<path d="M7 18h10a4 4 0 0 0 .5-8 5.5 5.5 0 0 0-10.6 1.2A3.4 3.4 0 0 0 7 18z"/>',
    sparkle: '<path d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7z"/>',
    yarn: '<circle cx="11" cy="12" r="7"/><path d="M6 9c3 1 7 1 10-1M5 13c4 1.5 8 1.4 12-.5M8 18c1.5-3.5 2-8 1-12.5M13 18.6c1-4 1-9-1-13"/><path d="M18 15c2 1 3 3 2.5 5"/>',
    moon: '<path d="M19 14.5A7.5 7.5 0 1 1 10.5 5a6 6 0 0 0 8.5 9.5z"/>',
  };
  const doodle = (k, cls = "") => `<svg class="doodle ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${DOODLES[k]}</svg>`;
  const PASTELS = [["#fde2e4", "#c9184a"], ["#e2ece9", "#2d6a4f"], ["#fff1e6", "#bc6c25"], ["#e9e4ff", "#5a3fc0"], ["#dff3ff", "#1d6fa5"], ["#fff8c9", "#8a6d00"], ["#ffe5f1", "#a4135f"]];

  /* ================= AFFIRMATIONS — written on the city ================= */
  // Each affirmation appears on a different street scene (all drawn in CSS):
  // a brick wall, a rooftop billboard, a road sign, a neon sign, a station board,
  // a shop shutter and a bus-stop poster. Swipe to walk down the street.
  const SCENES = ["brick", "billboard", "road", "neon", "board", "shutter", "busstop"];
  const sceneHTML = (kind, text) => {
    const t = esc(text);
    const size = text.length < 45 ? "xl" : text.length < 75 ? "lg" : "md";
    switch (kind) {
      case "brick": return `<div class="sc sc-brick"><p class="sc-txt ${size}">${t}</p></div>`;
      case "billboard": return `<div class="sc sc-billboard"><div class="sc-sun"></div><div class="sc-skyline">${Array.from({ length: 9 }, (_, i) => `<i style="--h:${30 + ((i * 37) % 50)}%"></i>`).join("")}</div><div class="sc-board"><p class="sc-txt ${size}">${t}</p></div><div class="sc-legs"><i></i><i></i></div></div>`;
      case "road": return `<div class="sc sc-road"><div class="sc-sign"><small>NEXT EXIT</small><p class="sc-txt ${size}">${t}</p><span class="sc-arrow">${ico("arrow-up-right")}</span></div><div class="sc-pole"></div></div>`;
      case "neon": return `<div class="sc sc-neon"><div class="sc-window"><p class="sc-txt ${size}">${t}</p></div></div>`;
      case "board": return `<div class="sc sc-board2"><small>DEPARTURES · PLATFORM 25</small><p class="sc-txt ${size}">${text.split("").map((c, i) => `<span style="--i:${i}">${c === " " ? "&nbsp;" : esc(c)}</span>`).join("")}</p><small class="sc-time">ON TIME</small></div>`;
      case "shutter": return `<div class="sc sc-shutter"><p class="sc-txt ${size}">${t}</p><div class="sc-lock"></div></div>`;
      case "busstop": return `<div class="sc sc-bus"><div class="sc-shelter"><div class="sc-poster"><p class="sc-txt ${size}">${t}</p></div></div><div class="sc-street"></div></div>`;
    }
    return "";
  };
  OS.affirmScene = sceneHTML;

  OS.register("affirm", {
    users: ONLY, order: 10, name: "Affirmations", title: "Affirmations — written on the city", icon: "flower-2", color: "linear-gradient(135deg,#ffd1e8,#b9a3ff)", dock: true, w: 820, h: 660,
    render(body) {
      const all = D.affirmations || [];
      const cats = ["All", ...new Set(all.map((a) => a.cat)), "Saved"];
      let fav = new Set(store.get("pepla-aff-fav", []));
      let list = all.slice(), i = Math.floor(Date.now() / 86400000) % Math.max(1, all.length);
      body.innerHTML = `
        <div class="aff aff2">
          <div class="aff-cats">${cats.map((c) => `<button class="chip ${c === "All" ? "on" : ""}" data-c="${esc(c)}">${c === "Saved" ? ico("heart") + " " : ""}${esc(c)}</button>`).join("")}</div>
          <div class="aff-stage">
            <button class="aff-nav prev" aria-label="Previous">${ico("chevron-left")}</button>
            <article class="aff-scene"></article>
            <button class="aff-nav next" aria-label="Next">${ico("chevron-right")}</button>
          </div>
          <div class="aff-actions">
            <button class="btn" data-shuffle>${ico("shuffle")} One for right now</button>
            <button class="btn" data-fav>${ico("heart")} Save</button>
            <button class="btn" data-copy>${ico("copy")} Copy</button>
          </div>
          <div class="aff-count muted"></div>
        </div>`;
      const stage = $(".aff-scene", body);
      const draw = (dir = 1) => {
        if (!list.length) { stage.innerHTML = `<div class="sc sc-brick"><p class="sc-txt lg">Nothing saved yet. Tap the heart on the ones you love.</p></div>`; $(".aff-count", body).textContent = ""; return; }
        i = (i + list.length) % list.length;
        const a = list[i];
        const kind = SCENES[all.indexOf(a) % SCENES.length];
        stage.innerHTML = `${sceneHTML(kind, a.text)}<div class="aff-meta"><small>${esc(a.cat)}</small><span>— the peplaz</span></div>`;
        stage.classList.remove("walk-l", "walk-r"); void stage.offsetWidth; stage.classList.add(dir < 0 ? "walk-l" : "walk-r");
        $("[data-fav]", body).classList.toggle("primary", fav.has(a.text));
        $(".aff-count", body).textContent = `${i + 1} of ${list.length}`;
        $(".aff-text-plain", body)?.remove();
      };
      const go = (d) => { sfx("swap"); i += d; draw(d); };
      $(".prev", body).onclick = () => go(-1);
      $(".next", body).onclick = () => go(1);
      $("[data-shuffle]", body).onclick = () => { sfx("magic"); i = Math.floor(Math.random() * list.length); draw(1); };
      $("[data-fav]", body).onclick = () => {
        const a = list[i]; if (!a) return;
        fav.has(a.text) ? fav.delete(a.text) : (fav.add(a.text), OS.confetti(40));
        store.set("pepla-aff-fav", [...fav]); sfx("pop"); draw(0);
      };
      $("[data-copy]", body).onclick = () => { const a = list[i]; if (a && navigator.clipboard) navigator.clipboard.writeText(a.text).catch(() => {}); OS.notify("copy", "Copied", "Send it to the peplaz. Or keep it for yourself."); };
      body.querySelectorAll("[data-c]").forEach((b) => (b.onclick = () => {
        sfx("click");
        const cat = b.dataset.c;
        body.querySelectorAll("[data-c]").forEach((x) => x.classList.toggle("on", x === b));
        list = cat === "All" ? all.slice() : cat === "Saved" ? all.filter((a) => fav.has(a.text)) : all.filter((a) => a.cat === cat);
        i = 0; draw(1);
      }));
      let tx = null;
      stage.addEventListener("touchstart", (e) => (tx = e.touches[0].clientX), { passive: true });
      stage.addEventListener("touchend", (e) => { if (tx == null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); tx = null; });
      draw(1);
    },
  });

  /* ================= BELATED.APP ================= */
  OS.register("belated", {
    users: ONLY, order: 11, keepBadge: true, name: "Belated.app", title: "Belated — order #PEPLA-0811-25", icon: "package-check", color: "linear-gradient(135deg,#ffd6a5,#ff8fab)", dock: true, w: 600, h: 640,
    render(body) {
      const steps = D.belatedSteps || [];
      body.innerHTML = `
        <div class="bel">
          <header class="bel-head">
            <div class="bel-box">${ico("gift")}</div>
            <div><small>Order #PEPLA-0811-25</small><h2>One belated birthday</h2><p>For: Sri Bish (amader bordi) · Qty: 1 · Fragile: very</p></div>
          </header>
          <ol class="bel-steps">${steps.map((s, k) => `
            <li style="--d:${k * 0.35}s"><span class="bel-dot">${ico(s.icon)}</span><div><b>${esc(s.title)}</b><small>${esc(s.date)}</small><p>${esc(s.text)}</p></div></li>`).join("")}
          </ol>
          <div class="bel-foot">
            <button class="btn primary bel-confirm">${ico("package-open")} Confirm delivery</button>
          </div>
        </div>`;
      body.querySelectorAll(".bel-steps li").forEach((li, k) => setTimeout(() => { li.classList.add("done"); sfx("pop"); }, 500 + k * 450));
      $(".bel-confirm", body).onclick = () => {
        OS.setBadge("belated", null);
        OS.confetti(280, true);
        OS.dialog({
          icon: "heart-handshake", title: "Delivered. Finally.", sound: "unlock",
          text: "Sorry it's late, bordi. You deserved it on the 8th. Happy belated 25th. We love you more than we are organised.",
          buttons: [{ label: "Khoma korlam (for now)", primary: true }],
        });
      };
    },
  });

  /* ================= PURPLE ROOM (BTS) ================= */
  OS.register("purple", {
    users: ONLY, name: "Purple Room", title: "Purple Room — borahae", icon: "music-2", color: "linear-gradient(135deg,#9d6bff,#4b148f)", dock: true, w: 820, h: 620,
    render(body) {
      const vids = D.btsVideos || [];
      body.innerHTML = `
        <div class="pr">
          <header class="pr-head ${D.btsHero ? "has-hero" : ""}" ${D.btsHero ? `style="background-image:linear-gradient(90deg,rgba(27,11,58,.92),rgba(27,11,58,.35)),url('${D.btsHero.img}')"` : ""}>
            <div><small>ARMY since forever</small><h2>Purple Room</h2>${D.btsHero ? `<a class="pr-credit" href="${esc(D.btsHero.page)}" target="_blank" rel="noopener">${esc(D.btsHero.credit)}</a>` : ""}</div>
            <button class="pr-bora">${ico("heart")} borahae</button>
          </header>
          <div class="pr-main">
            <div class="pr-player"></div>
            <div class="pr-list">${vids.map((v, k) => `<button class="pr-item" data-k="${k}"><img src="https://i.ytimg.com/vi/${encodeURIComponent(v.id)}/mqdefault.jpg" alt="" /><div><b>${esc(v.title)}</b><small>${esc(v.sub)}</small></div></button>`).join("")}
              ${D.btsMvLink ? `<a class="pr-item pr-link" href="${esc(D.btsMvLink)}" target="_blank" rel="noopener">${ico("external-link")}<div><b>SWIM — Official MV</b><small>opens on YouTube</small></div></a>` : ""}
            </div>
          </div>
          <section class="pr-bias">
            ${D.sugaPhoto ? `<figure class="pr-suga"><img src="${D.sugaPhoto.img}" alt="Suga" loading="lazy" /><a href="${esc(D.sugaPhoto.page)}" target="_blank" rel="noopener">${esc(D.sugaPhoto.credit)}</a></figure>` : `<div class="pr-bias-badge">${ico("crown")}</div>`}
            <div>
              <h3>Husband: Min Yoongi</h3>
              <p>SUGA. Agust D. Rapper, producer, songwriter, and her husband. She will not be taking questions right now.</p>
              <div class="pr-tags"><span>Other husbands: none (loyal)</span><span>Status: married, forever</span><span>Opening act: Sristi Live (pending)</span></div>
            </div>
          </section>
        </div>`;
      const player = $(".pr-player", body);
      const play = (k) => {
        const v = vids[k]; if (!v) return;
        player.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}?rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="${esc(v.title)}"></iframe>`;
        body.querySelectorAll(".pr-item[data-k]").forEach((b) => b.classList.toggle("on", +b.dataset.k === k));
      };
      body.querySelectorAll(".pr-item[data-k]").forEach((b) => (b.onclick = () => { sfx("click"); play(+b.dataset.k); }));
      $(".pr-bora", body).onclick = () => OS.borahae();
      play(0);
    },
  });

  /* ================= SRISTI LIVE (her songs) ================= */
  OS.register("live", {
    users: ONLY, name: "Sristi Live", title: "Sristi Live — the peplaz agency presents", icon: "mic-vocal", color: "linear-gradient(135deg,#ff6fd8,#3813c2)", dock: true, w: 760, h: 580,
    render(body, win) {
      const songs = D.songs || [];
      const poster = (OS.photos.find((m) => /hair flip/i.test(OS.captionFor(m.file))) || OS.photos[0] || {}).src || "";
      body.innerHTML = `
        <div class="live">
          <div class="live-lights"><i></i><i></i><i></i></div>
          <div class="live-in">
            <div class="live-poster" style="background-image:url('${poster}')"><span>LIVE</span></div>
            <div class="live-info">
              <small>the peplaz agency presents</small>
              <h2>Sristi Live</h2>
              <p class="muted">Resident singer of the peplaz. Opening act for Suga (pending confirmation).</p>
              ${(() => {
                const row = (s) => `<li><button class="live-track" data-k="${songs.indexOf(s)}" aria-label="Play ${esc(s.title)}">${ico("play")}</button><div><b>${esc(s.title)}</b><small>${esc(s.note || "Vocals: Sri Bish. Crowd: 3 peplaz crying.")}</small></div></li>`;
                const main = songs.filter((s) => s.kind !== "clip"), clips = songs.filter((s) => s.kind === "clip");
                if (!songs.length) return `<ol class="live-set"><li class="soon">${ico("disc-3")}<div><b>Debut album: coming soon</b><small>The recordings are on their way. The crowd is already crying.</small></div></li></ol>`;
                return `<h4 class="live-h">Setlist</h4><ol class="live-set">${main.map(row).join("")}</ol>` +
                  (clips.length ? `<h4 class="live-h">Bonus clips</h4><ol class="live-set live-clips">${clips.map(row).join("")}</ol>` : "");
              })()}
              <button class="btn primary live-encore">${ico("party-popper")} Encore!</button>
            </div>
          </div>
          <div class="live-crowd">${Array.from({ length: 28 }, () => "<i></i>").join("")}</div>
        </div>`;
      let audio = null, current = null;
      const live = () => body.querySelector(".live");
      const reset = () => {
        body.querySelectorAll(".live-track").forEach((x) => { x.innerHTML = ico("play"); x.closest("li").classList.remove("on"); });
        live() && live().classList.remove("playing");
      };
      body.querySelectorAll(".live-track").forEach((b) => (b.onclick = () => {
        const k = +b.dataset.k, s = songs[k];
        if (audio) audio.pause();
        if (current === k) { current = null; audio = null; return reset(); }   // tap again = stop
        reset();
        current = k;
        audio = new Audio(s.file); audio.play().catch(() => {});
        b.innerHTML = ico("pause"); b.closest("li").classList.add("on");
        live().classList.add("playing");
        audio.onended = () => { current = null; reset(); };
      }));
      $(".live-encore", body).onclick = () => {
        body.querySelector(".live").classList.add("playing");
        sfx("party"); OS.confetti(200, true);
        OS.notify("mic-vocal", "Standing ovation", rand(["The peplaz are on their feet. Gunnu is crying.", "Encore requested by: everyone.", "Suga's management has been informed (probably)."]));
        setTimeout(() => body.querySelector(".live") && body.querySelector(".live").classList.remove("playing"), 4000);
      };
      win._stopLive = () => audio && audio.pause();
    },
    onClose(win) { win._stopLive && win._stopLive(); return true; },
  });

  /* ================= SRISTI+ (K-dramas + anime) ================= */
  OS.register("splus", {
    users: ONLY, name: "Sristi+", title: "Sristi+", icon: "tv", color: "linear-gradient(135deg,#1a1033,#5b2a86)", dock: true, w: 800, h: 560,
    render(body) {
      const shows = D.shows || [];
      const rows = [...new Set(shows.map((s) => s.row))];
      const grad = (k) => ["linear-gradient(135deg,#ff9a9e,#fad0c4)", "linear-gradient(135deg,#a18cd1,#fbc2eb)", "linear-gradient(135deg,#84fab0,#8fd3f4)", "linear-gradient(135deg,#fccb90,#d57eeb)", "linear-gradient(135deg,#e0c3fc,#8ec5fc)", "linear-gradient(135deg,#f093fb,#f5576c)"][k % 6];
      body.innerHTML = `
        <div class="sp">
          <div class="sp-brand">Sristi<span>+</span></div>
          ${rows.map((r) => `<h3>${esc(r)}</h3><div class="sp-row">${shows.filter((s) => s.row === r).map((s) => {
            const k = shows.indexOf(s);
            const bg = s.yt ? `linear-gradient(transparent 35%, rgba(0,0,0,.85)), url('https://i.ytimg.com/vi/${encodeURIComponent(s.yt)}/hqdefault.jpg') center/cover` : grad(k);
            return `<button class="sp-card" data-k="${k}"><div class="sp-poster ${s.yt ? "has-img" : ""}" style="background:${bg}"><span class="sp-kind">${esc(s.kind)}</span><b>${esc(s.title)}</b></div><div class="sp-prog"><i style="width:${s.prog}%"></i></div><small>${esc(s.ep)}</small></button>`;
          }).join("")}</div>`).join("")}
          <div class="sp-player hidden"><div class="sp-frame"></div><button class="btn sp-close">${ico("x")} Close trailer</button></div>
        </div>`;
      const player = $(".sp-player", body);
      const playTrailer = (s) => {
        $(".sp-frame", player).innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(s.yt)}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="${esc(s.title)} trailer"></iframe>`;
        player.classList.remove("hidden");
      };
      $(".sp-close", player).onclick = () => { sfx("close"); player.classList.add("hidden"); $(".sp-frame", player).innerHTML = ""; };
      body.querySelectorAll(".sp-card").forEach((b) => (b.onclick = () => {
        const s = shows[+b.dataset.k];
        OS.dialog({
          icon: "moon", title: `Play "${s.title}"?`, sound: "pop",
          text: rand(["It's late, bordi. You have office tomorrow.", "One more episode turns into six. We know you.", "The second lead is going to break your heart again."]),
          buttons: [
            { label: s.yt ? "Watch the trailer" : "One more episode", primary: true, onClick: () => { if (s.yt) playTrailer(s); OS.notify("tv", "Playing…", rand(["Tissues are on the left.", "Don't fall for the second lead. (You will.)", "We'll check on you at 3 am."])); } },
            { label: "Go to sleep", onClick: () => OS.notify("heart", "Proud of you", "Good night, Sristi. The drama will still be there.") },
          ],
        });
      }));
    },
  });

  /* ================= ARCHIVE OF OUR CHULLU (AO3 parody) ================= */
  OS.register("ao3", {
    users: ONLY, name: "Archive of Our Chullu", title: "Archive of Our Chullu", icon: "book-open", color: "linear-gradient(135deg,#a4133c,#590d22)", dock: true, w: 800, h: 620,
    render(body, win) {
      const fics = D.fics || [];
      let hours = 1204.0;
      body.innerHTML = `
        <div class="aooc">
          <header class="aooc-head">
            <div class="aooc-logo">${ico("book-open")}<div><b>Archive of Our Chullu</b><small>a fan-run archive of things she should not be reading at 3 am</small></div></div>
            <div class="aooc-meter">${ico("clock")} <span class="aooc-h">${hours.toFixed(1)}</span> hours spent reading</div>
          </header>
          <ul class="aooc-list">${fics.map((f, k) => `
            <li class="aooc-work">
              <h3>${esc(f.title)} <small>by peplaz_agency</small></h3>
              <div class="aooc-tags">${f.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
              <p>${esc(f.summary)}</p>
              <div class="aooc-stats"><span>Words: ${esc(f.words)}</span><span>Chapters: ${esc(f.chapters)}</span><span>Kudos: <b class="kc">${(1200 + k * 317)}</b></span>
                <button class="chip aooc-kudos" data-k="${k}">${ico("heart")} Kudos</button><button class="chip aooc-read">${ico("book-open")} Read ch. ${(f.chapters.split("/")[0] | 0) + 1}</button></div>
            </li>`).join("")}
          </ul>
        </div>`;
      body.querySelectorAll(".aooc-kudos").forEach((b) => (b.onclick = () => {
        const kc = b.closest(".aooc-work").querySelector(".kc");
        kc.textContent = +kc.textContent + 1; sfx("pop"); b.classList.add("on");
      }));
      body.querySelectorAll(".aooc-read").forEach((b) => (b.onclick = () => OS.dialog({
        icon: "moon", title: "It's 3 am somewhere", sound: "pop",
        text: "This chapter is 14,000 words long. You have office in a few hours. We say this with love.",
        buttons: [{ label: "Read it anyway", primary: true, onClick: () => { hours += 2; OS.notify("book-open", "Chapter unlocked", "Hours spent reading: +2. We're not judging. (We are a little.)"); } }, { label: "Bookmark for tomorrow" }],
      })));
      const iv = setInterval(() => {
        hours += 0.1;
        const h = $(".aooc-h", body); if (h) h.textContent = hours.toFixed(1);
      }, 1000);
      const nag = setTimeout(() => OS.notify("moon", "Archive of Our Chullu", "You've been here a while. Drink some water, Sristi."), 25000);
      win._stopAo3 = () => { clearInterval(iv); clearTimeout(nag); };
    },
    onClose(win) { win._stopAo3 && win._stopAo3(); return true; },
  });

  /* ================= KHABAR SCANNER (gluten + dairy) ================= */
  // A quick reference: every food shows its verdict at a glance; tap one for the full scan.
  const verdict = (f) => {
    if (f.check) return { kind: "check", label: "Ask first", why: f.check };
    const bad = [f.gluten && "gluten", f.dairy && "dairy"].filter(Boolean);
    if (!bad.length) return { kind: "safe", label: "Safe for bordi", why: f.note || "no gluten, no dairy" };
    return { kind: "nope", label: "Not for bordi", why: `contains ${bad.join(" and ")}${f.note ? ` (${f.note})` : ""}` };
  };
  const pill = (what, val) => {
    const st = val === true ? ["no", "contains"] : val === false ? ["ok", "none"] : ["ask", "ask"];
    return `<span class="ks-pill ${st[0]}">${what}: ${st[1]}</span>`;
  };
  const scold = (f, v) => v.kind === "safe"
    ? rand(["Good choice, bordi. We're so proud.", "Safe and delicious. Eat well.", "This one loves you back."])
    : v.kind === "check" ? rand(["Ask before you eat it, please.", "Check first. We'd rather you were safe than sorry."])
    : rand([`Sristi. Put the ${f.name.toLowerCase()} down. We love you too much for this.`, `${f.name}? Bordi, no.`, "We know it's tempting. Still no."]);
  OS.foodVerdictText = (f) => { const v = verdict(f); return `<span class="${v.kind === "safe" ? "cyn" : v.kind === "check" ? "yel" : "err"}">${esc(f.name)}: ${esc(v.label)}</span> (${esc(v.why)})\n${esc(scold(f, v))}`; };

  OS.register("scanner", {
    users: ONLY, name: "Khabar Scanner", title: "Khabar Scanner — is it safe for bordi?", icon: "scan-line", color: "linear-gradient(135deg,#80ed99,#38a3a5)", dock: true, w: 780, h: 640,
    render(body) {
      const foods = (D.foods || []).map((f) => ({ ...f, v: verdict(f) }));
      const cats = [...new Set(foods.map((f) => f.cat || "Other"))];
      const count = (k) => foods.filter((f) => f.v.kind === k).length;
      let filter = "all", q = "";
      body.innerHTML = `
        <div class="ks">
          <div class="ks-top">
            <div class="ks-screen"><div class="ks-beam"></div><div class="ks-out"><b>Tap a food to scan it</b><small>Every food is checked for gluten and dairy. Green is safe, amber means ask first, red is a no.</small></div></div>
            <div class="ks-score"><b>${count("safe")}</b><span>safe foods to choose from</span></div>
          </div>
          <div class="ks-tools">
            <label class="ks-search">${ico("search")}<input type="search" placeholder="Search foods… e.g. luchi" aria-label="Search foods" /></label>
            <div class="ks-filters">
              <button class="chip on" data-f="all">All ${foods.length}</button>
              <button class="chip" data-f="safe">${ico("circle-check")} Safe ${count("safe")}</button>
              <button class="chip" data-f="check">${ico("circle-help")} Ask first ${count("check")}</button>
              <button class="chip" data-f="nope">${ico("circle-x")} Not for bordi ${count("nope")}</button>
            </div>
          </div>
          <div class="ks-list"></div>
          <p class="ks-note muted">${ico("info")} Made with love, not medical advice. Always check labels and ask the kitchen.</p>
        </div>`;
      const list = $(".ks-list", body), screen = $(".ks-screen", body), out = $(".ks-out", body);
      const draw = () => {
        const shown = foods.filter((f) => (filter === "all" || f.v.kind === filter) && f.name.toLowerCase().includes(q));
        list.innerHTML = shown.length ? cats.map((c) => {
          const items = shown.filter((f) => (f.cat || "Other") === c);
          return items.length ? `<section><h4>${esc(c)}</h4><div class="ks-grid">${items.map((f) => `<button class="ks-food ${f.v.kind}" data-k="${foods.indexOf(f)}"><b>${esc(f.name)}</b><small>${esc(f.v.label)}</small></button>`).join("")}</div></section>` : "";
        }).join("") : `<p class="muted ks-empty">No food called "${esc(q)}" yet. Ask Debabideb to add it.</p>`;
        list.querySelectorAll(".ks-food").forEach((b) => (b.onclick = () => scan(foods[+b.dataset.k])));
      };
      const scan = async (f) => {
        const v = f.v;
        screen.className = "ks-screen scanning"; out.innerHTML = `<b>Scanning ${esc(f.name)}…</b>`;
        sfx("key"); await sleep(220); sfx("key"); await sleep(220); sfx("key"); await sleep(220);
        screen.className = `ks-screen ${v.kind}`;
        out.innerHTML = `<b>${ico(v.kind === "safe" ? "circle-check" : v.kind === "check" ? "circle-help" : "circle-x")} ${esc(f.name)}: ${esc(v.label)}</b>
          <div class="ks-pills">${pill("Gluten", f.check ? undefined : !!f.gluten)}${pill("Dairy", f.check ? undefined : !!f.dairy)}</div>
          <small>${esc(v.why)}</small><p>${esc(scold(f, v))}</p>`;
        sfx(v.kind === "safe" ? "magic" : v.kind === "check" ? "notify" : "error");
      };
      $(".ks-search input", body).addEventListener("input", (e) => { q = e.target.value.trim().toLowerCase(); draw(); });
      body.querySelectorAll("[data-f]").forEach((b) => (b.onclick = () => { sfx("click"); filter = b.dataset.f; body.querySelectorAll("[data-f]").forEach((x) => x.classList.toggle("on", x === b)); draw(); }));
      draw();
    },
  });

  /* ================= YARN STUDIO (art + crochet) ================= */
  OS.register("yarn", {
    users: ONLY, name: "Yarn Studio", title: "Yarn Studio — art + crochet", icon: "palette", color: "linear-gradient(135deg,#ffc8dd,#bde0fe)", dock: true, w: 760, h: 600,
    render(body, win) {
      const colors = ["#c9184a", "#ff8fab", "#9d6bff", "#5a3fc0", "#38a3a5", "#80ed99", "#ffb703", "#fb8500", "#6d4c41", "#222222"];
      let color = colors[2], tool = "yarn", size = 10;
      body.innerHTML = `
        <div class="ys">
          <div class="ys-bar">
            <div class="ys-tools">
              <button class="chip on" data-tool="yarn">${ico("spline")} Yarn</button>
              <button class="chip" data-tool="pencil">${ico("pencil")} Pencil</button>
              <button class="chip" data-tool="granny">${ico("square")} Granny square</button>
              <button class="chip" data-tool="flower">${ico("flower")} Flower</button>
            </div>
            <div class="ys-colors">${colors.map((c) => `<button class="ys-col ${c === color ? "on" : ""}" data-col="${c}" style="background:${c}" aria-label="colour ${c}"></button>`).join("")}</div>
            <div class="ys-tools">
              <button class="chip" data-pattern>${ico("sparkles")} Pattern of the day</button>
              <button class="chip" data-clear>${ico("eraser")} Clear</button>
              <button class="chip on" data-save>${ico("download")} Save</button>
            </div>
          </div>
          <div class="ys-canvas"><canvas></canvas><div class="ys-hint">draw something, bordi. or stamp a granny square.</div>
            <aside class="ys-pattern hidden"></aside>
          </div>
        </div>`;
      const wrap = $(".ys-canvas", body), cv = $("canvas", wrap), cx = cv.getContext("2d");
      let W = 0, H = 0;
      const fit = () => {
        const snap = W ? cx.getImageData(0, 0, cv.width, cv.height) : null;
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        W = wrap.clientWidth; H = wrap.clientHeight;
        cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + "px"; cv.style.height = H + "px";
        cx.setTransform(dpr, 0, 0, dpr, 0, 0);
        cx.fillStyle = "#fffaf3"; cx.fillRect(0, 0, W, H);
        if (snap) cx.putImageData(snap, 0, 0);
      };
      const ro = new ResizeObserver(fit); ro.observe(wrap);
      const shade = (hex, f) => { const n = parseInt(hex.slice(1), 16); const r = Math.max(0, Math.min(255, ((n >> 16) & 255) * f)), g = Math.max(0, Math.min(255, ((n >> 8) & 255) * f)), b = Math.max(0, Math.min(255, (n & 255) * f)); return `rgb(${r | 0},${g | 0},${b | 0})`; };
      const granny = (x, y) => {
        const ring = [color, "#ffffff", rand(colors), "#ffffff", rand(colors)];
        for (let r = 4; r >= 0; r--) {
          const s = 14 + r * 12;
          cx.fillStyle = ring[r]; cx.fillRect(x - s, y - s, s * 2, s * 2);
          cx.strokeStyle = shade(ring[r] === "#ffffff" ? "#dddddd" : ring[r], 0.75); cx.setLineDash([4, 3]); cx.lineWidth = 2;
          cx.strokeRect(x - s + 2, y - s + 2, s * 2 - 4, s * 2 - 4); cx.setLineDash([]);
        }
      };
      const flower = (x, y) => {
        for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2; cx.fillStyle = color; cx.beginPath(); cx.ellipse(x + Math.cos(a) * 16, y + Math.sin(a) * 16, 12, 8, a, 0, 7); cx.fill(); }
        cx.fillStyle = "#ffd166"; cx.beginPath(); cx.arc(x, y, 9, 0, 7); cx.fill();
      };
      let last = null, drawing = false;
      const pos = (e) => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
      cv.addEventListener("pointerdown", (e) => {
        $(".ys-hint", body).classList.add("gone");
        const p = pos(e);
        if (tool === "granny") { granny(p.x, p.y); sfx("pop"); return; }
        if (tool === "flower") { flower(p.x, p.y); sfx("pop"); return; }
        drawing = true; last = p; cv.setPointerCapture(e.pointerId);
      });
      cv.addEventListener("pointermove", (e) => {
        if (!drawing) return;
        const p = pos(e);
        cx.lineCap = "round"; cx.lineJoin = "round";
        if (tool === "yarn") {
          cx.strokeStyle = color; cx.lineWidth = size; cx.beginPath(); cx.moveTo(last.x, last.y); cx.lineTo(p.x, p.y); cx.stroke();
          cx.strokeStyle = shade(color, 0.7); cx.lineWidth = 2; cx.setLineDash([3, 5]); cx.beginPath(); cx.moveTo(last.x, last.y); cx.lineTo(p.x, p.y); cx.stroke(); cx.setLineDash([]);
        } else {
          cx.strokeStyle = color; cx.lineWidth = 2.5; cx.beginPath(); cx.moveTo(last.x, last.y); cx.lineTo(p.x, p.y); cx.stroke();
        }
        last = p;
      });
      const stop = () => (drawing = false);
      cv.addEventListener("pointerup", stop); cv.addEventListener("pointercancel", stop);
      body.querySelectorAll("[data-tool]").forEach((b) => (b.onclick = () => { sfx("click"); tool = b.dataset.tool; body.querySelectorAll("[data-tool]").forEach((x) => x.classList.toggle("on", x === b)); }));
      body.querySelectorAll("[data-col]").forEach((b) => (b.onclick = () => { sfx("click"); color = b.dataset.col; body.querySelectorAll("[data-col]").forEach((x) => x.classList.toggle("on", x === b)); }));
      // ---- Granny Square of the Day: same pattern all day, new one tomorrow ----
      const YARNS = [["Lavender", "#b39ddb"], ["Borahae purple", "#7c4dff"], ["Blush", "#f8bbd0"], ["Rose", "#e05780"], ["Mint", "#95d5b2"], ["Sea glass", "#38a3a5"], ["Butter", "#ffe08a"], ["Marigold", "#ffb703"], ["Cream", "#fff3e0"], ["Cocoa", "#8d6e63"], ["Sky", "#90caf9"], ["Coral", "#ff8a65"]];
      const today = Math.floor(Date.now() / 86400000);
      const seeded = (k) => { const x = Math.sin(today * 9301 + k * 49297) * 233280; return x - Math.floor(x); };
      const pick = []; for (let k = 0; pick.length < 4; k++) { const y = YARNS[Math.floor(seeded(k) * YARNS.length)]; if (!pick.includes(y)) pick.push(y); }
      const names = ["Sristi's Sunday", "Borahae Bloom", "Belated Blossom", "Bordi's Comfort", "Midnight Chapter", "Good Morning Square", "Second Lead Stripes"];
      const patName = names[today % names.length];
      const preview = () => `<svg viewBox="0 0 100 100" class="ys-prev">${pick.slice().reverse().map(([, c], k) => { const r = 46 - k * 11; return `<rect x="${50 - r}" y="${50 - r}" width="${r * 2}" height="${r * 2}" rx="3" fill="${c}"/><rect x="${52 - r}" y="${52 - r}" width="${r * 2 - 4}" height="${r * 2 - 4}" rx="2" fill="none" stroke="rgba(0,0,0,.25)" stroke-dasharray="3 3"/>`; }).join("")}</svg>`;
      const panel = $(".ys-pattern", body);
      panel.innerHTML = `
        <header><small>Granny Square of the Day</small><b>${esc(patName)}</b><button class="ys-x" aria-label="Close">${ico("x")}</button></header>
        ${preview()}
        <ul class="ys-yarns">${pick.map(([nm, c], k) => `<li><i style="background:${c}"></i>Colour ${k + 1}: ${esc(nm)}</li>`).join("")}</ul>
        <ol class="ys-steps">
          <li><b>Round 1 (${esc(pick[0][0])}):</b> magic ring, ch 3 (counts as dc), 2 dc in ring. *Ch 2, 3 dc in ring* 3 times. Ch 2, sl st to top of ch 3. Fasten off.</li>
          <li><b>Round 2 (${esc(pick[1][0])}):</b> join in any ch-2 corner. Ch 3, 2 dc, ch 2, 3 dc in the same corner. (3 dc, ch 2, 3 dc) in each remaining corner. Sl st to join.</li>
          <li><b>Round 3 (${esc(pick[2][0])}):</b> corners as before, plus 3 dc in the side space between corners.</li>
          <li><b>Round 4 (${esc(pick[3][0])}):</b> corners as before, 3 dc in each side space. Finish with a round of sc. Weave in ends while watching one (1) episode.</li>
        </ol>
        <p class="muted">US terms · hook size to match your yarn · made with love by the peplaz</p>
        <button class="btn primary ys-stamp-today">${ico("square")} Stamp it on the canvas</button>`;
      $("[data-pattern]", body).onclick = () => { sfx("pop"); panel.classList.toggle("hidden"); };
      $(".ys-x", panel).onclick = () => { sfx("click"); panel.classList.add("hidden"); };
      $(".ys-stamp-today", panel).onclick = () => {
        $(".ys-hint", body).classList.add("gone");
        const x = W / 2, y = H / 2;
        pick.slice().reverse().forEach(([, c], k) => { const r = 60 - k * 14; cx.fillStyle = c; cx.fillRect(x - r, y - r, r * 2, r * 2); cx.strokeStyle = "rgba(0,0,0,.22)"; cx.setLineDash([4, 3]); cx.lineWidth = 2; cx.strokeRect(x - r + 3, y - r + 3, r * 2 - 6, r * 2 - 6); cx.setLineDash([]); });
        panel.classList.add("hidden"); sfx("magic");
      };

      $("[data-clear]", body).onclick = () => { sfx("minimize"); cx.fillStyle = "#fffaf3"; cx.fillRect(0, 0, W, H); };
      $("[data-save]", body).onclick = () => {
        const a = document.createElement("a");
        a.href = cv.toDataURL("image/png"); a.download = "sristi-yarn-studio.png"; a.click();
        OS.notify("download", "Saved", "Your masterpiece is in your downloads. Frame it.");
      };
      win._stopYarn = () => ro.disconnect();
    },
    onClose(win) { win._stopYarn && win._stopYarn(); return true; },
  });
})();
