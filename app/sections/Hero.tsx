"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface HeroProps {
  lang: "tr" | "en";
}

const Hero = ({ lang }: HeroProps) => {
  const content = {
    tr: {
      headline: "Güvenli ve Hızlı Taşımacılık Hizmetleri",
      subheadline: "Ankara'dan Türkiye'nin her yerine güvenli taşımacılık",
      cta1: "Hemen Teklif Al",
      cta2: "WhatsApp ile İletişim",
      trust: [
        "✓ Sigortalı Taşımacılık",
        "✓ 500+ Mutlu Müşteri",
        "✓ 7/24 Destek",
      ],
    },
    en: {
      headline: "Safe and Fast Moving Services",
      subheadline: "Safe transportation from Ankara to all of Turkey",
      cta1: "Get Quote Now",
      cta2: "Contact via WhatsApp",
      trust: [
        "✓ Insured Transportation",
        "✓ 500+ Happy Customers",
        "✓ 24/7 Support",
      ],
    },
  };

  const current = content[lang];

  const scrollToQuote = () => {
    const element = document.querySelector("#quote");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="pt-20 pb-16 text-white bg-gradient-to-br from-[var(--primary-from)] to-[var(--primary-to)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              {current.headline}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/80">
              {current.subheadline}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button
                onClick={scrollToQuote}
                className="bg-accent hover:bg-accent/90 text-white font-semibold px-8 py-4 rounded-lg transition-colors"
              >
                {current.cta1}
              </button>
              <a
                href="https://wa.me/905352962422"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-lg transition-colors text-center border border-white/20 inline-flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                {current.cta2}
              </a>
            </div>

            <ul className="space-y-2">
              {current.trust.map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="text-lg text-white/80"
                >
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden md:block"
          >
            <div className="bg-white/10 rounded-2xl p-4 sm:p-6 lg:p-8 backdrop-blur-sm">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-xl">
                <Image
                  src="/1.jpeg"
                  alt={
                    lang === "tr"
                      ? "Mesut Akbaba Nakliyat kamyonu ile taşıma hizmeti"
                      : "Mesut Akbaba Nakliyat truck ready for moving service"
                  }
                  fill
                  priority
                  className="object-cover"
                  sizes="(min-width: 1024px) 40vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
