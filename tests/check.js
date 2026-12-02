// Static checks — run:  node tests/check.js
// No dependencies. Exits with code 1 if anything fails.
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const rel = (...p) => path.join(root, ...p);
let failed = 0, passed = 0;
const test = (name, fn) => {
  try { fn(); passed++; console.log("  ok  " + name); }
  catch (e) { failed++; console.log("  FAIL " + name + "\n       " + e.message); }
};
const assert = (cond, msg) => { if (!cond) throw new Error(msg); };

// Load the data files the way the browser does (into a fake window)
const window = {};
const ctx = vm.createContext({ window });
const DATA_FILES = ["js/data.js", "js/profiles/punnu.js", "js/profiles/chullu.js", "js/images.js", "js/gallery/punnu.js", "js/gallery/chullu.js"];
for (const f of DATA_FILES) vm.runInContext(fs.readFileSync(rel(f), "utf8"), ctx, { filename: f });
const PROFILES = window.PEPLA_PROFILES, IMAGES = window.PEPLA_IMAGES, GALLERY = window.PEPLA_GALLERY;
const jsFiles = (dir) => fs.readdirSync(rel(dir), { withFileTypes: true }).flatMap((d) => d.isDirectory() ? jsFiles(path.join(dir, d.name)) : d.name.endsWith(".js") ? [path.join(dir, d.name).replace(/\\/g, "/")] : []);

console.log("PeplaOS static checks\n");

test("every JS file parses", () => { for (const f of jsFiles("js")) new vm.Script(fs.readFileSync(rel(f), "utf8"), { filename: f }); });

test("index.html loads every script in js/", () => {
  const html = fs.readFileSync(rel("index.html"), "utf8");
  for (const f of jsFiles("js")) assert(html.includes(`${f}?`) || html.includes(`${f}"`), `index.html does not load ${f}`);
});

test("both profiles exist and are on the login screen", () => {
  assert(PROFILES.punnu && PROFILES.chullu, "missing a profile");
  for (const id of window.PEPLA_ORDER) assert(PROFILES[id], `PEPLA_ORDER lists unknown profile ${id}`);
});

for (const [id, P] of Object.entries(PROFILES)) {
  test(`${id}: images.js matches images/${id}/`, () => {
    const onDisk = fs.readdirSync(rel("images", id)).filter((f) => /\.(jpe?g|png|gif|webp|avif|mp4|webm|mov)$/i.test(f)).sort();
    const listed = (IMAGES[id] || []).slice().sort();
    const missing = onDisk.filter((f) => !listed.includes(f)), ghost = listed.filter((f) => !onDisk.includes(f));
    assert(!missing.length, `not listed (run node scripts/list-images.js): ${missing.join(", ")}`);
    assert(!ghost.length, `listed but missing on disk: ${ghost.join(", ")}`);
  });
  test(`${id}: every album photo exists, has a caption, and is in one album only`, () => {
    const seen = new Map();
    for (const a of GALLERY[id] || []) for (const it of a.items) {
      assert(fs.existsSync(rel("images", id, it.file)), `${a.title}: missing images/${id}/${it.file}`);
      assert(it.caption && it.caption.trim(), `${a.title}: ${it.file} has no caption`);
      assert(!seen.has(it.file), `${it.file} is in both "${seen.get(it.file)}" and "${a.title}"`);
      seen.set(it.file, a.title);
    }
  });
  test(`${id}: login card photo, password, hint and wrong-try messages`, () => {
    assert(fs.existsSync(rel("images", id, P.card.photo)), `card photo missing: ${P.card.photo}`);
    assert(P.password && P.password.value && P.password.hint, "password/hint missing");
    assert(Array.isArray(P.password.wrong) && P.password.wrong.length >= 2, "needs at least two wrong-try messages");
    assert(P.nicknames.length && P.nicknames.every((n) => n.name && n.icon), "nicknames need a name and an icon");
  });
  test(`${id}: sound files exist and nothing plays at startup`, () => {
    const ids = new Set(P.sounds.map((s) => s.id));
    for (const s of P.sounds) assert(fs.existsSync(rel(s.file)), `missing ${s.file}`);
    for (const [ev, sid] of Object.entries(P.systemSounds)) assert(sid === null || ids.has(sid), `systemSounds.${ev} -> unknown "${sid}"`);
    assert(!P.systemSounds.login, "systemSounds.login should be null");
    for (const f of P.friends) for (const m of f.messages) if (m && m.voice) assert(ids.has(m.voice), `${f.name}: unknown voice "${m.voice}"`);
  });
  test(`${id}: cake reveal image exists`, () => assert(P.cakeReveal && fs.existsSync(rel(P.cakeReveal.img)), "missing cake reveal image"));
}

