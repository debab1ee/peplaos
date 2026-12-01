/* =========================================================
   PeplaOS — shared settings (both users).
   Each person's own content lives in js/profiles/<id>.js,
   their photos in images/<id>/ and their albums in js/gallery/<id>.js.
   Run `node scripts/list-images.js` after adding photos.
   ========================================================= */

window.PEPLA_SHARED = {
  author: "Debabideb",   // shown in credits: "bugs khoma korben"
  foundedYear: 2019,     // peplaz agency, est.
  groupName: "peplaz",
  groupAliases: ["ds³", "peplapigs"],
  members: ["punnu", "gunnu", "munnu", "chullu"],
};

// Order of the profile cards on the login screen
window.PEPLA_ORDER = ["punnu", "chullu"];

window.PEPLA_PROFILES = window.PEPLA_PROFILES || {};
window.PEPLA = window.PEPLA || {}; // filled with the logged-in person's profile
