# ALMAZ SANTEXNIKA — buyurtma API sozlash

## Nima tayyorlandi
- `functions/telegram-worker.js`: buyurtmani serverda tekshiradi, Cloudflare KV omboriga saqlaydi va Telegram chatiga xabar yuboradi.
- Frontend checkout: Worker URL kiritilgandan keyin savatdagi faqat mahsulot ID va miqdorini yuboradi. Narxni brauzerdan qabul qilmaydi; server katalogdan hisoblaydi.
- Buyurtma yozuvlari KV'da 90 kun saqlanadi.

## Muhim cheklov
Saytdagi 8 mahsulot, rasmlar va narxlar hozircha DEMO. Haqiqiy mahsulotlar, narxlar va ombor mavjudligi amakingiz tomonidan tasdiqlanmaguncha buyurtma xabarlari ham namuna qiymatlar bilan keladi. Bu API hali to‘liq savdo/ombor tizimi emas.

## Cloudflare'da bir martalik sozlash
1. Cloudflare Dashboard → Workers & Pages → Create → Worker.
2. `functions/telegram-worker.js` kodini Worker editoriga joylashtiring va deploy qiling.
3. Worker → Settings → Bindings → KV Namespace qo‘shing. Variable name: `ORDERS`. Yangi KV namespace yarating va ulang.
4. Worker → Settings → Variables and Secrets:
   - Secret `TELEGRAM_BOT_TOKEN`: BotFather bergan token (hech qachon GitHub yoki chatga qo‘ymang).
   - Secret `TELEGRAM_CHAT_ID`: sizning Telegram ID raqamingiz.
   - Plain variable `ALLOWED_ORIGIN`: ishlatiladigan saytning aniq origin'i, masalan `https://snowabdulaziz77-star.github.io` yoki `https://almaz-santexnika.web.app`. Qaysi hostingdan foydalanilsa, o‘shani kiriting.
5. Worker URL manzilini oling. `js/app.js` ichidagi `ORDER_API_URL` qiymatiga Worker HTTPS URL'ini kiriting va GitHub'ga commit qiling.
6. Saytni yangilang va kichik test buyurtma yuboring. Telegram xabari kelishi va KV'da `order:ALM-...` yozuvi paydo bo‘lishini tekshiring.

## Eslatma
- Telegram bot tokeni faqat Cloudflare Secret bo‘lishi kerak.
- Bot chatini oldindan `/start` bilan ishga tushirish kerak (siz bajargansiz).
- Bu versiyada mijozning ismi, telefoni, manzili va buyurtma ma'lumotlari KV'da 90 kun saqlanadi.
- Buyurtma xabari Telegram'ga borishi haqiqiy narx/mavjudlik tasdiqlandi degani emas. Do‘kon mijoz bilan aloqaga chiqib tasdiqlashi kerak.
- Worker URL ulanmaguncha sayt checkout demo rejimida qoladi.
