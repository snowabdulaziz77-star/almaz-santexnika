# ALMAZ SANTEXNIKA — Firebase va Admin tayyorlash

## Hozir repositoryga qo‘shilgan
- `firestore.rules`: ommaviy katalogni o‘qish mumkin, boshqaruv faqat admin custom claim bilan.
- `storage.rules`: mahsulot rasmlarini faqat admin yuklay oladi.
- `firebase/firebase-config.example.js`: web config namunasi.
- `functions/telegram-worker.js`: Telegram xabarnomasi uchun Cloudflare Worker skeleti.

## Muhim xavfsizlik
Buyurtma yozish Firestore Rules orqali mijoz brauzeriga ochilmagan. Buyurtma yaratish uchun server-side endpoint kerak: u mahsulot ID, narx va ombordagi miqdorni Firestore'dan qayta tekshirishi, jami summani o‘zi hisoblashi va keyin buyurtmani saqlashi kerak.

Admin huquqi email yoki frontenddagi yashirin sahifa bilan belgilanmaydi. Ishonchli Firebase Admin SDK muhitida foydalanuvchiga `admin: true` custom claim berilishi kerak. Service-account kalitini GitHub'ga hech qachon yuklamang.

## Firebase Console'da bajariladigan ishlar
1. Firebase loyihasida Authentication'ni yoqing.
2. Admin foydalanuvchisini yarating.
3. Firestore Database yarating.
4. Storage'ni yoqing.
5. `firestore.rules` va `storage.rules` qoidalarini deploy qiling.
6. Web app config qiymatlarini `firebase-config.js` ga kiriting (bu faylni public repositoryga maxfiy server kalitlari bilan qo‘shmang).

## Telegram Worker secrets
Cloudflare Worker sozlamalarida quyidagilarni Secret sifatida belgilang:
- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`
- `ORDER_API_SECRET`

Oddiy environment variable sifatida emas, Secret sifatida saqlang. `ALLOWED_ORIGIN` ga saytning aniq HTTPS manzilini kiriting.

## Hozircha ulanmagan qismlar
Bu commit xavfsiz qoidalar va integratsiya skeletini qo‘shadi. Firebase loyihasiga deploy, admin custom claim berish, haqiqiy buyurtma API va Telegram Worker deploy hali bajarilmagan. Ular tegishli Firebase/Cloudflare ruxsatlari va konfiguratsiyasi bilan yakunlanadi.
