"use client";

import { motion } from "framer-motion";

interface CoverageProps {
  lang: "tr" | "en";
}

const Coverage = ({ lang }: CoverageProps) => {
  const content = {
    tr: {
      title: "Hizmet Bölgelerimiz",
      subtitle: "Ankara'dan Türkiye'nin her yerine",
      ankaraTitle: "Ankara İlçeleri",
      ankaraDistricts: [
        "Çankaya",
        "Keçiören",
        "Yenimahalle",
        "Mamak",
        "Sincan",
        "Etimesgut",
        "Altındağ",
        "Pursaklar",
        "Gölbaşı",
        "Polatlı",
        "Beypazarı",
        "ve diğer tüm ilçeler",
      ],
      turkeyTitle: "Türkiye Geneli",
      turkeyDescription:
        "Tüm şehirlere düzenli seferlerimiz ile eşyalarınızı güvenle taşıyoruz.",
    },
    en: {
      title: "Our Service Areas",
      subtitle: "From Ankara to all of Turkey",
      ankaraTitle: "Ankara Districts",
      ankaraDistricts: [
        "Çankaya",
        "Keçiören",
        "Yenimahalle",
        "Mamak",
        "Sincan",
        "Etimesgut",
        "Altındağ",
        "Pursaklar",
        "Gölbaşı",
        "Polatlı",
        "Beypazarı",
        "and all other districts",
      ],
      turkeyTitle: "All Over Turkey",
      turkeyDescription:
        "We safely transport your belongings to all cities with our regular services.",
    },
  };

  const current = content[lang];

  return (
    <section
      id="coverage"
      className="py-20 bg-[color:var(--surface-alt)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[color:var(--primary)]">
            {current.title}
          </h2>
          <p className="text-lg text-[color:var(--text-muted)]">
            {current.subtitle}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-lg p-8 shadow-md bg-[color:var(--surface)]"
          >
            <h3 className="text-2xl font-semibold mb-6 text-[color:var(--primary)]">
              {current.ankaraTitle}
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {current.ankaraDistricts.map((district, index) => (
                <div
                  key={index}
                  className="flex items-center text-[color:var(--text-muted)]"
                >
                  <span className="mr-2 text-[color:var(--accent)]">•</span>
                  {district}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-lg p-8 shadow-md bg-[color:var(--surface)]"
          >
            <h3 className="text-2xl font-semibold mb-6 text-[color:var(--primary)]">
              {current.turkeyTitle}
            </h3>
            <p className="text-lg leading-relaxed text-[color:var(--text-main)]">
              {current.turkeyDescription}
            </p>
            <div className="mt-6 flex items-center font-semibold text-[color:var(--accent)]">
              <svg
                className="w-6 h-6 mr-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              {lang === "tr" ? "Türkiye'nin Tüm Şehirleri" : "All Cities of Turkey"}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Coverage;
