/* ============================================================
   ACCOUNTS: email/password sign-in through Supabase, the profile page
   (#account, laid out like Project Infrared's dashboard), the coach application
   (#become-coach). The admin panel is the profile's Admin tab (#account/admin).
   Roles live in public.profiles.role (student / coach / admin). The database
   enforces every rule; these pages only show what the rules allow.
   ============================================================ */
const ACCT_CFG = { url: "__SUPABASE_URL__", key: "__SUPABASE_KEY__" };
/* One account works on Project UltraViolet, Project Infrared and Project Gamma (same Supabase project).
   UltraViolet's tables live in the "uv" schema; public.site_members records which sites an account has joined. */
const ACCT_SITE = "ultraviolet";
const ACCT_SISTERS = ["Project Infrared", "Project Gamma"];
const ACCT_SISTER_TXT = ACCT_SISTERS.join(" or ");

/* Small logos of the sister sites, under log-in and sign-up. Each opens that site in a new tab. */
const ACCT_SIS_LOGOS = [
  { name: "Project Infrared", url: "https://projectinfrared.org", svg: (g) => `<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8132f"/><stop offset=".6" stop-color="#f0204a"/><stop offset="1" stop-color="#ff4f86"/></linearGradient></defs><circle cx="32" cy="32" r="28" fill="none" stroke="url(#${g})" stroke-width="5"/><text x="32" y="41.4" text-anchor="middle" font-family="Archivo, sans-serif" font-weight="800" style="font-stretch:112%" font-size="26" fill="url(#${g})">iR</text>` },
  { name: "Project Gamma", url: "https://deniz-dk.github.io/projectgamma/", svg: (g) => `<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d4ff3a"/><stop offset=".55" stop-color="#22c55e"/><stop offset="1" stop-color="#14b8a6"/></linearGradient></defs><circle cx="32" cy="32" r="28" fill="none" stroke="url(#${g})" stroke-width="5"/><path d="M21.6 41.71Q16.74 41.71 14.26 39.42Q11.77 37.14 11.77 32.46Q11.77 29.39 13.03 27.33Q14.29 25.28 16.7 24.25Q19.1 23.23 22.46 23.23Q24.51 23.23 26.31 23.64Q28.1 24.06 29.45 24.88Q30.8 25.7 31.55 26.94Q32.29 28.19 32.29 29.88H27.45Q27.45 29.15 27.06 28.61Q26.67 28.06 26.01 27.71Q25.34 27.36 24.49 27.18Q23.63 27 22.67 27Q21.29 27 20.2 27.31Q19.1 27.62 18.36 28.27Q17.62 28.92 17.25 29.86Q16.87 30.79 16.87 32.01V32.9Q16.87 34.61 17.51 35.73Q18.14 36.85 19.36 37.4Q20.59 37.94 22.38 37.94Q23.89 37.94 25.03 37.59Q26.18 37.24 26.81 36.58Q27.45 35.91 27.45 34.98V34.85H21.94V31.52H32.31V41.4H29.4L28.93 39.4Q28.05 40.18 26.93 40.7Q25.81 41.22 24.5 41.46Q23.19 41.71 21.6 41.71ZM40.4 41.71Q39.36 41.71 38.4 41.53Q37.43 41.35 36.68 40.91Q35.93 40.46 35.51 39.7Q35.09 38.93 35.09 37.76Q35.09 36.2 35.85 35.25Q36.6 34.3 38.02 33.82Q39.44 33.34 41.37 33.17Q43.31 33 45.7 33V32.38Q45.7 31.68 45.39 31.25Q45.08 30.82 44.45 30.6Q43.83 30.38 42.89 30.38Q42.14 30.38 41.5 30.52Q40.87 30.66 40.49 30.95Q40.11 31.23 40.11 31.68V31.88H35.59Q35.56 31.78 35.56 31.69Q35.56 31.6 35.56 31.47Q35.56 30.25 36.42 29.32Q37.28 28.4 38.95 27.89Q40.63 27.39 43.02 27.39Q45.26 27.39 46.87 27.84Q48.48 28.3 49.35 29.28Q50.23 30.27 50.23 31.88V37.55Q50.23 37.99 50.45 38.27Q50.67 38.54 51.08 38.54H52.23V41.24Q51.89 41.37 51.19 41.54Q50.49 41.71 49.6 41.71Q48.51 41.71 47.8 41.46Q47.08 41.22 46.68 40.8Q46.27 40.39 46.09 39.84H45.91Q45.29 40.39 44.48 40.81Q43.67 41.24 42.66 41.48Q41.65 41.71 40.4 41.71ZM41.88 38.72Q42.48 38.72 43.14 38.57Q43.8 38.41 44.39 38.1Q44.97 37.79 45.34 37.33Q45.7 36.88 45.7 36.28V35.42Q43.67 35.42 42.32 35.63Q40.97 35.84 40.29 36.27Q39.62 36.69 39.62 37.4Q39.62 37.89 39.93 38.19Q40.24 38.49 40.76 38.61Q41.28 38.72 41.88 38.72Z" fill="url(#${g})"/>` }
];

/* ---------- one-tap sign-in from a sister site ----------
   "Continue with X" sends you to site X (#sso-go=<this site>.<state>). If you're signed in there, X asks the sso
   function for a one-time 60-second code and sends you straight back (#sso-back=<code>.<state>). This site checks the
   state it saved, swaps the code for a one-time sign-in token and signs you in. Addresses come only from SSO_SITES;
   no session token ever goes in an address. */
const SSO_SITES = {
  ir: { name: "Project Infrared", short: "Infrared", url: "https://projectinfrared.org/" },
  uv: { name: "Project UltraViolet", short: "UltraViolet", url: "https://projectuv.com/" },
  ga: { name: "Project Gamma", short: "Gamma", url: "https://deniz-dk.github.io/projectgamma/" },
};
const SSO_ME = "uv";
const SSO_IN = (() => {
  const h = location.hash;
  const g = /^#sso-go=(ir|uv|ga)\.([0-9a-f]{32})$/.exec(h), b = /^#sso-back=([0-9a-f]{64})\.([0-9a-f]{32})$/.exec(h);
  if (!g && !b) return null;
  try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
  return g ? (g[1] === SSO_ME ? null : { go: g[1], st: g[2] }) : { code: b[1], st: b[2] };
})();
const ssoHex = (n) => Array.from(crypto.getRandomValues(new Uint8Array(n)), (x) => x.toString(16).padStart(2, "0")).join("");
function ssoStart(to) {
  if (!SSO_SITES[to] || to === SSO_ME) return;
  const st = ssoHex(16);
  try { sessionStorage.setItem("sso-st", st); sessionStorage.removeItem("sso-go"); } catch (e) {}
  location.href = SSO_SITES[to].url + "#sso-go=" + SSO_ME + "." + st;
}
function ssoPending() {
  try {
    const p = JSON.parse(sessionStorage.getItem("sso-go") || "null");
    if (p && SSO_SITES[p.go] && Date.now() - p.t < 300000) return p;
    sessionStorage.removeItem("sso-go");
  } catch (e) {}
  return null;
}
let ssoBusy = false;
async function ssoIssue(p) {
  if (ssoBusy) return;
  ssoBusy = true;
  try { sessionStorage.removeItem("sso-go"); } catch (e) {}
  const { data, error } = await Acct.sb.functions.invoke("sso", { body: { action: "issue", to: p.go } });
  if (error || !data || !/^[0-9a-f]{64}$/.test(data.code || "")) return (ssoBusy = false), ssoFail();
  location.replace(SSO_SITES[p.go].url + "#sso-back=" + data.code + "." + p.st);
}
async function ssoRedeem(p) {
  let ok = false;
  try { ok = sessionStorage.getItem("sso-st") === p.st; sessionStorage.removeItem("sso-st"); } catch (e) {}
  if (!ok) return ssoFail();
  const { data, error } = await Acct.sb.functions.invoke("sso", { body: { action: "redeem", code: p.code } });
  if (error || !data || !data.token_hash) return ssoFail();
  const r = await Acct.sb.auth.verifyOtp({ token_hash: data.token_hash, type: "magiclink" });
  if (r.error) ssoFail();
}
/* After the first session check: finish what the address asked for */
let ssoRan = false;
function ssoRun(signedIn) {
  if (ssoRan || !SSO_IN) return;
  ssoRan = true;
  if (SSO_IN.code) return ssoRedeem(SSO_IN);
  if (signedIn) return ssoIssue(SSO_IN);
  try { sessionStorage.setItem("sso-go", JSON.stringify({ go: SSO_IN.go, st: SSO_IN.st, t: Date.now() })); } catch (e) {}
  ssoLogin("Log in to continue to " + SSO_SITES[SSO_IN.go].name + ".");
}
/* Someone just signed in here: if a sister site was waiting on it, send them back */
function ssoOnSignIn() {
  const p = ssoPending();
  if (p) ssoIssue(p);
}
function ssoLine() {
  return `<p class="acctalt acctsso">Signed in on a sister site? ` + Object.keys(SSO_SITES).filter((k) => k !== SSO_ME)
    .map((k) => `<button type="button" data-sso="${k}">Continue with ${SSO_SITES[k].short}</button>`).join(" · ") + `</p>`;
}
document.addEventListener("click", (e) => {
  const b = e.target.closest && e.target.closest("[data-sso]");
  if (b) { e.preventDefault(); ssoStart(b.dataset.sso); }
});
function ssoLogin(note) { openAcct("login", note); }
function ssoFail() { openAcct("msg", ["That didn’t work", "Try Continue again, or log in with your email and password."]); }

