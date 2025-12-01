"use client";

import { motion } from "framer-motion";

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
                href="https://wa.me/905551234567"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-lg transition-colors text-center border border-white/20"
              >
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
            <div className="bg-white/10 rounded-2xl p-8 backdrop-blur-sm">
              <div className="aspect-square bg-gradient-to-br from-accent/20 to-accent/5 rounded-lg flex items-center justify-center">
                <svg
                  className="w-full h-full text-white/20"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                  />
                </svg>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
