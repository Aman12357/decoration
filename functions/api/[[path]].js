const COOKIE = "studio_admin";
const SESSION_SECONDS = 60 * 60 * 12;
const STATUSES = ["pending", "confirmed", "preparing", "completed", "cancelled"];
const PAYMENT_STATUSES = ["unpaid", "paid", "refunded"];

const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers },
  });
const fail = (message, status = 400) => json({ error: message }, status);
const enc = (value) => btoa(String.fromCharCode(...new TextEncoder().encode(value))).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
const dec = (value) => new TextDecoder().decode(Uint8Array.from(atob(value.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0)));
const bytesToB64 = (bytes) => btoa(String.fromCharCode(...new Uint8Array(bytes)));
const b64ToBytes = (value) => Uint8Array.from(atob(value), c => c.charCodeAt(0));
const randomId = () => crypto.randomUUID();

async function hmac(value, secret) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
  return bytesToB64(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value)));
}
async function makeSession(admin, secret) {
  const payload = enc(JSON.stringify({ sub: admin.id, email: admin.email, exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS }));
  return payload + "." + await hmac(payload, secret);
}
async function readSession(request, env) {
  const raw = request.headers.get("cookie") || "";
  const token = raw.split(";").map(v => v.trim()).find(v => v.startsWith(COOKIE + "="))?.slice(COOKIE.length + 1);
  if (!token || !env.SESSION_SECRET) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;
  const expected = await hmac(payload, env.SESSION_SECRET);
  if (signature.length !== expected.length) return null;
  let mismatch = 0;
  for (let i = 0; i < signature.length; i++) mismatch |= signature.charCodeAt(i) ^ expected.charCodeAt(i);
  if (mismatch) return null;
  try {
    const session = JSON.parse(dec(payload));
    if (!session.sub || session.exp < Date.now() / 1000) return null;
    return session;
  } catch { return null; }
}
async function passwordHash(password, salt) {
  const material = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 100000, hash: "SHA-256" }, material, 256);
  return bytesToB64(bits);
}
function cookie(value, maxAge = SESSION_SECONDS) {
  return `${COOKIE}=${value}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`;
}
function validPhone(value) { return /^[+0-9() .-]{8,20}$/.test(value || ""); }
function clean(value, max = 500) { return typeof value === "string" ? value.trim().slice(0, max) : ""; }
function makeReference() {
  return "YS-" + new Date().getFullYear().toString().slice(-2) + "-" + crypto.randomUUID().slice(0, 6).toUpperCase();
}
async function bodyJson(request, maxBytes = 16000) {
  const declaredLength = Number(request.headers.get("content-length") || 0);
  if (declaredLength > maxBytes) {
    const error = new Error("Request too large.");
    error.status = 413;
    throw error;
  }
  const body = await request.arrayBuffer();
  if (body.byteLength > maxBytes) {
    const error = new Error("Request too large.");
    error.status = 413;
    throw error;
  }
  try {
    return JSON.parse(new TextDecoder().decode(body));
  } catch {
    const error = new Error("Please send valid form data.");
    error.status = 400;
    throw error;
  }
}
async function rateLimit(db, request, action) {
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const key = action + ":" + ip;
  const now = Math.floor(Date.now() / 60000);
  await db.prepare(`INSERT INTO rate_limits(key,window_start,hits) VALUES(?,?,1)
    ON CONFLICT(key) DO UPDATE SET hits=CASE WHEN window_start=excluded.window_start THEN hits+1 ELSE 1 END, window_start=excluded.window_start`).bind(key, now).run();
  const row = await db.prepare("SELECT hits FROM rate_limits WHERE key=?").bind(key).first();
  return (row?.hits || 0) <= (action === "login" ? 8 : 8);
}
async function requireAdmin(request, env) {
  const session = await readSession(request, env);
  if (!session) return null;
  return await env.DB.prepare("SELECT id,email FROM admins WHERE id=?").bind(session.sub).first();
}

