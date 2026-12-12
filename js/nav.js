/* ============================================================
   GETTING AROUND (from Project Infrared's Dec 11 redesign)
   There is no always-on school list. Four things move you through the site:
   1. the top bar: Explore opens a two-pane menu (regions on the left, that region's schools on the right),
      Search opens a finder over every school, region, guide and tool, Tools opens My chances and the guides,
      the star opens your saved schools, and the account button opens your profile;
   2. region pages (#region-<k>) that show each school in the region with links into its sections;
   3. on a school page only, a side panel: the page's sections drawn as stops on a line, then the
      region's other schools. On a phone it shrinks to a back link; the tab bar does the rest.
   The old sidebar stays in the page, hidden, because buildNav() and the account row still write into it.
   ============================================================ */
const gEsc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const NICO = {
  compass: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M15.5 8.5l-2 5-5 2 2-5z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>',
  vs: '<rect x="3.5" y="5" width="7" height="14" rx="1.8" fill="none" stroke="currentColor" stroke-width="1.9"/><rect x="13.5" y="5" width="7" height="14" rx="1.8" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M6 9.5h2M16 9.5h2M6 13h2M16 13h2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="5" cy="6" r="1.3" fill="currentColor"/><circle cx="5" cy="12" r="1.3" fill="currentColor"/><circle cx="5" cy="18" r="1.3" fill="currentColor"/>',
  grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.9"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.9"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.9"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.9"/>',
  caret: '<path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><line x1="15.5" y1="15.5" x2="21" y2="21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  chev: '<path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  back: '<path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  user: '<circle cx="12" cy="8.5" r="3.8" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4.8 20c1-3.6 3.8-5.5 7.2-5.5s6.2 1.9 7.2 5.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  users: '<circle cx="9" cy="9" r="3.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3.5 19c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M15 6.5a3 3 0 0 1 0 5.6M17 14.8c1.8.5 3 1.9 3.4 4.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  book: '<path d="M4 5.5c3-1.3 5.7-1.3 8 .5 2.3-1.8 5-1.8 8-.5v13c-3-1.3-5.7-1.3-8 .5-2.3-1.8-5-1.8-8-.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 6v13" stroke="currentColor" stroke-width="1.8"/>',
  tool: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
  bars: '<path d="M5 20V11M10 20V5M15 20v-7M20 20V8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  school: '<path d="M2.5 9.5L12 5l9.5 4.5L12 14z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M6.5 11.5v4.5c3 2 8 2 11 0v-4.5M21.5 9.5v5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  flag: '<path d="M6 21V4M6 4.5h11l-2.2 4 2.2 4H6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>',
  info: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 11v5.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="7.8" r="1.2" fill="currentColor"/>',
  money: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M14.8 9.2c-.5-.9-1.5-1.4-2.8-1.4-1.6 0-2.8.8-2.8 2.1 0 2.9 5.8 1.4 5.8 4.3 0 1.3-1.3 2.1-3 2.1-1.4 0-2.5-.6-3-1.6M12 6v1.8M12 16.3V18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
  globe: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3.5 12h17M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5S9.6 5.9 12 3.5z" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  pin: '<path d="M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="9.8" r="2.4" fill="none" stroke="currentColor" stroke-width="1.8"/>',
  news: '<path d="M4 5h13v14H6a2 2 0 0 1-2-2z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M17 9h3v8a2 2 0 0 1-2 2M8 9h5M8 13h5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  cal: '<rect x="4" y="5.5" width="16" height="14.5" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16v4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M13.5 6.5l4 4" stroke="currentColor" stroke-width="1.8"/>',
  chat: '<path d="M5 5h14v10H9l-4 4V5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m3 7 9 6 9-6" fill="none" stroke="currentColor" stroke-width="1.8"/>',
  target: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/>',
  dot: '<circle cx="12" cy="12" r="3.5" fill="currentColor"/>',
  sun: '<circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
  moon: '<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>',
  auto: '<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/>',
};
// An icon for each section of a school page, by the tab's name
const SEC_ICO = { overview: "info", admissions: "school", program: "book", cost: "money", city: "pin", cities: "pin", news: "news", coaching: "users" };
const secIco = (t) => SEC_ICO[String(t).trim().toLowerCase()] || "dot";
const nico = (k, cls = "") => `<svg class="nico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${NICO[k] || ""}</svg>`;
// The Claude preview has no accounts: Supabase isn't loaded, so Acct.on stays false
const hosted = () => { try { return typeof Acct !== "undefined" && !!Acct.on; } catch (e) { return false; } };
const isPhone = () => { try { return matchMedia("(max-width: 860px)").matches; } catch (e) { return false; } };
const UV_SITE = "https://projectuv.com/#account";

/* ---------- regions and their schools ---------- */
const REGIONS = () => MED_PROV.map(([k, name, sys, txt]) => ({ k, name, sys, txt }));
const regionOf = (k) => REGIONS().find((r) => r.k === k);
const regionSchools = (k) => UV_SCHOOLS().filter((s) => s.prov === k).sort((a, b) => a.short.localeCompare(b.short));
const schoolTown = (s) => String(s.city || "").split(/ · |,| and /)[0];
const schoolDue = (s) => {
  try {
    const e = medMain(s, medDefaultCycle());
    return e ? (e.soon ? "Opens " + s.from : "Due " + prepFmt(e.d, { month: "short", day: "numeric" }) + (e.est ? "*" : "")) : "";
  } catch (e) { return ""; }
};
const schoolMeta = (s) => [schoolTown(s), s.seats ? s.seats + " seats" : "", schoolDue(s)].filter(Boolean).join(" · ");
const regionSeats = (k) => regionSchools(k).reduce((a, s) => a + (+s.seats || 0), 0);

