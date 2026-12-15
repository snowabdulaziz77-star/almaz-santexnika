/**
 * Cloudflare Worker: secure Telegram order notification endpoint.
 * Configure secrets: TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID, ORDER_API_SECRET.
 * Configure env.ALLOWED_ORIGIN with the exact storefront origin.
 *
 * This endpoint expects a trusted order backend to call it after validating
 * product IDs, current prices, stock and customer input. Do not call it
 * directly from an untrusted browser checkout.
 */
function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" }
  });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowedOrigin = env.ALLOWED_ORIGIN || "";
    const cors = {
      "Access-Control-Allow-Origin": origin === allowedOrigin ? origin : "null",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
      "Vary": "Origin"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }
    if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
    if (!allowedOrigin || origin !== allowedOrigin) return json({ error: "Origin not allowed" }, 403);

    const auth = request.headers.get("Authorization") || "";
    if (!env.ORDER_API_SECRET || auth !== `Bearer ${env.ORDER_API_SECRET}`) {
      return json({ error: "Unauthorized" }, 401);
    }
    if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) {
      return json({ error: "Telegram secrets are not configured" }, 503);
    }

    let order;
    try { order = await request.json(); } catch { return json({ error: "Invalid JSON" }, 400); }
    if (!order || typeof order.orderId !== "string" || !Array.isArray(order.items) || order.items.length === 0) {
      return json({ error: "Invalid order payload" }, 400);
    }

    const safe = value => String(value ?? "").replace(/[<>]/g, "").slice(0, 300);
    const lines = [
      "🛒 ALMAZ SANTEXNIKA — yangi buyurtma",
      `Buyurtma: ${safe(order.orderId)}`,
      `Mijoz: ${safe(order.customerName)}`,
      `Telefon: ${safe(order.phone)}`,
      `Manzil: ${safe(order.address)}`,
      "",
      ...order.items.slice(0, 30).map(item =>
        `• ${safe(item.name)} × ${Math.max(1, Math.min(99, Number(item.quantity) || 1))}`
      ),
      "",
      `Jami: ${safe(order.total)} so'm`
    ];

    const response = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text: lines.join("\n") })
    });
    if (!response.ok) return json({ error: "Telegram delivery failed" }, 502);
    return json({ ok: true });
  }
};