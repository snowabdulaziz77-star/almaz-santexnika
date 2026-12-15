# ALMAZ SANTEXNIKA — Admin panelni yoqish

Admin sahifa: https://snowabdulaziz77-star.github.io/almaz-santexnika/admin.html

## 1. Cloudflare Worker kodini yangilash
1. Cloudflare Dashboard → Workers & Pages → `misty-wood-8a41` → Edit code.
2. GitHub'dagi `functions/telegram-worker.js` faylining to‘liq kodini oching:
   https://github.com/snowabdulaziz77-star/almaz-santexnika/blob/main/functions/telegram-worker.js
3. Fayldagi barcha kodni Worker editoridagi eski kod o‘rniga qo‘ying va Deploy bosing.
4. Mavjud `ORDERS` KV binding, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` secretlari va `ALLOWED_ORIGIN` variable qiymatlarini saqlab qoling.

## 2. Admin maxfiy kalitini yaratish
Windows PowerShell'da quyidagi buyruqni ishga tushiring. U tasodifiy 48 belgili kalit chiqaradi:

```powershell
$bytes = New-Object byte[] 36
$rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
$rng.GetBytes($bytes)
$ADMIN_TOKEN = [Convert]::ToBase64String($bytes).TrimEnd('=').Replace('+','-').Replace('/','_')
$ADMIN_TOKEN
```

Chiqqan kalitni hech kimga yubormang va GitHub'ga joylamang.

Cloudflare → Worker → Settings → Variables and Secrets → Add → Secret:
- Name: `ADMIN_TOKEN`
- Value: PowerShell chiqargan maxfiy kalit.

Save/Deploy qiling. Boshqa secretlarni o‘zgartirmang.

## 3. Kirish
1. Saytning admin manzilini oching: https://snowabdulaziz77-star.github.io/almaz-santexnika/admin.html
2. `ADMIN_TOKEN` qiymatini kiriting.
3. Buyurtmalar yuklangach statuslarni yangilash mumkin.

Kalit faqat joriy brauzer sessiyasida saqlanadi. Chiqish tugmasi sessiya kalitini tozalaydi.

## Statuslar
- Yangi
- Tasdiqlangan
- Tayyorlanmoqda
- Yakunlangan
- Bekor qilingan

## Xavfsizlik va cheklovlar
- Admin API `Authorization: Bearer` orqali tekshiradi; admin kaliti frontend kodida saqlanmaydi.
- Buyurtmalar mavjud `ORDERS` KV ichida saqlanadi va 90 kundan keyin o‘chadi.
- Faqat `https://snowabdulaziz77-star.github.io` origin ruxsat etilgan.
- Mahsulot narxlari hanuz demo qiymatlar; haqiqiy narx va zaxirani do‘kon tasdiqlashi kerak.
- Bu boshlang‘ich admin panel: alohida foydalanuvchi rollari, audit jurnali va rate-limit hali qo‘shilmagan. Maxfiy kalitni ulashmang.
