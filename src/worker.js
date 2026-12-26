import { DurableObject } from "cloudflare:workers";
import { SNAPSHOT } from "./guide-map.js";
import { PLAYER, mergeLive, readDink, readHiscores } from "./match.js";

const HISCORES = `https://secure.runescape.com/m=hiscore_oldschool_ironman/index_lite.json?player=${PLAYER}`;
const YEAR = 365 * 24 * 3600;
// A 4-digit PIN has only 10,000 options, so wrong tries are capped for each visitor and for the whole site.
const TRIES_PER_IP = 5, IP_WINDOW = 3600_000;
const TRIES_PER_DAY = 20, DAY = 24 * 3600_000;
const enc = new TextEncoder();

const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json", "cache-control": "no-store", "x-robots-tag": "noindex", ...headers } });

async function hmac(key, text) {
  const k = await crypto.subtle.importKey("raw", enc.encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", k, enc.encode(text)));
}
const hex = (b) => [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
/** Compares two strings without leaking, through timing, how much of them matched. */
async function same(a, b) {
  const key = hex(crypto.getRandomValues(new Uint8Array(32)));
  return crypto.subtle.timingSafeEqual(await hmac(key, a), await hmac(key, b));
}

const ready = (env) => /^\d{4}$/.test(env.EDIT_PASSWORD ?? "");
/** The random key keeps cookies unforgeable. Including the PIN signs every device out when it changes. */
const sign = async (guide, env, exp) => hex(await hmac(await guide.sessionKey(), `guide-session:${exp}:${env.EDIT_PASSWORD}`));
async function signedIn(request, env, guide) {
  if (!ready(env)) return false;
  const [exp, sig] = (/(?:^|;\s*)guide=([^;]+)/.exec(request.headers.get("cookie") ?? "")?.[1] ?? "").split(".");
  if (!sig || !(Number(exp) > Date.now() / 1000)) return false;
  return same(sig, await sign(guide, env, exp));
}

/** Reads at most `max` bytes, so nobody can fill the Worker's memory. */
async function readBody(request, max) {
  const parts = []; let size = 0;
  for await (const c of request.body ?? []) { size += c.byteLength; if (size > max) return null; parts.push(c); }
  return new Response(new Blob(parts), { headers: { "content-type": request.headers.get("content-type") ?? "" } });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url), path = url.pathname, guide = env.GUIDE.getByName("main");
    try {
      if (request.method === "POST" && path.startsWith("/dink/")) {
        if (!(await guide.isDinkToken(path.slice(6)))) return new Response("Not found", { status: 404 });
        const body = await readBody(request, 8_000_000);
        if (!body) return new Response("Too large", { status: 413 });
        // Dink sends JSON, or a form with a payload_json field when a screenshot is attached.
        const isForm = (request.headers.get("content-type") ?? "").includes("multipart/form-data");
        let msg;
        try { msg = isForm ? JSON.parse((await body.formData()).get("payload_json")) : await body.json(); }
        catch { return new Response("Not a Dink message", { status: 400 }); }
        await guide.dink(msg);
        return new Response(null, { status: 204 });
      }
      if (!path.startsWith("/api/")) return new Response("Not found", { status: 404 });

      const me = await signedIn(request, env, guide);
      if (request.method === "GET" && path === "/api/state") {
        const etag = `"${await guide.version()}-${me ? 1 : 0}-${ready(env) ? 1 : 0}"`;
        if (request.headers.get("if-none-match") === etag) return new Response(null, { status: 304, headers: { etag, "cache-control": "no-cache" } });
        return json({ ...(await guide.state(me)), editor: me, ready: ready(env) }, 200, { etag, "cache-control": "no-cache" });
      }
      if (request.method !== "POST") return json({ error: "Not found" }, 404);
      // Requiring JSON means other websites cannot post here from a visitor's browser.
      if (!(request.headers.get("content-type") ?? "").startsWith("application/json")) return json({ error: "Send JSON" }, 415);
      const body = await readBody(request, 50_000);
      let data; try { data = await body.json(); } catch { return json({ error: "Send JSON" }, 400); }

      if (path === "/api/login") {
        if (!ready(env)) return json({ error: "Set EDIT_PASSWORD to 4 digits in Cloudflare first." }, 503);
        const ip = request.headers.get("cf-connecting-ip") ?? "local";
        const pinId = hex(await hmac(await guide.sessionKey(), `pin:${env.EDIT_PASSWORD}`));
        const wait = await guide.tryPin(ip, pinId);
        if (wait) return json({ error: wait === "ip" ? "Too many wrong tries. Wait an hour." : "Too many wrong tries on this site today. Try again tomorrow, or change the PIN in Cloudflare." }, 429);
        if (!(await same(String(data?.pin ?? ""), env.EDIT_PASSWORD))) return json({ error: "That PIN isn't right." }, 401);
        await guide.clearTries(ip);
        const exp = Math.floor(Date.now() / 1000) + YEAR, sig = await sign(guide, env, exp);
        return json({ ok: true }, 200, { "set-cookie": `guide=${exp}.${sig}; Path=/; Max-Age=${YEAR}; HttpOnly; Secure; SameSite=Strict` });
      }
      if (path === "/api/logout") return json({ ok: true }, 200, { "set-cookie": "guide=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Strict" });
      if (!me) return json({ error: "Sign in to change this." }, 401);
      if (path === "/api/ticks") {
        const t = data?.ticks;
        const ok = t && typeof t === "object" && Object.keys(t).length <= 100 && Object.entries(t).every(([k, v]) => /^[a-z0-9-]{1,40}$/.test(k) && typeof v === "boolean");
        if (!ok) return json({ error: "Those ticks weren't readable." }, 400);
        await guide.setTicks(t);
        return json({ ok: true });
      }
      if (path === "/api/dink/new") { await guide.newDinkToken(); return json({ ok: true }); }
      if (path === "/api/refresh") return json(await refresh(guide));
      return json({ error: "Not found" }, 404);
    } catch (e) {
      console.error(e);
      return json({ error: "Something went wrong on the server. Try again." }, 500);
    }
  },
  async scheduled(_event, env) { await refresh(env.GUIDE.getByName("main")); },
};