async function createRequest(request, env, type) {
  if (!await rateLimit(env.DB, request, "submit")) return fail("Too many requests. Please try again later.", 429);
  const data = await bodyJson(request);
  const name = clean(data.name, 100);
  const phone = clean(data.phone, 20);
  const email = clean(data.email, 160);
  const eventDate = clean(data.eventDate, 10);
  const eventTime = clean(data.eventTime, 30);
  const address = clean(data.address || data.venue, 300);
  const itemName = clean(data.itemName || data.eventType, 180);
  const sku = clean(data.itemSku, 40);
  const notes = clean(data.notes || data.message, 1200);
  const amount = Number.isFinite(Number(data.amount)) ? Math.max(0, Math.min(10000000, Math.round(Number(data.amount)))) : 0;
  const quantity = Math.max(1, Math.min(50, Number.parseInt(data.quantity, 10) || 1));
  const paymentMethod = data.paymentMethod === "upi" ? "upi" : "cash";
  if (name.length < 2) return fail("Please enter your full name.");
  if (!validPhone(phone)) return fail("Please enter a valid phone or WhatsApp number.");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Please enter a valid email address.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(eventDate) || eventDate < new Date().toISOString().slice(0, 10)) return fail("Please choose a valid future event date.");
  if (!itemName) return fail("Please tell us which service or item you need.");
  const id = randomId();
  const reference = makeReference();
  await env.DB.prepare(`INSERT INTO requests
    (id,reference,request_type,customer_name,phone,email,event_date,event_time,address,item_name,item_sku,quantity,item_options,notes,amount,payment_method)
    VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`)
    .bind(id, reference, type, name, phone, email || null, eventDate, eventTime || null, address || null, itemName, sku || null, quantity, clean(data.options, 500) || null, notes || null, amount, paymentMethod).run();
  return json({ success: true, reference, message: "Your request has been received. The studio will contact you to confirm availability." }, 201);
}