/* ---------- the Explore menu: regions on the left, the region's schools on the right ---------- */
function megaCats() {
  return REGIONS().map((r) => ({ id: r.k, title: r.name, sub: `${regionSchools(r.k).length} school${regionSchools(r.k).length === 1 ? "" : "s"} · ${r.sys}` }));
}
function megaRight(k) {
  const r = regionOf(k);
  if (!r) return guidesHTML();
  const sp = regionSchools(k), here = hashParts()[0];
  return `<a class="mhead" href="#region-${k}"><b>${gEsc(r.name)}</b><span>See the region ${nico("chev")}</span></a>
    <div class="mlist">${sp.map((s) => `<a class="mitem" href="#school-${s.id}"${here === "school-" + s.id ? ' aria-current="page"' : ""}><span class="mname"><b>${gEsc(s.short)}</b></span><span class="mmeta">${gEsc(schoolMeta(s))}</span></a>`).join("")}</div>`;
}
let MEGA_CUR = null;
function megaDefault() {
  const id = hashParts()[0];
  if (id.startsWith("school-")) { const s = medSchool(id.slice(7)); if (s) return s.prov === "qc" && s.id === "mcgillp" ? "qc" : s.prov; }
  if (id.startsWith("region-") && regionOf(id.slice(7))) return id.slice(7);
  return REGIONS()[0].k;
}
// On a phone, Explore is one list: every school under its region, with chips at the top to jump between regions
function megaPhone() {
  const here = hashParts()[0];
  const secs = REGIONS().map((r) => {
    const sp = regionSchools(r.k);
    return `<section class="mpsec" data-sec="${r.k}"><a class="mphead" href="#region-${r.k}"><b>${gEsc(r.name)}</b><span>${sp.length} · See the region ${nico("chev")}</span></a><div class="mpgrid">${sp.map((s) => `<a class="mpitem" href="#school-${s.id}"${"school-" + s.id === here ? ' aria-current="page"' : ""}><b>${gEsc(s.short)}</b><small>${gEsc(schoolTown(s))}</small></a>`).join("")}</div></section>`;
  });
  return `<div class="mphone"><nav class="mpjump" aria-label="Jump to a region">${megaCats().map((c) => `<button type="button" data-jump="${c.id}">${gEsc(c.title)}</button>`).join("")}</nav>
    <div class="mpscroll">${secs.join("")}<a class="mpall" href="#schools">Compare every school in one table ${nico("chev")}</a></div></div>`;
}
function wireMegaPhone(m) {
  const box = m.querySelector(".mpscroll");
  if (!box) return;
  const chips = [...m.querySelectorAll(".mpjump button")];
  const mark = (id) => chips.forEach((c) => c.setAttribute("aria-current", c.dataset.jump === id ? "true" : "false"));
  const go = (id, smooth) => {
    const s = box.querySelector(`[data-sec="${id}"]`);
    if (!s) return;
    box.scrollTo({ top: s.offsetTop - box.offsetTop, behavior: smooth ? "smooth" : "auto" });
    mark(id);
  };
  chips.forEach((c) => (c.onclick = (e) => { e.stopPropagation(); go(c.dataset.jump, true); }));
  // Keep the chip for the region you're scrolled to lit, and that chip in view
  box.addEventListener("scroll", () => {
    let cur = chips[0] && chips[0].dataset.jump;
    box.querySelectorAll(".mpsec").forEach((s) => { if (s.offsetTop - box.offsetTop - 40 <= box.scrollTop) cur = s.dataset.sec; });
    mark(cur);
    const c = chips.find((x) => x.dataset.jump === cur);
    if (c && c.parentNode.scrollWidth > c.parentNode.clientWidth) c.parentNode.scrollLeft = c.offsetLeft - 12;
  }, { passive: true });
  mark(MEGA_CUR);
  // Open at the region of the page you're on
  if (MEGA_CUR !== REGIONS()[0].k) requestAnimationFrame(() => go(MEGA_CUR, false));
}
function openMega() {
  const m = $("#mega"), b = $("#explorebtn");
  closeGuides();
  closeFavs();
  closeAcctMenu();
  MEGA_CUR = megaDefault();
  m.innerHTML = `<div class="megain">
    <div class="mcats" role="menu" aria-label="Regions">${megaCats().map((c) => `<button type="button" role="menuitem" data-cat="${c.id}"${c.id === MEGA_CUR ? ' aria-current="true"' : ""}><span>${gEsc(c.title)}</span><small>${gEsc(c.sub)}</small>${nico("chev")}</button>`).join("")}
      <a class="mall" href="#schools">Every school, side by side ${nico("chev")}</a></div>
    <div class="mright"><button type="button" class="mback">${nico("back")}Regions</button><div class="mpane">${megaRight(MEGA_CUR)}</div></div>
    ${megaPhone()}
  </div>`;
  m.hidden = false;
  b.setAttribute("aria-expanded", "true");
  document.documentElement.classList.add("menu-open");
  wireMega(m);
  wireMegaPhone(m);
}
/* Switching regions only swaps the right pane, so the left list is never redrawn under the pointer, and a pointer
   crossing diagonally toward the right pane doesn't switch regions on the way (a short grace while it heads there). */
