// Progress storage. Every account document keeps all of its existing fields:
// the new app adds a `v2` block (or new fields in the hub document) and never deletes anything.
import { fromOld, DAY } from './fsrs.js';

export const DOCS = {
  earlier: { doc: 'progress', oldPrefix: 'lvd2' },
  l45: { doc: 'progress-l45', oldPrefix: 'jl45' },
  grammar: { doc: 'progress-grammar', oldLocal: 'jlg-state' },
  hub: { doc: 'progress-hub' },
  lessons: { doc: 'progress-lessons' },
};
const SET_DOC = (n) => n === 'earlier' || n === 'l45' || n === 'lessons';
const OLD_KEYS = ['srs', 'cram', 'removed', 'track', 'learned', 'learnstate'];
const MIRROR = (name) => 'jlv2:' + name;
const clone = (x) => JSON.parse(JSON.stringify(x));

function lsGet(k) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
function lsRaw(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }

// What this browser has for a document: the new mirror, else the old keys.
function localDoc(name) {
  const m = lsGet(MIRROR(name));
  if (m) return m;
  const info = DOCS[name];
  if (info.oldPrefix) {
    const d = {};
    let any = false;
    OLD_KEYS.forEach((k) => { const v = lsGet(info.oldPrefix + '-' + k); if (v != null) { d[k] = v; any = true; } });
    d.t = Number(lsRaw(info.oldPrefix + '-savedAt')) || 0;
    return any ? d : null;
  }
  if (info.oldLocal) return lsGet(info.oldLocal);
  return null;
}

// Give a set document its v2 block, built from the old schedule the first time.
export function ensureV2(d) {
  if (d.v2) return d;
  const cards = {};
  Object.keys(d.srs || {}).forEach((k) => {
    const mode = k.split('|')[1];
    if (!(['le', 'el', 'fm', 'gd'].includes(mode) && d.srs[k] && d.srs[k].d)) return;
    const c = fromOld(d.srs[k]);
    const now = Date.now();
    if (c.state === 'review' && c.due < now) c.due = Math.round(now + Math.random() * Math.min(c.S, 4) * DAY);
    cards[k] = c;
  });
  d.v2 = { cards, hooks: {}, learn: null };
  return d;
}

/* ---------- merging two devices' copies of a document ---------- */
const isObj = (x) => x && typeof x === 'object' && !Array.isArray(x);
// How much has happened to a record: a word card's last review, a grammar topic's answers, a count.
const weight = (x) => (typeof x.last === 'number' && x.S != null ? x.last : typeof x.r === 'number' && typeof x.w === 'number' ? x.r + x.w : typeof x.n === 'number' ? x.n : null);
function mergeIn(n, o, key) {
  const out = { ...o, ...n };
  Object.keys(o).forEach((k) => {
    if (!(k in n)) return;
    const x = n[k], y = o[k];
    if (key === 'days' && typeof x === 'number' && typeof y === 'number') out[k] = Math.max(x, y);
    else if (isObj(x) && isObj(y)) { const wx = weight(x), wy = weight(y); out[k] = wx != null && wy != null ? (wy > wx ? y : x) : mergeIn(x, y, k); }
  });
  return out;
}
// Keeps everything either copy has: per word the latest review, per topic/day the bigger count;
// settings, lists and anything else come from the copy saved last.
// shortcut: something deleted on one device comes back from the other; fine while nothing important is deleted.
export function mergeDoc(a, b) {
  a = a || {}; b = b || {};
  return (b.t || 0) > (a.t || 0) ? mergeIn(b, a, '') : mergeIn(a, b, '');
}
function normalize(name, d) {
  if (SET_DOC(name)) ensureV2(d);
  if (name === 'hub') Object.assign(d, { days: d.days || {}, mistakes: d.mistakes || [], cards: d.cards || {}, mocks: d.mocks || [], quizDate: d.quizDate || null });
  if (name === 'grammar') Object.assign(d, { stats: d.stats || {}, topics: d.topics || null, mode: d.mode || 'one' });
  return d;
}
const FIREBASE = { apiKey: 'AIzaSyDMjLl65Jf0YLra4TQk3GaW8lssjdGcujQ', authDomain: 'study-hubs-shxba.firebaseapp.com', projectId: 'study-hubs-shxba', storageBucket: 'study-hubs-shxba.firebasestorage.app', messagingSenderId: '716443763660', appId: '1:716443763660:web:6a0322f9d2537806549369' };
const inClaude = () => !!(typeof window !== 'undefined' && window.claude && window.claude.use);

/* ---------- backup files: one JSON with every document ---------- */
export const BACKUP_APP = 'jenneys-latin-hub';
export const DOC_LABEL = { earlier: 'Lessons 42–44 words', l45: 'Lessons 45–46 words', lessons: 'Every other lesson', grammar: 'Grammar scores', hub: 'Days, mistakes, mocks' };
export function summarize(name, d) {
  d = d || {};
  if (name === 'hub') return { n: Object.keys(d.days || {}).length, unit: 'days studied', t: d.t || 0 };
  if (name === 'grammar') return { n: Object.keys(d.stats || {}).length, unit: 'topics scored', t: d.t || 0 };
  return { n: Object.keys(d.learned || {}).length, unit: 'words learned', t: d.t || 0 };
}
export function checkBackup(obj) {
  if (!obj || obj.app !== BACKUP_APP || !obj.docs || typeof obj.docs !== 'object') throw new Error('That isn’t a Latin Hub backup.');
  const names = Object.keys(DOCS).filter((n) => obj.docs[n] && typeof obj.docs[n] === 'object' && !Array.isArray(obj.docs[n]));
  if (!names.length) throw new Error('That backup has no progress in it.');
  return names;
}

