/* ============================================================
   PROJECT ULTRAVIOLET: core. Navigation, routing and the public pages.
   School data (MED_SCHOOLS, MED_PROV, deadlines) lives in medprep.js;
   the full school pages (#school-<id>) live in medschools.js.
   ============================================================ */
const $ = (s) => document.querySelector(s);
let tab = 0;
let WANT_TAB = "";
let TABPEEK = null;
const TIPS = {};
const UV_SCHOOLS = () => MED_SCHOOLS.filter((s) => s.id !== "mcgillp");

/* ---------- small helpers (same names as Project Infrared, so shared modules work) ---------- */
// Links that come from data (news posts, forum sources) must be https; anything else goes to the news page
const uvSafeUrl = (u) => (/^https:\/\//i.test(String(u || "")) ? String(u) : "#news");
const slugOf = (t) => t.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "");
function hashParts() {
  let h = location.hash.slice(1);
  try { h = decodeURIComponent(h); } catch (e) {}
  const k = h.indexOf("/");
  return k < 0 ? [h || "home", ""] : [h.slice(0, k) || "home", h.slice(k + 1)];
}
function setTabHash(base, slug) {
  try { history.replaceState(null, "", "#" + base + (slug ? "/" + slug : "")); } catch (e) {}
}
const rateBar = (label, n) => {
  const v = Math.max(0, Math.min(5, Math.round(+n || 0)));
  return `<span class="rl">${label}</span><span class="rbar" role="img" aria-label="${v} of 5">${[1, 2, 3, 4, 5].map((i) => `<i class="${i <= v ? "on" : ""}"></i>`).join("")}</span><span class="rn">${v} of 5</span>`;
};
const bl = (a) => (a && a.length ? `<ul class="b">${a.map((x) => `<li>${x}</li>`).join("")}</ul>` : "<p class='note'>Not applicable.</p>");
const fmt = (n) => (n == null ? "—" : "$" + Math.round(n).toLocaleString("en-CA"));
const prepIco = {
  cal: '<rect x="4" y="5.5" width="16" height="14.5" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
  up: '<path d="M6 14l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  down: '<path d="M6 10l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  x: '<path d="M7 7l10 10M17 7 7 17" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16v4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M13.5 6.5l4 4" stroke="currentColor" stroke-width="1.8"/>',
  chat: '<path d="M5 5h14v10H9l-4 4V5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  users: '<circle cx="9" cy="9" r="3.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3.5 19c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M15 6.5a3 3 0 0 1 0 5.6M17 14.8c1.8.5 3 1.9 3.4 4.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  lock: '<rect x="5" y="10.5" width="14" height="9.5" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" stroke-width="1.8"/>',
};
const pIco = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${prepIco[k] || ""}</svg>`;
const prepDay = (s) => new Date(s + "T12:00:00");
const prepFmt = (s, o) => prepDay(s).toLocaleDateString("en-CA", o || { month: "short", day: "numeric" });
let LOGO_N = 0; // each logo needs its own gradient id: a hidden logo earlier in the page would otherwise blank the rest
const LOGO = (sz, n = ++LOGO_N) =>
  `<svg class="logo" width="${sz}" height="${sz}" viewBox="0 0 64 64" role="img" aria-label="Project UltraViolet"><defs><linearGradient id="uvlg${n}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8b5cf6"/><stop offset=".55" stop-color="#6366f1"/><stop offset="1" stop-color="#38bdf8"/></linearGradient></defs><circle cx="32" cy="32" r="28" fill="none" stroke="url(#uvlg${n})" stroke-width="5"/><text x="32" y="43" text-anchor="middle" font-family="Archivo, sans-serif" font-weight="800" style="font-stretch:112%" font-size="29" fill="url(#uvlg${n})">uV</text></svg>`;
const provName = (k) => (MED_PROV.find((p) => p[0] === k) || [, k])[1];
const testLabel = (s) => (s.m === "y" ? "MCAT" : s.m === "cars" ? "MCAT (CARS only)" : s.m === "n" ? "No MCAT" : s.m === "opt" ? "MCAT optional" : "Check");

/* ---------- sidebar: every school, grouped by region ---------- */
function buildNav() {
  const nav = $("#nav");
  const q = ($("#q").value || "").trim().toLowerCase();
  const item = (id, label, sub) => `<button class="navitem" data-id="${id}"><span>${label}${sub ? `<span class="navsub">${sub}</span>` : ""}</span></button>`;
  let h = q ? "" : item("home", "Home") + item("schools", "All schools") + item("guides", "Guides") + item("news", "News") + item("money", "Money") + item("coaching", "Coaching");
  MED_PROV.forEach(([k, name]) => {
    const list = MED_SCHOOLS.filter((s) => s.prov === k && (!q || (s.name + " " + s.short + " " + s.city).toLowerCase().includes(q)));
    if (!list.length) return;
    h += `<div class="navgroup">${name}</div>` + list.map((s) => item("school-" + s.id, acctEsc(s.id === "mcgillp" ? "McGill Med-P" : s.short), acctEsc(s.city.split(" · ")[0]))).join("");
  });
  nav.innerHTML = h || `<p class="note" style="padding:8px 12px">No school matches “${acctEsc(q)}”.</p>`;
  nav.querySelectorAll(".navitem").forEach((b) => (b.onclick = () => go(b.dataset.id)));
  const sel = $("#msel");
  sel.innerHTML =
    `<option value="home">Home</option><option value="schools">All schools</option><option value="guides">Guides</option><option value="news">News</option><option value="money">Money</option><option value="coaching">Coaching</option>` +
    MED_PROV.map(([k, name]) => `<optgroup label="${name}">${MED_SCHOOLS.filter((s) => s.prov === k).map((s) => `<option value="school-${s.id}">${acctEsc(s.id === "mcgillp" ? "McGill Med-P" : s.short)}</option>`).join("")}</optgroup>`).join("");
  sel.onchange = (e) => go(e.target.value);
  mark();
}
function mark() {
  const id = hashParts()[0];
  document.querySelectorAll(".navitem").forEach((b) => b.setAttribute("aria-current", b.dataset.id === id ? "true" : "false"));
  const sel = $("#msel");
  if (!sel) return;
  const old = sel.querySelector('option[value="__cur"]');
  if (old) old.remove();
  if ([...sel.options].some((o) => o.value === id)) return (sel.value = id);
  const h1 = document.querySelector("#main h1");
  const label = id === "home" ? "" : { account: "My profile", admin: "Admin" }[id] || (h1 ? h1.textContent.trim() : "");
  if (!label) return (sel.value = "home");
  sel.insertAdjacentHTML("afterbegin", `<option value="__cur" disabled>${acctEsc(label.length > 34 ? label.slice(0, 33) + "…" : label)}</option>`);
  sel.value = "__cur";
}
function go(id) {
  tab = 0;
  location.hash = id;
}

/* ---------- router ---------- */
const PAGES = {};
let LAST_PAGE = "";
// Changing tabs on the same page keeps your place: at the tabs if they were stuck to the top, otherwise where you were
function keepPlace(id) {
  const same = LAST_PAGE === id, stuck = same && tabsStuck(), y = scrollY;
  LAST_PAGE = id;
  return () => (!same ? window.scrollTo(0, 0) : stuck ? toTabs() : window.scrollTo(0, y));
}
function render() {
  TABPEEK = null;
  const [id, slug] = hashParts();
  const place = keepPlace(id);
  WANT_TAB = slug;
  tab = 0;
  document.body.classList.toggle("is-home", id === "home");
  (Object.prototype.hasOwnProperty.call(PAGES, id) ? PAGES[id] : PAGES.home)(slug);
  afterRender();
  place();
}
window.addEventListener("hashchange", () => {
  render();
  mark();
  document.documentElement.classList.remove("drawer");
});

function afterRender() {
  document.querySelectorAll("#main .rcard").forEach((el) => {
    const t = TIPS[(el.querySelector(".rl") || {}).textContent];
    if (t) el.title = t;
  });
  document.querySelectorAll("#main .path").forEach((p) => {
    const f = () => p.classList.toggle("more", p.scrollLeft + p.clientWidth < p.scrollWidth - 4);
    f();
    p.onscroll = f;
  });
  setNavH();
  markStuck();
  // Slide the selected box from the old tab, or just bring the selected tab into view
  const anim = typeof TABANIM !== "undefined" && TABANIM;
  if (typeof runTabAnim === "function") runTabAnim();
  if (!anim) document.querySelectorAll("#main .path").forEach((p) => { const b = p.querySelector('button[aria-selected="true"]'); if (b) p.scrollLeft = Math.max(0, b.offsetLeft - (p.clientWidth - b.offsetWidth) / 2); });
  addSiteFoot();
  mark();
  if (typeof track === "function") track("view");
}
function navH() {
  const m = document.querySelector(".topbar");
  return m && getComputedStyle(m).display !== "none" ? m.getBoundingClientRect().height : 0;
}
function setNavH() {
  // Tuck the tab bar 1px up under the top bar so no sliver of page shows between them
  const h = navH();
  document.documentElement.style.setProperty("--navh", (h ? h - 1 : 0) + "px");
}
function tabsStuck() {
  const a = document.querySelector("#main .pathanchor"), p = document.querySelector("#main .pathwrap");
  if (!a || !p) return false;
  return a.getBoundingClientRect().top + 26 <= (parseFloat(getComputedStyle(p).top) || 0) + 0.5;
}
function toTabs() {
  const a = document.querySelector("#main .pathanchor"), p = document.querySelector("#main .pathwrap");
  if (!a || !p) return;
  window.scrollTo(0, a.getBoundingClientRect().top + window.scrollY + 26 - (parseFloat(getComputedStyle(p).top) || 0));
  markStuck();
}
function markStuck() {
  const p = document.querySelector("#main .pathwrap");
  if (p) p.classList.toggle("stuck", tabsStuck());
}
window.addEventListener("scroll", markStuck, { passive: true });
window.addEventListener("resize", setNavH);
function addSiteFoot() {
  const m = $("#main");
  if (!m || m.querySelector(".sitefoot")) return;
  m.insertAdjacentHTML(
    "beforeend",
    `<footer class="sitefoot"><span>© ${new Date().getFullYear()} Project UltraViolet</span><a href="#about">About</a><a href="#privacy">Privacy policy</a><a href="#terms">Terms of use</a><a href="#become-coach">Become a coach</a><a href="https://projectinfrared.org" target="_blank" rel="noopener">Sister site: Project Infrared ↗</a><span>General information only. Not affiliated with any medical school. Always confirm requirements on the school’s own website.</span></footer>`,
  );
}

/* ---------- next deadlines across every school ---------- */
function uvUpcoming(n) {
  // The next dates anywhere: this cycle's interviews and offers first, then next cycle's openings and deadlines
  const out = [], cycles = Object.keys(MED_CYCLES).map(Number).filter((c) => c >= MED_BASE);
  cycles.forEach((cyc) => {
    medOmsas(cyc).forEach((e) => !e.opt && out.push({ e, cyc, who: "All Ontario schools (OMSAS)", id: "" }));
    UV_SCHOOLS().forEach((s) => medEvents(s, cyc).forEach((e) => !e.opt && out.push({ e, cyc, who: s.short, id: s.id })));
  });
  const seen = {};
  return out
    .filter(({ e }) => !medPast(e))
    .filter(({ e, who }) => { const k = e.t + e.d + who; return seen[k] ? 0 : (seen[k] = 1); })
    .sort((x, y) => x.e.d.localeCompare(y.e.d))
    .slice(0, n);
}


/* Phones show the site title inside the map, like Project Infrared's home; wider screens keep it above */
const HERO_MQ = matchMedia("(max-width: 860px)");
function placeHeroTitle() {
  const t = document.querySelector("#main .herotitle"), brand = document.querySelector("#main .uvmapbrand"), hero = document.querySelector("#main .uvhero");
  if (!t || !brand || !hero) return;
  const want = HERO_MQ.matches ? brand : hero;
  if (t.parentElement !== want) want.prepend(t);
}
HERO_MQ.addEventListener ? HERO_MQ.addEventListener("change", placeHeroTitle) : HERO_MQ.addListener(placeHeroTitle);
// Card icons drawn like Project Infrared's: the nav set, plus Infrared's columns icon
const UV_ICO = {
  cols: '<rect x="3.5" y="5" width="17" height="14" rx="1.5"/><path d="M9.5 5v14M14.5 5v14"/>',
  book: '<path d="M4 5.5c3-1.3 5.7-1.3 8 .5 2.3-1.8 5-1.8 8-.5v13c-3-1.3-5.7-1.3-8 .5-2.3-1.8-5-1.8-8-.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 6v13" stroke="currentColor" stroke-width="1.8"/>',
  cal: '<rect x="4" y="5.5" width="16" height="14.5" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  money: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M14.8 9.2c-.5-.9-1.5-1.4-2.8-1.4-1.6 0-2.8.8-2.8 2.1 0 2.9 5.8 1.4 5.8 4.3 0 1.3-1.3 2.1-3 2.1-1.4 0-2.5-.6-3-1.6M12 6v1.8M12 16.3V18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
  users: '<circle cx="9" cy="9" r="3.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3.5 19c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M15 6.5a3 3 0 0 1 0 5.6M17 14.8c1.8.5 3 1.9 3.4 4.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
};
const uvIco = (k) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${UV_ICO[k] || ""}</svg>`;
/* ---------- Home ---------- */
PAGES.home = () => {
  const all = UV_SCHOOLS();
  const seats = all.reduce((a, s) => a + (+s.seats || 0), 0);
  const up = uvUpcoming(9);
  $("#main").innerHTML = `<section class="uvhero" aria-label="Project UltraViolet">
    <div class="herotitle">${LOGO(44)}<h1>Project UltraViolet</h1><span class="uvver"><button type="button" class="ver" id="verpill" aria-expanded="false" aria-controls="verpop">beta v0.6</button><span class="verpop" id="verpop" role="dialog" aria-label="What’s new in beta v0.6" hidden></span></span></div>
    <p class="uvtag">Your way into Canadian medicine.</p>
    <p class="lede">Requirements, deadlines, interviews and real costs for every Canadian medical school, in one place and free. When you want a hand, book a coach who got in.</p>

      </section>
  ${typeof uvMapHtml === "function" ? uvMapHtml() : ""}
  ${homeSections()}
  <div class="uvhrow"><h2>Coming up</h2><a href="#account/med-school" data-needacct>Get dates for just your schools →</a></div>
  <div class="grid-cards uvdue">${up.length ? up.map(({ e, cyc, who, id }, i) => `<a class="gc k-${e.k}${i >= 4 ? " uvmore" : i === 3 ? " uvmob" : ""}" href="${id ? "#school-" + id + "/admissions" : "#guides/timeline"}"><small class="uvduek">${{ int: "Interviews", offer: "Offers", due: "Deadline", open: "Opens", test: "Test" }[e.k] || "Date"} · ${MED_CYCLES[cyc].split(" · ")[0].replace(/ cycle$/i, "")}</small><b>${e.when ? acctEsc(e.when) : prepFmt(e.d, { month: "long", day: "numeric", year: "numeric" })}${e.est ? " (expected)" : ""}</b><span>${acctEsc(who)}: ${acctEsc(((t) => t.charAt(0).toUpperCase() + t.slice(1))(e.t.startsWith(who + " ") ? e.t.slice(who.length + 1) : e.t))}</span></a>`).join("") : `<p class="note">No dates left this cycle. New dates appear as schools post them.</p>`}</div>${up.length > 3 ? `<p><button type="button" class="uvshowmore" data-more aria-expanded="false">Show more dates →</button></p>` : ""}
  ${homeJoinHTML()}
  ${typeof UV_NEWS !== "undefined" ? `<div class="uvhrow"><h2>Latest news</h2><a href="#account/news" data-needacct>Make it My News →</a></div><div class="uvnhome">${uvNewsGrid(UV_NEWS.slice().sort((a, b) => b.d.localeCompare(a.d)).slice(0, 3), true)}</div><p><a href="#news">All school news this year →</a></p>` : ""}
  <h2>Start here</h2>
  <div class="grid-cards toolcards">
    <a class="gc cmpcard" href="#schools">${uvIco("cols")}<b>Compare every school</b><span>Seats, tests, deadlines and how to apply, side by side.</span></a>
    <a class="gc cmpcard" href="#guides/applying">${uvIco("book")}<b>How applying works</b><span>OMSAS, Quebec, the Prairies, BC and Atlantic Canada, explained.</span></a>
    <a class="gc cmpcard" href="#account/med-school" data-needacct>${uvIco("cal")}<b>Track your applications</b><span>Pick your schools and get one deadline list, a checklist and a tracker.</span></a>
    <a class="gc cmpcard" href="#money">${uvIco("money")}<b>Plan how to pay for it</b><span>Tuition at every school, a borrowing planner, OSAP and lines of credit.</span></a>
    <a class="gc cmpcard" href="#coaching">${uvIco("users")}<b>Work with a coach</b><span>1-on-1 help from students who got into the school you want.</span></a>
  </div>
  <p class="note">School figures come from each school’s admissions pages and the AFMC’s admission requirements guide. Always check the school’s own site before you apply.</p>`;
  if (typeof wireUvMap === "function") wireUvMap();
  placeHeroTitle();
  const explore = document.getElementById("uvmapmore");
  if (explore) explore.onclick = () => { const next = document.querySelector("#main .uvmap + *"); if (next) window.scrollTo({ top: next.getBoundingClientRect().top + scrollY - navH() - 12, behavior: "smooth" }); };
  wireVer();
  const more = $("[data-more]");
  if (more) more.onclick = () => { const open = more.getAttribute("aria-expanded") !== "true"; document.querySelectorAll(".uvdue .uvmore, .uvdue .uvmob").forEach((x) => x.classList.toggle("show", open)); more.setAttribute("aria-expanded", open); more.textContent = open ? "Show fewer ↑" : "Show more dates →"; };
  wireNeedAcct();
};
/* Beta pill: hover (or tap) for what's new in this version */
const PATCH_NEW = [
  ["A new way to get around", "A top bar with Explore by region, Search over every school and guide, Tools and your profile. On a school page, a side panel shows its sections and the region’s other schools."],
  ["Region pages", "Every school in Ontario, Quebec, the Prairies, BC and Atlantic Canada, with filters, sorting and links straight to each section."],
  ["Light, dark or automatic", "Pick a colour theme from the top bar, or from your profile menu on a phone. Light mode has a soft grey page with cards that lift off it."],
  ["A map of every school", "Light up Canada’s medical schools and open any of them from the home page."],
  ["School pages, reorganised", "Every fact sits in its section, with interactive trend charts and rumours flagged in yellow."],
  ["News for every school", "This year’s stories on each school’s News tab, plus what applicants report on forums."],
  ["Money", "Tuition at every school, a borrowing planner, OSAP and lines of credit."],
  ["Your profile", "Deadline list, checklist, My News and notifications, with tabs you can swipe on a phone."],
  ["The Sunday", "A weekly email for members: what premeds are talking about, resources and school news."],
];
const PATCH_NEXT = ["Booking 1-on-1 coaching and application reviews", "More applicant-reported stats for each school"];
function wireVer() {
  const b = $("#verpill"), pop = $("#verpop");
  if (!b || !pop) return;
  pop.innerHTML = `<b class="vph">What’s new in beta v0.6</b><ul class="vpl">${PATCH_NEW.map(([t, d]) => `<li><i class="pulse live" aria-hidden="true"></i><span><b>${t}</b><small>${d}</small></span></li>`).join("")}</ul><b class="vph next">Coming next</b><ul class="vpl">${PATCH_NEXT.map((t) => `<li><i class="pulse next" aria-hidden="true"></i><span>${t}</span></li>`).join("")}</ul>`;
  const set = (open) => { pop.hidden = !open; b.classList.toggle("open", open); b.setAttribute("aria-expanded", open); };
  const hover = () => matchMedia("(hover:hover)").matches;
  let t = 0;
  b.parentElement.addEventListener("mouseenter", () => { if (hover()) { clearTimeout(t); set(true); } });
  b.parentElement.addEventListener("mouseleave", () => { if (hover()) t = setTimeout(() => set(false), 150); });
  b.onclick = (e) => { e.stopPropagation(); set(pop.hidden); };
  document.addEventListener("click", (e) => { if (!b.parentElement.contains(e.target)) set(false); });
  b.addEventListener("keydown", (e) => e.key === "Escape" && set(false));
}
function wireNeedAcct() {
  document.querySelectorAll("#main [data-needacct]").forEach(
    (a) =>
      (a.onclick = (e) => {
        if (Acct.user) return;
        e.preventDefault();
        openAcct("signup", a.dataset.why || "");
      }),
  );
}

/* ---------- News: every school's stories this year ---------- */
let NEWS_PROV = "all";
PAGES.news = () => {
  const reg = { on: "Ontario", qc: "Quebec", atl: "Atlantic", pr: "Prairies", bc: "BC" };
  const inReg = (n) => NEWS_PROV === "all" || n.w.includes(NEWS_PROV) || n.w.some((x) => (medSchool(x) || {}).prov === NEWS_PROV);
  const list = UV_NEWS.filter(inReg).sort((a, b) => b.d.localeCompare(a.d));
  $("#main").innerHTML = `<p class="crumb"><a href="#home">Home</a> / News</p><h1>School news, ${MED_CYCLES[MED_BASE].split(" · ")[0]}</h1>
  <p class="lede">New seats, new schools, changed requirements and interview formats, and when results went out. Each school’s page has its own News tab, with what applicants report on forums.</p>
  <a class="nlbanner" href="#newsletter"><span class="nlbi" aria-hidden="true">Sun</span><span><b>The Sunday</b><small>A free weekly email for members on what premeds are talking about, resources and school news. Create an account and switch it on.</small></span><span aria-hidden="true">→</span></a>
  <div class="chips uvchips" role="group" aria-label="Region">${[["all", "All"]].concat(MED_PROV.map((p) => [p[0], p[1]])).map(([k, n]) => `<button class="chip" data-p="${k}" aria-pressed="${NEWS_PROV === k}">${n}</button>`).join("")}</div>
  ${list.length ? uvNewsGrid(list, true, true) : `<p class="note">No news for this region yet.</p>`}
  <p class="note">Gathered from school, government and news sources, and from applicant forums where marked. Last updated ${uvNewsDate(UV_NEWS.map((n) => n.d).sort().pop())}.</p>`;
  document.querySelectorAll(".uvchips .chip").forEach((c) => (c.onclick = () => ((NEWS_PROV = c.dataset.p), PAGES.news(), afterRender())));
};

/* ---------- All schools: one comparison table ---------- */
let SCH_PROV = "all";
PAGES.schools = () => {
  const cyc = medDefaultCycle();
  const rows = UV_SCHOOLS()
    .filter((s) => SCH_PROV === "all" || s.prov === SCH_PROV)
    .map((s) => {
      const e = medMain(s, cyc);
      return `<tr><td><a href="#school-${s.id}"><b>${acctEsc(s.short)}</b></a><br><small>${acctEsc(s.city)}</small></td><td>${provName(s.prov)}</td><td>${acctEsc(s.sys)}</td><td class="num">${s.seats}</td><td>${testLabel(s)}</td><td>${s.c ? "Yes" : "No"}</td><td>${e ? prepFmt(e.d, { month: "short", day: "numeric", year: "numeric" }) + (e.est ? "*" : "") : "—"}</td></tr>`;
    })
    .join("");
  $("#main").innerHTML = `<p class="crumb"><a href="#home">Home</a> / All schools</p><h1>Every Canadian medical school</h1>
  <p class="lede">All ${UV_SCHOOLS().length} MD programs side by side${UV_SCHOOLS().some((s) => !medOpen(s, MED_BASE)) ? `, including ${UV_SCHOOLS().filter((s) => !medOpen(s, MED_BASE)).map((s) => `${acctEsc(s.short)}, which opens in ${s.from}`).join(" and ")}` : ""}. Open a school for admissions, program, cost and city details.</p>
  <div class="chips uvchips" role="group" aria-label="Region">${[["all", "All"]].concat(MED_PROV.map((p) => [p[0], p[1]])).map(([k, n]) => `<button class="chip" data-p="${k}" aria-pressed="${SCH_PROV === k}">${n}</button>`).join("")}</div>
  <div class="tw"><table class="uvtable"><thead><tr><th>School</th><th>Region</th><th>Apply through</th><th>Seats</th><th>Tests</th><th>Casper</th><th>Deadline (${MED_CYCLES[cyc].split(" · ")[0]})</th></tr></thead><tbody>${rows}</tbody></table></div>
  <p class="note">Seats are first-year places. * Expected date, based on last cycle, until the school posts this cycle’s. <a href="${MED_SRC}" target="_blank" rel="noopener">AFMC admission requirements ↗</a></p>`;
  document.querySelectorAll(".uvchips .chip").forEach((c) => (c.onclick = () => ((SCH_PROV = c.dataset.p), PAGES.schools(), afterRender())));
};

/* ---------- Guides (built from the school data, so they stay in step with the school pages) ---------- */
const GUIDES = [
  ["applying", "How applying works", "One application in Ontario, separate forms everywhere else. What each region expects."],
  ["timeline", "Your application year, month by month", "Every opening date, test sitting, deadline, interview window and offer day in one calendar."],
  ["requirements", "Grades and tests, school by school", "GPA rules, the MCAT and Casper for every program."],
  ["interviews", "Interviews: MMI, panel and more", "What each format is, and which school uses which."],
  ["sketch", "Activities, sketch and essays", "How to describe what you’ve done, pick verifiers and answer essay questions."],
  ["pathways", "Pathways and special streams", "Indigenous, Black, rural, francophone and other admission streams."],
];
const GUIDE_PAGES = {};
const guideHead = (k) => {
  const g = GUIDES.find((x) => x[0] === k);
  return `<p class="crumb"><a href="#home">Home</a> / <a href="#guides">Guides</a> / ${g[1]}</p><h1>${g[1]}</h1>`;
};
const guideNext = (k) => {
  const i = GUIDES.findIndex((x) => x[0] === k), n = GUIDES[(i + 1) % GUIDES.length];
  return `<a class="gc uvnext" href="#guides/${n[0]}"><span>Next guide</span><b>${n[1]} →</b></a>`;
};
const srcLine = () => `<p class="srcs">Source: <a class="src" href="${MED_SRC}" target="_blank" rel="noopener">AFMC Admission Requirements of Canadian Faculties of Medicine 2027 ↗</a> and each school’s admissions pages. Always confirm with the school.</p>`;
PAGES.guides = (slug) => {
  if (Object.prototype.hasOwnProperty.call(GUIDE_PAGES, slug)) return GUIDE_PAGES[slug]();
  $("#main").innerHTML = `<p class="crumb"><a href="#home">Home</a> / Guides</p><h1>Guides</h1><p class="lede">Plain-language guides to each part of applying to medical school in Canada.</p>
  <div class="grid-cards uvguides">${GUIDES.map(([k, t, d]) => `<a class="gc" href="#guides/${k}"><b>${t}</b><span>${d}</span></a>`).join("")}</div>`;
};
GUIDE_PAGES.applying = () => {
  $("#main").innerHTML = `${guideHead("applying")}
  <p class="lede">Canada has no single national application. Ontario’s schools share one system (York’s new school joins for fall 2028 entry); every other school runs its own.</p>
  ${MED_PROV.map(([k, name, sys, txt]) => `<section class="box uvregion"><h2>${name}</h2><p class="specmeta"><span>${acctEsc(sys)}</span></p><p>${txt}</p><p class="note">Schools: ${MED_SCHOOLS.filter((s) => s.prov === k && s.id !== "mcgillp").map((s) => `<a href="#school-${s.id}">${acctEsc(s.short)}</a>`).join(" · ")}</p></section>`).join("")}
  ${srcLine()}${guideNext("applying")}`;
};
GUIDE_PAGES.timeline = () => {
  const cyc = medDefaultCycle(), list = [];
  const nOn = MED_SCHOOLS.filter((s) => s.sys === "OMSAS" && medOpen(s, cyc)).length;
  medOmsas(cyc).forEach((e) => list.push(Object.assign({}, e, { who: `All ${nOn} Ontario schools (OMSAS)` })));
  UV_SCHOOLS().forEach((s) => medEvents(s, cyc).forEach((e) => list.push(Object.assign({}, e, { who: s.short, sid: s.id }))));
  list.sort((a, b) => a.d.localeCompare(b.d));
  const months = {};
  list.forEach((e) => {
    const k = e.d.slice(0, 7);
    (months[k] = months[k] || []).push(e);
  });
  const mName = (k) => prepFmt(k + "-15", { month: "long", year: "numeric" });
  const est = cyc !== MED_BASE;
  $("#main").innerHTML = `${guideHead("timeline")}
  <p class="lede">Every date for the ${MED_CYCLES[cyc].split(" · ")[0]}, from the first application opening to offer day. Classes start in ${cyc}.</p>
  ${est ? `<p class="note">These are expected dates, based on last cycle. Schools post new dates through the year; each one is updated here when it’s posted.</p>` : ""}
  <div class="uvtl-tools"><a class="btn" href="#account/med-school" data-needacct>Get a deadline list for just your schools</a></div>
  ${Object.entries(months)
    .map(
      ([k, evs]) => `<section class="uvmonth"><h2>${mName(k)}</h2><ul class="uvtl">${evs
        .map(
          (e) => `<li class="k-${e.k}${medPast(e) ? " past" : ""}"><span class="uvtl-d">${e.when ? acctEsc(e.when) : prepFmt(e.d, { month: "short", day: "numeric" }) + (e.end ? "–" + prepFmt(e.end, { month: "short", day: "numeric" }) : "")}</span><span class="uvtl-t"><b>${acctEsc(e.t)}</b><small>${e.sid ? `<a href="#school-${e.sid}">${acctEsc(e.who)}</a>` : acctEsc(e.who)} · ${MED_KIND[e.k] || ""}</small></span></li>`,
        )
        .join("")}</ul></section>`,
    )
    .join("")}
  ${typeof UV_RESULTS !== "undefined" ? `<h2>When results actually went out last cycle</h2><p>Schools give windows; these are the days results really arrived for 2026 entry. Use them to plan, not to predict: dates shift a little every year.</p>
  <div class="tw"><table class="uvtable"><thead><tr><th>Date</th><th>School</th><th>What went out</th><th>How we know</th></tr></thead><tbody>${UV_RESULTS.slice().sort((a, b) => a[2].localeCompare(b[2])).map(([id, what, d, how, u]) => `<tr><td>${prepFmt(d, { month: "short", day: "numeric" })}</td><td><a href="#school-${id}/news">${acctEsc((medSchool(id) || {}).short || id)}</a></td><td>${acctEsc(what)}</td><td><a href="${u}" target="_blank" rel="noopener">${how === "Official" ? "School’s own post" : "Applicants on Premed 101"} ↗</a></td></tr>`).join("")}</tbody></table></div>` : ""}
  <section class="box"><h2>Casper test dates</h2><p>Casper is required by ${UV_SCHOOLS().filter((s) => s.c).length} schools: ${UV_SCHOOLS().filter((s) => s.c).map((s) => acctEsc(s.short)).join(", ")}. ${cyc === MED_BASE ? "Sittings this cycle:" : "Last cycle’s sittings, to plan around until the new dates are posted:"}</p><p>${MED_CASPER.map((d) => prepFmt(d, { month: "short", day: "numeric", year: "numeric" })).join(" · ")}</p><p class="note">Book early; popular sittings fill up. Pick a sitting that leaves time for scores to reach your schools before their deadlines.</p></section>
  ${srcLine()}${guideNext("timeline")}`;
  wireNeedAcct();
};
GUIDE_PAGES.requirements = () => {
  const all = UV_SCHOOLS();
  const n = (f) => all.filter(f).length;
  $("#main").innerHTML = `${guideHead("requirements")}
  <p class="lede">Every school looks at your grades and most look at a test score, but each has its own rules.</p>
  <div class="statrow topstats"><div class="stat"><b>${n((s) => s.m === "y")}</b><span>Require the full MCAT</span></div><div class="stat"><b>${n((s) => s.m === "cars")}</b><span>Use only the CARS section</span></div><div class="stat"><b>${n((s) => s.m === "n")}</b><span>Don’t use the MCAT</span></div><div class="stat"><b>${n((s) => s.c)}</b><span>Require Casper</span></div>${n((s) => s.m === "opt") ? `<div class="stat"><b>${n((s) => s.m === "opt")}</b><span>Make the MCAT optional (${all.filter((s) => s.m === "opt").map((s) => acctEsc(s.short)).join(", ")})</span></div>` : ""}${n((s) => !["y", "cars", "n", "opt"].includes(s.m)) ? `<div class="stat"><b>${n((s) => !["y", "cars", "n", "opt"].includes(s.m))}</b><span>Still to confirm MCAT rules (${all.filter((s) => !["y", "cars", "n", "opt"].includes(s.m)).map((s) => acctEsc(s.short)).join(", ")})</span></div>` : ""}</div>
  <div class="split plain"><section><h3>Grades</h3><p>Schools convert your marks to their own scale. Ontario schools use the OMSAS 4.0 scale; others use percentages or their own formula, and many count only your best or most recent years. A school’s minimum is rarely enough: look at the average for admitted students on its page.</p></section>
  <section><h3>Tests</h3><p>The MCAT has four sections. Some schools set a minimum in each, some look only at CARS (the reading section), and some don’t use it. Casper is an online situational-judgement test; your scores go straight to your schools from Acuity Insights.</p></section></div>
  ${MED_PROV.map(([k, name]) => `<h2>${name}</h2><div class="uvreq">${all.filter((s) => s.prov === k).map((s) => {
    const d = msdOf(s.id);
    return `<article class="box"><h3><a href="#school-${s.id}/admissions">${acctEsc(s.name)}</a></h3><p class="uvreq-tags"><span class="hubtag">${testLabel(s)}</span><span class="hubtag">${s.c ? "Casper" : "No Casper"}</span></p>${d && d.adm ? `<p><b>Grades:</b> ${d.adm.gpa}</p>` : ""}<p><b>Tests:</b> ${acctEsc(s.tests)}</p></article>`;
  }).join("")}</div>`).join("")}
  ${srcLine()}${guideNext("requirements")}`;
};
GUIDE_PAGES.interviews = () => {
  const all = UV_SCHOOLS();
  const has = (re) => all.filter((s) => re.test(s.int || "")).length;
  $("#main").innerHTML = `${guideHead("interviews")}
  <p class="lede">An interview invitation means your file made the cut. Most schools now interview online, and most use some form of the MMI.</p>
  <div class="statrow topstats"><div class="stat"><b>${has(/MMI/i)}</b><span>Schools using an MMI</span></div><div class="stat"><b>${has(/panel/i)}</b><span>Using a panel</span></div><div class="stat"><b>${has(/virtual|online|asynchronous/i)}</b><span>Interview online</span></div><div class="stat"><b>${has(/in-person/i)}</b><span>Interview in person</span></div></div>
  <div class="split"><div class="box"><h3>MMI (multiple mini interview)</h3><p>A circuit of short stations, each with its own interviewer and scenario: an ethical dilemma, a role-play with an actor, a discussion question or a task. Every station is scored separately, so one weak station won’t sink you.</p></div>
  <div class="box"><h3>Panel or personal interview</h3><p>A longer conversation with one or more interviewers about you, your experiences and why medicine. U of T’s virtual modified personal interview (vMPI) is recorded: four separate questions, each answered on video in up to 5 minutes and scored by a different rater.</p></div></div>
  <h2>How to prepare</h2><ul class="b"><li>Practise out loud, on a timer, with someone who will give honest feedback.</li><li>For ethics stations, name the people affected, the values in tension and a reasonable plan; there’s rarely one right answer.</li><li>Know your own file: be ready to talk about anything in your application.</li><li>For online interviews, test your camera, sound and lighting, and use a quiet room.</li><li>Read the school’s instructions closely: format, timing and what’s allowed change between schools and years.</li></ul>
  ${typeof UV_NEWS !== "undefined" ? `<h2>Recent changes</h2>${uvNewsGrid(UV_NEWS.filter((n) => n.tag === "interview").sort((a, b) => b.d.localeCompare(a.d)), true)}
  <h2>What applicants say</h2><ul class="b">${Object.entries(UV_HEARD).flatMap(([id, l]) => l.filter((x) => /interview|MMI|MPI|MEM|Kira|recorded/i.test(x[1])).map((x) => `<li><a href="#school-${id}/news">${acctEsc((medSchool(id) || {}).short || id)}</a>: ${acctEsc(x[1])}${x[2] ? ` <a href="${acctEsc(uvSafeUrl(x[2]))}" target="_blank" rel="noopener">Source ↗</a>` : ""}</li>`)).join("")}</ul><p class="note">From applicant forums, mainly Premed 101. Other applicants’ experiences, not official rules.</p>` : ""}
  <h2>Format at each school</h2><div class="tw"><table class="uvtable"><thead><tr><th>School</th><th>Interview</th></tr></thead><tbody>${all.map((s) => `<tr><td><a href="#school-${s.id}"><b>${acctEsc(s.short)}</b></a></td><td>${acctEsc(s.int || "Check the school’s site.")}</td></tr>`).join("")}</tbody></table></div>
  <p class="note">Want to practise with someone who interviewed there? <a href="#coaching">Mock interviews</a> are coming to the coaching page.</p>
  ${srcLine()}${guideNext("interviews")}`;
};
GUIDE_PAGES.sketch = () => {
  const on = MED_PROV.find((p) => p[0] === "on");
  $("#main").innerHTML = `${guideHead("sketch")}
  <p class="lede">Beyond grades and tests, schools want to know what you’ve done and what you took from it. This is where most of your writing happens.</p>
  <div class="split plain"><section><h3>In Ontario: the Autobiographical Sketch</h3><p>${on ? on[3].split(". ").slice(0, 3).join(". ") + "." : ""}</p></section>
  <section><h3>Everywhere else</h3><p>Each school has its own version: an activity list, short-answer questions, essays or a mix. Read each school’s instructions for what counts, how many entries you can list and how long each one can be.</p></section></div>
  <h2>Describing your activities</h2><ul class="b"><li>Start your list months before applications open. Go back through your years: jobs, volunteering, research, clubs, sports, caregiving, arts and anything you did consistently.</li><li>Lead with what you did and what changed because of it, not just your title.</li><li>Be specific: numbers, how long, how often, who you worked with.</li><li>Paid work and family responsibilities count. Schools want to see how you spent your time, not only the impressive titles.</li><li>Be accurate. Verifiers can be contacted, and anything listed can come up in an interview.</li></ul>
  <h2>Choosing verifiers and referees</h2><ul class="b"><li>Pick people who actually saw your work and can confirm it.</li><li>Ask early, tell them what you listed, and give them time.</li><li>For reference letters, choose people who know you well over people with impressive titles.</li></ul>
  <h2>Essays and short answers</h2><ul class="b"><li>Answer the question that was asked. Many strong applicants lose marks by writing a general essay.</li><li>Use one or two concrete examples rather than a list.</li><li>Show reflection: what you learned, what you would do differently and how it shaped you.</li><li>Write in your own voice, then cut. Have someone who knows you read it.</li></ul>
  <p class="note">Want someone to read your drafts? <a href="#coaching">Application review</a> is coming to the coaching page.</p>
  ${srcLine()}${guideNext("sketch")}`;
};
GUIDE_PAGES.pathways = () => {
  const rows = UV_SCHOOLS()
    .map((s) => {
      const d = msdOf(s.id), ex = (d && d.adm && d.adm.extra) || [];
      const lines = ex.filter((t) => /pathway|stream|program|indigenous|black|rural|francophone|seats for/i.test(t) && !/most common previous universities/i.test(t));
      return lines.length ? `<article class="box"><h3><a href="#school-${s.id}/admissions">${acctEsc(s.name)}</a></h3>${bl(lines)}</article>` : "";
    })
    .filter(Boolean)
    .join("");
  const missing = UV_SCHOOLS().filter((s) => {
    const d = msdOf(s.id), ex = (d && d.adm && d.adm.extra) || [];
    return !ex.some((t) => /pathway|stream|program|indigenous|black|rural|francophone|seats for/i.test(t) && !/most common previous universities/i.test(t));
  });
  $("#main").innerHTML = `${guideHead("pathways")}
  <p class="lede">Many schools run separate admission streams with their own requirements, reviewers or reserved seats. If one fits you, it can change how your file is read.</p>
  <div class="split plain"><section><h3>Who they’re for</h3><p>Common streams include Indigenous applicants, Black applicants, rural and northern applicants, francophone applicants, people from groups underrepresented in medicine, and combined MD/PhD programs.</p></section>
  <section><h3>How they work</h3><p>Each school sets its own rules: some have separate files or interviews, some reserve seats, some ask for documents or community connections. Read the stream’s page on the school’s site and contact its office if anything is unclear.</p></section></div>
  <h2>Streams by school</h2><div class="uvreq">${rows}</div>
  ${missing.length ? `<p class="note">We haven’t listed streams for ${missing.map((s) => `<a href="#school-${s.id}">${acctEsc(s.short)}</a>`).join(", ")} yet. Check their admissions sites, which often describe pathways that aren’t in the AFMC summary.</p>` : ""}
  ${srcLine()}${guideNext("pathways")}`;
};

/* ---------- Coaching ---------- */
const SERVICES = [
  ["strategy", "1-on-1 coaching", "General strategy or school-specific, 30 or 60 minutes."],
  ["interviews", "Mock interviews", "MMI or panel practice for a specific school, with written feedback."],
  ["review", "Application review", "Sketch, essays or letters, returned with comments."],
  ["packages", "Packages", "Bundles of sessions and reviews at a lower price."],
];
PAGES.coaching = () => {
  const on = !!(Acct.user && Acct.prefs.coaching_waitlist);
  $("#main").innerHTML = `<p class="crumb"><a href="#home">Home</a> / Coaching</p><h1>Coaching</h1>
  <p class="lede">Work 1-on-1 with medical students who got into the school you’re aiming for.</p>
  <section class="uvsoonbar"><div><b>Booking opens soon.</b><span>Coaches are being reviewed and onboarded now. Get an email the day booking opens.</span></div><button type="button" class="btn${on ? " ghost" : ""}" data-wait>${on ? "You’re on the list ✓" : "Notify me"}</button></section>
  <h2>What you can book</h2>
  <div class="grid-cards uvservices">${SERVICES.map(([, t, d]) => `<div class="gc"><b>${t}</b><span>${d}</span></div>`).join("")}</div>
  <h2>How it works</h2>
  <ol class="uvsteps"><li><b>Pick a coach</b> who got into your target school, or filter by what you need help with.</li><li><b>Book a time</b> that suits you and pay securely online.</li><li><b>Meet online</b> and get written notes afterwards. Reviews come back by email.</li></ol>
  <h2>Coaches</h2><div id="uvcoaches"><p class="note">Loading…</p></div>`;
  $("[data-wait]").onclick = toggleWaitlist;
  loadCoaches("#uvcoaches");
};
async function toggleWaitlist() {
  if (!Acct.on) return alertOff();
  if (!Acct.user) return openAcct("signup", "Create a free account and we’ll email you the day coaching opens.");
  const v = !Acct.prefs.coaching_waitlist;
  const { error } = await Acct.sb.from("user_prefs").update({ coaching_waitlist: v }).eq("user_id", Acct.user.id);
  if (error) return alert("Couldn’t save: " + error.message);
  Acct.prefs.coaching_waitlist = v;
  if (v) track("waitlist", hashParts().join("/"));
  render();
}
async function loadCoaches(sel, school) {
  const el = $(sel);
  if (!el) return;
  if (!Acct.sb) return (el.innerHTML = `<p class="note">Coach profiles appear here once coaching opens.</p>`);
  let q = Acct.sb.from("coaches").select("display_name,headline,bio,schools,services").eq("visible", true).order("created_at");
  if (school) q = q.contains("schools", [school]);
  const { data, error } = await q;
  if (!$(sel)) return;
  if (error || !data || !data.length) {
    el.innerHTML = `<p class="note">${school ? "No coaches for this school yet. The first coaches are being onboarded now." : "No coaches listed yet. The first coaches are being onboarded now."}</p>`;
    return;
  }
  el.innerHTML = `<div class="grid-cards">${data.map((c) => `<div class="gc uvcoach"><b>${acctEsc(c.display_name)}</b>${c.headline ? `<span>${acctEsc(c.headline)}</span>` : ""}<span>${(c.schools || []).map((k) => acctEsc((medSchool(k) || { short: k }).short)).join(" · ")}</span><span class="note">${acctEsc((c.bio || "").slice(0, 180))}</span><button class="btn" disabled>Booking opens soon</button></div>`).join("")}</div>`;
}
function uvCoachTab(s) {
  const on = !!(Acct.user && Acct.prefs.coaching_waitlist);
  return `<div class="uvcoachtab"><p class="lede">1-on-1 help from students who got into ${acctEsc(s.short)}: mock ${acctEsc((s.int || "").match(/MMI/) ? "MMIs" : "interviews")}, application review and strategy.</p>
  <section class="uvsoonbar"><div><b>Booking opens soon.</b><span>Get an email the day coaches for ${acctEsc(s.short)} are bookable.</span></div><button type="button" class="btn${on ? " ghost" : ""}" data-wait>${on ? "You’re on the list ✓" : "Notify me"}</button></section>
  <h3>Coaches for ${acctEsc(s.short)}</h3><div id="uvschoolcoaches"><p class="note">Loading…</p></div></div>`;
}
function wireCoachTab(id) {
  if ($("#uvschoolcoaches")) loadCoaches("#uvschoolcoaches", id);
  const w = $("#main [data-wait]");
  if (w) w.onclick = toggleWaitlist;
}

/* ---------- About, Privacy, Terms ---------- */
PAGES.about = () => {
  $("#main").innerHTML = `<p class="crumb"><a href="#home">Home</a> / About</p><h1>About Project UltraViolet</h1>
  <p class="lede">We’re medical students from schools across Canada. We built UltraViolet because getting in shouldn’t depend on who you know.</p>
  <h2>Who we are</h2>
  <p>Not long ago we were where you are now: tracking deadlines in spreadsheets, studying for the MCAT and Casper, rewriting our activity descriptions and waiting for interview invites. Now we study medicine at schools from coast to coast, and we remember how hard it was to find clear answers.</p>
  <h2>Why it matters</h2>
  <p>Getting into medical school in Canada keeps getting harder. Every year there are far more qualified applicants than seats, so strong grades and test scores alone often aren’t enough. Small things decide who gets in: knowing how each school actually weighs your file, how to describe what you’ve done, and what interviewers are really looking for.</p>
  <p>Some applicants learn those things early, from a parent who’s a doctor, a mentor in the field or a friend a few years ahead. That knowledge helps them stay ahead. Many others, often the first in their family to apply or the only ones from their town, have to work it out alone.</p>
  <h2>What we’re doing about it</h2>
  <p>We want everyone to have that knowledge. Project UltraViolet puts it in one place, free: what every Canadian school asks for, how they choose, the real dates, what interviews are like and what it all costs. We keep it up to date each cycle, and we share what applicants are reporting so you hear it as early as anyone.</p>
  <p>If you’d like more help, you can book 1-on-1 coaching with a medical student from the school you’re applying to. Coaching is optional, and everything else on the site stays free.</p>
  <p>We are not affiliated with any medical school, the AFMC or OMSAS. Requirements change every cycle, so always confirm them on the school’s own website.</p>
  <p>Questions or corrections? <button type="button" class="linkbtn" data-fb>Send feedback</button> or email <a href="mailto:hello@projectuv.com">hello@projectuv.com</a>.</p>`;
  const b = $("[data-fb]");
  if (b) b.onclick = () => openAcct("feedback");
};
PAGES.privacy = () => {
  $("#main").innerHTML = `<p class="crumb"><a href="#home">Home</a> / Privacy policy</p><h1>Privacy policy</h1><p class="note"><b>Draft.</b> The full policy will be published before paid coaching opens.</p>
  <p>We collect the email and name you give us; the schools, checklist items and application statuses you save; the grades, test scores, province and activities you enter in My chances; your email settings (The Sunday and its topics, the coaching waitlist); and anything you send in a coach application or feedback. Account data is stored with Supabase in Canada (ca-central-1) and used only to run your account and this site. Emails are sent by Supabase and by Resend (United States). The site is hosted by Netlify, and fonts and one code library load from Google Fonts and jsDelivr; like any website, these services see your IP address when you visit.</p>
  <p>To see which pages are useful, we record visits under a random id kept in your browser: the page, the site that sent you, your device size, time zone and language, what you type in the school search, which outside links you open, any page errors, and whether you were signed in. Our analytics don’t store IP addresses, names or emails, and we skip them entirely if your browser sends Do Not Track or Global Privacy Control. We delete analytics records after 12 months.</p>
  <p>We don’t sell your information. You can delete your account and saved data at any time from your profile. Coach applications, including any proof of enrolment you upload, are seen only by you and the site administrator.</p>
  <p>Questions: <a href="mailto:hello@projectuv.com">hello@projectuv.com</a>.</p>`;
};
PAGES.terms = () => {
  $("#main").innerHTML = `<p class="crumb"><a href="#home">Home</a> / Terms of use</p><h1>Terms of use</h1><p class="note"><b>Draft.</b> Full terms, including coaching, refunds and the coach agreement, will be published before paid coaching opens.</p>
  <p>Project UltraViolet gives general information about applying to Canadian medical schools. It is not affiliated with any school, and nothing here guarantees admission. Requirements change; confirm them with each school.</p>
  <p>You must be 16 or older to create an account. Don’t misuse the site or other people’s accounts.</p>`;
};

/* ---------- boot ---------- */
function uvBoot() {
  buildNav();
  $("#q").addEventListener("input", () => (buildNav(), trackSearch($("#q").value)));
  const mn = document.querySelector(".mobile-nav");
  mn.querySelector(".drawerbtn").onclick = () => {
    document.documentElement.classList.add("drawer");
    $("#q").focus();
  };
  document.querySelector(".drawerclose").onclick = () => document.documentElement.classList.remove("drawer");
  render();
}