function megaShow(id) {
  if (id === MEGA_CUR) return;
  const m = $("#mega");
  MEGA_CUR = id;
  m.querySelectorAll(".mcats button").forEach((x) => x.setAttribute("aria-current", x.dataset.cat === id ? "true" : "false"));
  const p = m.querySelector(".mpane");
  p.innerHTML = megaRight(id);
  p.scrollTop = 0;
}
function wireMega(m) {
  const cats = m.querySelector(".mcats"), right = m.querySelector(".mright");
  let pts = [], timer = 0, pending = null;
  const hover = () => matchMedia("(hover: hover)").matches;
  cats.addEventListener("mousemove", (e) => {
    pts.push({ x: e.clientX, y: e.clientY });
    if (pts.length > 4) pts.shift();
  });
  const aiming = () => {
    if (pts.length < 2 || !right.getBoundingClientRect) return false;
    const r = right.getBoundingClientRect(), a = pts[0], c = pts[pts.length - 1];
    if (c.x >= r.left) return false;
    const sl = (p, q) => (q.y - p.y) / (q.x - p.x || 0.0001);
    const up = { x: r.left, y: r.top - 20 }, dn = { x: r.left, y: r.bottom + 20 };
    return sl(c, up) < sl(a, up) && sl(c, dn) > sl(a, dn);
  };
  const tryShow = (id) => {
    clearTimeout(timer);
    pending = id;
    if (!aiming()) return megaShow(id);
    const at = pts[pts.length - 1];
    timer = setTimeout(() => (pts[pts.length - 1] === at ? megaShow(pending) : tryShow(pending)), 220);
  };
  cats.querySelectorAll("button").forEach((x) => {
    x.addEventListener("mouseenter", () => hover() && tryShow(x.dataset.cat));
    x.addEventListener("focus", () => megaShow(x.dataset.cat));
    x.addEventListener("click", () => {
      clearTimeout(timer);
      megaShow(x.dataset.cat);
      m.classList.add("drill");
    });
  });
  cats.addEventListener("mouseleave", () => clearTimeout(timer));
  right.addEventListener("mouseenter", () => clearTimeout(timer));
  m.querySelector(".mback").onclick = () => m.classList.remove("drill");
  m.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const bs = [...cats.querySelectorAll("button")], i = bs.indexOf(document.activeElement);
    if (i < 0) return;
    e.preventDefault();
    bs[(i + (e.key === "ArrowDown" ? 1 : bs.length - 1)) % bs.length].focus();
  });
}
function closeMega() {
  const m = $("#mega");
  if (!m || m.hidden) return;
  m.hidden = true;
  m.classList.remove("drill");
  $("#explorebtn").setAttribute("aria-expanded", "false");
  document.documentElement.classList.remove("menu-open");
}

/* ---------- Tools: My chances, the planners, then every guide ---------- */
const UV_TOOLS = [
  ["#schools", "Compare every school", "Seats, tests and deadlines side by side", "vs"],
  ["#guides/timeline", "Application timeline", "Every date of the year, month by month", "cal"],
  ["#money", "Money planner", "Tuition, borrowing, OSAP and lines of credit", "money"],
  ["#coaching", "Work with a coach", "1-on-1 help from students who got in", "users"],
];
const GUIDE_ICO = { applying: "compass", timeline: "cal", requirements: "check", interviews: "chat", sketch: "pen", pathways: "flag" };
function guidesHTML() {
  const short = { applying: "How applying works", timeline: "Month by month", requirements: "Grades and tests", interviews: "Interviews", sketch: "Activities and essays", pathways: "Special streams" };
  return `<div class="tgx"><a class="tquiz" href="#account/chances"><span class="tqkick">${nico("target")}Start here</span><span class="tqt">My chances</span><span class="tqd">Enter your GPA, MCAT and Casper and see how you compare at every school.</span><span class="tqgo">See my chances ${nico("chev")}</span><span class="tqmock" aria-hidden="true"><span class="tqbars"><i></i><i></i><i></i></span><span class="tqml"><i></i><i></i><i></i></span></span></a>
    <div class="ttools">${UV_TOOLS.map(([h, t, d, k]) => `<a class="ttile" href="${h}"><span class="ttico">${nico(k)}</span><span class="ttx"><strong>${t}</strong><small>${d}</small></span></a>`).join("")}</div></div>
    <p class="tlab">Guides</p>
    <div class="trank">${GUIDES.map(([k, t]) => `<a class="trk" href="#guides/${k}" title="${gEsc(t)}">${nico(GUIDE_ICO[k] || "book")}<span>${gEsc(short[k] || t)}</span></a>`).join("")}<a class="trk" href="#news">${nico("news")}<span>School news</span></a><a class="trk" href="#newsletter">${nico("mail")}<span>The Sunday</span></a></div>`;
}
function openGuides() {
  closeMega();
  closeFavs();
  closeAcctMenu();
  const p = $("#guidespop");
  p.innerHTML = guidesHTML();
  p.hidden = false;
  $("#guidesbtn").setAttribute("aria-expanded", "true");
}
function closeGuides() {
  const p = $("#guidespop");
  if (!p || p.hidden) return;
  p.hidden = true;
  $("#guidesbtn").setAttribute("aria-expanded", "false");
}

