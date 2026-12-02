// In-browser smoke test. Open the site with ?smoke (Punnu) or ?smoke&user=chullu (Sri Bish),
// e.g. http://localhost:5525/?smoke&user=chullu
// It skips the boot, logs in, opens every app for that person and checks the results.
// Results appear in the console and in window.SMOKE_RESULT.
const D_ok = (P) => P.logoutSound && P.roastSound && P.sounds.some((x) => x.id === P.logoutSound) && P.sounds.some((x) => x.id === P.roastSound);
(async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const results = [];
  const check = (name, ok, info = "") => results.push({ name, ok: !!ok, info });
  const until = async (fn, ms = 15000) => { const t = Date.now(); while (Date.now() - t < ms) { if (fn()) return true; await sleep(100); } return false; };
  const who = (location.search.match(/user=(\w+)/) || [])[1] || "punnu";
  const P = window.PEPLA_PROFILES[who];

  // ---- login: profile card -> nickname -> password ----
  check("boot reaches the profile cards", await until(() => document.querySelectorAll(".login-profile").length === window.PEPLA_ORDER.length));
  document.querySelector(`.login-profile[data-profile="${who}"]`).click();
  await sleep(150);
  check(`${who}: nicknames shown`, document.querySelectorAll(".login-user").length === P.nicknames.length);
  document.querySelector(".login-user").click();
  await sleep(200);
  const pw = document.querySelector(".login-pw");
  check("password screen shows the hint from the start", pw && pw.textContent.includes(P.password.hint) && pw.querySelector(".pw-reveal").classList.contains("hidden"));
  const pin = pw.querySelector("input"), submit = () => pw.querySelector(".pw-row").requestSubmit();
  const wantMsg = (k) => P.password.wrong[k].replace("{pw}", P.password.value);
  pin.value = "wrong"; submit(); await sleep(80);
  check("1st wrong try shows message 1", document.querySelector("#desktop").classList.contains("hidden") && pw.querySelector(".pw-reveal").textContent.trim() === wantMsg(0));
  pin.value = "wrong again"; submit(); await sleep(80);
  check("2nd wrong try shows message 2", pw.querySelector(".pw-reveal").textContent.trim() === wantMsg(1));
  pin.value = " " + P.password.value.toUpperCase() + " "; submit();
  check("desktop shows after login", await until(() => !document.querySelector("#desktop").classList.contains("hidden")));
  check("theme matches the profile", document.body.dataset.profile === who);
  check("menu says this person's About", document.querySelector("#dd-about").textContent === P.about.title);
  await sleep(300);
  const badge = (id) => (document.querySelector(`.dock-item[data-app="${id}"] .badge`) || {}).textContent;
  check("badges: Messages shows unread chats, Wrapped says NEW", badge("messages") === String(P.friends.length) && badge("wrapped") === "NEW");
  if (who === "chullu") check("badges: Belated.app waits for delivery", badge("belated") === "1");
  check("every dock icon is illustrated", [...document.querySelectorAll(".dock-item .ico")].every((i) => i.classList.contains("art")));
  check("photo icons load", await until(() => [...document.querySelectorAll(".dock-item .pi img")].every((im) => im.complete && im.naturalWidth > 0), 8000));

  // ---- every app for this person ----
  const mine = Object.keys(OS.apps).filter((id) => OS.forUser(OS.apps[id]));
  const notMine = Object.keys(OS.apps).filter((id) => !OS.forUser(OS.apps[id]));
  const dockIds = [...document.querySelectorAll(".dock-item")].map((b) => b.dataset.app);
  check("dock only has this person's apps", notMine.every((id) => !dockIds.includes(id)), dockIds.join(","));
  check("dock ends with Terminal", dockIds[dockIds.length - 1] === "terminal");
  const crashed = [];
  for (const id of mine) {
    if (id === "secret" || id === "donotopen") continue;
    try { OS.open(id); } catch (e) { crashed.push(id + ": " + e.message); }
  }
  check("other person's apps refuse to open", notMine.every((id) => !OS.open(id)));
  await sleep(1500);
  document.querySelectorAll(".win-body").forEach((b) => { if (b.textContent.includes("has crashed")) crashed.push(b.closest(".win").querySelector(".win-title").textContent); });
  check("every app opens without crashing", !crashed.length, crashed.join(", "));
  check("badges clear once opened", !badge("messages") && !badge("wrapped"));
  await sleep(1200); // late notifications
  const unrendered = [...new Set([...document.querySelectorAll("i[data-lucide]")].map((i) => i.dataset.lucide))];
  check("every icon renders", !unrendered.length, unrendered.join(", "));

  // ---- photos are this person's ----
  check("photos: only this person's albums", document.querySelectorAll(".ph-album").length === (window.PEPLA_GALLERY[who] || []).filter((a) => !a.trash).length);
  check("photos: all from images/" + who, OS.photos.length > 0 && OS.photos.every((m) => m.src.startsWith(`images/${who}/`)));
  check("top secret unlocked after exploring", OS.unlocked());

  // ---- terminal ----
  const inp = document.querySelector(".term input");
  const run = (c) => { inp.value = c; inp.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" })); };
  const term = () => document.querySelector(".term").innerText;
  run("help"); run("credits");
  if (who === "punnu") { run("ghoti-bekai"); run("cgpa"); }
  else { run("roast punnu"); run("roast gunnu"); run("scan luchi"); run("mishti"); run("ghoti-bekai"); }
  await sleep(200);
  check("terminal: credits", /bugs khoma korben/i.test(term()));
  if (who === "punnu") {
    check("terminal: help lists his commands", term().includes("ghoti-bekai"));
    check("terminal: ghoti-bekai works", term().includes("ghoti bekiye dilam mona"));
  } else {
    check("terminal: help lists her commands", term().includes("borahae") && !term().includes("cgpa "));
    check("terminal: roast + scan work", term().includes("Not for bordi") && P.roasts.Punnu.some((r) => term().includes(r)));
    check("terminal: we never roast Gunnu", term().includes("amader chokher moni"));
    check("terminal: Mishti Bhandar is closed for her", term().includes("closed for bordi"));
    check("terminal: his commands don't exist for her", term().includes("command not found: ghoti-bekai"));
  }

  // ---- cake ----
  const cakeWin = OS.windows.get("cake");
  cakeWin.querySelectorAll(".candle").forEach((c) => c.click());
  const sr = cakeWin.querySelector(".seal-reveal");
  check("cake: reveal photo appears after candles", await until(() => sr.classList.contains("show") && sr.querySelector("img").complete && sr.querySelector("img").naturalWidth > 0, 5000));
  if (who === "chullu") check("cake: certified safe (no gluten, no dairy) label", /Gluten 0g/.test(cakeWin.textContent) && /Dairy 0g/.test(cakeWin.textContent));

  if (who === "punnu") {
    OS.pourWine(); OS.pourWine();
    await sleep(2600);
    check("love announcement after 2 glasses", [...document.querySelectorAll(".notif")].some((n) => /love/i.test(n.textContent)));
    const mw = OS.windows.get("mishti");
    mw.querySelector(".mb-go").click();
    await sleep(2500);
    check("mishti: game running", mw._playing && +mw.querySelector(".mb-time span").textContent < 75);
    check("mishti: losing plays Sri Bish's besshamagi", P.mishtiLoseSound && P.sounds.some((x) => x.id === P.mishtiLoseSound));
    check("trash shows only the embarrassing album", OS.trashItems.length > 0 && !OS.photos.some((p) => OS.trashItems.some((t) => t.file === p.file)));
  } else {
    const lw = OS.windows.get("live");
    check("sristi live: songs only (no clips)", lw.querySelectorAll(".live-track").length === P.songs.length && P.songs.every((x) => x.kind !== "clip"));
    check("her clips have jobs (bye on logout, diss on roast)", D_ok(P));
    const aw = OS.windows.get("affirm");
    const t1 = aw.querySelector(".sc-txt").textContent; aw.querySelector(".aff-nav.next").click(); await sleep(50);
    check("affirmations: next card changes", aw.querySelector(".sc-txt").textContent !== t1);
    const sw = OS.windows.get("scanner");
    sw.querySelector(".ks-food").click(); await sleep(1000);
    check("scanner: luchi is not for bordi", /Not for bordi/.test(sw.querySelector(".ks-out").textContent));
    check("scanner: 45+ foods in sections", sw.querySelectorAll(".ks-food").length >= 45 && sw.querySelectorAll(".ks-list h4").length >= 5);
    sw.querySelector('[data-f="safe"]').click(); await sleep(30);
    check("scanner: Safe filter only shows safe foods", [...sw.querySelectorAll(".ks-food")].every((b) => b.classList.contains("safe")));
    check("no Roast Desk or Tarot", !OS.apps.roast && !OS.apps.tarot);
    const bw = OS.windows.get("belated");
    await sleep(2600);
    check("belated: every tracking step completes", bw.querySelectorAll(".bel-steps li.done").length === P.belatedSteps.length);
    check("desktop: affirmation + good morning widgets", document.querySelector(".aff-widget") && document.querySelectorAll(".gm-g i.on").length === P.goodMorningDays.length);
  }

  // ---- new apps ----
  OS.close("wrapped"); await sleep(250);          // slides auto-advance, so start fresh
  const ww = OS.open("wrapped");
  check("wrapped: opens on slide 1 with real stats", ww && ww.querySelectorAll(".wr-bars-top i").length === 10 && /group chat/i.test(ww.textContent));
  ww.querySelector(".wr-r").click(); await sleep(100);
  check("wrapped: slide 2 shows the message count", ww.textContent.includes(P.wrapped.messages.toLocaleString("en-IN")));
  const bw2 = OS.windows.get("brainrot");
  if (who === "punnu") check("brainrot: his deck", bw2 && bw2.querySelector(".card .nm").textContent === P.cards[0].name);
  else check("brainrot: not on her side", !bw2 && !OS.forUser(OS.apps.brainrot));
  if (who === "chullu") {
    check("photobooth: ready, asks before using the camera", !!OS.windows.get("booth").querySelector(".pb-start"));
    const yw = OS.windows.get("yarn");
    yw.querySelector("[data-pattern]").click(); await sleep(50);
    check("yarn studio: granny square of the day", !yw.querySelector(".ys-pattern").classList.contains("hidden") && yw.querySelectorAll(".ys-steps li").length === 4);
  }

  check("no horizontal page scroll", document.documentElement.scrollWidth <= innerWidth);

  const failed = results.filter((r) => !r.ok);
  console.table(results);
  window.SMOKE_RESULT = { who, passed: results.length - failed.length, failed: failed.length, results };
})();