async function refresh(guide) {
  try {
    const r = await fetch(HISCORES, { signal: AbortSignal.timeout(20_000) });
    if (!r.ok) throw new Error(`The hiscores answered ${r.status}`);
    await guide.addLive(readHiscores(await r.json(), new Date().toISOString()));
    await guide.liveFailed(null);
    return { ok: true };
  } catch (e) {
    console.error("Hiscores refresh failed:", e.message);
    await guide.liveFailed(String(e.message).slice(0, 120));
    return { ok: false, error: "The hiscores didn't answer. The last levels are still here." };
  }
}

/** One object holds everything, so ticks from phone, PC and game can't overwrite each other. */
export class Guide extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.kv = ctx.storage.kv;
    ctx.storage.sql.exec("CREATE TABLE IF NOT EXISTS ticks (id TEXT PRIMARY KEY, done INTEGER NOT NULL, source TEXT NOT NULL, at TEXT NOT NULL)");
    ctx.storage.sql.exec("CREATE TABLE IF NOT EXISTS log (n INTEGER PRIMARY KEY AUTOINCREMENT, at TEXT NOT NULL, text TEXT NOT NULL)");
    if (!this.kv.get("live")) this.kv.put("live", SNAPSHOT);
    if (!this.kv.get("dink")) this.newDinkToken();
    if (!this.kv.get("sessionKey")) this.kv.put("sessionKey", hex(crypto.getRandomValues(new Uint8Array(32))));
  }
  bump() { this.kv.put("version", (this.kv.get("version") ?? 0) + 1); }
  sessionKey() { return this.kv.get("sessionKey"); }
  version() { return this.kv.get("version") ?? 0; }
  newDinkToken() { this.kv.put("dink", hex(crypto.getRandomValues(new Uint8Array(24)))); this.kv.delete("dinkAt"); this.bump(); }
  async isDinkToken(t) { return same(String(t), this.kv.get("dink")); }

  state(editor) {
    const ticks = {};
    for (const r of this.ctx.storage.sql.exec("SELECT id, done, source FROM ticks")) ticks[r.id] = { done: !!r.done, game: r.source === "dink" };
    const s = { ticks, live: this.kv.get("live"), liveError: this.kv.get("liveError") ?? null };
    if (editor) {
      s.dink = this.kv.get("dink"); s.dinkAt = this.kv.get("dinkAt") ?? null;
      s.log = this.ctx.storage.sql.exec("SELECT at, text FROM log ORDER BY n DESC LIMIT 20").toArray();
    }
    return s;
  }
  tick(id, done, source) {
    this.ctx.storage.sql.exec("INSERT INTO ticks (id, done, source, at) VALUES (?, ?, ?, ?) ON CONFLICT (id) DO UPDATE SET done = excluded.done, source = excluded.source, at = excluded.at", id, done ? 1 : 0, source, new Date().toISOString());
  }
  setTicks(t) { for (const [id, done] of Object.entries(t)) this.tick(id, done, "hand"); this.bump(); }
  addLive(add) { this.kv.put("live", mergeLive(this.kv.get("live"), add)); this.bump(); }
  liveFailed(message) { if ((this.kv.get("liveError") ?? null) !== message) { this.kv.put("liveError", message); this.bump(); } }

  dink(msg) {
    const r = readDink(msg, new Set(this.kv.get("items") ?? []));
    if (!r) return;
    const at = new Date().toISOString();
    this.kv.put("dinkAt", at);
    if (r.items.length) this.kv.put("items", [...new Set([...(this.kv.get("items") ?? []), ...r.items])].slice(-2000));
    for (const id of r.ticks) this.tick(id, true, "dink");
    if (r.live) this.addLive({ ...r.live, at });
    if (r.log) {
      this.ctx.storage.sql.exec("INSERT INTO log (at, text) VALUES (?, ?)", at, r.log);
      this.ctx.storage.sql.exec("DELETE FROM log WHERE n <= (SELECT MAX(n) FROM log) - 200");
    }
    this.bump();
  }

  /** Counts a try before the PIN is checked, so parallel guesses can't slip past. Returns "ip" or "site" when blocked. */
  tryPin(ip, pinId) {
    const now = Date.now();
    let t = this.kv.get("tries");
    if (t?.pinId !== pinId) t = { pinId, site: { n: 0, since: now }, ips: {} }; // a new PIN starts a clean count
    if (now - t.site.since > DAY) t.site = { n: 0, since: now };
    for (const k in t.ips) if (now - t.ips[k].since > IP_WINDOW) delete t.ips[k];
    const mine = (t.ips[ip] ??= { n: 0, since: now });
    const blocked = mine.n >= TRIES_PER_IP ? "ip" : t.site.n >= TRIES_PER_DAY ? "site" : null;
    if (!blocked) { mine.n++; t.site.n++; }
    this.kv.put("tries", t);
    return blocked;
  }
  clearTries(ip) {
    const t = this.kv.get("tries");
    if (!t) return;
    delete t.ips[ip]; t.site.n = Math.max(0, t.site.n - 1);
    this.kv.put("tries", t);
  }
}
