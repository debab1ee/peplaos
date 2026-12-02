/* =========================================================
   Punnu's profile — EDIT THIS FILE to customise his side.
   Photos: images/punnu/   Albums: js/gallery/punnu.js
   ========================================================= */

window.PEPLA_PROFILES.punnu = {
  ...window.PEPLA_SHARED,
  id: "punnu",
  birthdayBoy: "Punnu",
  age: 25,
  birthday: "26 Nov",
  birthdayISO: "2026-11-26",
  cgpa: "9.28",        // IIM Mumbai, as announced in the group chat

  // Login screen card
  card: { name: "Punnu", sub: "25 · 26 Nov", photo: "WhatsApp Image 2026-11-23 at 15.55.37 (14).jpeg" },
  logo: "seal",                                   // menu bar logo
  badge: { icon: "graduation-cap", text: "CGPA 9.28" }, // menu bar badge

  // Login "user accounts" — all his names. Whichever he picks, the OS calls him that.
  nicknames: [
    { name: "Punnu",          icon: "seal" },
    { name: "Souhardya",      icon: "crown" },
    { name: "Sou",            icon: "glasses" },
    { name: "Soda",           icon: "cup-soda" },
    { name: "Srihorir Baap",  icon: "baby" },
    { name: "Pecho Matal",    icon: "beer" },
  ],

  // Login password. The hint shows from the start; each wrong try shows the next message.
  // {pw} is replaced with the password (in bold).
  password: {
    value: "srihori",
    hint: "tomar firstborn",
    wrong: [
      "Wrong. Fine, here it is: {pw}",
      "It's literally {pw}. IIM topper, CGPA 9.28, can't remember his own firstborn.",
    ],
  },

  // Notifications right after logging in
  welcome: [
    { icon: "cake", title: "Welcome, {name}", text: "You turned 25 on 26 Nov and the party is still going. Open apps from the dock. Something on the desktop is locked…", at: 700 },
    { icon: "message-circle", title: "Sri Bish", text: "Good morning beautiful peplaz. Especially the newly 25 one.", at: 4000 },
    { icon: "message-circle", title: "Messages", text: "You have {friends} unread chats from the peplaz", at: 6500 },
    { icon: "circle-help", title: "Tip", text: "Stuck? Open Help in the menu bar, or type help in Terminal.", at: 9000 },
  ],

  // ---- His song (audio/doraemon.mp3) --------------------------------
  sounds: [
    { id: "song", file: "audio/doraemon.mp3", label: "Doraemon Theme (Sou's Version)", icon: "music" },
    { id: "besshamagi", file: "audio/chullu/besshamagi.mp3", label: "Besshamagi (Sri Bish)" },
  ],
  mishtiLoseSound: "besshamagi",   // Sri Bish's verdict when he loses Mishti Bhandar
  song: {
    id: "song",
    title: "Doraemon Theme (Sou's Version)",
    artist: "Punnu",
    album: "Live from the Group Chat",
    cover: "WhatsApp Image 2026-11-23 at 15.55.37 (39).jpeg",
  },
  systemSounds: { login: null, celebrate: "song", error: null, busy: null, trash: null },

  // What appears after the cake candles are blown out
  cakeReveal: {
    img: "assets/seal.jpg",
    caption: "A wild seal has surfaced to wish you a happy birthday.",
    credit: 'Photo: Giles Laurent, <a href="https://commons.wikimedia.org/wiki/File:021_Wild_smiling_harbor_seal_at_J%C3%B6kuls%C3%A1rl%C3%B3n_(Iceland)_Photo_by_Giles_Laurent.jpg" target="_blank" rel="noopener">CC BY-SA 4.0</a>',
    button: "ork ork, thank you",
  },

  // ---- Messages.app ---------------------------------------------------
  friends: [
    {
      name: "Sri Bish", color: "#ff9f0a",
      messages: [
        "Tumi aro matlami koro pecho",
        "Tomr haga jeno kokhono pan e na lage আশীর্বাদ korlm",
        "Tomr ghuru ghuru korar jeno sob somoy taka thake",
      ],
    },
    { name: "Srihorir Thakuma Ganjeri Gunnu", color: "#30d158", messages: ["Drinking is injurious to health"] },
    {
      name: "Debabiee", color: "#ff375f",
      messages: [
        "bhalo kore kaj kor ar amar dayitto ne",
        "aro 25 bochhor amake call kore fupiye fupiye kaand",
      ],
    },
  ],

  // ---- The final letter (unlocks in the Top Secret folder) ------------
  letter: {
    title: "Dear Punnu,",
    body: [
      "If you're reading this, you clicked through an entire fake operating system for us. That's the most effort you've put into anything since your last Succession rewatch.",
      "We roast you because we love you. Mostly the second part. Sometimes the first.",
      "25 years of chaos, seals, fine wine and a 9.28 CGPA, and somehow still humble enough to hang out with us. The peplaz agency has been running since 2019 and you are still our best client. Thank you for being our peplapig.",
      "Happy birthday. Ghoti bekiye debo if you cry.",
    ],
    signoff: "— gunnu, munnu, chullu (peplaz / ds³ / peplapigs)",
  },
  secretTitle: "Top Secret — For Punnu's Eyes Only",

  // About This Punnu (Apple menu)
  about: {
    title: "About This Punnu", icon: "seal", os: '"Sealoma" · Version 25.0',
    rows: [
      ["Model", "Punnu (2001 edition)"],
      ["Chip", "Peplapig M1 (0.5 brain cells)"],
      ["Memory", "100% Succession quotes"],
      ["Graphics", "Beer Goggles Pro"],
      ["Education", "IIM Mumbai, CGPA 9.28 (topper)"],
      ["Palate", "Wine connoisseur (self-certified)"],
      ["Support", "peplaz agency, since 2019"],
      ["Serial", "PEPLA-PIG-DS3-0025"],
      ["Warranty", "Expired. Peplaz offer lifetime support anyway."],
    ],
  },

  // Terminal home folder (cat <file>)
  files: {
    "secrets.txt": "1. He cried during the Schitt's Creek finale.\n2. He has a seal plushie (probably).\n3. The peplaz love him. Don't tell him.",
    "wish.txt": "Happy 25th from the peplaz — now go open the Top Secret folder.",
    "peplaz_lore.md": "# peplaz lore\n- a professional agency. est. 2019\n- 4 pigs\n- 1 brain cell\n- infinite group chat messages\n- 0 completed plans",
    "wine_list.txt": "1. Red, bold, expensive\n2. Red, bold, slightly less expensive\n3. Whatever the peplaz bring (he'll judge it)",
  },

  // ---- SealTube ---------------------------------------------------------
  sealVideos: [
    { id: "268CLEqR1b0", title: "The official birthday seal" },
    { id: "7Frz3J25ZRw", title: "Baby seal tries to talk (it's you)" },
    { id: "xwfFwSKs1io", title: "Seal yawns, smiles, sleeps (you after one glass of red)" },
    { id: "sRlbTwmifd4", title: "Seal gets up close and personal" },
  ],

  // ---- Bhoboshyot.exe (fortune teller) ----------------------------------
  prophecy: "tumi onek boro rendi hobe baba",

  // ---- Brainrot.app trading cards ---------------------------------------
  cards: [
    { name: "Punnurino Sealini", art: ["seal", "beer"], rarity: "BIRTHDAY LEGENDARY", who: "punnu",
      stats: { Aura: "9000", CGPA: "9.28", "Wine palate": "Sommelier", Rizz: "??" },
      move: "Pune Palta Punnu — flips the whole room. 100% crit." },
    { name: "Gunnurina Chokher Monini", art: ["crown", "heart"], rarity: "BELOVED", who: "gunnu rani",
      stats: { Love: "∞", Queen: "yes", "Meet-ups": "0 (our only sadness)", Missed: "every day" },
      move: "Dekha Korena — never comes to meet us. We love her anyway." },
    { name: "Munnuccino Assassino", art: ["coffee", "swords"], rarity: "EPIC", who: "munnu",
      stats: { Aura: "7200", Chaos: "99", "Nonta/Meetha": "both", Rizz: "low" },
      move: "Nonta Meetha Loop — confuses enemy forever." },
    { name: "Sristerina Borahina", art: ["crown", "sparkles"], rarity: "LEGENDARY", who: "sri bish (amader bordi)",
      stats: { Roasts: "∞", Prettiness: "∞", "Good mornings": "110", Voice: "resident singer" },
      move: "Jhamtam — she's busy, otherwise she would jhamtam you (you'd deserve it)." },
    { name: "Peplapig Supremo", art: ["piggy-bank", "crown"], rarity: "MYTHIC (ds³)", who: "peplaz agency, est. 2019",
      stats: { Founded: "2019", Members: "4", Brain: "1 (shared)", Love: "too much" },
      move: "Group Chat Spam — 44,300 messages, 0 plans." },
  ],

  // How many different apps he must open before Top Secret unlocks
  // ---- Peplaz Wrapped (real stats from the group chat export, Apr–Jul 2026) ----
  wrapped: {
    messages: 11680, rank: 3, groupTotal: 44300, from: "02 Apr", to: "02 Dec 2026", daysActive: 245, totalDays: 246,
    topPhrases: ["yes", "hmmm", "hyaa", "yess", "hya"],
    media: { stickers: 1996, photos: 312, voiceNotes: 410, videos: 72 },
    peakHour: 22, busiestDay: "13 May", busiestDayCount: 367, mostMentioned: "Gunnu",
    lateNight: 1022, goodMornings: 78, loveYous: 16, laughs: 88,
    personality: { title: "The Sticker Lord", text: "1,996 stickers in eight months. Words are for people with fewer stickers. Also: hyaa." },
  },

  appsToUnlock: 6,
};