/* ---------- Search: a finder over every page ---------- */
function navIndex() {
  const out = [];
  REGIONS().forEach((r) => out.push({ k: "Region", t: r.name, ctx: `${regionSchools(r.k).length} schools · ${r.sys}`, h: "#region-" + r.k }));
  MED_SCHOOLS.forEach((s) => {
    if (typeof MSD !== "undefined" && !MSD[s.id]) return;
    out.push({ k: "School", t: s.id === "mcgillp" ? "McGill Med-P" : s.name, ctx: [s.short !== s.name ? s.short : "", s.city, provName(s.prov)].filter(Boolean).join(" · "), h: "#school-" + s.id });
  });
  GUIDES.forEach(([k, t, d]) => out.push({ k: "Guide", t, ctx: d, h: "#guides/" + k }));
  [["#account/chances", "My chances", "How your stats compare at every school"], ...UV_TOOLS].forEach(([h, t, d]) => out.push({ k: "Tool", t, ctx: d, h }));
  [["#news", "School news", "This year's stories from every school"], ["#newsletter", "The Sunday newsletter", "A weekly email for members"], ["#account", "Your profile", "Saved schools, deadlines, checklist"], ["#about", "About UltraViolet", "Who makes the site and where the facts come from"]].forEach(([h, t, d]) => out.push({ k: "Page", t, ctx: d, h }));
  return out;
}
let FSEL = 0;
function runFind() {
  const q = $("#fq").value.trim().toLowerCase();
  const words = q.split(/\s+/).filter(Boolean);
  const all = navIndex();
  let hits;
  if (!words.length) {
    const mine = savedSchools().map((s) => ({ k: "Saved", t: s.name, ctx: provName(s.prov), h: "#school-" + s.id }));
    hits = mine.concat(all.filter((x) => x.k === "Region" || x.k === "Tool"));
  } else {
    // Names that start with the query come first, then any word match
    const score = (x) => { const t = x.t.toLowerCase(); return t.startsWith(q) ? 0 : t.split(/\W+/).some((w) => w.startsWith(words[0])) ? 1 : 2; };
    hits = all.filter((x) => words.every((w) => (x.t + " " + x.ctx + " " + x.k).toLowerCase().includes(w))).sort((a, b) => score(a) - score(b));
  }
  FSEL = 0;
  $("#fres").innerHTML = hits.length
    ? `<p class="flab">${words.length ? `${hits.length} match${hits.length === 1 ? "" : "es"}` : "Jump to"}</p>` + hits.slice(0, 50).map((x, i) => `<a class="fitem" href="${x.h}"${i === 0 ? ' aria-selected="true"' : ""}><span class="fk">${x.k}</span><span class="ft">${gEsc(x.t)}</span><span class="fc">${gEsc(x.ctx)}</span></a>`).join("")
    : `<p class="fnone">Nothing matches “${gEsc(q)}”. Try a shorter word, or browse with Explore.</p>`;
}
let FIND_T = 0;
function openFind() {
  closeMega();
  closeGuides();
  closeFavs();
  closeAcctMenu();
  const p = $("#finder");
  p.hidden = false;
  document.documentElement.classList.add("menu-open");
  $("#fq").value = "";
  runFind();
  setTimeout(() => $("#fq").focus(), 20);
}
function closeFind() {
  const p = $("#finder");
  if (!p || p.hidden) return;
  p.hidden = true;
  document.documentElement.classList.remove("menu-open");
}
function moveFind(d) {
  const items = [...document.querySelectorAll("#fres .fitem")];
  if (!items.length) return;
  FSEL = (FSEL + d + items.length) % items.length;
  items.forEach((x, i) => x.setAttribute("aria-selected", i === FSEL ? "true" : "false"));
  if (items[FSEL].scrollIntoView) items[FSEL].scrollIntoView({ block: "nearest" });
}

/* ---------- saved schools: a star in the top bar opens the list ---------- */
const savedSchools = () => (hosted() && Acct.user && typeof mySchools === "function" ? mySchools().map(medSchool).filter(Boolean) : []);
function showFavBtn() {
  const b = $("#favbtn");
  if (!b) return;
  const n = savedSchools().length;
  b.hidden = false;
  b.classList.toggle("empty", !n);
  b.querySelector("small").textContent = n || "";
  b.setAttribute("aria-label", `Your saved schools (${n})`);
}
function openFavs() {
  closeMega();
  closeGuides();
  closeAcctMenu();
  const p = $("#favpop"), L = savedSchools();
  const note = !hosted() || !Acct.user ? `<p class="popnote">Log in, then use “Add to my schools” on any school page to keep it here with its dates.</p>` : `<p class="popnote">Use “Add to my schools” on any school page to keep it here. Your dates and checklist are in <a href="#account/med-school">your profile</a>.</p>`;
  p.innerHTML = `<p class="poplab">My schools</p>${L.map((s) => `<a class="popitem" href="#school-${s.id}"><span><b>${gEsc(s.short)}</b><small>${gEsc(schoolMeta(s))}</small></span>${nico("chev")}</a>`).join("")}${L.length ? "" : `<p class="popempty">No schools saved yet</p>`}${note}`;
  p.hidden = false;
  $("#favbtn").setAttribute("aria-expanded", "true");
}
function closeFavs() {
  const p = $("#favpop");
  if (!p || p.hidden) return;
  p.hidden = true;
  $("#favbtn").setAttribute("aria-expanded", "false");
}

