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
  // Her voice clips, each with its own job:
  //  bye  -> plays when she logs out or types `exit` in Terminal
  //  diss -> plays when she runs `roast punnu` in Terminal
  sounds: [
    { id: "bye", file: "audio/chullu/styleized-byeeee.mp3", label: "Styleized Byeeee" },
    { id: "diss", file: "audio/chullu/springdale-diss.mp3", label: "Springdale Diss" },
  ],
  logoutSound: "bye",
  roastSound: "diss",
  // Sristi Live setlist (files in audio/chullu/)
  songs: [
    { title: "Merry Christmas (Pls Don't Call)", file: "audio/chullu/merry-christmas-pls-dont-call.mp3", note: "December single · 0:56" },
    { title: "Strawberries & Cigarettes", file: "audio/chullu/strawberries-n-cigarretes-always-taste-like-u.mp3", note: "Cover · 1:01" },
    { title: "Amar Joubon Gange Deora", file: "audio/chullu/amar-joubon-gange-deora.mp3", note: "Bangla set · 0:30" },
  ],
  systemSounds: { login: null, celebrate: null, error: null, busy: null, trash: null },

  // Certified safe cake: no gluten, no dairy.
  cakeLabel: true,
  cakeWish: "Wish granted. Delivered on time, unlike this birthday.",
  micLine: "Blow gently, bordi. Or hard. You're the boss.",
  micBlocked: "Mic blocked. Allow the microphone, or just tap the candles, bordi.",
  cakeReveal: {
    img: "images/chullu/WhatsApp Image 2026-12-01 at 15.58.19 (3).jpeg",
    caption: "Happy belated 25th, amader bordi. Borahae.",
    button: "borahae",
  },

  // Messages.app — real lines from the group chat (2026), said to or about her
  friends: [
    {
      name: "Punnu", color: "#5e5ce6", icon: "seal",
      messages: [
        "toke ami e bhalobashi ekmatro",
        "Sri Bish ke ami sobche beshi bhalobashi. I just can't show it enough",
        "reiterating je we love you",
        "you were missed 😕",
        "All the best, we are here",
        "don't worry ❤️❤️❤️",
      ],
    },
    {
      name: "Gunnu", color: "#30d158", icon: "crown",
      messages: [
        "Yayyyyy",
        "Sundori",
        "Pretty",
        "Alll the bestttt sristi",
      ],
    },
    {
      name: "Debabiee", color: "#ff375f", icon: "heart",
      messages: [
        "welcomeeeeeeeee",
        "yayyyyyyyy",
        "Allllllll the bestttttto",
        "eta Sri Bish best kore",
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
    "safe_foods.txt": "fruit chaat, macher jhol, alu posto, bhaat, daab, oat milk coffee, sorbet",
    "peplaz_lore.md": "# peplaz lore\n- a professional agency. est. 2019\n- 4 people, 1 brain cell\n- Sri Bish is holding the brain cell",
  },

  // ---- Affirmations.app ---------------------------------------------------
  affirmations: [
    // Be yourself
    { cat: "Be yourself", text: "You don't have to shrink to fit anywhere. The right places make room for you." },
    { cat: "Be yourself", text: "You are not too much. You are exactly enough, at full volume." },
    { cat: "Be yourself", text: "Nobody else gets to decide who you are. That job is yours, and you're good at it." },
    { cat: "Be yourself", text: "The things that make you different are the things that make you you." },
    { cat: "Be yourself", text: "You can be soft and sharp, silly and serious, all at once. You contain multitudes." },
    { cat: "Be yourself", text: "Your taste, your voice, your way of seeing things: none of it needs anyone's approval." },
    // Courage
    { cat: "Courage", text: "You are allowed to take up space." },
    { cat: "Courage", text: "Being scared and doing it anyway is the bravest version of you." },
    { cat: "Courage", text: "You have survived every hard day so far. Your record is perfect." },
    { cat: "Courage", text: "Say the thing. Ask for the thing. Want the thing." },
    { cat: "Courage", text: "You don't need permission to begin." },
    { cat: "Courage", text: "You can outgrow what no longer fits. That isn't failure. That's growth." },
    // Inner you
    { cat: "Inner you", text: "Look inward. The person you find there deserves your loudest love." },
    { cat: "Inner you", text: "Be as kind to yourself as you are to everyone you love." },
    { cat: "Inner you", text: "You are worthy of the same love you give away so freely." },
    { cat: "Inner you", text: "Your feelings are valid, even the messy ones." },
    { cat: "Inner you", text: "Talk to yourself the way you'd talk to your best friend." },
    { cat: "Inner you", text: "You are allowed to be proud of yourself. Today. Out loud." },
    { cat: "Inner you", text: "The way you see the world is a gift. Trust it." },
    // Rest
    { cat: "Rest", text: "Rest is not a reward. It's a right." },
    { cat: "Rest", text: "You are allowed to slow down. The world will wait." },
    { cat: "Rest", text: "You don't have to earn your softness." },
    { cat: "Rest", text: "Protecting your peace is not selfish." },
    // For bordi
    { cat: "For bordi", text: "You take care of everyone. Let yourself be taken care of too." },
    { cat: "For bordi", text: "Your voice, singing, laughing or saying good morning, makes our world warmer." },
    { cat: "For bordi", text: "Twenty-five looks good on you, and it only gets better from here." },
    { cat: "For bordi", text: "You are loved exactly as you are. Not for who you could be. For who you are." },
    { cat: "For bordi", text: "Belated does not mean forgotten. It means we wanted it to be perfect." },
  ],

  // ---- Good morning streak (real dates from the group chat, 1 Apr – 2 Dec 2026) ----
  goodMorningDays: ["2026-04-02","2026-04-05","2026-04-07","2026-04-09","2026-04-10","2026-04-12","2026-04-13","2026-04-16","2026-04-18","2026-04-20","2026-04-22","2026-04-24","2026-04-25","2026-04-27","2026-05-02","2026-05-03","2026-05-06","2026-05-07","2026-05-10","2026-05-12","2026-05-13","2026-05-14","2026-05-19","2026-05-23","2026-05-27","2026-06-03","2026-06-08","2026-06-15","2026-06-17","2026-06-18","2026-06-20","2026-06-23","2026-07-02","2026-07-04","2026-07-05","2026-07-06","2026-07-09","2026-07-12","2026-07-13","2026-07-15","2026-07-18","2026-07-20","2026-07-21","2026-07-23","2026-07-28","2026-07-30","2026-08-02","2026-08-04","2026-08-08","2026-08-11","2026-08-13","2026-08-14","2026-08-15","2026-08-18","2026-08-21","2026-08-22","2026-08-24","2026-08-25","2026-08-27","2026-08-31","2026-09-02","2026-09-03","2026-09-04","2026-09-05","2026-09-06","2026-09-08","2026-09-09","2026-09-10","2026-09-11","2026-09-15","2026-09-16","2026-09-17","2026-09-18","2026-09-19","2026-09-21","2026-09-22","2026-09-26","2026-09-28","2026-09-29","2026-10-01","2026-10-03","2026-10-04","2026-10-05","2026-10-06","2026-10-08","2026-10-09","2026-10-10","2026-10-13","2026-10-23","2026-10-25","2026-10-27","2026-10-28","2026-10-30","2026-11-03","2026-11-05","2026-11-06","2026-11-18","2026-11-20","2026-11-22","2026-11-24","2026-11-26","2026-11-28","2026-11-29","2026-11-30","2026-12-01"],
  goodMorningCount: 110,

  // ---- Belated.app ---------------------------------------------------------
  belatedSteps: [
    { date: "08 Nov", title: "Order placed", text: "Sri Bish turned 25. The peplaz agency received the alert.", icon: "shopping-bag" },
    { date: "09 Nov", title: "Processing", text: "Gunnu rani promised to come over and help. Amader chokher moni is still on her way.", icon: "loader" },
    { date: "14 Nov", title: "Delayed at peplaz customs", text: "Inspected by four idiots. Held for 'quality checks'.", icon: "triangle-alert" },
    { date: "26 Nov", title: "Rerouted", text: "Punnu got his birthday site first. Sri Bish was sad. The agency felt very, very guilty.", icon: "route" },
    { date: "01 Dec", title: "Out for delivery", text: "Debabideb is writing code as fast as humanly possible.", icon: "truck" },
    { date: "Today", title: "Delivered", text: "Your belated birthday, wrapped in a lot of love.", icon: "package-check" },
  ],

  // ---- Purple Room (BTS) — official uploads only, never lyrics ------------
  btsVideos: [
    { id: "a4YwJCZRh5M", title: "Run BTS (달려라 방탄)", sub: "BTS · Proof (official audio)" },
    { id: "qGjAWJ2zWWI", title: "Daechwita (대취타)", sub: "Agust D · her husband" },
    { id: "iy9qZR_OGa0", title: "Haegeum (해금)", sub: "Agust D · her husband, again" },
    { id: "xEeFrLSkMm8", title: "Spring Day (봄날)", sub: "BTS · Official MV" },
    { id: "gdZLi9oWNZg", title: "Dynamite", sub: "BTS · Official MV" },
    { id: "WMweEpGlu_U", title: "Butter", sub: "BTS · Official MV" },
    { id: "YkUfnufGOB0", title: "SWIM — live in the studio", sub: "BTS: THE RETURN · Netflix" },
  ],
  // Freely licensed photos from Wikimedia Commons (credit shown in the app)
  btsHero: {
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/BTS_for_Dispatch_White_Day_Special%2C_27_February_2019_01.jpg/960px-BTS_for_Dispatch_White_Day_Special%2C_27_February_2019_01.jpg",
    credit: "Photo: Dispatch, CC BY 3.0, via Wikimedia Commons",
    page: "https://commons.wikimedia.org/wiki/File:BTS_for_Dispatch_White_Day_Special,_27_February_2019_01.jpg",
  },
  sugaPhoto: {
    img: "https://upload.wikimedia.org/wikipedia/commons/f/ff/Suga_for_BTS_5th_anniversary_party_in_LA_photoshoot_by_Dispatch%2C_May_2018_06.jpg",
    credit: "Photo: Dispatch, CC BY 3.0, via Wikimedia Commons",
    page: "https://commons.wikimedia.org/wiki/File:Suga_for_BTS_5th_anniversary_party_in_LA_photoshoot_by_Dispatch,_May_2018_06.jpg",
  },

  // ---- Roast Desk ----------------------------------------------------------
  roastStamps: ["kede debo", "dhur bal", "jai hok", "ashun sabdhane", "thenkkk", "++++++"],
  roasts: {
    Punnu: [
      "Punnu has watched Succession 14 times and still thinks he's Kendall. He's Greg.",
      "IIM topper with a 9.28 CGPA, and he still can't choose between nonta and meetha.",
      "His hair has a skincare routine. His sleep schedule does not.",
      "Two glasses of wine and he starts a TED talk about how much he loves us.",
      "1,996 stickers since April. Use your words, pecho.",
      "Pecho matal. That's the roast. That's all of it.",
    ],
  },

  // ---- Khabar Scanner (dairy-free + gluten-free) ----------------------------
  // cat = section in the app. gluten/dairy: true = contains. check = "ask first" + why.
  foods: [
    // Bengali home food
    { cat: "Bengali home food", name: "Luchi", gluten: true, dairy: false },
    { cat: "Bengali home food", name: "Ruti", gluten: true, dairy: false },
    { cat: "Bengali home food", name: "Porota", gluten: true, dairy: false, note: "often fried in ghee too" },
    { cat: "Bengali home food", name: "Dal-bhaat", gluten: false, dairy: false, note: "safe, as long as the tadka isn't ghee" },
    { cat: "Bengali home food", name: "Macher jhol", gluten: false, dairy: false },
    { cat: "Bengali home food", name: "Alu posto", gluten: false, dairy: false },
    { cat: "Bengali home food", name: "Chingri malaikari", gluten: false, dairy: false, note: "coconut milk, not cow's milk" },
    { cat: "Bengali home food", name: "Shukto", check: "many recipes add dudh — ask first" },
    { cat: "Bengali home food", name: "Khichuri", check: "often finished with ghee — ask first" },
    { cat: "Bengali home food", name: "Biryani", check: "often made with ghee and doi — ask first" },
    { cat: "Bengali home food", name: "Chicken kosha", check: "sometimes marinated in doi — ask first" },
    { cat: "Bengali home food", name: "Mutton kosha", check: "sometimes marinated in doi — ask first" },
    // Street food
    { cat: "Street food", name: "Phuchka", gluten: true, dairy: false },
    { cat: "Street food", name: "Momo", gluten: true, dairy: false },
    { cat: "Street food", name: "Egg roll", gluten: true, dairy: false },
    { cat: "Street food", name: "Chowmein", gluten: true, dairy: false },
    { cat: "Street food", name: "Singara", gluten: true, dairy: false },
    { cat: "Street food", name: "Kochuri", gluten: true, dairy: false },
    { cat: "Street food", name: "Maggi", gluten: true, dairy: false },
    { cat: "Street food", name: "Pizza", gluten: true, dairy: true },
    { cat: "Street food", name: "Jhalmuri", check: "muri is safe, but some chanachur has wheat — ask first" },
    { cat: "Street food", name: "Telebhaja", check: "besan is safe, but the batter is often mixed with maida — ask first" },
    // Mishti & desserts
    { cat: "Mishti & desserts", name: "Rosogolla", gluten: false, dairy: true },
    { cat: "Mishti & desserts", name: "Sandesh", gluten: false, dairy: true },
    { cat: "Mishti & desserts", name: "Mishti doi", gluten: false, dairy: true },
    { cat: "Mishti & desserts", name: "Payesh", gluten: false, dairy: true },
    { cat: "Mishti & desserts", name: "Ice cream", gluten: false, dairy: true },
    { cat: "Mishti & desserts", name: "Cake", gluten: true, dairy: true, note: "unless it's a certified safe cake (see cake.exe)" },
    { cat: "Mishti & desserts", name: "Nolen gur patali", gluten: false, dairy: false },
    { cat: "Mishti & desserts", name: "Sorbet", gluten: false, dairy: false },
    { cat: "Mishti & desserts", name: "Fruit chaat", gluten: false, dairy: false },
    { cat: "Mishti & desserts", name: "Dark chocolate", check: "some have milk — read the label" },
    // K-drama & anime food
    { cat: "K-drama & anime food", name: "Korean ramyeon", gluten: true, dairy: false },
    { cat: "K-drama & anime food", name: "Bingsu", gluten: false, dairy: true, note: "usually topped with condensed milk" },
    { cat: "K-drama & anime food", name: "Tteokbokki", check: "the rice cakes are safe, but gochujang often has wheat — ask first" },
    { cat: "K-drama & anime food", name: "Kimbap", check: "soy sauce and fish cake can have wheat — ask first" },
    { cat: "K-drama & anime food", name: "Japchae", check: "glass noodles are safe, the soy sauce isn't — ask for tamari" },
    { cat: "K-drama & anime food", name: "Sushi", check: "soy sauce has wheat — ask for tamari" },
    { cat: "K-drama & anime food", name: "Onigiri", gluten: false, dairy: false, note: "check fillings with soy sauce or mayo" },
    { cat: "K-drama & anime food", name: "Mochi", gluten: false, dairy: false, note: "rice flour; some fillings have cream" },
    // Drinks
    { cat: "Drinks", name: "Dudh cha", gluten: false, dairy: true },
    { cat: "Drinks", name: "Lal cha", gluten: false, dairy: false },
    { cat: "Drinks", name: "Lassi", gluten: false, dairy: true },
    { cat: "Drinks", name: "Boba milk tea", gluten: false, dairy: true, note: "ask for oat milk" },
    { cat: "Drinks", name: "Oat milk coffee", gluten: false, dairy: false, note: "check the oats are certified gluten-free" },
    { cat: "Drinks", name: "Daab", gluten: false, dairy: false },
    { cat: "Drinks", name: "Lebu jol", gluten: false, dairy: false },
    { cat: "Drinks", name: "Beer", gluten: true, dairy: false, note: "leave it for Punnu" },
  ],

  // ---- Sristi+ (K-dramas and anime) — official trailers on YouTube -------
  // yt = YouTube video id of an official trailer (Netflix K-Content, Crunchyroll, GKIDS)
  shows: [
    { row: "Just finished", title: "Where the Mask Ends", kind: "C-drama", yt: "uXigwrXDRJg", ep: "Finished it. Still not over it.", prog: 100 },
    { row: "Continue watching", title: "Twenty-Five Twenty-One", kind: "K-drama", yt: "gYp4cKumTwU", ep: "Ep 16: you're 25 now too", prog: 94 },
    { row: "Continue watching", title: "SPY x FAMILY", kind: "Anime", yt: "6sosTNRw_uQ", ep: "Ep 11 of 12. 'Finishing it tomorrow.'", prog: 88 },
    { row: "Because you cried at 3 am", title: "Crash Landing on You", kind: "K-drama", yt: "eXMjTXL2Vks", ep: "Rewatch #3 (tissues ready)", prog: 100 },
    { row: "Because you cried at 3 am", title: "Queen of Tears", kind: "K-drama", yt: "Gg2D8zrzlOA", ep: "16 episodes of pain", prog: 60 },
    { row: "Anime you'll finish 'tomorrow'", title: "Your Name.", kind: "Anime film", yt: "RuyHIkXdYf8", ep: "Cried twice. Will cry again.", prog: 70 },
    { row: "Anime you'll finish 'tomorrow'", title: "Spirited Away", kind: "Anime film", yt: "1fkHzj9a2XE", ep: "Comfort watch", prog: 100 },
    { row: "Anime you'll finish 'tomorrow'", title: "HAIKYU!!", kind: "Anime", yt: "ZJsioRyeVSw", ep: "Season 4 · one more episode", prog: 45 },
  ],

  // ---- Archive of Our Chullu (AO3 parody) ----------------------------------
  fics: [
    { title: "The Grumpy Producer Next Door", words: "247,000", chapters: "47/?", tags: ["Slow Burn", "Neighbours AU", "Fluff", "Soft Grumpy Producer", "She Should Be Asleep"], summary: "He makes beats at 3 am. She reads fic at 3 am. The wall between their flats is very thin." },
    { title: "Peplaz Agency AU", words: "88,400", chapters: "23/25", tags: ["Found Family", "Crack Treated Seriously", "Workplace Comedy"], summary: "Four idiots open a marketing agency. One of them actually knows marketing. (It's her.)" },
    { title: "Five Times She Roasted Him and One Time She Didn't", words: "12,900", chapters: "6/6", tags: ["Friendship", "Roasting", "Hurt/Comfort", "Pecho Matal"], summary: "Punnu deserved all five. The sixth one made everyone cry." },
    { title: "The Gluten-Free Bakery on the Corner", words: "61,200", chapters: "19/?", tags: ["Coffee Shop AU", "Bakery AU", "Dairy-Free Pastries", "Cozy"], summary: "A bakery where everything is safe to eat, and the baker writes notes on the boxes." },
    { title: "Crochet Club Meets at Midnight", words: "33,000", chapters: "11/12", tags: ["Cozy", "Yarn", "Granny Squares", "Comfort Read"], summary: "Every stitch is a secret. Every scarf is a love letter." },
    { title: "She Said Good Morning 110 Times", words: "4,600", chapters: "1/1", tags: ["Fluff", "Group Chat", "Peplaz", "Based On A True Story"], summary: "And every single time, someone was glad she did." },
  ],

  // ---- Peplaz Wrapped (real stats from the group chat export, Apr–Jul 2026) ----
  wrapped: {
    messages: 13547, rank: 1, groupTotal: 44300, from: "01 Apr", to: "02 Dec 2026", daysActive: 246, totalDays: 246,
    topPhrases: ["yes", "guys", "same", "hehe", "ikr"],
    media: { stickers: 234, photos: 309, voiceNotes: 516, videos: 97 },
    peakHour: 22, busiestDay: "13 May", busiestDayCount: 284, mostMentioned: "Punnu",
    lateNight: 1110, goodMornings: 110, loveYous: 22, laughs: 78,
    personality: { title: "The Bordi", text: "Most messages, most good mornings, most voice notes. You hold the group together, one 'guys' at a time." },
  },

  appsToUnlock: 5,
};
