/* =========================================================
   Custom app icons (Mac-style squircles with illustrated glyphs)
   appIconHTML(app) -> HTML string, or null to fall back to the
   plain gradient + Lucide icon.
   ========================================================= */
(() => {
  let n = 0;
  const uid = () => "ai" + ++n;
  const tile = (c1, c2, inner, extra = "") => {
    const g = uid(), s = uid();
    return `<svg class="app-art" viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
        <linearGradient id="${s}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>
        ${extra}
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#${g})"/>
      ${inner}
      <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#${s})"/>
      <rect x="2.5" y="2.5" width="59" height="59" rx="13.5" fill="none" stroke="rgba(0,0,0,.12)"/>
    </svg>`;
  };

  const ART = {
    sealtube: () => tile("#7cc8ff", "#2b7bd3", `
      <ellipse cx="32" cy="38" rx="20" ry="17" fill="#8d99a6"/><ellipse cx="32" cy="41" rx="15" ry="11" fill="#b6c0ca"/>
      <circle cx="24" cy="33" r="4" fill="#1b1f24"/><circle cx="40" cy="33" r="4" fill="#1b1f24"/>
      <circle cx="25.3" cy="31.8" r="1.3" fill="#fff"/><circle cx="41.3" cy="31.8" r="1.3" fill="#fff"/>
      <ellipse cx="32" cy="40" rx="3.4" ry="2.4" fill="#2b2f35"/>
      <path d="M22 42h-8M22 45l-7 2M42 42h8M42 45l7 2" stroke="#2b2f35" stroke-width="1.2" stroke-linecap="round"/>
      <rect x="40" y="8" width="16" height="11" rx="3" fill="#ff1f3d"/><path d="M46 11v5l4.5-2.5z" fill="#fff"/>`),
    mishti: () => tile("#ffe29a", "#ff9a3c", `
      <circle cx="25" cy="22" r="7" fill="#fffaf0" stroke="#e9dcc0"/><circle cx="37" cy="20" r="7" fill="#fffaf0" stroke="#e9dcc0"/><circle cx="31" cy="15" r="6" fill="#fffaf0" stroke="#e9dcc0"/>
      <ellipse cx="32" cy="29" rx="19" ry="5" fill="#7a3510"/>
      <path d="M13 29c0 14 8 23 19 23s19-9 19-23z" fill="#a8541e"/><path d="M17 37h30" stroke="#c86a30" stroke-width="2.5"/>`),
    cake: () => tile("#ffc6d9", "#ff5f9e", `
      <rect x="14" y="36" width="36" height="16" rx="4" fill="#fff0f5"/><rect x="18" y="26" width="28" height="12" rx="4" fill="#ffd1e1"/>
      <path d="M18 30c3 3 5 0 7 3s5 0 7 3 5 0 7 3 4-1 7-2v-3H18z" fill="#fff"/>
      <text x="32" y="50" text-anchor="middle" font-family="Inter, sans-serif" font-weight="800" font-size="11" fill="#e0457b">25</text>
      <rect x="30" y="15" width="4" height="11" rx="1" fill="#6ec6ff"/><path d="M32 7c3 3 3 6 0 8-3-2-3-5 0-8z" fill="#ffb300"/>`),
    chul: () => tile("#e9b8ff", "#a855f7", `
      <path d="M16 44c0-16 9-28 22-28 8 0 12 5 12 10-6-5-14-4-18 2-4 6-4 12-1 18" fill="#3b2314"/>
      <path d="M24 46c1-10 6-17 14-19" stroke="#7a4a2a" stroke-width="2" fill="none" stroke-linecap="round"/>
      <rect x="34" y="38" width="20" height="7" rx="2" fill="#fff" transform="rotate(-20 44 41)"/>
      <path d="M38 46l-1 5M42 45l-1 5M46 43l-1 5M50 42l-1 5" stroke="#fff" stroke-width="1.8" stroke-linecap="round" transform="rotate(-20 44 44)"/>`),
    future: () => tile("#7b2cbf", "#240046", `
      <circle cx="32" cy="29" r="15" fill="url(#orb)"/><circle cx="27" cy="24" r="4" fill="#fff" opacity=".7"/>
      <path d="M20 46h24l-3 6H23z" fill="#c9a227"/>`, `<radialGradient id="orb" cx=".35" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#c8a6ff"/><stop offset="1" stop-color="#5a189a"/></radialGradient>`),
    flix: () => tile("#2a2a2a", "#000", `
      <path d="M22 14h12c8 0 12 5 12 11s-4 11-12 11h-4v14h-8z" fill="#e50914"/><path d="M30 21v9h3c3 0 5-2 5-4.5S36 21 33 21z" fill="#111"/>`),
    activity: () => tile("#3a3a46", "#16161c", `
      <path d="M12 20h40M12 30h40M12 40h40" stroke="#ffffff" stroke-opacity=".08"/>
      <polyline points="12,44 20,40 26,46 33,26 40,34 46,18 52,22" fill="none" stroke="#30d158" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`),
    brainrot: () => tile("#ffe259", "#ffa751", `
      <rect x="18" y="12" width="28" height="40" rx="4" fill="#fff" transform="rotate(-8 32 32)"/>
      <rect x="22" y="17" width="20" height="18" rx="2" fill="#ffd166" transform="rotate(-8 32 32)"/>
      <path d="M32 19l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7z" fill="#e85d04" transform="rotate(-8 32 32)"/>
      <rect x="22" y="39" width="20" height="3" rx="1.5" fill="#ddd" transform="rotate(-8 32 32)"/><rect x="22" y="44" width="13" height="3" rx="1.5" fill="#ddd" transform="rotate(-8 32 32)"/>`),
    terminal: () => tile("#3c3c3c", "#111", `
      <path d="M16 24l9 8-9 8" fill="none" stroke="#3ddc84" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="29" y="38" width="17" height="4" rx="2" fill="#3ddc84"/>`),
    wrapped: () => tile("#1db954", "#0b3d20", `
      <rect x="14" y="34" width="7" height="16" rx="2" fill="#fff" opacity=".7"/><rect x="24" y="26" width="7" height="24" rx="2" fill="#fff" opacity=".8"/>
      <rect x="34" y="18" width="7" height="32" rx="2" fill="#fff" opacity=".9"/><rect x="44" y="11" width="7" height="39" rx="2" fill="#fff"/>`),
    affirm: () => tile("#b5533a", "#7a2f1f", `
      <path d="M2 18h60M2 30h60M2 42h60M2 54h60M18 6v12M38 6v12M10 18v12M30 18v12M50 18v12M18 30v12M42 30v12M10 42v12M32 42v12M52 42v12" stroke="#e8c9b8" stroke-opacity=".45" stroke-width="1.5"/>
      <path d="M32 47s-12-7-12-16a7 7 0 0 1 12-4.5A7 7 0 0 1 44 31c0 9-12 16-12 16z" fill="#fff" opacity=".95"/>`),
    belated: () => tile("#ffd6a5", "#ff8fab", `
      <rect x="13" y="26" width="38" height="26" rx="3" fill="#ff5d8f"/><rect x="11" y="20" width="42" height="9" rx="3" fill="#ff7aa2"/>
      <rect x="29" y="20" width="6" height="32" fill="#ffd166"/><path d="M32 20c-6-9-14-6-10-1 2 2 6 1 10 1zM32 20c6-9 14-6 10-1-2 2-6 1-10 1z" fill="#ffd166"/>
      <g transform="rotate(14 46 44)"><rect x="36" y="38" width="20" height="9" rx="2" fill="#fff"/><text x="46" y="45" text-anchor="middle" font-family="Inter, sans-serif" font-weight="800" font-size="6.5" fill="#c9184a">LATE</text></g>`),
    purple: () => tile("#9d6bff", "#3c096c", `
      <path d="M25 44s-11-6.5-11-15a6.5 6.5 0 0 1 11-4 6.5 6.5 0 0 1 11 4c0 8.5-11 15-11 15z" fill="#e0c3fc"/>
      <rect x="43" y="30" width="5" height="22" rx="2.5" fill="#2b2b2b"/><circle cx="45.5" cy="26" r="8" fill="#fff" opacity=".9"/><circle cx="45.5" cy="26" r="8" fill="none" stroke="#c8a6ff" stroke-width="3"/>
      <circle cx="45.5" cy="26" r="13" fill="#c8a6ff" opacity=".25"/>`),
    splus: () => tile("#5b2a86", "#1a1033", `
      <rect x="10" y="18" width="36" height="28" rx="4" fill="#fff" opacity=".95"/>
      <path d="M10 24h36M10 40h36" stroke="#5b2a86" stroke-width="2"/>
      <path d="M14 20h3M22 20h3M30 20h3M38 20h3M14 43h3M22 43h3M30 43h3M38 43h3" stroke="#5b2a86" stroke-width="2"/>
      <path d="M25 28v8l7-4z" fill="#b388ff"/>
      <path d="M50 12c.6 4 2 5.4 6 6-4 .6-5.4 2-6 6-.6-4-2-5.4-6-6 4-.6 5.4-2 6-6z" fill="#ffd166"/>`),
    ao3: () => tile("#c1121f", "#590d22", `
      <path d="M10 18c8-3 15-3 22 2v30c-7-5-14-5-22-2z" fill="#fff"/><path d="M54 18c-8-3-15-3-22 2v30c7-5 14-5 22-2z" fill="#f4ecec"/>
      <path d="M15 25h12M15 30h12M15 35h9M37 25h12M37 30h12M37 35h9" stroke="#c9b7b7" stroke-width="1.6"/>
      <path d="M44 14v14l3-2.5 3 2.5V14z" fill="#ff4d6d"/>`),
    scanner: () => tile("#80ed99", "#2a9d8f", `
      <circle cx="32" cy="32" r="14" fill="#f2c36b"/><ellipse cx="28" cy="27" rx="5" ry="3" fill="#ffe3a3"/>
      <path d="M12 20v-6h6M52 20v-6h-6M12 44v6h6M52 44v6h-6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      <rect x="10" y="31" width="44" height="3" rx="1.5" fill="#ff3b30"/>`),
    yarn: () => tile("#ffd6e8", "#c3b8ff", `
      <circle cx="30" cy="34" r="15" fill="#9d6bff"/>
      <path d="M17 29c8 2 18 1 26-3M16 36c9 3 18 2 27-2M21 46c4-8 5-17 3-26M31 49c3-9 3-19-1-28" stroke="#d8c4ff" stroke-width="1.8" fill="none"/>
      <path d="M44 42c6 2 10 8 8 14" stroke="#9d6bff" stroke-width="2" fill="none"/>
      <path d="M40 10l12 30" stroke="#ff8fab" stroke-width="3.5" stroke-linecap="round"/><path d="M40 10c-2 1-2 4 1 4" stroke="#ff8fab" stroke-width="2.5" fill="none" stroke-linecap="round"/>`),
    booth: () => tile("#c77dff", "#7b2cbf", `
      <rect x="10" y="20" width="44" height="30" rx="7" fill="#fff"/><rect x="18" y="15" width="12" height="7" rx="2" fill="#fff"/>
      <circle cx="32" cy="35" r="10" fill="#3c096c"/>
      <path d="M32 41s-6-3.5-6-8a3.4 3.4 0 0 1 6-2.1 3.4 3.4 0 0 1 6 2.1c0 4.5-6 8-6 8z" fill="#ff8fab"/>
      <circle cx="47" cy="26" r="2" fill="#ff4fa3"/>`),
  };

  // ---- photo icons (personal) ----
  const firstPhoto = (pred) => (OS.photos.find(pred) || OS.photos[0] || {}).src || "";
  const PHOTO = {
    photos: () => {
      const p = OS.photos, a = (p[3] || p[0] || {}).src, b = (p[11] || p[1] || {}).src;
      return a ? `<div class="pi pi-photos"><img src="${b || a}" alt=""/><img src="${a}" alt=""/></div>` : null;
    },
    music: () => {
      const c = (OS.media.find((m) => m.file === (window.PEPLA.song || {}).cover) || {}).src;
      return c ? `<div class="pi pi-vinyl"><i></i><img src="${c}" alt=""/></div>` : null;
    },
    live: () => {
      const c = firstPhoto((m) => /hair flip|crowned/i.test(OS.captionFor ? OS.captionFor(m.file) : ""));
      return c ? `<div class="pi pi-live"><img src="${c}" alt=""/><span>${ico("mic-vocal")}</span></div>` : null;
    },
    messages: () => {
      const fr = (window.PEPLA.friends || []).slice(0, 3);
      const init = (s) => s.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
      return `<div class="pi pi-msgs"><svg viewBox="0 0 64 64" class="app-art"><defs><linearGradient id="mg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6cf38a"/><stop offset="1" stop-color="#16b83c"/></linearGradient></defs><rect x="2" y="2" width="60" height="60" rx="14" fill="url(#mg)"/><path d="M32 13c-12 0-21 7.5-21 17 0 5.4 3 10.2 7.6 13.3L17 51l8.5-4.6c2 .5 4.2.8 6.5.8 12 0 21-7.5 21-17S44 13 32 13z" fill="#fff"/></svg>
        <div class="pi-faces">${fr.map((f) => `<b style="background:${f.color || "#8e8e93"}">${f.icon ? ico(f.icon) : init(f.name)}</b>`).join("")}</div></div>`;
    },
  };

  window.appIconHTML = (app) => {
    try {
      if (PHOTO[app.id]) { const h = PHOTO[app.id](); if (h) return h; }
      if (ART[app.id]) return ART[app.id]();
    } catch (e) { console.warn("icon", app.id, e); }
    return null;
  };
})();
