"use client";

import { motion } from "framer-motion";

interface ServicesProps {
  lang: "tr" | "en";
}

const Services = ({ lang }: ServicesProps) => {
  const content = {
    tr: {
      title: "Hizmetlerimiz",
      subtitle: "Her türlü taşımacılık ihtiyacınız için çözümler",
      services: [
        {
          title: "Evden Eve Nakliyat",
          points: [
            "Eşyalarınızın güvenli paketlenmesi",
            "Profesyonel taşıma ekibi",
            "Sigortalı taşımacılık",
          ],
        },
        {
          title: "Ofis Taşıma",
          points: [
            "Kesintisiz iş akışı için planlama",
            "Ekipmanların güvenli taşınması",
            "Hızlı kurulum desteği",
          ],
        },
        {
          title: "Parça Eşya Taşımacılığı",
          points: [
            "Küçük ve orta ölçekli gönderiler",
            "Ekonomik fiyatlandırma",
            "Esnek teslimat seçenekleri",
          ],
        },
        {
          title: "Asansörlü Taşımacılık",
          points: [
            "Büyük eşyalar için özel çözüm",
            "Zarar riskini minimize eder",
            "Hızlı ve güvenli taşıma",
          ],
        },
        {
          title: "Şehirlerarası Nakliyat",
          points: [
            "Türkiye geneli hizmet",
            "Takip edilebilir gönderiler",
            "Zamanında teslimat garantisi",
          ],
        },
        {
          title: "Şehir İçi Nakliyat",
          points: [
            "Ankara içi tüm bölgeler",
            "Aynı gün teslimat",
            "Uygun fiyat garantisi",
          ],
        },
      ],
    },
    en: {
      title: "Our Services",
      subtitle: "Solutions for all your transportation needs",
      services: [
        {
          title: "Residential Moving",
          points: [
            "Safe packaging of your belongings",
            "Professional moving team",
            "Insured transportation",
          ],
        },
        {
          title: "Office Moving",
          points: [
            "Planning for uninterrupted workflow",
            "Safe transportation of equipment",
            "Quick setup support",
          ],
        },
        {
          title: "Partial Cargo",
          points: [
            "Small and medium-sized shipments",
            "Economical pricing",
            "Flexible delivery options",
          ],
        },
        {
          title: "Elevator Moving",
          points: [
            "Special solution for large items",
            "Minimizes damage risk",
            "Fast and safe transportation",
          ],
        },
        {
          title: "Intercity Transportation",
          points: [
            "Service across Turkey",
            "Trackable shipments",
            "On-time delivery guarantee",
          ],
        },
        {
          title: "Local Transportation",
          points: [
            "All areas within Ankara",
            "Same-day delivery",
            "Affordable price guarantee",
          ],
        },
      ],
    },
  };

  const current = content[lang];

  return (
    <section
      id="services"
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
          <p className="text-lg text-[color:var(--text-muted)]">{current.subtitle}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {current.services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow bg-[color:var(--surface)]"
            >
              <h3 className="text-xl font-semibold mb-4 text-[color:var(--card-title)]">
                {service.title}
              </h3>
              <ul className="space-y-2">
                {service.points.map((point, pointIndex) => (
                  <li
                    key={pointIndex}
                    className="flex items-start text-[color:var(--card-text)]"
                  >
                    <span className="mr-2 text-[color:var(--accent)]">•</span>
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
