import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lodara Nakliyat - Ankara'dan Türkiye'nin Her Yerine",
  description:
    "Lodara Nakliyat ile Ankara'dan Türkiye'nin her yerine güvenli taşımacılık hizmetleri. Evden eve nakliyat, ofis taşıma ve parça eşya taşımacılığı.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
