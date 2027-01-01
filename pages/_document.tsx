import { Head, Html, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="UTF-8" />
        <meta name="title" content="Nestar Demo" />
        <meta name="robots" content=" index, follow" />
        <link rel="icon" type="image/png" href="/img/logo/favicon.svg" />

        {/* SEO */}
        <meta
          name="keyword"
          content={"nestar, nestar.uz, devex mern, mern nestjs fullstack"}
        />
        <meta
          name="description"
          content={
            "Buy and sell properties anywhere anytime in South Korea. | " +
            "Покупайте и продавайте недвижимость в любой точке Южной Кореи в любое время. | " +
            "대한민국 언제 어디서나 부동산을 사고팔 수 있습니다."
          }
        />
      </Head>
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