export async function onRequest(context) {
  const { request, env } = context;
  if (!env.DB) return fail("Database is not connected yet.", 503);
  const url = new URL(request.url);
  const path = url.pathname.replace(/^\/api\/?/, "").replace(/\/$/, "");
  const method = request.method.toUpperCase();

  try {
    if (path === "content" && method === "GET") {
      const rows = await env.DB.prepare("SELECT content_key,content_json FROM site_content").all();
      const content = {};
      for (const row of rows.results || []) {
        try { content[row.content_key] = JSON.parse(row.content_json); } catch {}
      }
      return json({ content });
    }
    if (path === "admin/content" && method === "GET") {
      const admin = await requireAdmin(request, env);
      if (!admin) return fail("Please sign in.", 401);
      const rows = await env.DB.prepare("SELECT content_key,content_json FROM site_content").all();
      const content = {};
      for (const row of rows.results || []) {
        try { content[row.content_key] = JSON.parse(row.content_json); } catch {}
      }
      return json({ content });
    }
    if (path === "admin/content" && method === "PUT") {
      const admin = await requireAdmin(request, env);
      if (!admin) return fail("Please sign in.", 401);
      const data = await bodyJson(request, 550000);
      const key = clean(data.key, 120);
      if (!/^(product|gallery|theme|section):[a-z0-9_-]+$/.test(key)) return fail("Invalid content item.");
      if (!data.value || typeof data.value !== "object" || Array.isArray(data.value)) return fail("Invalid content data.");
      const value = JSON.stringify(data.value);
      if (value.length > 480000) return fail("This image or content is too large. Please use a smaller image.");
      await env.DB.prepare("INSERT INTO site_content(content_key,content_json,updated_at) VALUES(?,?,CURRENT_TIMESTAMP) ON CONFLICT(content_key) DO UPDATE SET content_json=excluded.content_json,updated_at=CURRENT_TIMESTAMP").bind(key, value).run();
      return json({ success: true, key });
    }
    if (path === "admin/setup-status" && method === "GET") {
      const count = await env.DB.prepare("SELECT COUNT(*) AS total FROM admins").first();
      return json({ setupRequired: (count?.total || 0) === 0, setupAvailable: Boolean(env.ADMIN_SETUP_KEY && env.SESSION_SECRET) });
    }
    if (path === "health" && method === "GET") {
      const row = await env.DB.prepare("SELECT COUNT(*) AS total FROM requests").first();
      return json({ status: "ok", database: "connected", requests: row?.total || 0 });
    }
    if (path === "bookings" && method === "POST") return await createRequest(request, env, "decoration_booking");
    if (path === "orders" && method === "POST") return await createRequest(request, env, "cake_order");

    if (path === "admin/setup" && method === "POST") {
      if (!env.ADMIN_SETUP_KEY || !env.SESSION_SECRET) return fail("Admin setup is not configured. Add ADMIN_SETUP_KEY and SESSION_SECRET in Cloudflare Pages settings.", 503);
      if (!await rateLimit(env.DB, request, "setup")) return fail("Too many attempts. Try again later.", 429);
      const count = await env.DB.prepare("SELECT COUNT(*) AS total FROM admins").first();
      if ((count?.total || 0) > 0) return fail("Admin setup is already complete. Please sign in.", 409);
      const data = await bodyJson(request);
      const setupKey = clean(data.setupKey, 200);
      if (setupKey !== env.ADMIN_SETUP_KEY) return fail("Invalid setup key.", 401);
      const email = clean(data.email, 160).toLowerCase();
      const password = typeof data.password === "string" ? data.password : "";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Enter a valid admin email.");
      if (password.length < 12 || password.length > 64) return fail("Use an admin password between 12 and 64 characters.");
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const hash = await passwordHash(password, salt);
      const id = randomId();
      await env.DB.prepare("INSERT INTO admins(id,email,password_salt,password_hash) VALUES(?,?,?,?)").bind(id, email, bytesToB64(salt), hash).run();
      const token = await makeSession({ id, email }, env.SESSION_SECRET);
      return json({ success: true, email }, 201, { "set-cookie": cookie(token) });
    }

    if (path === "admin/login" && method === "POST") {
      if (!env.SESSION_SECRET) return fail("Admin login is not configured.", 503);
      if (!await rateLimit(env.DB, request, "login")) return fail("Too many login attempts. Wait a minute and try again.", 429);
      const data = await bodyJson(request);
      const email = clean(data.email, 160).toLowerCase();
      const password = typeof data.password === "string" ? data.password : "";
      const admin = await env.DB.prepare("SELECT * FROM admins WHERE email=?").bind(email).first();
      if (!admin || password.length > 64) return fail("Email or password is incorrect.", 401);
      const hash = await passwordHash(password, b64ToBytes(admin.password_salt));
      if (hash !== admin.password_hash) return fail("Email or password is incorrect.", 401);
      const token = await makeSession(admin, env.SESSION_SECRET);
      return json({ success: true, email: admin.email }, 200, { "set-cookie": cookie(token) });
    }
    if (path === "admin/logout" && method === "POST") return json({ success: true }, 200, { "set-cookie": cookie("", 0) });
    if (path === "admin/me" && method === "GET") {
      const admin = await requireAdmin(request, env);
      return admin ? json({ authenticated: true, email: admin.email }) : json({ authenticated: false }, 401);
    }
    if (path === "admin/requests" && method === "GET") {
      const admin = await requireAdmin(request, env);
      if (!admin) return fail("Please sign in.", 401);
      const filter = url.searchParams.get("status");
      const rows = filter && STATUSES.includes(filter)
        ? await env.DB.prepare("SELECT * FROM requests WHERE status=? ORDER BY created_at DESC LIMIT 200").bind(filter).all()
        : await env.DB.prepare("SELECT * FROM requests ORDER BY created_at DESC LIMIT 200").all();
      return json({ requests: rows.results || [] });
    }
    const match = path.match(/^admin\/requests\/([a-f0-9-]+)$/i);
    if (match && method === "PATCH") {
      const admin = await requireAdmin(request, env);
      if (!admin) return fail("Please sign in.", 401);
      const data = await bodyJson(request);
      if (data.status && !STATUSES.includes(data.status)) return fail("Invalid order status.");
      if (data.paymentStatus && !PAYMENT_STATUSES.includes(data.paymentStatus)) return fail("Invalid payment status.");
      const fields = [];
      const values = [];
      if (data.status) { fields.push("status=?"); values.push(data.status); }
      if (data.paymentStatus) { fields.push("payment_status=?"); values.push(data.paymentStatus); }
      if (!fields.length) return fail("No valid changes were provided.");
      fields.push("updated_at=CURRENT_TIMESTAMP");
      values.push(match[1]);
      const result = await env.DB.prepare(`UPDATE requests SET ${fields.join(",")} WHERE id=?`).bind(...values).run();
      if (!result.meta?.changes) return fail("Request not found.", 404);
      return json({ success: true });
    }
    return fail("API route not found.", 404);
  } catch (error) {
    if (error?.status === 400 || error?.status === 413) return fail(error.message, error.status);
    console.error("API request failed", error);
    return fail("Something went wrong. Please try again.", 500);
  }
}
