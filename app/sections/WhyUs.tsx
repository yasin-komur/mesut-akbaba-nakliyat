"use client";

import { motion } from "framer-motion";

interface WhyUsProps {
  lang: "tr" | "en";
}

const WhyUs = ({ lang }: WhyUsProps) => {
  const content = {
    tr: {
      title: "Neden Mesut Akbaba Nakliyat?",
      subtitle: "Güvenilir ve profesyonel hizmetin adresi",
      points: [
        "500+ Mutlu Müşteri",
        "%95 Memnuniyet Oranı",
        "Sigortalı Taşımacılık",
        "7/24 Müşteri Desteği",
        "Profesyonel Ekip",
        "Zamanında Teslimat",
      ],
      stats: [
        { value: "500+", label: "Mutlu Müşteri" },
        { value: "%95", label: "Memnuniyet" },
        { value: "1000+", label: "Başarılı Taşıma" },
        { value: "24/7", label: "Destek" },
      ],
    },
    en: {
      title: "Why Mesut Akbaba Nakliyat?",
      subtitle: "The address of reliable and professional service",
      points: [
        "500+ Happy Customers",
        "95% Satisfaction Rate",
        "Insured Transportation",
        "24/7 Customer Support",
        "Professional Team",
        "On-Time Delivery",
      ],
      stats: [
        { value: "500+", label: "Happy Customers" },
        { value: "95%", label: "Satisfaction" },
        { value: "1000+", label: "Successful Moves" },
        { value: "24/7", label: "Support" },
      ],
    },
  };

  const current = content[lang];

  return (
    <section id="why-us" className="py-20 bg-[color:var(--surface)]">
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
          <p className="text-lg text-[color:var(--text-muted)]">{current.subtitle}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <ul className="space-y-4">
              {current.points.map((point, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start"
                >
                  <span className="mr-4 text-2xl text-[color:var(--accent)]">✓</span>
                  <span className="text-lg text-[color:var(--text-main)]">
                    {point}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-6"
          >
            {current.stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="rounded-lg p-6 text-center bg-[color:var(--surface-alt)]"
              >
                <div className="mb-2 text-4xl font-bold text-[color:var(--accent)]">
                  {stat.value}
                </div>
                <div className="text-[color:var(--text-muted)]">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