let acctSisLogosN = 0;
function acctSisLogos() {
  return `<p class="acctsislogos">` + ACCT_SIS_LOGOS.map((s) => {
    const g = "sislg" + (++acctSisLogosN);
    return `<a href="${s.url}" target="_blank" rel="noopener" title="${s.name}" aria-label="${s.name} (opens in a new tab)"><svg width="22" height="22" viewBox="0 0 64 64" aria-hidden="true">${s.svg(g)}</svg></a>`;
  }).join("") + `</p>`;
}
const Acct = { sb: null, user: null, on: false, known: false, pulling: false, prefs: {}, profile: null, app: null, coach: null, mfa: null };
const acctEsc = (t) => String(t == null ? "" : t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const acctHome = () => location.origin + location.pathname;
const isAdmin = () => !!(Acct.profile && Acct.profile.role === "admin");

/* ---------- sync ---------- */
let acctPushTimer = null;
function acctPush() {
  if (!Acct.user || Acct.pulling || Acct.guest) return;
  clearTimeout(acctPushTimer);
  acctPushTimer = setTimeout(async () => {
    const row = { user_id: Acct.user.id, med: Acct.prefs.med || null, updated_at: new Date().toISOString() };
    const { error } = await Acct.sb.from("user_prefs").upsert(row);
    if (error) console.warn("Couldn't save to your account:", error.message);
  }, 400);
}
/* The sister sites this account also uses, as words ("Project Gamma"), or "" if none. */
function acctOther() {
  const N = { infrared: "Project Infrared", gamma: "Project Gamma" };
  return (Acct.sites || []).filter((x) => x !== ACCT_SITE && N[x]).map((x) => N[x]).join(" and ");
}
/* Which sites this account has joined (shared functions live in the public schema). */
async function acctSites() {
  const { data, error } = await Acct.sb.schema("public").rpc("my_sites");
  if (error) return null;
  return Array.isArray(data) ? data : [];
}
/* Signed in: load the account, unless it was made on a sister site and hasn't been used here yet.
   Then nothing is loaded or saved until the person accepts this site's terms (or logs out). */
async function acctEnter() {
  const uid = Acct.user && Acct.user.id;
  const sites = await acctSites();
  if (!Acct.user || Acct.user.id !== uid) return;
  Acct.sites = sites || [ACCT_SITE];
  if (sites && !sites.includes(ACCT_SITE)) {
    Acct.guest = true;
    const ask = () => {
      const meta = Acct.user.user_metadata || {};
      const from = { infrared: "Project Infrared", gamma: "Project Gamma" }[meta.site] || (sites.includes("gamma") && !sites.includes("infrared") ? "Project Gamma" : "Project Infrared");
      openAcct("join", from);
      const d = acctDialog();
      const no = d.querySelector("[data-joinno]");
      if (no) no.onclick = () => d.close();
      d.addEventListener("close", () => Acct.guest && acctLogout(), { once: true });
    };
    // A password reset opens its own dialog first; ask once it's done.
    const d = document.getElementById("acctdlg");
    if (d && d.open && d.querySelector('form[data-f="password"]')) d.addEventListener("close", () => setTimeout(ask, 0), { once: true });
    else ask();
    return;
  }
  Acct.guest = false;
  acctPull();
}
/* ---------- nickname: one per account, kept in the shared sign-in (user_metadata.nickname), so a change on
   Project UltraViolet, Project Infrared or Project Gamma shows on all three. profiles.full_name follows it. ---------- */
const nickClean = (v) => String(v || "").replace(/\s+/g, " ").trim().slice(0, 30);
async function nickShared() {
  try {
    const { data } = await Acct.sb.auth.getUser();
    if (data && data.user) return nickClean((data.user.user_metadata || {}).nickname);
  } catch (e) {}
  return nickClean(Acct.user && (Acct.user.user_metadata || {}).nickname);
}
function nickPublish(v) {
  return Acct.sb.auth.updateUser({ data: { nickname: nickClean(v) || null } }).then(() => {}, () => {});
}
async function acctPull() {
  if (Acct.guest) return;
  Acct.pulling = true;
  try {
    const [p, u, a] = await Promise.all([
      Acct.sb.from("profiles").select("full_name,role,created_at").eq("id", Acct.user.id).maybeSingle(),
      Acct.sb.from("user_prefs").select("*").eq("user_id", Acct.user.id).maybeSingle(),
      Acct.sb.from("coach_applications").select("*").eq("user_id", Acct.user.id).order("created_at", { ascending: false }).limit(1),
    ]);
    Acct.profile = p.data || { role: "student" };
    // The nickname set on any sister site wins; a name set here before nicknames were shared becomes the shared one
    const shared = await nickShared();
    if (shared && shared !== Acct.profile.full_name) {
      Acct.profile.full_name = shared;
      if (p.data) Acct.sb.from("profiles").update({ full_name: shared }).eq("id", Acct.user.id).then(() => {}, () => {});
    } else if (!shared && Acct.profile.full_name) nickPublish(Acct.profile.full_name);
    Acct.prefs = { med: (u.data && u.data.med) || null, newsletter: !!(u.data && u.data.newsletter), coaching_waitlist: !!(u.data && u.data.coaching_waitlist), nl_topics: u.data && Array.isArray(u.data.nl_topics) ? u.data.nl_topics : null };
    Acct.app = (a.data && a.data[0]) || null;
    Acct.mfa = await mfaState();
    Acct.coach = null;
    if (Acct.profile.role === "coach") {
      const c = await Acct.sb.from("coaches").select("*").eq("user_id", Acct.user.id).maybeSingle();
      Acct.coach = c.data || null;
    }
  } catch (e) {
    console.warn("Couldn't load your account:", e.message || e);
  }
  Acct.pulling = false;
  refreshAll();
  // Signed in with a password but has an authenticator app: ask for the code before anything else
  const d = document.getElementById("acctdlg");
  if (mfaNeeded(Acct.mfa) && !(d && d.open)) openAcct("mfacode");
}
function refreshAll() {
  const y = window.scrollY;
  acctBar();
  render();
  mark();
  window.scrollTo(0, y);
}

/* ---------- sidebar account row ---------- */
function acctBar() {
  if (typeof topAcct === "function") topAcct(); // the top bar's account button
  let el = document.querySelector(".acctbar");
  if (!el) {
    document.querySelector(".brand-sub").insertAdjacentHTML("afterend", '<div class="acctbar"></div>');
    el = document.querySelector(".acctbar");
  }
  if (!Acct.on) return el.remove();
  const name = (Acct.profile && Acct.profile.full_name) || (Acct.user && Acct.user.email) || "";
  const pb = document.querySelector(".profbtn");
  if (pb) {
    pb.classList.toggle("in", !!Acct.user);
    pb.innerHTML = Acct.user ? `<span class="profini">${acctEsc(name[0] ? name[0].toUpperCase() : "?")}</span>` : `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="3.6"/><path d="M5 19.5c1.2-3.4 3.9-5.2 7-5.2s5.8 1.8 7 5.2"/></svg>`;
    pb.setAttribute("aria-label", Acct.user ? "My profile" : "Log in or create an account");
    pb.onclick = () => (Acct.user ? go("account") : openAcct("login"));
  }
  el.classList.toggle("in", !!Acct.user);
  el.innerHTML = Acct.user
    ? `<div class="acctglow" aria-hidden="true"></div><div class="acctwho"><span class="acctdot" aria-hidden="true">${acctEsc(name[0].toUpperCase())}</span><span class="acctid"><span class="acctmail" title="${acctEsc(Acct.user.email)}">${acctEsc((Acct.profile && Acct.profile.full_name) || Acct.user.email.split("@")[0])}</span><span class="acctsub">${((n) => n + " school" + (n === 1 ? "" : "s") + " saved")(typeof mySchools === "function" ? mySchools().length : 0)}</span></span></div><button type="button" class="acctprofile" data-a="account"${hashParts()[0] === "account" ? ' aria-current="page"' : ""}>${pIco("users")}<span>My profile</span><svg class="acctarrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="acctlinks"><button type="button" data-a="feedback">Send feedback</button><button type="button" class="acctout" data-a="logout">Log out</button></div>`
    : `<div class="acctlinks out"><button type="button" class="acctprimary" data-a="signup">Create account</button><button type="button" data-a="login">Log in</button></div><p class="acctwhy">Free: save schools and track every deadline in one place.</p>`;
  el.querySelectorAll("button[data-a]").forEach(
    (b) =>
      (b.onclick = () => {
        const a = b.dataset.a;
        if (a === "logout") acctLogout();
        else if (a === "account") go(a);
        else openAcct(a);
      }),
  );
}

/* ---------- dialog ---------- */
function acctDialog() {
  let d = document.getElementById("acctdlg");
  if (!d) {
    document.body.insertAdjacentHTML("beforeend", '<dialog id="acctdlg" aria-labelledby="accttitle"><button type="button" class="acctx" aria-label="Close">✕</button><div class="acctbody"></div></dialog>');
    d = document.getElementById("acctdlg");
    d.querySelector(".acctx").onclick = () => d.close();
    d.addEventListener("click", (e) => e.target === d && d.close());
    window.addEventListener("hashchange", () => d.open && d.close());
    d.addEventListener("close", () => {
      if (!d.dataset.mfaPending) return;
      delete d.dataset.mfaPending;
      if (mfaNeeded(Acct.mfa)) acctLogout();
    });
  }
  return d;
}
const mfaCodeField = `<label class="acctf"><span>6-digit code from the app</span><input id="a_code" type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9 ]{6,7}" maxlength="7" required></label>`;
const mfaQrSrc = (q) => (/^data:/.test(q) ? q : "data:image/svg+xml;utf-8," + encodeURIComponent(q));
const pwField = (id, label, auto) =>
  `<label class="acctf"><span>${label}</span><span class="pwwrap"><input id="${id}" type="password" autocomplete="${auto}" required minlength="8"><button type="button" class="pwshow" data-for="${id}">Show</button></span></label>`;
const VIEWS = {
  login: (why) => `<button type="button" class="acctnew" data-go="signup"><span><b>New here?</b> Create a free account</span><span aria-hidden="true">→</span></button><h2 id="accttitle">Log in</h2>${why ? `<p class="acctnote">${acctEsc(why)}</p>` : ""}
    <form data-f="login"><label class="acctf"><span>Email</span><input id="a_email" type="email" autocomplete="email" required></label>${pwField("a_pw", "Password", "current-password")}
    <p class="accterr" role="alert"></p><button class="btn acctgo" type="submit">Log in</button></form>
    <p class="acctsis">Have an account on ${ACCT_SISTER_TXT}? It works here too.</p>
    <p class="acctalt"><button type="button" data-go="forgot">Forgot your password?</button> · <button type="button" data-go="signup">Create an account</button></p>${ssoLine()}${acctSisLogos()}`,
  signup: (why) => `<h2 id="accttitle">Create your free account</h2><p class="acctnote">${why ? acctEsc(why) + " " : ""}Just an email and a password. Everything you save follows you to any device.</p>
    <form data-f="signup"><label class="acctf"><span>Email</span><input id="a_email" type="email" autocomplete="email" required></label>${pwField("a_pw", "Password (8+ characters)", "new-password")}
    <label class="acctcheck"><input id="a_terms" type="checkbox" required><span>I’m 16 or older and agree to the <a href="#terms" target="_blank" rel="noopener">Terms of Use</a> and <a href="#privacy" target="_blank" rel="noopener">Privacy Policy</a>.</span></label>
    <label class="acctcheck"><input id="a_mail" type="checkbox"><span>Send me the Sunday newsletter: what premeds are talking about, resources and news for my schools. Optional; turn it off any time.</span></label>
    <p class="accterr" role="alert"></p><button class="btn acctgo" type="submit">Create account</button></form>
    <p class="acctalt">Already have an account here, or on ${ACCT_SISTER_TXT}? <button type="button" data-go="login">Log in</button></p>${ssoLine()}${acctSisLogos()}`,
  // First time an account made on a sister site is used here: accept this site's terms before anything is saved.
  join: (from) => `<h2 id="accttitle">Welcome to Project UltraViolet</h2><p class="acctnote">You’re signed in with ${from ? `the account you made on <b>${acctEsc(from)}</b>` : "your account"}. Same email and password; your saved schools, checklist and settings here are kept separately.</p>
    <form data-f="join"><label class="acctcheck"><input id="a_terms" type="checkbox" required><span>I’m 16 or older and agree to Project UltraViolet’s <a href="#terms" target="_blank" rel="noopener">Terms of Use</a> and <a href="#privacy" target="_blank" rel="noopener">Privacy Policy</a>.</span></label>
    <label class="acctcheck"><input id="a_mail" type="checkbox"><span>Send me the Sunday newsletter: what premeds are talking about, resources and news for my schools. Optional; turn it off any time.</span></label>
    <p class="accterr" role="alert"></p><button class="btn acctgo" type="submit">Continue</button></form>
    <p class="acctalt"><button type="button" data-joinno>Not now, log me out</button></p>`,
  // Sign-up with an email that already has an account (here or on a sister site): say nothing either way.
  existing: (email) => `<h2 id="accttitle">Check your email</h2><p class="acctnote">If <b>${acctEsc(email)}</b> is new, we’ve sent an email to confirm it. If you already have an account here or on ${ACCT_SISTER_TXT}, log in with that email and password instead.</p>
    <button type="button" class="btn acctgo" data-go="login">Log in</button>
    <p class="acctalt"><button type="button" data-go="forgot">Forgot your password?</button></p>`,
  forgot: () => `<h2 id="accttitle">Reset your password</h2><p class="acctnote">We’ll email you a link. Open it on this device and browser.</p>
    <form data-f="forgot"><label class="acctf"><span>Email</span><input id="a_email" type="email" autocomplete="email" required></label>
    <p class="accterr" role="alert"></p><button class="btn acctgo" type="submit">Send reset link</button></form>
    <p class="acctalt"><button type="button" data-go="login">Back to log in</button></p>`,
  password: (why) => `<h2 id="accttitle">${why === "reset" ? "Choose a new password" : "Change your password"}</h2>
    <form data-f="password">${pwField("a_pw", "New password (8+ characters)", "new-password")}${pwField("a_pw2", "Confirm new password", "new-password")}
    <p class="accterr" role="alert"></p><button class="btn acctgo" type="submit">Save password</button></form>`,
  feedback: () => `<h2 id="accttitle">Send feedback</h2><p class="acctnote">Spotted something wrong, or have an idea? It goes straight to the team.</p>
    <form data-f="feedback"><label class="acctf"><span>What kind?</span><select id="a_kind"><option value="error">Something on the site is wrong</option><option value="data">I have data or a source to suggest</option><option value="idea">Feature idea</option><option value="other">Something else</option></select></label>
    <label class="acctf"><span>Message</span><textarea id="a_msg" rows="6" minlength="5" maxlength="4000" required></textarea></label>
    <p class="accterr" role="alert"></p><button class="btn acctgo" type="submit">Send</button></form>`,
  verify: (email) => `<h2 id="accttitle">Check your email</h2><p class="acctnote">We sent an email to <b>${acctEsc(email)}</b>. Tap <b>Confirm my email</b> in it, or type the code here. Check spam if it isn’t there.</p>
    <form data-f="verify" data-email="${acctEsc(email)}"><label class="acctf"><span>Code from the email</span><input id="a_code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="12" required></label>
    <p class="accterr" role="alert"></p><button class="btn acctgo" type="submit">Confirm</button></form>`,
  confirmlink: () => `<h2 id="accttitle">Confirm your email</h2><p class="acctnote">One more tap and your account is ready.</p>
    <form data-f="confirmlink"><p class="accterr" role="alert"></p><button class="btn acctgo" type="submit">Confirm my email</button></form>`,
  // After the password, when the account has an authenticator app
  mfacode: () => {
    const F = (Acct.mfa && Acct.mfa.factors) || [];
    return `<h2 id="accttitle">Enter your code</h2><p class="acctnote">Open your authenticator app and type the 6-digit code for Project UltraViolet. Codes change every 30 seconds.</p>
    <form data-f="mfacode">${F.length > 1 ? `<label class="acctf"><span>Which app</span><select id="a_factor">${F.map((f, i) => `<option value="${acctEsc(f.id)}">${mfaLabel(f, i)}</option>`).join("")}</select></label>` : ""}${mfaCodeField}
    <p class="accterr" role="alert"></p><button class="btn acctgo" type="submit">Continue</button></form>
    <p class="acctalt"><button type="button" data-mfaout>Cancel and log out</button></p>`;
  },
  // Profile → Settings → Two-step sign-in: off, on, or setting up
  mfa: (st) => {
    if (st && st.qr)
      return `<h2 id="accttitle">Set up two-step sign-in</h2>
    <ol class="mfasteps"><li>Open an authenticator app on your phone, like Google Authenticator, Microsoft Authenticator or 1Password.</li><li>Add an account and scan this code.</li></ol>
    <img class="mfaqr" src="${acctEsc(mfaQrSrc(st.qr))}" alt="QR code for your authenticator app" width="184" height="184">
    <details class="mfamanual"><summary>Can’t scan it? Type this key instead</summary><code class="mfakey">${acctEsc(st.secret.replace(/(.{4})/g, "$1 ").trim())}</code></details>
    <form data-f="mfaverify" data-factor="${acctEsc(st.id)}"><p class="acctnote">Then type the 6-digit code the app shows.</p>${mfaCodeField}
    <p class="accterr" role="alert"></p><button class="btn acctgo" type="submit">Turn on</button></form>`;
    const S = Acct.mfa, F = (S && S.factors) || [];
    if (!S) return `<h2 id="accttitle">Two-step sign-in</h2><p class="acctnote">Couldn’t check your two-step sign-in just now. Reload the page and try again.</p><button type="button" class="btn acctgo" data-close>OK</button>`;
    if (F.length && isAdmin())
      return `<h2 id="accttitle">Two-step sign-in is on</h2><p class="acctnote">Each time you log in with your password, you’ll also type a code from your authenticator app. The admin panel needs it, so it stays on for admin accounts.</p>
    <ul class="mfaapps">${F.map((f, i) => `<li><span><b>${mfaLabel(f, i)}</b><small>${f.last_challenged_at ? "Last used " + new Date(f.last_challenged_at).toLocaleDateString("en-CA", { month: "short", day: "numeric" }) : "Set up"}</small></span>${F.length > 1 ? `<button type="button" class="linkbtn danger" data-mfadel="${acctEsc(f.id)}">Remove</button>` : ""}</li>`).join("")}</ul>
    <form data-f="mfastart"><p class="acctnote">${F.length > 1 ? "Keep at least one app." : "Add a second app on another device as a backup, so a lost phone doesn’t lock you out."}</p><p class="accterr" role="alert"></p><button class="btn acctgo" type="submit">Add a backup app</button></form>`;
    if (F.length)
      return `<h2 id="accttitle">Two-step sign-in is on</h2><p class="acctnote">Each time you log in with your password, you’ll also type a code from your authenticator app.</p>
    <form data-f="mfaoff"><p class="acctnote">Turning it off means your password alone gets into this account.</p><p class="accterr" role="alert"></p><button class="btn acctgo dangerbtn" type="submit">Turn off two-step sign-in</button></form>`;
    return `<h2 id="accttitle">Two-step sign-in</h2><p class="acctnote">Add a code from an authenticator app to your password, so a leaked password alone can’t get into your account.</p>
    <form data-f="mfastart"><p class="accterr" role="alert"></p><button class="btn acctgo" type="submit">Set it up</button></form>`;
  },
  email: () => `<h2 id="accttitle">Change your email</h2><p class="acctnote">Currently <b>${acctEsc(Acct.user.email)}</b>. We’ll send a confirmation link; the change takes effect once you confirm it.</p>
    <form data-f="email"><label class="acctf"><span>New email</span><input id="a_email" type="email" autocomplete="email" required></label>
    <p class="accterr" role="alert"></p><button class="btn acctgo" type="submit">Send confirmation</button></form>`,
  delete: () => `<h2 id="accttitle">Delete your account?</h2><p class="acctnote">${acctOther() ? `This permanently removes your Project UltraViolet profile, saved schools, checklist, settings and any coach application. Your login keeps working on ${acctEsc(acctOther())}.` : "This permanently removes your account, profile, saved schools, checklist, settings and any coach application."} Feedback you sent is kept without your email so fixes can still be made. This can’t be undone.</p>
    <form data-f="delete"><label class="acctf"><span>Type DELETE to confirm</span><input id="a_confirm" type="text" autocomplete="off" required></label>
    <p class="accterr" role="alert"></p><button class="btn acctgo dangerbtn" type="submit">Delete my account</button></form>`,
  msg: (t) => `<h2 id="accttitle">${t[0]}</h2><p class="acctnote">${t[1]}</p><button type="button" class="btn acctgo" data-close>OK</button>`,
  unsub: () => `<h2 id="accttitle">Unsubscribe?</h2><p class="acctnote">This stops The Sunday newsletter. Account emails like password resets still come.</p><button type="button" class="btn acctgo" data-unsub>Confirm unsubscribe</button><button type="button" class="tbtn" data-close>Cancel</button>`,
};
/* Unsubscribe links in The Sunday open the site with ?unsub=<token>; the member confirms here. */
function acctUnsub(u) {
  openAcct("unsub");
  const b = acctDialog().querySelector("[data-unsub]");
  if (!b) return;
  b.onclick = async () => {
    b.disabled = true;
    let ok = false;
    try {
      const r = await fetch(`${ACCT_CFG.url}/functions/v1/uv-newsletter?u=${encodeURIComponent(u)}`, { method: "POST", headers: { "Content-Type": "text/plain" }, body: "confirm=1" });
      ok = r.ok;
    } catch (e) {}
    openAcct("msg", ok ? ["You’re unsubscribed", "You won’t get The Sunday any more. You can turn it back on in your email settings any time."] : ["That link didn’t work", "It didn’t match an account. You can change your emails in your settings."]);
  };
}
/* Left panel of the sign-up dialog: what a free account unlocks */
function acctPerks() {
  const P = [
    ["cal", "One deadline list for your schools", "Every opening, deadline, interview and offer day, with a countdown."],
    ["check", "Checklist and tracker", "References, transcripts, tests and essays for each school, ticked off as you go."],
    ["chat", "My News and The Sunday", "News for your schools, and a weekly email on what premeds are talking about."],
    ["users", "Coaching when you want it", "Book students who got into the school you want, from your profile."],
  ];
  return `<div class="acctperks" role="complementary" aria-label="What you get with an account">
    <p class="perkkick">Free account</p>
    <h3 class="perkhead">Your whole application in one place</h3>
    <div class="perkart" aria-hidden="true">
      <div class="perkcard pc1"><span class="perkdate"><b>14</b><small>days</small></span><span class="pbars"><i></i><i></i></span></div>
      <div class="perkcard pc2"><span class="perkdate"><b>3/5</b><small>done</small></span><span class="pbars"><i></i><i></i></span></div>
      <div class="perkchip c1">✓ OMSAS due</div><div class="perkchip c2">My schools</div>
    </div>
    <ul class="perklist">${P.map(([i, t, d]) => `<li><span class="perkico">${pIco(i)}</span><span><b>${t}</b><small>${d}</small></span></li>`).join("")}</ul>
  </div>`;
}
function openAcct(view, arg) {
  if (!Acct.on) return alertOff();
  if (view === "mfa" && !(arg && arg.qr) && mfaNeeded(Acct.mfa)) view = "mfacode";
  if ((view === "feedback" || view === "password") && !Acct.user && arg !== "reset") return openAcct("login", view === "feedback" ? "Log in to send feedback." : "");
  const d = acctDialog();
  d.classList.toggle("acctwide", view === "signup");
  d.querySelector(".acctbody").innerHTML = view === "signup" ? `<div class="acctsplit">${acctPerks()}<div class="acctside">${VIEWS.signup(arg)}</div></div>` : VIEWS[view](arg);
  d.querySelectorAll("[data-go]").forEach((b) => (b.onclick = () => openAcct(b.dataset.go)));
  d.querySelectorAll("[data-close]").forEach((b) => (b.onclick = () => d.close()));
  d.querySelectorAll("[data-mfaout]").forEach((b) => (b.onclick = () => (delete d.dataset.mfaPending, d.close(), acctLogout())));
  d.querySelectorAll("[data-mfadel]").forEach((b) => (b.onclick = () => mfaRemove(b.dataset.mfadel)));
  if (view === "mfacode") d.dataset.mfaPending = "1";
  else delete d.dataset.mfaPending;
  d.querySelectorAll(".pwshow").forEach(
    (b) =>
      (b.onclick = () => {
        const i = document.getElementById(b.dataset.for);
        i.type = i.type === "password" ? "text" : "password";
        b.textContent = i.type === "password" ? "Show" : "Hide";
      }),
  );
  const f = d.querySelector("form");
  if (f) f.onsubmit = (e) => (e.preventDefault(), submitAcct(f.dataset.f, f));
  if (!d.open) d.showModal();
  const first = d.querySelector("input:not([type=checkbox]),textarea,button.acctgo");
  if (first && !matchMedia("(pointer: coarse)").matches) first.focus({ preventScroll: true });
}
function alertOff() {
  const d = acctDialog();
  d.querySelector(".acctbody").innerHTML = VIEWS.msg(["Accounts aren’t available here", "Accounts work on projectuv.com."]);
  d.querySelector("[data-close]").onclick = () => d.close();
  d.showModal();
}
const ERRS = [
  [/invalid login credentials/i, "That email and password don’t match. Check both, or reset your password."],
  [/email not confirmed/i, "Confirm your email first: open the link we sent you. Check spam if it isn’t there."],
  [/invalid totp|mfa_verification_failed|totp code/i, "That code didn’t match. Use the newest code in the app, and check that your phone’s clock is set automatically."],
  [/mfa_challenge_expired|challenge.*expired/i, "That took too long. Enter the newest code from the app."],
  [/otp_expired|token has expired|expired or is invalid|invalid.*(otp|token)|link is invalid/i, "That code or link has expired or was already used. Ask for a new email and use the newest one."],
  [/rate limit|too many|security purposes/i, "Too many tries. Wait a minute and try again."],
  [/password should be|weak/i, "Choose a stronger password: at least 8 characters, ideally a short phrase."],
  [/already registered|already exists/i, "There’s already an account with that email. Log in instead."],
  [/fetch|network/i, "Couldn’t reach the server. Check your connection and try again."],
];
const errText = (e) => (ERRS.find(([re]) => re.test((e && e.message) || "")) || [, (e && e.message) || "Something went wrong. Try again."])[1];
async function submitAcct(kind, f) {
  const err = f.querySelector(".accterr"), btn = f.querySelector(".acctgo"), v = (id) => (f.querySelector("#" + id) || {}).value || "";
  err.textContent = "";
  btn.disabled = true;
  const label = btn.textContent;
  btn.textContent = "Working…";
  try {
    if (kind === "login") {
      const { error } = await Acct.sb.auth.signInWithPassword({ email: v("a_email").trim(), password: v("a_pw") });
      if (error) throw error;
      track("login");
      acctDialog().close();
    } else if (kind === "signup") {
      if (!document.getElementById("a_terms").checked) throw new Error("Please agree to the Terms of Use and Privacy Policy.");
      const email = v("a_email").trim();
      const { data, error } = await Acct.sb.auth.signUp({
        email,
        password: v("a_pw"),
        options: { emailRedirectTo: acctHome() + "?confirmed=1", data: { site: ACCT_SITE, email_ok: document.getElementById("a_mail").checked, terms_accepted_at: new Date().toISOString() } },
      });
      if (error) throw error;
      if (data.user && Array.isArray(data.user.identities) && !data.user.identities.length) return openAcct("existing", email);
      track("signup");
      if (data.session) acctDialog().close();
      else openAcct("verify", email);
    } else if (kind === "verify") {
      const token = v("a_code").replace(/\D/g, "");
      const { error } = await Acct.sb.auth.verifyOtp({ email: f.dataset.email, token, type: "signup" });
      if (error) throw error;
      acctDialog().close();
    } else if (kind === "confirmlink") {
      const q = new URLSearchParams(location.search);
      // Only our own confirmation links (signup, email change); a magic-link or recovery hash could sign you into someone else's account
      const type = q.get("type") === "email_change" ? "email_change" : "signup";
      const { data: vd, error } = await Acct.sb.auth.verifyOtp({ token_hash: q.get("token_hash"), type });
      try { history.replaceState(null, "", location.pathname + location.hash); } catch (e) {}
      if (error) return openAcct("msg", ["That link didn’t work", "It has expired or was already used. Try logging in: if your email is confirmed, you’re all set. If not, sign up again with the same email to get a new code."]);
      const em = vd && vd.user && vd.user.email;
      openAcct("msg", ["You’re in", `Your email is confirmed and you’re signed in${em ? ` as ${acctEsc(em)}` : ""}. If that isn’t your email, log out now. Save schools and track every deadline from your profile.`]);
    } else if (kind === "join") {
      if (!document.getElementById("a_terms").checked) throw new Error("Please agree to the Terms of Use and Privacy Policy to continue.");
      const mail = !!(document.getElementById("a_mail") || {}).checked;
      const { data, error } = await Acct.sb.schema("public").rpc("join_site", { p_site: ACCT_SITE, p_consent: { terms: true, email_ok: mail, terms_accepted_at: new Date().toISOString() } });
      if (error) throw error;
      if (data !== true && !((await acctSites()) || []).includes(ACCT_SITE)) throw new Error("That didn’t go through. Try again.");
      Acct.guest = false;
      Acct.sites = Array.from(new Set([...(Acct.sites || []), ACCT_SITE]));
      openAcct("msg", ["You’re all set", "Save schools and track every deadline from your profile."]);
      acctPull();
      return;
    } else if (kind === "forgot") {
      const { error } = await Acct.sb.auth.resetPasswordForEmail(v("a_email").trim(), { redirectTo: acctHome() + "?reset=1" });
      if (error) throw error;
      openAcct("msg", ["Check your email", "If there’s an account for that address, a reset link is on its way."]);
    } else if (kind === "password") {
      if (v("a_pw") !== v("a_pw2")) throw new Error("The two passwords don’t match.");
      const { error } = await Acct.sb.auth.updateUser({ password: v("a_pw") });
      if (error && /aal2|assurance/i.test(error.message || "")) {
        Acct.mfa = await mfaState();
        if (mfaNeeded(Acct.mfa)) return (Acct.mfaAfter = "reset"), openAcct("mfacode");
      }
      if (error) throw error;
      openAcct("msg", ["Password saved", "Use your new password next time you log in."]);
    } else if (kind === "mfacode" || kind === "mfaverify") {
      const F = (Acct.mfa && Acct.mfa.factors) || [];
      const factorId = kind === "mfaverify" ? f.dataset.factor : v("a_factor") || (F[0] && F[0].id);
      if (!factorId) throw new Error("No authenticator app is set up on this account.");
      const code = v("a_code").replace(/\D/g, "");
      if (code.length !== 6) throw new Error("Type the 6-digit code from the app.");
      const { error } = await Acct.sb.auth.mfa.challengeAndVerify({ factorId, code });
      if (error) throw error;
      delete acctDialog().dataset.mfaPending;
      Acct.mfa = await mfaState();
      if (kind === "mfaverify") openAcct("msg", ["Two-step sign-in is on", "From now on you’ll type a code from the app each time you log in. Adding a second app on another device as a backup keeps you from getting locked out."]);
      else if (Acct.mfaAfter === "reset") (Acct.mfaAfter = ""), openAcct("password", "reset");
      else acctDialog().close();
      acctPull();
      return;
    } else if (kind === "mfastart") {
      Acct.mfa = await mfaState();
      if (mfaNeeded(Acct.mfa)) return openAcct("mfacode");
      // Drop any half-finished setup first (unverified apps), so a fresh code is shown
      for (const x of ((Acct.mfa && Acct.mfa.all) || []).filter((x) => x.factor_type === "totp" && x.status !== "verified")) await Acct.sb.auth.mfa.unenroll({ factorId: x.id });
      const { data, error } = await Acct.sb.auth.mfa.enroll({ factorType: "totp", issuer: "Project UltraViolet", friendlyName: "Authenticator " + new Date().toISOString().slice(0, 19) });
      if (error) throw error;
      return openAcct("mfa", { id: data.id, qr: data.totp.qr_code, secret: data.totp.secret });
    } else if (kind === "mfaoff") {
      // Admin accounts keep it on: the admin panel and the database's admin rules need the code (sql/10)
      if (isAdmin()) throw new Error("Two-step sign-in stays on for admin accounts.");
      Acct.mfa = await mfaState();
      if (mfaNeeded(Acct.mfa)) return openAcct("mfacode");
      for (const x of (Acct.mfa && Acct.mfa.factors) || []) {
        const { error } = await Acct.sb.auth.mfa.unenroll({ factorId: x.id });
        if (error) throw error;
      }
      Acct.mfa = await mfaState();
      openAcct("msg", ["Two-step sign-in is off", "You’ll log in with your password only. You can turn it back on any time in Settings."]);
      acctPull();
      return;
    } else if (kind === "email") {
      const email = v("a_email").trim();
      if (email.toLowerCase() === (Acct.user.email || "").toLowerCase()) throw new Error("That’s already your email.");
      const { error } = await Acct.sb.auth.updateUser({ email }, { emailRedirectTo: acctHome() + "?confirmed=1" });
      if (error) throw error;
      openAcct("msg", ["Check your email", `We sent a confirmation link to <b>${acctEsc(email)}</b>. If a link also comes to your current address, confirm that one too. Your email changes once it’s confirmed.`]);
      return;
    } else if (kind === "delete") {
      if (v("a_confirm").trim() !== "DELETE") throw new Error("Type DELETE in capitals to confirm.");
      /* Remove this user's own uploads first: the database function can't delete Storage files. */
      const docs = await Acct.sb.storage.from("coach-docs").list(Acct.user.id);
      if (docs.data && docs.data.length) await Acct.sb.storage.from("coach-docs").remove(docs.data.map((x) => `${Acct.user.id}/${x.name}`));
      const other = acctOther();
      const { error } = await Acct.sb.rpc("delete_my_account");
      if (error) throw error;
      await Acct.sb.auth.signOut({ scope: "local" });
      go("home");
      setTimeout(() => openAcct("msg", other ? ["Your Project UltraViolet data is deleted", `Everything you saved here has been removed. Your login still works on ${acctEsc(other)}.`] : ["Your account is deleted", "Everything saved to it has been removed. Thanks for using Project UltraViolet."]), 120);
      return;
    } else if (kind === "feedback") {
      const { error } = await Acct.sb.from("feedback").insert({ email: Acct.user.email, page: "#" + hashParts().filter(Boolean).join("/"), kind: v("a_kind"), message: v("a_msg").trim() });
      if (error) throw error;
      openAcct("msg", ["Thanks!", "Your feedback was sent."]);
    }
    if (kind === "verify") openAcct("msg", ["You’re in", "Your email is confirmed and you’re signed in."]);
  } catch (e) {
    err.textContent = errText(e);
    btn.disabled = false;
    btn.textContent = label;
  }
}
async function acctLogout(scope) {
  await Acct.sb.auth.signOut(scope ? { scope } : undefined);
  if (["account", "admin"].includes(hashParts()[0])) go("home");
}

/* ---------- Two-step sign-in (authenticator app, Supabase Auth TOTP) ----------
   Profile → Settings → Account and security → Two-step sign-in sets it up. Anyone with a
   verified app is asked for a code after their password; closing that step logs out again.
   Admin accounts can add or remove backup apps but can't turn it off. The database can require it for admin
   work by checking the session's aal claim (sql/10). */
async function mfaState() {
  try {
    const [a, l] = await Promise.all([Acct.sb.auth.mfa.getAuthenticatorAssuranceLevel(), Acct.sb.auth.mfa.listFactors()]);
    if (a.error || l.error) return null;
    return { cur: a.data.currentLevel, next: a.data.nextLevel, factors: ((l.data && l.data.totp) || []).filter((x) => x.status === "verified"), all: (l.data && l.data.all) || [] };
  } catch (e) {
    return null;
  }
}
const mfaNeeded = (s) => !!(s && s.next === "aal2" && s.cur !== "aal2");
const mfaLabel = (f, i) => `Authenticator app ${i + 1}${f.created_at ? ", added " + new Date(f.created_at).toLocaleDateString("en-CA", { month: "short", day: "numeric", year: "numeric" }) : ""}`;
async function mfaRemove(id) {
  if (mfaNeeded(Acct.mfa)) return openAcct("mfacode");
  if (((Acct.mfa && Acct.mfa.factors) || []).length < 2) return;
  if (!confirm("Remove this authenticator app? Your other app will still work.")) return;
  const { error } = await Acct.sb.auth.mfa.unenroll({ factorId: id });
  if (error) return alert("Couldn’t remove it: " + error.message);
  Acct.mfa = await mfaState();
  openAcct("mfa");
  if (hashParts()[0] === "account") renderAccount();
}

/* ---------- Profile (#account) ---------- */
const ACC_TABS = () =>
  [["overview", "Overview"], ["chances", "My chances"], ["med-school", "Med schools"], ["news", "My News"], ["notifications", "Notifications"], ["settings", "Settings"]]
    .concat(Acct.profile && Acct.profile.role === "coach" ? [["coach", "Coach profile"]] : [])
    .concat(isAdmin() && typeof adminTab === "function" ? [["admin", "Admin"]] : []);
const HUB_OUT = [["check", "Save schools and track every deadline"], ["cal", "Deadlines and replies in one place"], ["chat", "News for the schools on your list"], ["users", "Your chances and checklist"]];
PAGES.account = (slug) => {
  const main = $("#main");
  if (!Acct.on || !Acct.known) return (main.innerHTML = `<h1>Your profile</h1><p class="note">Loading…</p>`);
  if (!Acct.user) {
    main.innerHTML = `<p class="crumb"><a href="#home">Home</a> / Profile</p>
    <section class="hubout"><div><p class="qzkicker">Profile</p><h1>Your profile</h1>
    <p class="hubouttext">Log in to save schools, track every deadline and keep your checklist in one place. A free account keeps them on every device.</p>
    <div class="hubrow"><button type="button" class="btn" data-hub="login">Log in or create an account</button></div></div>
    <ul class="huboutlist">${HUB_OUT.map(([i, t]) => `<li>${pIco(i)}<span>${t}</span></li>`).join("")}</ul></section>`;
    main.querySelectorAll("[data-hub]").forEach((b) => (b.onclick = () => openAcct(b.dataset.hub, "Log in to open your UltraViolet Dashboard.")));
    // Links from emails land here: open the log-in popup straight away
    const dlg = document.getElementById("acctdlg");
    if (!(dlg && dlg.open)) openAcct("login", "Log in to open your UltraViolet Dashboard.");
    return;
  }
  if (!Acct.profile) return (main.innerHTML = `<h1>Your profile</h1><p class="note">Loading…</p>`);
  const tabs = ACC_TABS(), want = String(slug || "").split("/")[0], tab = tabs.some((t) => t[0] === want) ? want : "overview";
  const P = Acct.profile, role = P.role || "student";
  const roleTag = { coach: "Coach", admin: "Admin" }[role];
  const name = P.full_name || Acct.user.email.split("@")[0];
  const nAlerts = accAlerts().filter((a) => a.hot).length;
  const cs = coachStatusBtn();
  main.innerHTML = `<div class="hubtop"><p class="crumb"><a href="#home">Home</a> / Profile</p><button type="button" class="hublogout2" data-hub-logout>Log out</button></div>
  <div class="hubcard hubhead"><svg class="hubdeco" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="88"/><circle cx="100" cy="100" r="62"/><circle cx="100" cy="100" r="36"/></svg><button type="button" class="hublogout" data-hub-logout>Log out</button>
    <div class="hubavatar" aria-hidden="true">${acctEsc((name[0] || "?").toUpperCase())}</div>
    <div class="hubwho"><div class="hubname"><span>${acctEsc(name)}</span><button type="button" class="hubedit" data-name-edit aria-expanded="false">${P.full_name ? "Edit name" : "Set your name"}</button></div>
      <div class="hubkick">UltraViolet Dashboard${roleTag ? " · " + roleTag : ""}</div>${cs ? `<p class="hubcoachst">${cs}</p>` : ""}
      <form class="hubuser" id="uvname" hidden><label for="uvnamein" class="sr">Name</label><input id="uvnamein" type="text" maxlength="30" placeholder="What should we call you?" value="${acctEsc(P.full_name || "")}" autocomplete="name"><button class="btn" type="submit">Save</button><button class="tbtn" type="button" data-name-cancel>Cancel</button><span class="hubmsg" role="status"></span></form></div>
  </div>
  <div class="pathanchor"></div><div class="pathwrap"><div class="path hubtabs" role="tablist">${tabs.map(([k, t]) => `<button role="tab" aria-selected="${k === tab}" data-acctab="${k}">${t}${k === "notifications" && nAlerts ? ` <span class="uvbadge">${nAlerts}</span>` : ""}</button>`).join("")}</div></div>
  <div class="panel hubpanel acctpanel" role="tabpanel">${tab === "admin" ? `<div class="hubgrid">${adminTab()}</div>` : ACC_PANELS[tab]()}</div>`;
  main.querySelectorAll("[data-acctab]").forEach((b) => (b.onclick = () => go("account" + (b.dataset.acctab === "overview" ? "" : "/" + b.dataset.acctab))));
  const selTab = main.querySelector('.hubtabs [aria-selected="true"]');
  if (selTab) selTab.parentNode.scrollLeft = Math.max(0, selTab.offsetLeft - 24); // keep the open tab in view on phones
  main.querySelectorAll("[data-hub-logout]").forEach((b) => (b.onclick = () => acctLogout()));
  const form = $("#uvname"), edit = main.querySelector("[data-name-edit]");
  edit.onclick = () => { form.hidden = !form.hidden; edit.setAttribute("aria-expanded", String(!form.hidden)); if (!form.hidden) $("#uvnamein").focus(); };
  main.querySelector("[data-name-cancel]").onclick = () => { form.hidden = true; edit.setAttribute("aria-expanded", "false"); };
  form.onsubmit = (e) => (e.preventDefault(), saveName($("#uvnamein").value));
  if (tab === "admin") adminMount();
  else (ACC_WIRE[tab] || (() => {}))();
  accLoadExtras(tab);
};
const renderAccount = () => PAGES.account(hashParts()[1]);
async function saveName(v) {
  const n = nickClean(v);
  const { error } = await Acct.sb.from("profiles").update({ full_name: n || null }).eq("id", Acct.user.id);
  if (error) return alert("Couldn’t save your name: " + error.message);
  Acct.profile.full_name = n || null;
  await nickPublish(n); // the same nickname on Project Infrared and Project Gamma
  acctBar();
  renderAccount();
  afterRender();
}

/* Feedback and news load once per visit to the profile, then fill their places on the current tab */
async function accLoadExtras(tab) {
  if (!Acct.extras || Date.now() - Acct.extras.t > 60000) {
    const [fb, news] = await Promise.all([
      Acct.sb.from("feedback").select("kind,message,status,reply,created_at").eq("user_id", Acct.user.id).order("created_at", { ascending: false }).limit(20),
      Acct.sb.from("news").select("id,created_at,school,title,body,url").eq("published", true).order("created_at", { ascending: false }).limit(60),
    ]);
    Acct.extras = { t: Date.now(), fb: fb.data || [], news: news.data || [] };
    if (hashParts()[0] === "account" && (hashParts()[1] || "overview").split("/")[0] === tab && tab !== "admin") {
      const y = scrollY;
      renderAccount();
      afterRender();
      scrollTo(0, y);
    }
  }
}
const mySchools = () => (Acct.prefs.med && Acct.prefs.med.mine ? Object.keys(Acct.prefs.med.mine).filter((k) => Acct.prefs.med.mine[k].st !== "no") : []);

/* Everything worth telling this person, newest and most urgent first */
function accAlerts() {
  const out = [], now = medToday();
  if (typeof medState === "function") {
    const M = medState();
    medTimeline(M)
      .filter((e) => !e.when && !medPast(e) && ["due", "test", "int", "mine", "offer"].includes(e.k))
      .forEach((e) => {
        const days = Math.round((prepDay(e.d) - now) / 864e5);
        if (days <= 30) out.push({ hot: days <= 7, icon: "cal", t: `${e.t}${e.est ? " (expected)" : ""}`, s: `${e.who} · ${prepFmt(e.d, { weekday: "short", month: "short", day: "numeric" })} · ${days === 0 ? "today" : days === 1 ? "tomorrow" : "in " + days + " days"}`, href: "#account/med-school", d: e.d });
      });
  }
  const a = Acct.app;
  if (a && a.status !== "pending") out.push({ hot: a.status === "needs_info", icon: "check", t: { approved: "Your coach application was approved", rejected: "Your coach application wasn’t approved", needs_info: "We need more information for your coach application" }[a.status], s: a.reviewer_note || "", href: a.status === "approved" ? "#account/coach" : "#become-coach" });
  ((Acct.extras && Acct.extras.fb) || []).filter((f) => f.reply).forEach((f) => out.push({ icon: "chat", t: "Reply to your feedback", s: f.reply, href: "#account/settings" }));
  const mine = mySchools();
  ((Acct.extras && Acct.extras.news) || []).filter((n) => (!n.school || mine.includes(n.school)) && Date.now() - new Date(n.created_at) < 14 * 864e5).forEach((n) => out.push({ icon: "chat", t: n.title, s: (n.school ? (medSchool(n.school) || {}).short + " · " : "") + "News", href: "#account/news" }));
  if (typeof UV_NEWS !== "undefined") UV_NEWS.filter((n) => Date.now() - new Date(n.d + "T12:00:00") < 14 * 864e5 && (!mine.length || mine.some((id) => uvNewsFor(id).includes(n)))).forEach((n) => out.push({ icon: "chat", t: n.t, s: n.src + " · News", href: "#account/news" }));
  if (!mine.length) out.push({ icon: "users", t: "Pick the schools you’re applying to", s: "Your deadlines, interviews and offers will show up here.", href: "#account/med-school" });
  return out;
}
const alertList = (items) => (items.length ? `<ul class="uvalerts">${items.map((x) => `<li class="${x.hot ? "hot" : ""}"><a href="${x.href || "#account"}"><span class="uvaico">${pIco(x.icon)}</span><span><b>${acctEsc(x.t)}</b>${x.s ? `<small>${acctEsc(x.s)}</small>` : ""}</span></a></li>`).join("")}</ul>` : `<p class="note">Nothing new. You’re all caught up.</p>`);

/* News: posts from the team, plus what changed this cycle at your schools (from the school pages) */
function accNews(limit) {
  const mine = mySchools(), all = !mine.length;
  const posts = ((Acct.extras && Acct.extras.news) || []).filter((n) => all || !n.school || mine.includes(n.school)).map((n) => ({ when: n.created_at, school: n.school, t: n.title, body: n.body, url: n.url }));
  const changes = [];
  (all ? UV_SCHOOLS().map((s) => s.id) : mine).forEach((id) => (((typeof msx === "function" && msx(id).ch) || [])).forEach(([tag, txt]) => changes.push({ school: id, tag, t: txt })));
  if (typeof UV_NEWS !== "undefined") {
    const seen = new Set();
    (all ? UV_NEWS : mine.flatMap(uvNewsFor)).forEach((n) => { if (!seen.has(n)) seen.add(n), posts.push({ when: n.d + "T12:00:00", uv: n }); });
    posts.sort((a, b) => String(b.when).localeCompare(String(a.when)));
  }
  const postHtml = posts.length ? uvNewsGrid(posts.slice(0, limit || 50).map((n) => n.uv || uvPost({ created_at: n.when, school: n.school, title: n.t, body: n.body, url: n.url })), true) : "";
  const chHtml = changes.slice(0, limit || 200).map((c) => `<li><span class="msct k-${(c.tag || "").toLowerCase()}">${acctEsc(c.tag || "")}</span><span><a href="#school-${c.school}/admissions">${acctEsc((medSchool(c.school) || { short: c.school }).short)}</a> · ${c.t}</span></li>`).join("");
  return { posts: postHtml, changes: chHtml ? `<ul class="msch uvchanges">${chHtml}</ul>` : "", all, nPosts: posts.length, nChanges: changes.length };
}

const ACC_PANELS = {
  overview() {
    const N = accNews(3), al = accAlerts();
    return `<div class="hubgrid">${typeof medCard === "function" ? medCard() : ""}${typeof chCard === "function" ? chCard() : ""}
      <section class="hubcard"><h2>${pIco("cal")}Coming up</h2><p class="hubsub">Deadlines, replies and updates for you.</p>${alertList(al.slice(0, 4))}${al.length > 4 ? `<p><a href="#account/notifications">See all ${al.length} →</a></p>` : ""}</section>
      <section class="hubcard"><h2>${pIco("chat")}My News</h2><p class="hubsub">${N.all ? "Across all schools. Save schools to see just yours." : "For the schools on your list."}</p>${N.posts || (N.changes ? `<p class="note">What changed this cycle:</p>${accNews(4).changes}` : `<p class="note">No news yet.</p>`)}<p><a href="#account/news">All of My News →</a></p></section>
      <section class="hubcard hubwide"><h2>${pIco("users")}Keep going</h2><div class="grid-cards uvquick"><a class="gc" href="#guides/timeline"><b>Your year, month by month</b><span>Every date this cycle.</span></a><a class="gc" href="#schools"><b>Compare schools</b><span>Seats, tests and deadlines side by side.</span></a><a class="gc" href="#guides/interviews"><b>Interview formats</b><span>Which school uses which.</span></a><a class="gc" href="#coaching"><b>Coaching</b><span>1-on-1 help from students who got in.</span></a></div></section></div>`;
  },
  "med-school"() {
    return `<div class="hubgrid">${medSchoolCards()}</div>`;
  },
  news() {
    const N = accNews();
    return `<div class="hubgrid"><section class="hubcard hubwide"><h2>${pIco("chat")}My News</h2><p class="hubsub">${N.all ? "Showing every school. Save your schools on the Med schools tab to narrow this down." : "Showing news for " + mySchools().map((k) => acctEsc((medSchool(k) || {}).short || k)).join(", ") + ", plus news for everyone."}</p>${N.posts || `<p class="note">Nothing posted yet. School announcements and new guides will appear here.</p>`}</section>
      <section class="hubcard hubwide"><h2>${pIco("check")}What changed this cycle</h2><p class="hubsub">Changes to requirements and process at ${N.all ? "every school" : "your schools"}, from each school’s admissions pages.</p>${N.changes || `<p class="note">No changes listed for these schools.</p>`}</section></div>`;
  },
  notifications() {
    const al = accAlerts(), N = Acct.prefs;
    return `<div class="hubgrid"><section class="hubcard hubwide"><h2>${pIco("cal")}Coming up</h2><p class="hubsub">Deadlines in the next 30 days at your schools, replies from us and news. Items due within a week are highlighted.</p>${alertList(al)}</section>
      <section class="hubcard hubwide hubset hubmail2"><h2>${pIco("chat")}Email notifications</h2><p class="hubsub">What we send to ${acctEsc(Acct.user.email)}. Every email has a one-click unsubscribe link. Account emails, like confirming your email and password resets, always come.</p>
        <div class="uvmailrows">${uvSw("newsletter", N.newsletter, "The Sunday newsletter", "Sunday mornings: what premeds are talking about, resources people shared, debates, insider tips and news for your schools")}
        ${N.newsletter && N.nl_topics ? nlPicker(N.nl_topics) : ""}
        ${uvSw("coaching_waitlist", N.coaching_waitlist, "Tell me when coaching opens", "One email the day booking goes live")}</div>
        <p class="hubmsg" role="status" id="uvprefmsg"></p></section></div>`;
  },
  settings() {
    const fb = (Acct.extras && Acct.extras.fb) || [];
    const P = Acct.profile, F = (Acct.mfa && Acct.mfa.factors) || [];
    const since = P.created_at ? new Date(P.created_at).toLocaleDateString("en-CA", { month: "long", year: "numeric" }) : "";
    const youCard = `<section class="hubcard hubwide hubset"><h2>${pIco("pen")}You</h2>
      <div class="setgrid"><div class="setcol">
        <form class="setfield" id="setname"><label for="setnamein">Name</label><span class="setin"><input id="setnamein" name="n" maxlength="30" placeholder="Your name" value="${acctEsc(P.full_name || "")}"><button class="btn" type="submit">Save</button></span></form>
        <div class="setfield"><span>Email</span><b>${acctEsc(Acct.user.email)}${Acct.user.email_confirmed_at ? ' <span class="hubtag good">Confirmed</span>' : ""}</b></div></div>
      <div class="setcol">
        <div class="setfield"><span>Member since</span><b>${since || "–"}</b></div>
        <div class="setfield"><span>Last signed in</span><b>${Acct.user.last_sign_in_at ? new Date(Acct.user.last_sign_in_at).toLocaleString("en-CA", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) : "Just now"}</b></div></div></div>
      <p class="note">Your name shows on your profile and to coaches you book. It’s optional.</p></section>`;
    const repCard = `<section class="hubcard hubwide hubreps"><h2>${pIco("chat")}Your reports</h2><p class="hubsub">Corrections and ideas you’ve sent, and what happened to them.</p>
      ${fb.length ? `<ul class="hublist">${fb.map((r) => { const st = HUB_STATUS[r.status] || HUB_STATUS.new; return `<li class="hubrep"><div class="hubslrow"><span class="hubpname">${acctEsc(HUB_KIND[r.kind] || "Report")}<small>${new Date(r.created_at).toLocaleDateString("en-CA", { year: "numeric", month: "short", day: "numeric" })}</small></span><span class="hubstatus ${st[1]}">${st[0]}</span></div><p class="hubrepmsg">${acctEsc(r.message.length > 220 ? r.message.slice(0, 220) + "…" : r.message)}</p>${r.reply ? `<p class="hubreply"><b>Reply:</b> ${acctEsc(r.reply)}</p>` : ""}</li>`; }).join("")}</ul>` : `<div class="hubempty">No reports yet. Use <b>Send feedback</b> to tell us about anything wrong or missing.</div>`}
      <button type="button" class="tbtn" data-hub="feedback">${pIco("chat")}Send feedback</button></section>`;
    const secCard = `<section class="hubcard hubsec"><h2>${pIco("lock")}Account and security</h2>
      <div class="hubactions">
        <button type="button" class="hubact" data-hub="password"><b>Change password</b><span>Pick a new password for this account.</span></button>
        <button type="button" class="hubact" data-hub="email"><b>Change email</b><span>We’ll send a link to confirm the new address.</span></button>
        <button type="button" class="hubact" data-hub="mfa"><b>Two-step sign-in${F.length ? ": on" : ""}</b><span>${F.length ? "You type a code from your authenticator app when you log in." : "Add a code from an authenticator app to your password."}</span></button>
        <button type="button" class="hubact" data-hub-do="global"><b>Log out everywhere</b><span>Signs you out on every device, including this one.</span></button>
        <button type="button" class="hubact" data-hub-do="export"><b>Download your data</b><span>Everything saved to your account, as a file.</span></button>
        <button type="button" class="hubact danger" data-hub="delete"><b>Delete account</b><span>Permanently removes your account and saved data.</span></button>
      </div></section>`;
    return `<div class="hubgrid">${youCard}${repCard}${secCard}</div>`;
  },
  coach() {
    return `<div class="hubgrid">${coachCard()}</div>`;
  },
  chances: () => chPanel(),
};
// A switch row like Project Infrared's settings
const uvSw = (key, on, label, sub) => `<label class="setrow"><span><b>${label}</b><small>${sub}</small></span><span class="prepswitch"><input type="checkbox" data-pref="${key}"${on ? " checked" : ""}><span aria-hidden="true"></span><span class="sr">${label}</span></span></label>`;
const HUB_STATUS = { new: ["Received", ""], reviewing: ["Reviewing", "rev"], fixed: ["Fixed", "fix"], wont_fix: ["Won’t change", "wont"] };
const HUB_KIND = { error: "Correction", data: "Data suggestion", idea: "Idea", other: "Other" };
// What the Sunday newsletter covers. Nothing picked means everything.
const NL_TOPICS = [["talk", "What premeds are talking about"], ["resources", "Resources people shared"], ["debate", "Debates and controversies"], ["insider", "Insider tips and admissions intel"], ["schools", "News from my schools"], ["dates", "Deadlines and dates"]];
function nlPicker(T) {
  const chip = (v, label, on) => `<button type="button" class="nfchip${on ? " on" : ""}" data-nlt="${v}" aria-pressed="${on}">${label}</button>`;
  return `<div class="nlpick"><p class="nlpickh">What it covers</p><p class="hubsub">Pick topics, or leave it on Everything.</p>
    <div class="nfrow">${chip("", "Everything", !T.length)}${NL_TOPICS.map(([k, l]) => chip(k, l, T.includes(k))).join("")}</div></div>`;
}
const ACC_WIRE = {
  "med-school": () => wireMed(),
  overview: () => {},
  chances: () => wireChances(),
  notifications: () => {
    document.querySelectorAll("#main [data-nlt]").forEach((b) => (b.onclick = async () => {
      const k = b.dataset.nlt;
      let T = (Acct.prefs.nl_topics || []).slice();
      T = !k ? [] : T.includes(k) ? T.filter((x) => x !== k) : T.concat(k);
      if (T.length === NL_TOPICS.length) T = [];
      const { error } = await Acct.sb.from("user_prefs").update({ nl_topics: T }).eq("user_id", Acct.user.id);
      const msg = $("#uvprefmsg");
      if (error) { msg.className = "hubmsg err"; msg.textContent = "Couldn’t save that. Try again."; return; }
      Acct.prefs.nl_topics = T;
      const y = scrollY; renderAccount(); window.scrollTo(0, y);
    }));
    document.querySelectorAll("#main [data-pref]").forEach(
      (c) =>
        (c.onchange = async () => {
          const msg = $("#uvprefmsg"), k = c.dataset.pref;
          const { error } = await Acct.sb.from("user_prefs").update({ [k]: c.checked }).eq("user_id", Acct.user.id);
          msg.className = "hubmsg" + (error ? " err" : "");
          msg.textContent = error ? "Couldn’t save. Try again." : "Saved.";
          if (error) c.checked = !c.checked;
          else {
            Acct.prefs[k] = c.checked;
            if (k === "coaching_waitlist" && c.checked) track("waitlist", "account");
            if (k === "newsletter") { const y = scrollY; renderAccount(); window.scrollTo(0, y); }
          }
        }),
    );
  },
  settings: () => {
    $("#setname").onsubmit = (e) => (e.preventDefault(), saveName(e.target.n.value));
    document.querySelectorAll("#main .acctpanel [data-hub]").forEach((b) => (b.onclick = () => openAcct(b.dataset.hub)));
    document.querySelectorAll("#main .acctpanel [data-hub-do]").forEach((b) => (b.onclick = () => (b.dataset.hubDo === "global" ? acctLogout("global") : acctExport())));
  },
  coach: () => wireCoachCard(),
};
/* Download your data: everything saved to the account, as a JSON file */
async function acctExport() {
  const id = Acct.user.id;
  const [u, fb, ap, co] = await Promise.all([
    Acct.sb.from("user_prefs").select("*").eq("user_id", id).maybeSingle(),
    Acct.sb.from("feedback").select("kind,page,message,status,reply,created_at").eq("user_id", id).order("created_at", { ascending: false }),
    Acct.sb.from("coach_applications").select("*").eq("user_id", id).order("created_at", { ascending: false }),
    Acct.sb.from("coaches").select("*").eq("user_id", id).maybeSingle(),
  ]);
  const data = {
    exported: new Date().toISOString(),
    email: Acct.user.email,
    account_created: Acct.user.created_at,
    profile: { full_name: Acct.profile.full_name || null, role: Acct.profile.role, created_at: Acct.profile.created_at },
    saved: u.data || null,
    feedback: fb.data || [],
    coach_applications: ap.data || [],
    coach_profile: co.data || null,
  };
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
  a.download = "project-ultraviolet-my-data.json";
  document.body.appendChild(a);
  a.click();
  setTimeout(() => (URL.revokeObjectURL(a.href), a.remove()), 500);
}
function coachStatusBtn() {
  const a = Acct.app;
  if (Acct.profile && Acct.profile.role !== "student") return "";
  if (!a) return "";
  const t = { pending: "Coach application: under review", needs_info: "Coach application: more info needed", rejected: "Coach application: not approved", approved: "Coach application: approved" }[a.status];
  return `<a class="hubtag" href="#become-coach">${t}</a>`;
}

/* ---------- Coach profile (approved coaches, on the profile page) ---------- */
function coachCard() {
  const c = Acct.coach;
  if (!c) return `<section class="hubcard hubwide"><h2>${pIco("check")}Your coach profile</h2><p class="note">Couldn’t load your coach profile. Refresh the page, or send feedback if it keeps happening.</p></section>`;
  const has = (arr, k) => (arr || []).includes(k);
  return `<section class="hubcard hubwide uvcoachcard"><h2>${pIco("check")}Your coach profile</h2>
    <p class="hubsub">${c.visible ? `<span class="hubtag good">Live</span> Students can see you on the coaching page and on your schools’ pages.` : `<span class="hubtag">Not live yet</span> Your profile goes live once booking and payouts are set up. You can get it ready now.`}</p>
    <form id="coachprof" class="uvform">
      <div class="uvrow"><label class="acctf"><span>Name shown to students</span><input name="display_name" required minlength="2" maxlength="80" value="${acctEsc(c.display_name)}"></label>
      <label class="acctf"><span>Headline</span><input name="headline" maxlength="120" value="${acctEsc(c.headline || "")}" placeholder="e.g. MS2 at Western · panel interview prep"></label></div>
      <label class="acctf"><span>Bio</span><textarea name="bio" rows="4" maxlength="1500">${acctEsc(c.bio || "")}</textarea></label>
      <fieldset class="acctf"><legend>Schools you coach for</legend><div class="uvchecks">${UV_SCHOOLS().map((s) => `<label><input type="checkbox" name="schools" value="${s.id}" ${has(c.schools, s.id) ? "checked" : ""}> ${acctEsc(s.short)}</label>`).join("")}</div></fieldset>
      <fieldset class="acctf"><legend>What you help with</legend><div class="uvchecks">${COACH_SERVICES.map(([k, t]) => `<label><input type="checkbox" name="services" value="${k}" ${has(c.services, k) ? "checked" : ""}> ${t}</label>`).join("")}</div></fieldset>
      <div class="uvacts"><button class="btn" type="submit">Save coach profile</button><span class="hubmsg" role="status"></span></div>
    </form>
    <p class="note">Coming next for coaches: prices, weekly availability, bookings and payouts.</p></section>`;
}
function wireCoachCard() {
  const f = $("#coachprof");
  if (!f) return;
  f.onsubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(f), msg = f.querySelector(".hubmsg");
    const row = { display_name: String(fd.get("display_name")).trim(), headline: String(fd.get("headline")).trim() || null, bio: String(fd.get("bio")).trim() || null, schools: fd.getAll("schools"), services: fd.getAll("services") };
    if (!row.schools.length) return (msg.className = "hubmsg err"), (msg.textContent = "Pick at least one school.");
    const { data, error } = await Acct.sb.from("coaches").update(row).eq("user_id", Acct.user.id).select().single();
    msg.className = "hubmsg" + (error ? " err" : "");
    msg.textContent = error ? "Couldn’t save: " + error.message : "Saved.";
    if (!error) Acct.coach = data;
  };
}

/* ---------- Coach application (#become-coach) ---------- */
const COACH_SERVICES = [["strategy", "General strategy"], ["interviews", "Interviews (MMI / panel)"], ["writing", "Essays and sketch"], ["review", "Full application review"]];
PAGES["become-coach"] = () => {
  const intro = `<p class="crumb"><a href="#home">Home</a> / <a href="#coaching">Coaching</a> / Become a coach</p><h1>Become a coach</h1>
  <p class="lede">Help applicants get into your school. You set your availability; we handle bookings and payments.</p>
  <ol class="uvsteps"><li><b>Apply</b> with your school, year and how you got in.</li><li><b>We review</b> every application by hand, usually within a week.</li><li><b>Set up</b> your profile, prices, availability and payouts.</li><li><b>Go live</b> on your school’s page.</li></ol>`;
  if (!Acct.on || !Acct.known) return ($("#main").innerHTML = intro + `<p class="note">Loading…</p>`);
  if (!Acct.user) {
    $("#main").innerHTML = intro + `<p><button class="btn" data-a="signup">Create an account to apply</button> <button class="btn ghost" data-a="login">Log in</button></p>`;
    document.querySelectorAll("#main [data-a]").forEach((b) => (b.onclick = () => openAcct(b.dataset.a, b.dataset.a === "signup" ? "Create a free account, then fill in the coach application." : "")));
    return;
  }
  const a = Acct.app;
  if (Acct.profile.role === "coach") return ($("#main").innerHTML = intro + `<section class="box good"><h2>You’re an approved coach</h2><p>Set up your coach profile from <a href="#account">your profile page</a>. Prices, availability and payouts come next; we’ll email you when they’re ready.</p></section>`);
  if (a && a.status === "pending") return ($("#main").innerHTML = intro + `<section class="box"><h2>Application received</h2><p>Thanks, ${acctEsc(a.full_name)}. We’re reviewing it and will email you at ${acctEsc(Acct.user.email)}.</p><p class="note">Submitted ${new Date(a.created_at).toLocaleDateString("en-CA", { month: "long", day: "numeric", year: "numeric" })}.</p></section>`);
  const banner =
    a && a.status === "needs_info"
      ? `<section class="box"><h2>We need a bit more information</h2><p>${acctEsc(a.reviewer_note || "Please update your application below.")}</p></section>`
      : a && a.status === "rejected"
        ? `<section class="box bad"><h2>Your last application wasn’t approved</h2>${a.reviewer_note ? `<p>${acctEsc(a.reviewer_note)}</p>` : ""}<p>You’re welcome to apply again.</p></section>`
        : "";
  const v = a && a.status === "needs_info" ? a : {};
  const has = (arr, k) => (arr || []).includes(k);
  $("#main").innerHTML = intro + banner + `<form id="coachform" class="hubcard uvform">
    <h2>Your application</h2>
    <label class="acctf"><span>Full name</span><input name="full_name" required maxlength="80" value="${acctEsc(v.full_name || (Acct.profile && Acct.profile.full_name) || "")}"></label>
    <div class="uvrow"><label class="acctf"><span>Your medical school</span><select name="med_school" required><option value="">Choose…</option>${UV_SCHOOLS().map((s) => `<option ${v.med_school === s.name ? "selected" : ""}>${acctEsc(s.name)}</option>`).join("")}<option ${v.med_school === "Other" ? "selected" : ""}>Other</option></select></label>
    <label class="acctf"><span>Year or level</span><select name="training_level" required>${["", "Incoming MS1", "MS1", "MS2", "MS3", "MS4", "Resident", "Physician"].map((t) => `<option value="${t}" ${v.training_level === t ? "selected" : ""}>${t || "Choose…"}</option>`).join("")}</select></label></div>
    <fieldset class="acctf"><legend>Schools you can coach for</legend><div class="uvchecks">${UV_SCHOOLS().map((s) => `<label><input type="checkbox" name="schools" value="${s.id}" ${has(v.schools_coached, s.id) ? "checked" : ""}> ${acctEsc(s.short)}</label>`).join("")}</div></fieldset>
    <fieldset class="acctf"><legend>What you can help with</legend><div class="uvchecks">${COACH_SERVICES.map(([k, t]) => `<label><input type="checkbox" name="services" value="${k}" ${has(v.services, k) ? "checked" : ""}> ${t}</label>`).join("")}</div></fieldset>
    <label class="acctf"><span>Your admissions story</span><textarea name="admissions_story" rows="5" minlength="20" maxlength="3000" required placeholder="Where you applied, where you interviewed, where you got in, and what you learned.">${acctEsc(v.admissions_story || "")}</textarea></label>
    <label class="acctf"><span>Short bio for your public profile</span><textarea name="bio" rows="4" minlength="20" maxlength="1500" required>${acctEsc(v.bio || "")}</textarea></label>
    <fieldset class="acctf"><legend>Conflict of interest</legend><p class="note">Do you currently sit on an admissions committee, review files, or interview applicants for any medical school?</p>
      <div class="uvchecks"><label><input type="radio" name="conflict" value="no" ${v.conflict_role === false || v.conflict_role == null ? "checked" : ""}> No</label><label><input type="radio" name="conflict" value="yes" ${v.conflict_role ? "checked" : ""}> Yes</label></div>
      <textarea name="conflict_details" rows="2" maxlength="1000" placeholder="If yes, which school and role?">${acctEsc(v.conflict_details || "")}</textarea></fieldset>
    <label class="acctf"><span>Proof of enrolment (PDF, PNG or JPG, up to 5 MB)</span><input type="file" name="proof" accept="application/pdf,image/png,image/jpeg"${v.proof_path ? "" : " required"}>${v.proof_path ? `<small class="note">Already uploaded. Add a new file only to replace it.</small>` : ""}</label>
    <label class="acctcheck"><input type="checkbox" name="agree" required><span>The information above is true, and I agree to the coach terms (shared with approved coaches before they go live).</span></label>
    <p class="accterr" role="alert"></p><button class="btn acctgo" type="submit">${a && a.status === "needs_info" ? "Send updated application" : "Submit application"}</button></form>`;
  $("#coachform").onsubmit = submitCoachApp;
};
async function submitCoachApp(e) {
  e.preventDefault();
  const f = e.target, err = f.querySelector(".accterr"), btn = f.querySelector(".acctgo");
  const fd = new FormData(f), all = (n) => fd.getAll(n);
  err.textContent = "";
  if (!all("schools").length) return (err.textContent = "Pick at least one school you can coach for.");
  if (!all("services").length) return (err.textContent = "Pick at least one thing you can help with.");
  const conflict = fd.get("conflict") === "yes";
  if (conflict && !String(fd.get("conflict_details")).trim()) return (err.textContent = "Tell us which school and role.");
  btn.disabled = true;
  btn.textContent = "Sending…";
  try {
    let proof_path = Acct.app && Acct.app.status === "needs_info" ? Acct.app.proof_path : null;
    const file = fd.get("proof");
    if (file && file.size) {
      if (file.size > 5 * 1024 * 1024) throw new Error("That file is over 5 MB.");
      const ext = (file.name.split(".").pop() || "pdf").toLowerCase().replace(/[^a-z]/g, "");
      if (!["pdf", "png", "jpg", "jpeg"].includes(ext) || !["application/pdf", "image/png", "image/jpeg"].includes(file.type)) throw new Error("Upload a PDF, PNG or JPG.");
      proof_path = `${Acct.user.id}/proof-${Date.now()}.${ext}`;
      const up = await Acct.sb.storage.from("coach-docs").upload(proof_path, file, { contentType: file.type });
      if (up.error) throw up.error;
    }
    const row = {
      full_name: String(fd.get("full_name")).trim(),
      med_school: fd.get("med_school"),
      training_level: fd.get("training_level"),
      schools_coached: all("schools"),
      services: all("services"),
      admissions_story: String(fd.get("admissions_story")).trim(),
      bio: String(fd.get("bio")).trim(),
      conflict_role: conflict,
      conflict_details: conflict ? String(fd.get("conflict_details")).trim() : null,
      proof_path,
    };
    const res =
      Acct.app && Acct.app.status === "needs_info"
        ? await Acct.sb.from("coach_applications").update(Object.assign(row, { status: "pending" })).eq("id", Acct.app.id).select().single()
        : await Acct.sb.from("coach_applications").insert(Object.assign(row, { agreed_terms: true })).select().single();
    if (res.error) throw res.error;
    Acct.app = res.data;
    track("coach_apply");
    PAGES["become-coach"]();
    afterRender();
    window.scrollTo(0, 0);
  } catch (x) {
    err.textContent = /one_open|duplicate/.test(x.message || "") ? "You already have an application under review." : x.message || "Couldn’t send. Try again.";
    btn.disabled = false;
    btn.textContent = "Submit application";
  }
}

/* ---------- start ---------- */
function acctInit() {
  if (!window.supabase || /__SUPABASE/.test(ACCT_CFG.url)) {
    acctBar();
    return;
  }
  const qs = new URLSearchParams(location.search);
  // A real reset link arrives with type=recovery in the fragment; ?reset=1 alone (or a refresh) shouldn't open the dialog
  const fromReset = !!qs.get("reset") && /(^|[#&])type=recovery(&|$)/.test(location.hash);
  let resetShown = false;
  const dropReset = () => {
    if (!qs.has("reset")) return;
    const q2 = new URLSearchParams(location.search);
    q2.delete("reset");
    try { history.replaceState(null, "", location.pathname + (q2.toString() ? "?" + q2 : "") + location.hash); } catch (e) {}
  };
  Acct.sb = window.supabase.createClient(ACCT_CFG.url, ACCT_CFG.key, { db: { schema: "uv" }, auth: { persistSession: true, detectSessionInUrl: true } });
  Acct.on = true;
  Acct.sb.auth.onAuthStateChange((ev, session) => {
    const was = Acct.user && Acct.user.id;
    Acct.user = session ? session.user : null;
    Acct.known = true;
    if (Acct.user) try { localStorage.setItem("uv-member", "1"); } catch (e) {} // hides Sign up for people who have an account
    if (!resetShown && (ev === "PASSWORD_RECOVERY" || (fromReset && session))) {
      resetShown = true;
      dropReset();
      setTimeout(() => openAcct("password", "reset"), 50);
    }
    if (Acct.user && Acct.user.id !== was) setTimeout(acctEnter, 0), setTimeout(ssoOnSignIn, 0);
    else if (!Acct.user) {
      Acct.guest = false;
      Acct.sites = null;
      Acct.profile = null;
      Acct.prefs = {};
      Acct.app = null;
      Acct.coach = null;
      Acct.extras = null;
      Acct.mfa = null;
      setTimeout(refreshAll, 0);
    }
  });
  trackInit();
  if (!fromReset) dropReset();
  if (qs.get("confirmed")) history.replaceState(null, "", location.pathname + location.hash);
  // Links from our emails: ?token_hash=…&type=signup asks for one tap (so email scanners can't use the link up)
  const unsubU = /^[0-9a-f-]{36}$/i.test(qs.get("unsub") || "") ? qs.get("unsub") : null;
  const urlErr = qs.get("error_description") || new URLSearchParams(location.hash.slice(1)).get("error_description");
  Acct.sb.auth.getSession().then(({ data }) => {
    ssoRun(!!data.session);
    if (qs.get("token_hash")) {
      if (data.session) {
        history.replaceState(null, "", location.pathname + location.hash);
        openAcct("msg", ["You’re signed in", "Your email is already confirmed."]);
      } else openAcct("confirmlink");
    } else if (urlErr) {
      history.replaceState(null, "", location.pathname);
      openAcct("msg", ["That link didn’t work", "It has expired or was already used. Links expire after an hour and work once; ask for a new one if you need to."]); // fixed text: the URL can be crafted by anyone
    } else if (unsubU) {
      history.replaceState(null, "", location.pathname + location.hash);
      acctUnsub(unsubU);
    }
  });
  acctBar();
}
