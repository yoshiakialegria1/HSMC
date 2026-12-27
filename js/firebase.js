/*
 * Student accounts and online exam scores, kept in the Firebase project set in js/config.js.
 * Uses plain web requests, so it also works when the site is opened as a file.
 * Who may read or save what is decided by firestore.rules, not here.
 *
 * Signing in or out loads the page again, so a page belongs to one person from start to end.
 * Without an account, everything stays in this browser.
 */
const Account = (function () {
  /* A mistake in js/config.js turns accounts off instead of breaking the lessons. */
  const config = typeof firebaseConfig === "object" ? firebaseConfig : {};
  const enabled = Boolean(config.apiKey && config.projectId);
  const documents = "https://firestore.googleapis.com/v1/projects/" + config.projectId + "/databases/(default)/documents";

  /* What was saved without an account, and who is signed in on this browser:
     { uid, email, name, teacher, idToken, refreshToken, expires } or null. */
  const device = Store;
  const session = () => device.read("account", null);
  const ownStore = uid => createStore("hsmc." + uid + ".");

  const user = enabled ? session() : null;
  if (user) Store = ownStore(user.uid);

  /* ---- Errors ---- */

  const MESSAGES = {
    OFFLINE: "Couldn't connect. Check your internet connection.",
    SIGNED_OUT: "You've been signed out. Please sign in again.",
    NO_STORAGE: "This browser isn't letting HSMC save anything, so you can't stay signed in. If this is a private window, use a normal one.",
    INVALID_LOGIN_CREDENTIALS: "That email and password don't match. Check both, or choose a new password with “Forgot your password?”.",
    EMAIL_EXISTS: "This email already has an account. Sign in instead.",
    INVALID_EMAIL: "That doesn't look like an email address. Please check it.",
    WEAK_PASSWORD: "Please choose a longer password.",
    USER_DISABLED: "This account was turned off. Ask your teacher for help.",
    TOO_MANY_ATTEMPTS_TRY_LATER: "Too many tries. Wait a few minutes, then try again.",
    ADMIN_ONLY_OPERATION: "New accounts are closed right now. Ask your teacher for help.",
    TOO_MANY_REQUESTS: "The database is too busy or has reached its free limit for today. Try again later."
  };
  MESSAGES.EMAIL_NOT_FOUND = MESSAGES.INVALID_PASSWORD = MESSAGES.INVALID_LOGIN_CREDENTIALS;

  /* These only happen while Firebase isn't fully set up: the step in README.md that fixes each one. */
  const SETUP_STEPS = {
    API_KEY_INVALID: 2, ACCESS_DENIED: 2, CONSUMER_INVALID: 2,
    CONFIGURATION_NOT_FOUND: 3, OPERATION_NOT_ALLOWED: 3, PASSWORD_LOGIN_DISABLED: 3,
    NOT_FOUND: 4, SERVICE_DISABLED: 4,
    PERMISSION_DENIED: 5
  };

  function problem(code, status) {
    const step = SETUP_STEPS[code];
    const text = MESSAGES[code] || (step
      ? "Firebase isn't fully set up: check step " + step + " under “Student accounts and scores” in README.md. (" + code + ")"
      : "Something went wrong. Try again in a few minutes. (" + code + ")");
    return Object.assign(new Error(text), { code, status });
  }

  /* ---- Requests ---- */

  /* Send a request and return the reply, or throw a problem() with a message people can read. */
  async function request(url, options) {
    const stop = new AbortController();
    const timer = setTimeout(() => stop.abort(), 20000);
    let reply, body;
    try {
      reply = await fetch(url, { ...options, signal: stop.signal });
      body = await reply.json();
    } catch (e) {
      throw problem("OFFLINE");
    } finally {
      clearTimeout(timer);
    }
    if (reply.ok) return body;
    if (reply.status === 429) throw problem("TOO_MANY_REQUESTS", 429);
    const error = (Array.isArray(body) ? body[0] : body).error || {};
    const reason = (error.details || []).map(detail => detail.reason).find(Boolean);
    const word = /^[A-Z_]{6,}/.exec(error.message || "");
    throw problem(reason || (word && word[0]) || error.status || "ERROR_" + reply.status, reply.status);
  }

  function auth(action, body) {
    return request("https://identitytoolkit.googleapis.com/v1/accounts:" + action + "?key=" + encodeURIComponent(config.apiKey),
      { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  }

  /* The session, as long as it still belongs to this page: someone may have signed out in another tab. */
  function current() {
    const now = session();
    if (!now || (user && now.uid !== user.uid)) throw problem("SIGNED_OUT");
    return now;
  }

  /* Change part of the session, unless that person signed out meanwhile. */
  function updateSession(uid, changes) {
    const now = session();
    if (now && now.uid === uid) device.write("account", { ...now, ...changes });
  }

  /* Requests are signed with an ID token that lasts an hour. The refresh token gets a new one. */
  let renewing = null;
  function renewToken({ uid, refreshToken }) {
    renewing = renewing || request("https://securetoken.googleapis.com/v1/token?key=" + encodeURIComponent(config.apiKey), {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: "grant_type=refresh_token&refresh_token=" + encodeURIComponent(refreshToken)
    }).then(reply => {
      updateSession(uid, { idToken: reply.id_token, refreshToken: reply.refresh_token, expires: Date.now() + reply.expires_in * 1000 });
      return reply.id_token;
    }, error => {
      /* The password was changed, or the account was turned off or deleted. */
      const ended = ["TOKEN_EXPIRED", "INVALID_REFRESH_TOKEN", "USER_NOT_FOUND", "USER_DISABLED", "PROJECT_NUMBER_MISMATCH"];
      if (!ended.includes(error.code)) throw error;
      signOut();
      throw problem("SIGNED_OUT");
    }).finally(() => { renewing = null; });
    return renewing;
  }

  /* A request to the database, made as the signed-in person. */
  async function db(path, method, body) {
    const send = async renew => {
      const now = current();
      const token = renew || now.expires < Date.now() + 60000 ? await renewToken(now) : now.idToken;
      return request(documents + path, {
        method: method || "GET",
        headers: { "Authorization": "Bearer " + token, "Content-Type": "application/json" },
        body: body && JSON.stringify(body)
      });
    };
    try {
      return await send(false);
    } catch (error) {
      if (error.status !== 401) throw error;
      return send(true);  /* this computer's clock may be wrong: try once with a new token */
    }
  }

  /* A document, or null if there isn't one. */
  async function find(path) {
    try {
      return await db(path);
    } catch (error) {
      if (error.status === 404) return null;
      throw error;
    }
  }

  /* The database's way of writing values, and back again. */
  function encode(value) {
    if (value === null) return { nullValue: null };
    if (value instanceof Date) return { timestampValue: value.toISOString() };
    if (Array.isArray(value)) return { arrayValue: { values: value.map(encode) } };
    if (typeof value === "object") return { mapValue: { fields: encodeFields(value) } };
    if (typeof value === "number") return { integerValue: String(value) };
    return { stringValue: value };
  }
  function decode(value) {
    if (value.mapValue) return decodeFields(value.mapValue.fields);
    if (value.arrayValue) return (value.arrayValue.values || []).map(decode);
    if (value.integerValue) return Number(value.integerValue);
    return Object.values(value)[0];
  }
  const encodeFields = object => Object.fromEntries(Object.entries(object).map(([key, value]) => [key, encode(value)]));
  const decodeFields = fields => Object.fromEntries(Object.entries(fields || {}).map(([key, value]) => [key, decode(value)]));

  /* ---- Signing in and out ---- */

  function begin(reply, name) {
    const uid = reply.localId;
    const started = device.write("account", {
      uid, email: reply.email, name: name || "", teacher: false,
      idToken: reply.idToken, refreshToken: reply.refreshToken, expires: Date.now() + reply.expiresIn * 1000
    });
    if (!started) throw problem("NO_STORAGE");
    /* A new account starts with the grade and subjects already chosen in this browser. */
    const prefs = device.read("prefs", null);
    if (prefs && !ownStore(uid).read("prefs", null)) ownStore(uid).write("prefs", prefs);
    /* If this fails the account still works, and the account page tries again and says what is wrong. */
    return loadProfile().catch(() => {});
  }

  async function signUp(name, email, password) {
    return begin(await auth("signUp", { email, password, returnSecureToken: true }), name);
  }

  async function signIn(email, password) {
    return begin(await auth("signInWithPassword", { email, password, returnSecureToken: true }));
  }

  /* Scores that weren't sent yet stay in this browser until the same person signs in again. */
  function signOut() {
    device.remove("account");
  }

  /* Says nothing about whether the email has an account. */
  async function sendPasswordReset(email) {
    try {
      await auth("sendOobCode", { requestType: "PASSWORD_RESET", email });
    } catch (error) {
      if (error.code !== "EMAIL_NOT_FOUND") throw error;
    }
  }

  /* Read the name and role from the database. A name given at sign-up is saved there the first time. */
  async function loadProfile() {
    const { uid, name } = current();
    const [profile, teacher] = await Promise.all([find("/students/" + uid), find("/teachers/" + uid)]);
    updateSession(uid, { teacher: Boolean(teacher) });
    if (profile) updateSession(uid, { name: decodeFields(profile.fields).name });
    else if (name) await rename(name);
    return current();
  }

  async function rename(name) {
    const { uid } = current();
    await db("/students/" + uid, "PATCH", { fields: encodeFields({ name }) });
    updateSession(uid, { name });
  }

  /* ---- Scores ---- */

  const byDate = (a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0);
  const mine = () => ({ where: { fieldFilter: { field: { fieldPath: "uid" }, op: "EQUAL", value: encode(user.uid) } } });

  async function queryScores(query) {
    const rows = await db(":runQuery", "POST", { structuredQuery: { from: [{ collectionId: "scores" }], ...query } });
    return rows.filter(row => row.document).map(row => toResult(decodeFields(row.document.fields)));
  }

  /* A score from the database as an exam result. Every part is checked, so one odd record can't break a page. */
  function toResult(d) {
    const subjects = (d.subjects || []).map(String);
    const bySubject = subjects.map(id => {
      const [score, total] = String((d.bySubject || {})[id]).split("/").map(Number);
      return [id, { score: score || 0, total: total || 0 }];
    });
    return {
      uid: d.uid, date: new Date(d.date).toISOString(), grade: d.grade, strand: d.strand, subjects,
      score: d.score, total: d.total, bySubject: Object.fromEntries(bySubject)
    };
  }

  /* Save one exam result, with each subject's score as "5/6".
     The time it was taken names the document, so sending it twice can't add it twice. */
  async function send({ date, grade, strand, subjects, score, total, bySubject }) {
    const taken = new Date(date);
    const parts = Object.fromEntries(Object.entries(bySubject).map(([id, part]) => [id, part.score + "/" + part.total]));
    const fields = encodeFields({ uid: user.uid, date: taken, grade, strand: strand || null, subjects, score, total, bySubject: parts });
    try {
      await db("/scores?documentId=" + user.uid + "_" + taken.getTime(), "POST", { fields });
    } catch (error) {
      if (error.status !== 409) throw error;  /* 409: already saved */
    }
  }

  /*
   * Make this browser and the account hold the same exam results: send the ones marked `unsent`,
   * then, if the account has a different number, load them all. Counting first keeps the daily use low.
   */
  async function syncNow() {
    const results = () => Store.read("results", []);
    const waiting = results().filter(r => r.unsent);
    const outcomes = await Promise.allSettled(waiting.map(send));
    const sent = new Set(waiting.filter((r, i) => outcomes[i].status === "fulfilled").map(r => r.date));
    if (sent.size) Store.write("results", results().map(r => (sent.has(r.date) ? { ...r, unsent: undefined } : r)));

    const [{ result }] = await db(":runAggregationQuery", "POST", {
      structuredAggregationQuery: {
        structuredQuery: { from: [{ collectionId: "scores" }], ...mine() },
        aggregations: [{ alias: "scores", count: {} }]
      }
    });
    if (decode(result.aggregateFields.scores) !== results().filter(r => !r.unsent).length) {
      const saved = (await queryScores(mine())).map(({ uid, ...result }) => result);
      const stillWaiting = results().filter(r => r.unsent && !saved.some(s => s.date === r.date));
      Store.write("results", saved.concat(stillWaiting).sort(byDate));
      document.dispatchEvent(new Event("hsmc-results"));
    }
    const failed = outcomes.find(outcome => outcome.status === "rejected");
    if (failed) throw failed.reason;
  }

  /* One at a time, in order. */
  let lastSync = Promise.resolve();
  function sync() {
    lastSync = lastSync.catch(() => {}).then(syncNow);
    return lastSync;
  }

  /* ---- Progress saved in this browser before signing in ---- */

  /* The saved data, or null if there is nothing to keep (a chosen grade alone isn't progress). */
  function guestProgress() {
    const data = savedData(device);
    return Object.values(progressCounts(data)).some(count => count > 0) ? data : null;
  }

  /* Move it to this account. Where both have something, the account's own is kept. */
  function moveGuestProgress() {
    const guest = savedData(device);
    Object.keys(guest).forEach(key => {
      let value;
      if (key === "results") {
        const own = Store.read(key, []);
        const added = guest.results.filter(r => !own.some(o => o.date === r.date)).map(r => ({ ...r, unsent: true }));
        value = own.concat(added).sort(byDate);
      } else {
        value = { ...guest[key], ...Store.read(key, {}) };
      }
      if (Store.write(key, value)) device.remove(key);
    });
  }

  /* ---- For teachers ---- */

  /* Every student's name, by account ID. */
  async function studentNames() {
    const names = new Map();
    let page = "";
    do {
      const reply = await db("/students?pageSize=300" + page);
      (reply.documents || []).forEach(doc => names.set(doc.name.split("/").pop(), decodeFields(doc.fields).name));
      page = reply.nextPageToken ? "&pageToken=" + encodeURIComponent(reply.nextPageToken) : "";
    } while (page);
    return names;
  }

  /* Everyone's scores, newest first: the latest SCORES_AT_ONCE, or the ones before a date. */
  const SCORES_AT_ONCE = 500;
  function allScores(before) {
    const older = before && { where: { fieldFilter: { field: { fieldPath: "date" }, op: "LESS_THAN", value: encode(new Date(before)) } } };
    return queryScores({ ...older, orderBy: [{ field: { fieldPath: "date" }, direction: "DESCENDING" }], limit: SCORES_AT_ONCE });
  }

  /* ---- On every page ---- */

  if (enabled) {
    const nav = document.querySelector(".site-header nav");
    const link = (page, text) => el("a", { href: page, "aria-current": window.location.pathname.endsWith("/" + page) && "page" }, text);
    if (user && user.teacher) nav.append(link("scores.html", "Student scores"));
    nav.append(link("account.html", user ? user.name || "My account" : "Sign in"));

    /* If someone signs in or out in another tab, show this page for them too. An exam being taken is left alone. */
    window.addEventListener("storage", event => {
      const now = session();
      const exam = document.getElementById("exam-form");
      if (event.key === "hsmc.account" && (now && now.uid) !== (user && user.uid) && !(exam && !exam.hidden)) {
        window.location.reload();
      }
    });
  }

  const firstSync = user ? sync() : Promise.resolve();
  firstSync.catch(() => {});  /* tried again on the next page; the account and exam pages show what is wrong */
  if (user) {
    document.querySelector(".site-footer").textContent = "HSMC · Your exam scores are saved in your account, the rest in this browser.";
  }

  return {
    enabled, user, signUp, signIn, signOut, sendPasswordReset, loadProfile, rename,
    sync, firstSync, guestProgress, moveGuestProgress, studentNames, allScores, SCORES_AT_ONCE
  };
})();
