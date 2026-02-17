import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mesut Akbaba Nakliyat - Ankara'dan Türkiye'nin Her Yerine",
  description:
    "Mesut Akbaba Nakliyat ile Ankara'dan Türkiye'nin her yerine güvenli taşımacılık hizmetleri. Evden eve nakliyat, ofis taşıma ve parça eşya taşımacılığı.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body>
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-17906798206"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17906798206');
          `}
        </Script>
        {children}
      </body>
    </html>
  );
}
