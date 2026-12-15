/**
 * ALMAZ SANTEXNIKA — Cloudflare Worker.
 * Bind KV namespace ORDERS. Secrets: TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID, ADMIN_TOKEN.
 * Variable: ALLOWED_ORIGIN.
 * Catalog prices are demo values until confirmed by the shop.
 */
const CATALOG = {
  1: { name: "Zamonaviy oshxona krani", price: 285000 },
  2: { name: "Dush komplekti — Classic", price: 420000 },
  3: { name: "Oq rangli rakvina", price: 560000 },
  4: { name: "Suv quvuri to‘plami", price: 95000 },
  5: { name: "Vanna uchun kran", price: 375000 },
  6: { name: "Dush shlangi va aksessuar", price: 78000 },
  7: { name: "Minimalist rakvina", price: 610000 },
  8: { name: "Santexnika ulash moslamasi", price: 45000 },
  9: { name: "Oshxona uchun ixcham kran", price: 315000 },
  10: { name: "Dush kallagi — zamonaviy", price: 185000 },
  11: { name: "Dush ustuni komplekti", price: 520000 },
  12: { name: "Rakvina sifoni", price: 68000 },
  13: { name: "Rakvina uchun aralashtirgich", price: 245000 },
  14: { name: "Suv quvuri ulash burchagi", price: 25000 },
  15: { name: "Quvur uchun ulash muftasi", price: 18000 },
  16: { name: "Santexnika montaj aksessuari", price: 35000 },
  17: { name: "Dush uchun termostatli aralashtirgich", price: 465000 },
  18: { name: "Devorga o‘rnatiladigan vanna krani", price: 395000 },
  19: { name: "Sensorli qo‘l yuvish krani", price: 690000 },
  20: { name: "Ikki tutqichli oshxona krani", price: 220000 },
  21: { name: "Dush kabinasi uchun kran", price: 355000 },
  22: { name: "Qo‘l dushi", price: 95000 },
  23: { name: "Dush shlangi 1.5 metr", price: 45000 },
  24: { name: "Dush shtangasi", price: 125000 },
  25: { name: "Yuqori yomg‘ir dushi", price: 285000 },
  26: { name: "Dush kabinasi komplekti", price: 1250000 },
  27: { name: "Oshxona uchun zanglamas po‘lat rakvina", price: 480000 },
  28: { name: "Rakvina ustuni", price: 275000 },
  29: { name: "Rakvina uchun oyoq", price: 165000 },
  30: { name: "Rakvina kronshteyni", price: 55000 },
  31: { name: "Rakvina chiqish qopqog‘i", price: 35000 },
  32: { name: "Polga o‘rnatiladigan unitaz", price: 950000 },
  33: { name: "Osma unitaz kosasi", price: 1350000 },
  34: { name: "Unitaz bak komplekti", price: 420000 },
  35: { name: "Unitaz o‘rindig‘i", price: 125000 },
  36: { name: "Unitaz uchun armatura", price: 145000 },
  37: { name: "Akril vanna", price: 1850000 },
  38: { name: "Vanna sifoni komplekti", price: 115000 },
  39: { name: "Vanna oyoqlari to‘plami", price: 95000 },
  40: { name: "Vanna uchun ekran", price: 380000 },
  41: { name: "PPR burchak 90°", price: 8000 },
  42: { name: "PPR troynik", price: 12000 },
  43: { name: "PPR mufta", price: 7000 },
  44: { name: "PPR tashqi rezbali adapter", price: 18000 },
  45: { name: "PPR ichki rezbali adapter", price: 19000 },
  46: { name: "PPR kran", price: 65000 },
  47: { name: "Metall-plastik quvur fittingi", price: 22000 },
  48: { name: "Oshxona rakvinasi sifoni", price: 58000 },
  49: { name: "Ikki kosali rakvina sifoni", price: 85000 },
  50: { name: "Gofra sifon", price: 32000 },
  51: { name: "Dush trap drenaj", price: 175000 },
  52: { name: "Suv bosimini oshiruvchi nasos", price: 780000 },
  53: { name: "Suv uchun sirkulyatsion nasos", price: 620000 },
  54: { name: "Drenaj nasosi", price: 950000 },
  55: { name: "Ichimlik suvi filtri", price: 450000 },
  56: { name: "Mexanik suv filtri", price: 125000 },
  57: { name: "Filtr kartriji", price: 65000 },
  58: { name: "Radiator krani", price: 85000 },
  59: { name: "Radiator ulash komplekti", price: 145000 },
  60: { name: "Pol isitish kollektor bloki", price: 1250000 },
  61: { name: "PPR quvur 20 mm", price: 18000 },
  62: { name: "PPR quvur 25 mm", price: 26000 },
  63: { name: "Kanalizatsiya quvuri 50 mm", price: 42000 },
  64: { name: "Kanalizatsiya quvuri 110 mm", price: 78000 },
  65: { name: "Metall-plastik quvur", price: 35000 },
  66: { name: "FUM lenta", price: 12000 },
  67: { name: "Santexnika germetigi", price: 45000 },
  68: { name: "Quvur izolyatsiyasi", price: 22000 },
  69: { name: "Quvur uchun xomut", price: 9000 },
  70: { name: "Rezina prokladkalar to‘plami", price: 18000 },
  71: { name: "Sovun idishi", price: 55000 },
  72: { name: "Sochiq ilgichi", price: 65000 },
  73: { name: "Hojatxona qog‘ozi ushlagichi", price: 58000 },
  74: { name: "Hammom javonchasi", price: 95000 },
  75: { name: "Rakvina aralashtirgich aeratori", price: 22000 },
  76: { name: "Suv hisoblagich", price: 165000 },
  77: { name: "Sharli kran", price: 55000 }
};
const STATUSES = new Set(["new", "confirmed", "preparing", "completed", "cancelled"]);
const json = (data, status = 200, headers = {}) => new Response(JSON.stringify(data), {
  status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers }
});
const clean = (value, max = 180) => String(value ?? "").replace(/[<>\u0000-\u001F]/g, " ").trim().slice(0, max);
function corsHeaders(origin, allowed) {
  return {
    "Access-Control-Allow-Origin": origin === allowed ? origin : "null",
    "Access-Control-Allow-Methods": "POST, GET, PATCH, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
}
function isAdmin(request, env) {
  const expected = env.ADMIN_TOKEN || "";
  const supplied = (request.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
  return expected.length >= 24 && supplied.length === expected.length &&
    crypto.subtle ? supplied === expected : false;
}
async function listOrders(env) {
  const orders = [];
  let cursor;
  do {
    const page = await env.ORDERS.list({ prefix: "order:", limit: 1000, ...(cursor ? { cursor } : {}) });
    const values = await Promise.all(page.keys.map(key => env.ORDERS.get(key.name, "json")));
    for (const value of values) if (value) orders.push(value);
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);
  orders.sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
  return orders;
}
async function createOrder(request, env, cors) {
  if (!env.ORDERS || !env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) {
    return json({ error: "Server is not fully configured" }, 503, cors);
  }
  let input;
  try { input = await request.json(); } catch { return json({ error: "Invalid JSON" }, 400, cors); }
  const customerName = clean(input?.customerName, 100);
  const phone = clean(input?.phone, 32);
  const address = clean(input?.address, 180);
  const note = clean(input?.note, 300);
  const phoneDigits = phone.replace(/\D/g, "");
  if (customerName.length < 2 || phoneDigits.length < 9 || phoneDigits.length > 15) {
    return json({ error: "Ism yoki telefon raqami noto‘g‘ri." }, 400, cors);
  }
  if (!Array.isArray(input?.items) || input.items.length < 1 || input.items.length > 20) {
    return json({ error: "Savat tarkibi noto‘g‘ri." }, 400, cors);
  }
  const items = [];
  let total = 0;
  for (const raw of input.items) {
    const id = Number(raw?.id), quantity = Number(raw?.quantity), product = CATALOG[id];
    if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
      return json({ error: "Mahsulot yoki miqdor noto‘g‘ri." }, 400, cors);
    }
    items.push({ id, name: product.name, price: product.price, quantity });
    total += product.price * quantity;
  }
  if (!Number.isSafeInteger(total) || total <= 0) return json({ error: "Buyurtma summasi noto‘g‘ri." }, 400, cors);
  const orderId = "ALM-" + crypto.randomUUID().slice(0, 8).toUpperCase();
  const order = {
    orderId, status: "new", customerName, phone, address, note, items, total,
    currency: "UZS", priceStatus: "DEMO — narxlar do‘kon bilan tasdiqlanadi",
    createdAt: new Date().toISOString()
  };
  try {
    await env.ORDERS.put("order:" + orderId, JSON.stringify(order), { expirationTtl: 60 * 60 * 24 * 90 });
  } catch {
    return json({ error: "Buyurtmani saqlashda xatolik. Qayta urinib ko‘ring." }, 503, cors);
  }
  const lines = [
    "🛒 ALMAZ SANTEXNIKA — yangi buyurtma",
    "Buyurtma: " + orderId, "Mijoz: " + customerName, "Telefon: " + phone,
    "Manzil: " + (address || "Ko‘rsatilmagan"), note ? "Izoh: " + note : "",
    "", ...items.map(item => "• " + item.name + " × " + item.quantity + " — " +
      new Intl.NumberFormat("uz-UZ").format(item.price * item.quantity) + " so‘m"),
    "", "Jami (namuna): " + new Intl.NumberFormat("uz-UZ").format(total) + " so‘m",
    "Eslatma: narxlar va mavjudlikni mijoz bilan tasdiqlang."
  ].filter(Boolean);
  try {
    const telegram = await fetch("https://api.telegram.org/bot" + env.TELEGRAM_BOT_TOKEN + "/sendMessage", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text: lines.join("\n") })
    });
    const result = await telegram.json().catch(() => ({}));
    if (!telegram.ok || !result.ok) {
      await env.ORDERS.put("order:" + orderId, JSON.stringify({ ...order, notificationStatus: "failed" }), { expirationTtl: 7776000 });
      return json({ error: "Buyurtma saqlandi, ammo Telegram xabari yuborilmadi.", orderId }, 502, cors);
    }
    await env.ORDERS.put("order:" + orderId, JSON.stringify({ ...order, notificationStatus: "sent" }), { expirationTtl: 7776000 });
  } catch {
    return json({ error: "Buyurtma saqlandi, ammo Telegram bilan aloqa amalga oshmadi.", orderId }, 502, cors);
  }
  return json({ ok: true, orderId, message: "Buyurtma qabul qilindi. Do‘kon narx va mavjudlikni tasdiqlaydi." }, 201, cors);
}
export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = env.ALLOWED_ORIGIN || "";
    const cors = corsHeaders(origin, allowed);
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (!allowed || origin !== allowed) return json({ error: "Origin not allowed" }, 403, cors);
    if (!env.ORDERS) return json({ error: "Order storage is not configured" }, 503, cors);

    if (url.pathname === "/admin/orders") {
      if (!isAdmin(request, env)) return json({ error: "Admin ruxsati yo‘q. Kalitni tekshiring." }, 401, cors);
      if (request.method === "GET") {
        try { return json({ ok: true, orders: await listOrders(env) }, 200, cors); }
        catch { return json({ error: "Buyurtmalarni yuklab bo‘lmadi." }, 500, cors); }
      }
      if (request.method === "PATCH") {
        const id = clean(url.searchParams.get("id"), 32);
        let input;
        try { input = await request.json(); } catch { return json({ error: "JSON noto‘g‘ri." }, 400, cors); }
        if (!/^ALM-[A-F0-9]{8}$/.test(id) || !STATUSES.has(input?.status)) {
          return json({ error: "Buyurtma ID yoki status noto‘g‘ri." }, 400, cors);
        }
        try {
          const order = await env.ORDERS.get("order:" + id, "json");
          if (!order) return json({ error: "Buyurtma topilmadi." }, 404, cors);
          const updated = { ...order, status: input.status, updatedAt: new Date().toISOString() };
          await env.ORDERS.put("order:" + id, JSON.stringify(updated), { expirationTtl: 7776000 });
          return json({ ok: true, order: updated }, 200, cors);
        } catch { return json({ error: "Statusni saqlashda xatolik." }, 500, cors); }
      }
      return json({ error: "Method not allowed" }, 405, cors);
    }

    if (request.method !== "POST") return json({ error: "Method not allowed" }, 405, cors);
    return createOrder(request, env, cors);
  }
};
