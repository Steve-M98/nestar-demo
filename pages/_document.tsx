import { Head, Html, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

//  _ pastki chiziqcha bilan boshlangan papkalar server side rendering boladi serverda ishga tushadi
// clientga korinmaydi client app ni console.logida ham chiqmaydi
// SSR boladigan faylllar ichida hooklarni ham ishlatib bolmaydi
// Ser S Ren faylni clientga korinadigan qilish uchun " use client" deb yozib qoyish kerak fayl boshiga
// Pages Routing ichida biz hooks orqali qaysi DEVICE,
// yani telefon orqali yoki Komp orqali kiryatganini tekshirib shunga moslab app ni ochishimiz kerak boladi
