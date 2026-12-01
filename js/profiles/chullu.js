/* =========================================================
   Sri Bish's profile — EDIT THIS FILE to customise her side.
   Photos: images/chullu/   Albums: js/gallery/chullu.js
   Tone: we adore her and only rebuke her gently. She is amader bordi.
   ========================================================= */

window.PEPLA_PROFILES.chullu = {
  ...window.PEPLA_SHARED,
  id: "chullu",
  birthdayBoy: "Sri Bish",   // (the field name is historical — it's the birthday person)
  age: 25,
  birthday: "8 Nov",
  birthdayISO: "2026-11-08",
  belated: true,

  card: { name: "Sri Bish", sub: "25 · 8 Nov · belated", photo: "WhatsApp Image 2026-12-01 at 15.58.19 (3).jpeg" },
  logo: "heart",
  badge: { icon: "heart", text: "borahae" },
  theme: "chullu",
  confetti: ["#b388ff", "#9d6bff", "#e0c3fc", "#ffffff", "#f8bbd0", "#7c4dff"],

  nicknames: [
    { name: "Sri Bish", icon: "crown" },
    { name: "Sristi",   icon: "sparkles" },
    { name: "Chullu",   icon: "heart" },
  ],

  password: {
    value: "pechomatal",
    hint: "punnur name ki?",
    wrong: [
      "matal re",
      "dont be so nice to him.",
    ],
  },

  welcome: [
    { icon: "package-check", title: "Your gift has arrived", text: "Ordered 8 Nov. Delivered today. Sorry it's late, bordi. Open Belated.app.", at: 700 },
    { icon: "flower-2", title: "Affirmation for you", text: "Belated does not mean forgotten. It means we wanted it to be perfect.", at: 4200 },
    { icon: "sun", title: "Good morning beautiful peplaz", text: "That's your line. Today we're saying it back to you.", at: 7500 },
    { icon: "circle-help", title: "Tip", text: "Open Help in the menu bar, or type help in Terminal.", at: 10500 },
  ],

  // Her songs (send recordings later; add { title, file: "audio/xyz.mp3", cover, note })
  sounds: [],
  songs: [],
  systemSounds: { login: null, celebrate: null, error: null, busy: null, trash: null },

  // Certified safe cake: no gluten, no dairy.
  cakeLabel: true,
  cakeReveal: {
    img: "images/chullu/WhatsApp Image 2026-12-01 at 15.58.19 (3).jpeg",
    caption: "Happy belated 25th, amader bordi. Borahae.",
    button: "borahae",
  },

  // Messages.app — PLACEHOLDERS until the real wishes arrive
  friends: [
    {
      name: "peplaz", color: "#9d6bff", icon: "heart",
      messages: [
        "Happy belated 25th, amader bordi",
        "We're late. We know. The real wishes are being typed right now (for 23 days)",
        "Meanwhile: you're the prettiest, the funniest and the scariest of us. In that order.",
      ],
    },
  ],

  // The letter in the Top Secret folder — DRAFT, replace with the real one
  letter: {
    title: "Dear Sristi,",
    body: [
      "You turned 25 on the 8th of November and we did not have a whole operating system ready for you. That was a crime, and the peplaz agency has been in a state of shame ever since.",
      "So here it is, late but made with a lot of love: a computer that is entirely about you. Our bordi. The prettiest roaster in the world, the voice of every group call, the person who says good morning to us when nobody else will.",
      "Thank you for looking after us, for roasting us exactly when we need it, and for loving four idiots this much. We will try to deserve it.",
      "Happy belated birthday. Please sleep before chapter 48.",
    ],
    signoff: "— with all our love, the peplaz (est. 2019)",
  },
  secretTitle: "Top Secret — For Sristi's Eyes Only",

  about: {
    title: "About This Sristi", icon: "crown", os: '"Borahae" · Version 25.0 (belated)',
    rows: [
      ["Model", "Sri Bish (2001 edition, limited)"],
      ["Chip", "Roast Engine M2 Pro Max"],
      ["Memory", "Every embarrassing thing you've ever said"],
      ["Graphics", "Purple, obviously"],
      ["Audio", "Resident singer of the peplaz"],
      ["Diet", "Gluten-free, dairy-free, drama-free (mostly)"],
      ["Role", "Amader bordi"],
      ["Support", "peplaz agency, since 2019"],
      ["Warranty", "Lifetime. She deserves it."],
    ],
  },

  files: {
    "affirmations.txt": "You are allowed to rest.\nYour roasts are a public service.\nYou are amader bordi.",
    "reading_list.md": "# currently reading\n- chapter 47 of something (it's 3 am)\n- chapter 48 (tomorrow, she says)",
    "safe_foods.txt": "fruit chaat, macher jhol, aloo posto, rice, oat milk coffee, sorbet",
    "peplaz_lore.md": "# peplaz lore\n- a professional agency. est. 2019\n- 4 people, 1 brain cell\n- Sri Bish is holding the brain cell",
  },

  // ---- Affirmations.app ---------------------------------------------------
  affirmations: [
    { cat: "For bordi", text: "You are amader bordi. The group would fall apart without you (it already barely holds together)." },
    { cat: "For bordi", text: "You are allowed to be the eldest and still be babied." },
    { cat: "For bordi", text: "Your 'good morning beautiful peplaz' is the reason we get out of bed. Mostly." },
    { cat: "For bordi", text: "Being 25 looks illegal on you." },
    { cat: "For bordi", text: "Belated does not mean forgotten. It means we wanted it to be perfect." },
    { cat: "Rest", text: "You are allowed to rest. The emails will still be there, unfortunately." },
    { cat: "Rest", text: "Logging off at six is not laziness. It's a boundary." },
    { cat: "Rest", text: "The fic will wait. Go to sleep. (It won't wait, but you should still sleep.)" },
    { cat: "Rest", text: "You don't have to finish the whole drama tonight." },
    { cat: "Rest", text: "Drink some water. Not chai. Water." },
    { cat: "Pretty & hot", text: "You are pretty. This is not up for debate." },
    { cat: "Pretty & hot", text: "Today you are hot AND correct." },
    { cat: "Pretty & hot", text: "Your hair flip has ended careers." },
    { cat: "Pretty & hot", text: "The mirror is lucky." },
    { cat: "Roaster", text: "Your roasts are a public service." },
    { cat: "Roaster", text: "You are not mean. You are accurate." },
    { cat: "Roaster", text: "Someone has to keep Punnu humble. Thank you for your service." },
    { cat: "Work", text: "You could run a marketing agency. You basically already do." },
    { cat: "Work", text: "You did work they didn't even know existed. Be proud of that." },
    { cat: "Work", text: "Your boss is lucky. Your boss does not know this yet." },
    { cat: "Soft", text: "You deserve a cake that loves you back. Gluten-free, dairy-free, full of love." },
    { cat: "Soft", text: "You sing like the group chat has never deserved." },
    { cat: "Soft", text: "Crochet one row at a time. Same with life." },
    { cat: "Soft", text: "Your art makes the world a little softer." },
    { cat: "Soft", text: "You are loved by four idiots, and that counts for a lot." },
    { cat: "Soft", text: "Borahae. We will love you until the end." },
  ],

  // ---- Good morning streak (real dates from the group chat export) -------
  goodMorningDays: ["2026-04-02","2026-04-05","2026-04-07","2026-04-09","2026-04-10","2026-04-12","2026-04-13","2026-04-16","2026-04-18","2026-04-20","2026-04-22","2026-04-24","2026-04-25","2026-04-27","2026-05-02","2026-05-03","2026-05-06","2026-05-07","2026-05-10","2026-05-11","2026-05-12","2026-05-13","2026-05-14","2026-05-19","2026-05-23","2026-05-27","2026-06-03","2026-06-08","2026-06-15","2026-06-17","2026-06-18","2026-06-20","2026-06-23","2026-07-02","2026-07-04","2026-07-05","2026-07-06","2026-07-09","2026-07-12","2026-07-13","2026-07-15","2026-07-18","2026-07-20","2026-07-21","2026-07-23"],
  goodMorningCount: 46,

  // ---- Belated.app ---------------------------------------------------------
  belatedSteps: [
    { date: "08 Nov", title: "Order placed", text: "Sri Bish turned 25. The peplaz agency received the alert.", icon: "shopping-bag" },
    { date: "09 Nov", title: "Processing", text: "Gunnu said \"we'll do something\". Nobody did anything.", icon: "loader" },
    { date: "14 Nov", title: "Delayed at peplaz customs", text: "Inspected by four idiots. Held for 'quality checks'.", icon: "triangle-alert" },
    { date: "26 Nov", title: "Rerouted", text: "Punnu got his birthday site first. Sri Bish was sad. The agency felt very, very guilty.", icon: "route" },
    { date: "01 Dec", title: "Out for delivery", text: "Debabideb is writing code as fast as humanly possible.", icon: "truck" },
    { date: "Today", title: "Delivered", text: "Your belated birthday, wrapped in a lot of love.", icon: "package-check" },
  ],

  // ---- Purple Room (BTS) — official uploads only, never lyrics ------------
  btsVideos: [
    { id: "a4YwJCZRh5M", title: "Run BTS (달려라 방탄)", sub: "BTS · Proof (official audio)" },
    { id: "YkUfnufGOB0", title: "SWIM — live in the studio", sub: "BTS: THE RETURN · Netflix" },
    { id: "QV7lClfeYNY", title: "SWIM + 2.0 at the Guggenheim", sub: "The Tonight Show" },
  ],
  btsMvLink: "https://www.youtube.com/watch?v=KxC6MFtbxPM",

  // ---- Roast Desk ----------------------------------------------------------
  roastStamps: ["kede debo", "dhur bal", "jai hok", "ashun sabdhane", "thenkkk", "++++++"],
  roasts: {
    Punnu: [
      "Punnu has watched Succession 14 times and still thinks he's Kendall. He's Greg.",
      "IIM topper with a 9.28 CGPA, and he still can't choose between nonta and meetha.",
      "His hair has a skincare routine. His sleep schedule does not.",
      "Two glasses of wine and he starts a TED talk about how much he loves us.",
      "Pecho matal. That's the roast. That's all of it.",
    ],
    Gunnu: [
      "Gunnu says 'Drinking is injurious to health' like he's ever met health.",
      "Gunnu was the 'introvert topper type'. Now he's just the introvert.",
      "Gunnu's FYP is 100% food and 0% plans.",
    ],
    Debabiee: [
      "Debabiee built an entire operating system and still opens with 'bugs khoma korben'.",
      "'Amar dayitto ne.' She has never taken responsibility for anything. Iconic.",
      "She'll call you crying for 25 more years and you'll pick up every single time.",
    ],
    "The peplaz": [
      "Four people, one brain cell, and Sri Bish is holding it.",
      "The peplaz agency, est. 2019. Clients: zero. Drama: infinite.",
      "400 messages a day and not one completed plan.",
    ],
  },

  // ---- Khabar Scanner (dairy-free + gluten-free) ----------------------------
  foods: [
    { name: "Luchi", gluten: true, dairy: false },
    { name: "Rosogolla", gluten: false, dairy: true },
    { name: "Mishti doi", gluten: false, dairy: true },
    { name: "Sandesh", gluten: false, dairy: true },
    { name: "Momo", gluten: true, dairy: false },
    { name: "Pizza", gluten: true, dairy: true },
    { name: "Phuchka", gluten: true, dairy: false },
    { name: "Maggi", gluten: true, dairy: false },
    { name: "Kachori", gluten: true, dairy: false },
    { name: "Ice cream", gluten: false, dairy: true },
    { name: "Fruit chaat", gluten: false, dairy: false },
    { name: "Macher jhol", gluten: false, dairy: false },
    { name: "Aloo posto", gluten: false, dairy: false },
    { name: "Sorbet", gluten: false, dairy: false },
    { name: "Oat milk coffee", gluten: false, dairy: false, note: "check the oats are certified gluten-free" },
    { name: "Biryani", check: "often made with ghee and doi — ask first" },
    { name: "Chicken kosha", check: "sometimes marinated in doi — ask first" },
    { name: "Sushi", check: "soy sauce has wheat — ask for tamari" },
    { name: "Dark chocolate", check: "some have milk — read the label" },
  ],

  // ---- Sristi+ (K-dramas and anime) — swap in her real favourites ----------
  shows: [
    { row: "Continue watching", title: "The CEO Who Fell for the Intern", kind: "K-drama", ep: "Ep 16: the one where they almost hold hands", prog: 94 },
    { row: "Continue watching", title: "Reincarnated as the Villainess", kind: "Anime", ep: "Ep 11 of 12. 'Finishing it tomorrow.'", prog: 88 },
    { row: "Because you cried at 3 am", title: "Second Lead Syndrome: A Love Story", kind: "K-drama", ep: "16 episodes of pain", prog: 100 },
    { row: "Because you cried at 3 am", title: "Contract Marriage, Real Feelings", kind: "K-drama", ep: "Rewatch #3", prog: 60 },
    { row: "Because you cried at 3 am", title: "My Neighbour Is a Grumpy Producer", kind: "K-drama", ep: "New episode every night at 2 am", prog: 40 },
    { row: "Anime you'll finish 'tomorrow'", title: "Slice of Life at 3 AM", kind: "Anime", ep: "Season 2", prog: 30 },
    { row: "Anime you'll finish 'tomorrow'", title: "Magical Girl, Office Worker", kind: "Anime", ep: "Ep 5", prog: 45 },
    { row: "Anime you'll finish 'tomorrow'", title: "Spirited Away From My Inbox", kind: "Anime", ep: "Movie", prog: 10 },
  ],

  // ---- Archive of Our Chullu (AO3 parody) ----------------------------------
  fics: [
    { title: "The Grumpy Producer Next Door", words: "247,000", chapters: "47/?", tags: ["Slow Burn", "Neighbours AU", "Fluff", "Soft Grumpy Producer", "She Should Be Asleep"], summary: "He makes beats at 3 am. She reads fic at 3 am. The wall between their flats is very thin." },
    { title: "Peplaz Agency AU", words: "88,400", chapters: "23/25", tags: ["Found Family", "Crack Treated Seriously", "Workplace Comedy"], summary: "Four idiots open a marketing agency. One of them actually knows marketing. (It's her.)" },
    { title: "Five Times She Roasted Him and One Time She Didn't", words: "12,900", chapters: "6/6", tags: ["Friendship", "Roasting", "Hurt/Comfort", "Pecho Matal"], summary: "Punnu deserved all five. The sixth one made everyone cry." },
    { title: "The Gluten-Free Bakery on the Corner", words: "61,200", chapters: "19/?", tags: ["Coffee Shop AU", "Bakery AU", "Dairy-Free Pastries", "Cozy"], summary: "A bakery where everything is safe to eat, and the baker writes notes on the boxes." },
    { title: "Crochet Club Meets at Midnight", words: "33,000", chapters: "11/12", tags: ["Cozy", "Yarn", "Granny Squares", "Comfort Read"], summary: "Every stitch is a secret. Every scarf is a love letter." },
    { title: "She Said Good Morning 46 Times", words: "4,600", chapters: "1/1", tags: ["Fluff", "Group Chat", "Peplaz", "Based On A True Story"], summary: "And every single time, someone was glad she did." },
  ],

  // ---- Brainrot.app — her deck (she is the legendary one) -------------------
  cards: [
    { name: "Sristerina Borahina", art: ["crown", "heart"], rarity: "BELATED LEGENDARY", who: "sri bish (amader bordi)",
      stats: { Roast: "9999", Prettiness: "∞", Gluten: "0", Dairy: "0" },
      move: "Good Morning Beautiful Peplaz — wakes the whole group. Nobody replies. She does it anyway." },
    { name: "Chullulero Yarnissima", art: ["spline", "palette"], rarity: "MYTHIC (crafty)", who: "chullu, with a crochet hook",
      stats: { Crochet: "MAX", Art: "MAX", Patience: "high", Sleep: "low" },
      move: "Granny Square Barrage — gifts you a scarf you did not deserve." },
    { name: "Sristi Sugarina", art: ["mic-vocal", "music-2"], rarity: "EPIC", who: "the resident singer",
      stats: { Vocals: "9000", Bias: "Suga", "Voice notes": "142", Borahae: "always" },
      move: "Encore — the peplaz stand up and cry." },
    { name: "Punnurino Sealini", art: ["seal", "wine"], rarity: "RARE (roastable)", who: "punnu",
      stats: { Aura: "9000", CGPA: "9.28", Stickers: "930", Rizz: "??" },
      move: "Pecho Matal — two glasses in, declares love for everyone." },
    { name: "Peplapig Supremo", art: ["piggy-bank", "crown"], rarity: "MYTHIC (ds³)", who: "peplaz agency, est. 2019",
      stats: { Founded: "2019", Members: "4", "Brain cell holder": "Sri Bish", Love: "too much" },
      move: "Group Chat Spam — 20,703 messages, 0 plans." },
  ],

  // ---- Peplaz Wrapped (real stats from the group chat export, Apr–Jul 2026) ----
  wrapped: {
    messages: 5984, rank: 1, groupTotal: 20703, from: "01 Apr", to: "26 Jul 2026", daysActive: 117, totalDays: 117,
    topPhrases: ["yes", "same", "haa", "ha re", "haaa"],
    media: { voiceNotes: 142, photos: 120, videos: 72, stickers: 34 },
    peakHour: 22, busiestDay: "13 May", busiestDayCount: 284, mostMentioned: "Gunnu",
    lateNight: 540, goodMornings: 46, loveYous: 12, laughs: 38,
    personality: { title: "The Bordi", text: "Most messages, most good mornings, most voice notes. You hold the group together, one 'ha re' at a time." },
  },

  appsToUnlock: 5,
};