export function createStore() {
  const docs = {};
  const listeners = new Set();
  let status = 'local';
  let cloud = null;
  const timers = {};
  let version = 0;

  Object.keys(DOCS).forEach((name) => {
    docs[name] = normalize(name, localDoc(name) || {});
  });

  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (e) { /* not available */ }

  const notify = () => { version++; listeners.forEach((fn) => fn(version)); };

  let cloudName = '', fbUser = null;
  const chain = {};
  // Pull the account's copy, merge it with this browser's, save the result in both places.
  function sync(name) {
    if (!cloud) return Promise.resolve();
    const ref = cloud.doc(name);
    status = 'saving';
    chain[name] = (chain[name] || Promise.resolve()).then(async () => {
      const snap = await ref.get();
      const remote = snap.exists ? snap.data() : null;
      const m = normalize(name, mergeDoc(docs[name], remote));
      if (JSON.stringify(m) !== JSON.stringify(docs[name])) { docs[name] = m; lsSet(MIRROR(name), m); }
      if (!remote || JSON.stringify(m) !== JSON.stringify(remote)) await ref.set(clone(m));
      status = 'saved';
    }).catch(() => { status = 'error'; }).then(notify);
    return chain[name];
  }
  const syncAll = () => Promise.all(Object.keys(DOCS).map(sync));

  function persist(name) {
    lsSet(MIRROR(name), docs[name]);
    if (!cloud) return;
    status = 'saving';
    clearTimeout(timers[name]);
    timers[name] = setTimeout(() => { timers[name] = 0; sync(name); }, 1500);
  }

  const api = {
    get: (name) => docs[name],
    status: () => status,
    version: () => version,
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    update(name, fn) {
      fn(docs[name]);
      docs[name].t = Date.now();
      persist(name);
      notify();
    },
    exportAll() { return { app: BACKUP_APP, format: 1, exportedAt: Date.now(), docs: clone(docs) }; },
    // What restoring this backup would do, document by document. Nothing changes yet.
    plan(obj) {
      return checkBackup(obj).map((n) => {
        const inc = summarize(n, obj.docs[n]), cur = summarize(n, docs[n]);
        return { name: n, label: DOC_LABEL[n], incoming: inc, current: cur, takes: (obj.docs[n].t || 0) > (docs[n].t || 0) };
      });
    },
    // The newer copy of each document wins (or all of them with force). Fields only this browser has are kept,
    // and the copy being replaced is stashed first so a restore can be undone.
    importAll(obj, force) {
      const out = {};
      checkBackup(obj).forEach((n) => {
        const inc = clone(obj.docs[n]);
        if (!force && (inc.t || 0) <= (docs[n].t || 0)) { out[n] = 'kept'; return; }
        lsSet('jlv2-undo:' + n, docs[n]);
        docs[n] = Object.assign(clone(docs[n]), inc);
        if (SET_DOC(n)) ensureV2(docs[n]);
        persist(n);
        out[n] = 'restored';
      });
      notify();
      return out;
    },
    undoRestore() {
      let any = false;
      Object.keys(DOCS).forEach((n) => { const u = lsGet('jlv2-undo:' + n); if (u) { docs[n] = u; persist(n); any = true; try { localStorage.removeItem('jlv2-undo:' + n); } catch (e) { /* none */ } } });
      if (any) notify();
      return any;
    },
    hasUndo() { return Object.keys(DOCS).some((n) => lsRaw('jlv2-undo:' + n)); },
    flush() { Object.keys(timers).forEach((n) => { if (timers[n]) { clearTimeout(timers[n]); timers[n] = 0; sync(n); } }); },
    // Who progress syncs to: 'your Claude account', 'your Google account', or '' (this browser only).
    account: () => cloudName,
    email: () => (fbUser && fbUser.email) || '',
    canSignIn: () => !inClaude() && typeof window !== 'undefined' && !!window.firebase,
    signIn() {
      return window.firebase.auth().signInWithPopup(new window.firebase.auth.GoogleAuthProvider()).catch((e) => {
        if (e.code !== 'auth/popup-closed-by-user' && e.code !== 'auth/cancelled-popup-request') alert('Sign-in didn’t work: ' + (e.message || e.code));
      });
    },
    signOut() { return window.firebase.auth().signOut(); },
    async connect() {
      if (inClaude()) {
        try {
          const db = await window.claude.use('db');
          const user = await window.claude.use('user');
          if (!db || !user) return;
          const uid = await user.id();
          if (!uid) return;
          cloud = { doc: (n) => db.doc('data/users/' + uid + '/' + DOCS[n].doc) };
          cloudName = 'your Claude account';
          await syncAll();
        } catch (e) { status = 'local'; notify(); }
        return;
      }
      const fb = typeof window !== 'undefined' && window.firebase;
      if (!fb) return; // offline or blocked: this browser still saves
      if (!fb.apps.length) fb.initializeApp(FIREBASE);
      fb.auth().onAuthStateChanged((u) => {
        fbUser = u;
        if (u) { cloud = { doc: (n) => fb.firestore().doc('users/' + u.uid + '/latin/' + DOCS[n].doc) }; cloudName = 'your Google account'; syncAll(); }
        else { cloud = null; cloudName = ''; status = 'local'; notify(); }
      });
    },
  };
  // Leaving the tab sends what's pending; coming back picks up other devices.
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') api.flush(); else if (cloud) syncAll(); });
  return api;
}
