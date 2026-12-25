"use strict";
// Notes are kept on this device, always encrypted. By default the browser holds the key in
// IndexedDB and will not reveal it (extractable: false), so storage never has readable text.
// That does not protect against someone using the same browser. A passphrase does.
// AES-256-GCM with a PBKDF2-SHA-256 key, both from the browser's Web Crypto.
// There is no recovery: a forgotten passphrase means the copy cannot be read.
const VAULT = "dahon-vault", ROUNDS = 600000;
const b64 = (bytes) => { let s = ""; for (const b of new Uint8Array(bytes)) s += String.fromCharCode(b); return btoa(s); };
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const vaultReady = () => !!globalThis.crypto?.subtle;
async function deriveKey(pass, salt, rounds) {
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(pass.normalize("NFKC")), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt, iterations: rounds }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}
async function newKey(pass) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return { salt, key: await deriveKey(pass, salt, ROUNDS) };
}
async function seal(data, { key, salt, auto }) {
  const iv = crypto.getRandomValues(new Uint8Array(12)); // fresh for every write
  const body = await crypto.subtle.encrypt({ name: "AES-GCM", iv, additionalData: new TextEncoder().encode("dahon-1") }, key, new TextEncoder().encode(JSON.stringify(data)));
  return JSON.stringify({ app: "dahon", v: 1, ...(auto && { auto }), rounds: ROUNDS, salt: b64(salt), iv: b64(iv), body: b64(body) });
}
async function unseal(text, pass) {
  const box = JSON.parse(text);
  // A fixed count stops a crafted file from freezing the page or weakening the key.
  // ponytail: raising ROUNDS later needs v: 2 plus the old count kept for reading.
  if (box.app !== "dahon" || box.v !== 1 || box.rounds !== ROUNDS) throw new Error("format");
  const salt = unb64(box.salt), key = await deriveKey(pass, salt, box.rounds);
  const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(box.iv), additionalData: new TextEncoder().encode("dahon-1") }, key, unb64(box.body));
  return { data: JSON.parse(new TextDecoder().decode(plain)), key, salt };
}
const keyStore = () => new Promise((ok, no) => {
  const r = indexedDB.open("dahon", 1);
  r.onupgradeneeded = () => r.result.createObjectStore("keys"); r.onsuccess = () => ok(r.result); r.onerror = r.onblocked = () => no(r.error);
});
async function keyRow(mode, act) {
  const db = await keyStore();
  try { return await new Promise((ok, no) => { const tx = db.transaction("keys", mode), r = act(tx.objectStore("keys")); tx.oncomplete = () => ok(r.result); tx.onerror = tx.onabort = () => no(tx.error); }); } finally { db.close(); }
}
async function deviceKey(make = true) {
  let key = await keyRow("readonly", (s) => s.get("auto"));
  if (!key && make) {
    // add() keeps the first key if two tabs start together, then both read that one.
    const fresh = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
    await keyRow("readwrite", (s) => s.add(fresh, "auto")).catch(() => {}); key = await keyRow("readonly", (s) => s.get("auto"));
  }
  return key ? { key, salt: new Uint8Array(0), auto: true } : null;
}
const dropDeviceKey = () => keyRow("readwrite", (s) => s.delete("auto")).catch(() => {});
async function openAuto(text, { key }) {
  const box = JSON.parse(text), plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(box.iv), additionalData: new TextEncoder().encode("dahon-1") }, key, unb64(box.body));
  return JSON.parse(new TextDecoder().decode(plain));
}
const isAuto = (text) => { try { return JSON.parse(text).auto === true; } catch { return false; } };
if (typeof module !== "undefined" && typeof window === "undefined") module.exports = { newKey, seal, unseal, ROUNDS };