test("punnu: password srihori / hint tomar firstborn", () => assert(PROFILES.punnu.password.value === "srihori" && PROFILES.punnu.password.hint === "tomar firstborn", "changed"));
test("chullu: password pechomatal / hint punnur name ki?", () => {
  const p = PROFILES.chullu.password;
  assert(p.value === "pechomatal" && p.hint === "punnur name ki?", "changed");
  assert(p.wrong[0] === "matal re" && p.wrong[1] === "dont be so nice to him.", "wrong-try messages changed");
  assert(p.wrong.every((m) => !m.includes("{pw}") && !m.toLowerCase().includes(p.value)), "her hints must not reveal the password");
});
test("chullu: affirmations, foods, fics, shows, roasts and BTS videos are filled in", () => {
  const C = PROFILES.chullu;
  assert(C.affirmations.length >= 20, "fewer than 20 affirmations");
  assert(C.foods.length >= 10 && C.fics.length && C.shows.length && Object.keys(C.roasts).length, "missing content");
  for (const v of C.btsVideos) assert(/^[A-Za-z0-9_-]{11}$/.test(v.id), `bad id ${v.id}`);
  assert(C.goodMorningDays.length === 105, "good morning days should be the 105 from the chat");
});
test("chullu: every Sristi Live song file exists", () => {
  const songs = PROFILES.chullu.songs || [];
  assert(songs.length >= 3, "expected her songs");
  for (const s of songs) assert(fs.existsSync(rel(s.file)), `missing ${s.file}`);
});
test("the Springdale clip is gone for good", () => {
  assert(!fs.existsSync(rel("audio/chullu/springdale-diss.mp3")), "springdale-diss.mp3 is back");
  for (const f of jsFiles("js")) assert(!/springdale/i.test(fs.readFileSync(rel(f), "utf8")), `${f} still mentions springdale`);
});
test("no chat export or raw voice notes inside the website", () => {
  for (const d of ["images", "audio"]) {
    const walk = (p) => fs.readdirSync(p, { withFileTypes: true }).flatMap((x) => x.isDirectory() ? walk(path.join(p, x.name)) : [x.name]);
    const bad = walk(rel(d)).filter((f) => /\.(zip|txt|ogg|opus)$/i.test(f));
    assert(!bad.length, `remove from ${d}/: ${bad.join(", ")}`);
  }
});

test("punnu: seal videos have valid YouTube ids", () => { for (const v of PROFILES.punnu.sealVideos) assert(/^[A-Za-z0-9_-]{11}$/.test(v.id), `bad id "${v.id}"`); });
test("birthday seal photo exists", () => assert(fs.existsSync(rel("assets/seal.jpg")), "missing assets/seal.jpg"));

test("banned words are gone (liver, council, dhele)", () => {
  for (const f of ["index.html", ...jsFiles("js")]) {
    const m = fs.readFileSync(rel(f), "utf8").match(/\b(liver|council|dhele[- ]?dei)\b/i);
    assert(!m, `${f} still contains "${m && m[0]}"`);
  }
});

test("credits mention bugs khoma korben", () => {
  const t = fs.readFileSync(rel("js/apps.js"), "utf8") + fs.readFileSync(rel("js/os.js"), "utf8");
  assert(/bugs khoma korben/i.test(t) && window.PEPLA_SHARED.author, "credit line missing");
});

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