/* ---------- colour theme: automatic (follows the device), light or dark ---------- */
function setTheme(t) {
  if (t === "light" || t === "dark") document.documentElement.dataset.theme = t;
  else delete document.documentElement.dataset.theme;
  try { t === "light" || t === "dark" ? localStorage.setItem("uv-theme", t) : localStorage.removeItem("uv-theme"); } catch (e) {}
  const b = $("#themebtn");
  if (!b) return;
  const name = { auto: "automatic", light: "light", dark: "dark" }[t] || "automatic";
  b.dataset.t = t === "light" || t === "dark" ? t : "auto";
  b.innerHTML = nico({ light: "sun", dark: "moon" }[t] || "auto");
  b.setAttribute("aria-label", `Colour theme: ${name}. Change it`);
  b.title = `Theme: ${name}`;
}

/* ---------- account: a Log in button, or your name and initial once you're logged in ---------- */
function acctName() {
  const u = Acct.user;
  return (Acct.profile && Acct.profile.full_name) || (u && u.email ? u.email.split("@")[0] : "") || "?";
}
function topAcct() {
  if (typeof homeJoinShow === "function") homeJoinShow();
  const w = $("#tbacct");
  if (!w) return;
  // Sign up shows only once we know nobody is signed in, and never for someone who has had an account in this browser
  let member = false;
  try { member = !!localStorage.getItem("uv-member"); } catch (e) {}
  const showUp = !member && (!hosted() || Acct.known);
  const lin = `<button type="button" class="tblogin" id="loginbtn" aria-expanded="false" aria-controls="mepop" aria-label="Log in" title="Log in">${nico("user")}<span>Log in</span></button>${showUp ? `<button type="button" class="tbsignup" id="signupbtn" title="Create a free account">Sign up</button>` : ""}`;
  // The Claude preview has no accounts, so its account buttons open the real site
  if (!hosted()) {
    w.innerHTML = lin.replace(/<button type="button"/g, `<a href="${UV_SITE}" target="_blank" rel="noopener"`).replace(/<\/button>/g, "</a>");
    $("#loginbtn").addEventListener("click", (e) => { if (!isPhone()) return; e.preventDefault(); e.stopPropagation(); $("#mepop").hidden ? openGuestMenu() : closeAcctMenu(); });
    return;
  }
  const u = Acct.user, name = acctName();
  w.innerHTML = u
    ? `<button type="button" class="tbme" id="mebtn" aria-expanded="false" aria-controls="mepop" aria-label="Your account, ${gEsc(name)}"><span class="tbini">${gEsc(name[0].toUpperCase())}</span><span class="tbname">${gEsc(name)}</span>${nico("caret", "tbcaret")}</button>`
    : lin;
  if (u) $("#mebtn").onclick = (e) => { e.stopPropagation(); $("#mepop").hidden ? openAcctMenu() : closeAcctMenu(); };
  else {
    $("#loginbtn").onclick = (e) => { if (!isPhone()) return openAcct("login"); e.stopPropagation(); $("#mepop").hidden ? openGuestMenu() : closeAcctMenu(); };
    if ($("#signupbtn")) $("#signupbtn").onclick = () => openAcct("signup");
  }
}
// On a phone the star and the theme button live in the profile menu
function acctExtras() {
  const n = savedSchools().length, cur = ($("#themebtn") && $("#themebtn").dataset.t) || "auto";
  return `<div class="memob"><button type="button" class="ttile" data-mx="favs"><span class="ttico">${nico("star")}</span><span class="ttx"><strong>My schools</strong><small>${n ? n + " saved" : "None saved yet"}</small></span></button>
    <p class="melab">Theme</p><div class="metheme" role="group" aria-label="Colour theme">${["auto", "light", "dark"].map((t) => `<button type="button" data-th="${t}" aria-pressed="${t === cur}">${nico({ light: "sun", dark: "moon" }[t] || t)}<span>${{ auto: "Auto", light: "Light", dark: "Dark" }[t]}</span></button>`).join("")}</div></div>`;
}
function wireAcctExtras(p) {
  const f = p.querySelector('[data-mx="favs"]');
  if (f) f.onclick = (e) => { e.stopPropagation(); closeAcctMenu(); openFavs(); };
  p.querySelectorAll("[data-th]").forEach((b) => (b.onclick = (e) => {
    e.stopPropagation();
    setTheme(b.dataset.th);
    p.querySelectorAll("[data-th]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  }));
}
// Not logged in, on a phone: the profile button opens Log in, Sign up, saved schools and the theme
function openGuestMenu() {
  closeMega();
  closeGuides();
  closeFavs();
  const p = $("#mepop"), real = !hosted();
  const act = (v, cls, t) => real
    ? `<a class="${cls}" href="${UV_SITE}" target="_blank" rel="noopener">${t}</a>`
    : `<button type="button" class="${cls}" data-go="${v}">${t}</button>`;
  p.innerHTML = `<div class="mehero meguest"><span class="mekick">${nico("user")}Free account</span><b class="metitle">Make UltraViolet yours</b><small class="mesub">Save your schools and get one deadline list, a checklist and news for just those schools.</small>
    <span class="meacts">${act("signup", "mego", `Create an account ${nico("chev")}`)}${act("login", "meghost", "Log in")}</span></div>${acctExtras()}`;
  p.querySelectorAll("[data-go]").forEach((b) => (b.onclick = () => { closeAcctMenu(); openAcct(b.dataset.go); }));
  wireAcctExtras(p);
  p.hidden = false;
  const lb = $("#loginbtn");
  if (lb) lb.setAttribute("aria-expanded", "true");
}
function openAcctMenu() {
  closeMega();
  closeGuides();
  closeFavs();
  const p = $("#mepop"), name = acctName(), nf = savedSchools().length;
  const admin = typeof isAdmin === "function" && isAdmin();
  p.innerHTML = `<div class="mehero"><span class="meav">${gEsc(name[0].toUpperCase())}</span><span class="mehx"><small class="mehi">Signed in as</small><b>${gEsc(name)}</b><small>${nf} school${nf === 1 ? "" : "s"} saved</small></span></div>
    <div class="metiles"><a class="ttile" href="#account"><span class="ttico">${nico("user")}</span><span class="ttx"><strong>Your profile</strong><small>Deadlines, checklist, My News and settings</small></span></a>
    <a class="ttile" href="#account/chances"><span class="ttico">${nico("target")}</span><span class="ttx"><strong>My chances</strong><small>How your stats compare at every school</small></span></a>
    ${admin ? `<a class="ttile" href="#account/admin"><span class="ttico">${nico("bars")}</span><span class="ttx"><strong>Admin</strong><small>Visits, members and coach applications</small></span></a>` : ""}
    ${acctExtras()}</div>
    <div class="mefoot"><button type="button" data-me="feedback">${nico("flag")}Send feedback</button><button type="button" data-me="logout">Log out</button></div>`;
  p.querySelectorAll("[data-me]").forEach((b) => (b.onclick = () => { closeAcctMenu(); b.dataset.me === "logout" ? acctLogout() : openAcct("feedback"); }));
  p.querySelectorAll("a.ttile").forEach((a) => a.addEventListener("click", () => closeAcctMenu()));
  wireAcctExtras(p);
  p.hidden = false;
  $("#mebtn").setAttribute("aria-expanded", "true");
}
function closeAcctMenu() {
  const p = $("#mepop");
  if (!p || p.hidden) return;
  p.hidden = true;
  const b = $("#mebtn") || $("#loginbtn");
  if (b) b.setAttribute("aria-expanded", "false");
}

/* ---------- the side panel: only on a school page ---------- */
function ctxSections() {
  return [...document.querySelectorAll("#main .path button")].map((b) => ({ t: b.textContent.trim(), i: +b.dataset.t, on: b.getAttribute("aria-selected") === "true" }));
}
function buildCtx() {
  const side = $("#ctx");
  if (!side) return;
  const id = hashParts()[0];
  const s = id.startsWith("school-") ? medSchool(id.slice(7)) : null;
  const show = !!s && !!document.querySelector("#main .path");
  document.body.classList.toggle("has-ctx", show);
  side.hidden = !show;
  if (!show) return (side.innerHTML = "");
  const r = regionOf(s.prov), others = regionSchools(s.prov);
  const track = `<ol class="track">${ctxSections().map((x) => `<li><button type="button" class="tnode" data-sec="${x.i}"${x.on ? ' aria-current="true"' : ""}><span class="tnum">${nico(secIco(x.t))}</span><span class="ttl">${gEsc(x.t)}</span></button></li>`).join("")}</ol>`;
  side.innerHTML = `<div class="cxhead"><a class="cxback" href="#region-${s.prov}">${nico("back")}${gEsc(r ? r.name : "Schools")}</a>
      <a class="cxcard" href="#school-${s.id}" aria-current="true"><span class="cxname">${gEsc(s.id === "mcgillp" ? "McGill Med-P" : s.short)}</span><span class="cxmeta"><span>${gEsc(schoolMeta(s))}</span></span></a>
      <a class="cxres" href="#schools">${nico("vs")}<span>Compare every school</span>${nico("chev")}</a></div>
    <p class="cxlab">On this page</p>${track}
    ${others.length > 1 ? `<p class="cxlab">Schools in ${gEsc(r ? r.name : "this region")} (${others.length})</p><ol class="cxsubs">${others.map((x) => `<li><a href="#school-${x.id}"${x.id === s.id ? ' aria-current="true"' : ""}>${gEsc(x.short)}</a></li>`).join("")}</ol>` : ""}`;
  side.querySelectorAll("[data-sec]").forEach((b) => (b.onclick = () => {
    const t = document.querySelector(`#main .path button[data-t="${b.dataset.sec}"]`);
    if (!t) return;
    t.click();
    const a = document.querySelector("#main .pathanchor");
    if (a && !tabsStuck()) window.scrollTo(0, Math.max(0, a.getBoundingClientRect().top + window.scrollY - (navH() || 0) - 120));
  }));
}

/* ---------- region pages (#region-<k>) ---------- */
const REG_SORTS = [["name", "A to Z"], ["seats", "Most seats"], ["due", "Earliest deadline"]];
const REG_CHIPS = [["nomcat", "No MCAT"], ["nocasper", "No Casper"]];
const REG_F = { nomcat: false, nocasper: false };
let REG_SORT = "name";
const REG_TABS = [["admissions", "Admissions"], ["program", "Program"], ["cost", "Cost"], ["city", "City"], ["news", "News"]];
function regionCard(s) {
  const due = schoolDue(s);
  const tabs = REG_TABS.map(([k, t]) => [k === "city" && msdOf(s.id).cities.length > 1 ? "cities" : k, k === "city" && msdOf(s.id).cities.length > 1 ? "Cities" : t]);
  return `<article class="fcard"><header><a class="fname" href="#school-${s.id}">${gEsc(s.short)}</a><span class="fval">${s.seats} seats</span></header>
    <p class="fmeta">${gEsc([s.name !== s.short ? s.name : "", s.city].filter(Boolean).join(" · "))}</p>
    <p class="fmeta">${gEsc([s.sys, testLabel(s), s.c ? "Casper" : "No Casper", due].filter(Boolean).join(" · "))}</p>
    <ul class="fsubs">${tabs.map(([k, t]) => `<li><a href="#school-${s.id}/${k}">${t}</a></li>`).join("")}</ul></article>`;
}
function renderRegion(k) {
  const r = regionOf(k);
  const draw = () => {
    let list = regionSchools(k).filter((s) => (!REG_F.nomcat || s.m === "n") && (!REG_F.nocasper || !s.c));
    const dueOf = (s) => { try { const e = medMain(s, medDefaultCycle()); return e ? e.d : "9"; } catch (e) { return "9"; } };
    if (REG_SORT === "seats") list = list.slice().sort((a, b) => b.seats - a.seats);
    else if (REG_SORT === "due") list = list.slice().sort((a, b) => dueOf(a).localeCompare(dueOf(b)));
    $("#main").innerHTML = `<section class="fband"><p class="crumb"><a href="#home">Home</a> / <a href="#schools">Schools</a></p><h1>${gEsc(r.name)}</h1><p>${gEsc(r.txt)}</p>
      <p class="fcount"><b>${regionSchools(k).length}</b> school${regionSchools(k).length === 1 ? "" : "s"} · <b>${regionSeats(k).toLocaleString("en-CA")}</b> first-year seats · ${gEsc(r.sys)}</p>
      <nav class="fjump" aria-label="Other regions">${REGIONS().map((x) => `<a href="#region-${x.k}"${x.k === k ? ' aria-current="true"' : ""}>${gEsc(x.name)}</a>`).join("")}<a href="#schools">Every school</a></nav></section>
      <div class="fbar"><div class="fchips" role="group" aria-label="Filters">${REG_CHIPS.map(([f, l]) => `<button type="button" class="chip" data-nf="${f}" aria-pressed="${!!REG_F[f]}">${l}</button>`).join("")}</div>
      <label class="fsort"><span>Sort</span><select id="fsort">${REG_SORTS.map(([v, l]) => `<option value="${v}"${v === REG_SORT ? " selected" : ""}>${l}</option>`).join("")}</select></label></div>
      <div class="fgrid">${list.length ? list.map(regionCard).join("") : `<p class="fnone">No school in ${gEsc(r.name)} matches these filters.</p>`}</div>
      <p class="note">* Expected date, based on last cycle, until the school posts this cycle’s. Seats are first-year places. <a href="#guides/applying">How applying works in each region →</a></p>`;
    document.querySelectorAll("#main [data-nf]").forEach((c) => (c.onclick = () => { REG_F[c.dataset.nf] = !REG_F[c.dataset.nf]; draw(); afterRender(); }));
    $("#fsort").onchange = (e) => { REG_SORT = e.target.value; draw(); afterRender(); };
  };
  draw();
}
MED_PROV.forEach(([k]) => (PAGES["region-" + k] = () => renderRegion(k)));

/* ---------- home: why UltraViolet, the numbers, and the free account ---------- */
const HW_SVG = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const HW_ICO = {
  ck: '<path d="m5 12 5 5 9-10"/>',
  cal: '<rect x="4" y="5.5" width="16" height="14.5" rx="2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>',
  news: '<path d="M4 5h13v14H6a2 2 0 0 1-2-2z"/><path d="M17 9h3v8a2 2 0 0 1-2 2"/><path d="M8 9h5M8 13h5"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  dev: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',
};
function homeSections() {
  const all = UV_SCHOOLS(), n = (v) => v.toLocaleString("en-CA");
  const seats = all.reduce((a, s) => a + (+s.seats || 0), 0);
  const systems = new Set(all.map((s) => s.sys)).size;
  let dates = 0;
  try { dates = uvUpcoming(400).length; } catch (e) {}
  const why = `<section class="hw" aria-labelledby="hwwhy">
  <p class="hwkick">Why Project UltraViolet</p>
  <h2 class="hwh" id="hwwhy">Applying to med school shouldn't take twenty tabs</h2>
  <p class="hwlede">Each school posts its rules, dates and costs on its own site, in its own words, and they change every cycle. UltraViolet gathers them, checks them and puts them side by side.</p>
  <div class="hwba">
   <div class="hwold"><h3>The usual way</h3><div class="hwtabs">${["OMSAS instructions.pdf", "17 admissions sites", "AFMC requirements guide", "Reddit threads", "Premed101 forums", "A spreadsheet of deadlines", "Tuition pages"].map((t) => `<span>${t}</span>`).join("")}</div></div>
   <div class="hwhot"><h3>On UltraViolet</h3><ul>${["Requirements, deadlines and costs for every school", "Every school's dates in one calendar", "Costs marked as sourced or estimated", "This year's news on every school page", "Your own deadline list and checklist"].map((t) => `<li>${HW_SVG(HW_ICO.ck)}${t}</li>`).join("")}</ul></div>
  </div>
 </section>`;
  const nums = `<section class="hw" aria-labelledby="hwnums">
  <p class="hwkick">What's inside</p>
  <h2 class="hwh" id="hwnums">Every Canadian medical school, in one place</h2>
  <div class="hwnums">
   <a class="hwnum" href="#schools"><b>${n(all.length)}</b><span>MD programs</span><small>Every school in Canada</small></a>
   <a class="hwnum" href="#schools"><b>${n(seats)}</b><span>First-year seats</span><small>Across every school</small></a>
   <a class="hwnum" href="#guides/applying"><b>${n(systems)}</b><span>Ways to apply</span><small>OMSAS and each school's own form</small></a>
   <a class="hwnum" href="#guides/timeline"><b>${n(dates)}</b><span>Dates ahead</span><small>Openings, deadlines, interviews, offers</small></a>
  </div>
  <p class="hwsrc">Seats and application systems from each school's admissions pages and the AFMC's admission requirements guide.</p>
 </section>`;
  return why + nums;
}
function homeJoinHTML() {
  return `<section class="hw hwjoin" id="homejoin" aria-labelledby="hwjoin">
  <div>
   <p class="hwkick">Free account</p>
   <h2 class="hwh" id="hwjoin">Make it yours. Never miss a deadline.</h2>
   <div class="hwchips"><span>${HW_SVG(HW_ICO.cal)}Your deadline list</span><span>${HW_SVG(HW_ICO.list)}Checklist and tracker</span><span>${HW_SVG(HW_ICO.news)}My News for your schools</span><span>${HW_SVG(HW_ICO.mail)}The Sunday newsletter</span><span>${HW_SVG(HW_ICO.dev)}Your work on any device</span></div>
  </div>
  <div class="hwctas"><button type="button" class="hwgo" id="hwsignup">Create a free account</button><small>Free, takes 30 seconds. Have one? <button type="button" id="hwlogin">Log in</button></small></div>
 </section>`;
}
function wireHomeSections() {
  const su = document.getElementById("hwsignup"), li = document.getElementById("hwlogin");
  // The Claude preview has no accounts, so these open the real site
  const open = (v) => (hosted() ? openAcct(v) : window.open(UV_SITE, "_blank", "noopener"));
  if (su) su.onclick = () => open("signup");
  if (li) li.onclick = () => open("login");
  homeJoinShow();
}
// Members don't need the sign-up pitch
function homeJoinShow() {
  const j = document.getElementById("homejoin");
  if (j) j.hidden = !!(hosted() && Acct.user);
}

/* ---------- wiring ---------- */
function navAfter() {
  buildCtx();
  showFavBtn();
  topAcct();
  const id = hashParts()[0];
  document.body.dataset.route = id.startsWith("region-") ? "region" : id.startsWith("school-") ? "school" : id;
  if (id === "home") wireHomeSections();
}
{
  const _ar = afterRender;
  afterRender = function () {
    _ar();
    navAfter();
  };
}
function navInit() {
  $("#explorebtn").onclick = (e) => { e.stopPropagation(); $("#mega").hidden ? openMega() : closeMega(); };
  $("#findbtn").onclick = openFind;
  $("#fq").addEventListener("input", () => {
    runFind();
    clearTimeout(FIND_T);
    FIND_T = setTimeout(() => typeof trackSearch === "function" && trackSearch($("#fq").value), 900);
  });
  $("#fclose").onclick = closeFind;
  $("#finder").addEventListener("click", (e) => { if (e.target.id === "finder") closeFind(); });
  $("#fq").addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); moveFind(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); moveFind(-1); }
    else if (e.key === "Enter") { const a = document.querySelector('#fres .fitem[aria-selected="true"]'); if (a) { e.preventDefault(); closeFind(); location.hash = a.getAttribute("href").slice(1); } }
  });
  $("#fres").addEventListener("click", (e) => { if (e.target.closest && e.target.closest(".fitem")) closeFind(); });
  $("#favbtn").onclick = (e) => { e.stopPropagation(); $("#favpop").hidden ? openFavs() : closeFavs(); };
  $("#guidesbtn").onclick = (e) => { e.stopPropagation(); $("#guidespop").hidden ? openGuides() : closeGuides(); };
  {
    let t = "auto";
    try { t = localStorage.getItem("uv-theme") || "auto"; } catch (e) {}
    setTheme(t);
  }
  $("#themebtn").onclick = () => setTheme({ auto: "light", light: "dark", dark: "auto" }[$("#themebtn").dataset.t] || "light");
  // The logo takes you home, or back to the top when you're already there
  document.querySelector(".tbbrand").addEventListener("click", (e) => {
    if (hashParts()[0] !== "home") return;
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!t.closest) return;
    if (!t.closest("#mega, #explorebtn")) closeMega();
    if (!t.closest("#favpop, #favbtn")) closeFavs();
    if (!t.closest("#mepop, #mebtn, #loginbtn")) closeAcctMenu();
    if (!t.closest("#guidespop, #guidesbtn")) closeGuides();
  });
  document.addEventListener("keydown", (e) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || "") || (e.target && e.target.isContentEditable);
    if (e.key === "Escape") {
      if (!$("#mega").hidden) { closeMega(); $("#explorebtn").focus(); }
      if (!$("#guidespop").hidden) { closeGuides(); $("#guidesbtn").focus(); }
      closeFind();
      closeFavs();
      closeAcctMenu();
    } else if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
      e.preventDefault();
      openFind();
    }
  });
  window.addEventListener("hashchange", () => { closeMega(); closeFind(); closeFavs(); closeAcctMenu(); closeGuides(); });
}
navInit();
