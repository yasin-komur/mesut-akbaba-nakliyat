"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface FAQProps {
  lang: "tr" | "en";
}

const FAQ = ({ lang }: FAQProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const content = {
    tr: {
      title: "Sıkça Sorulan Sorular",
      subtitle: "Merak ettiklerinizin cevapları",
      faqs: [
        {
          question: "Taşımacılık fiyatları nasıl belirleniyor?",
          answer:
            "Fiyatlarımız, taşınacak eşya miktarı, mesafe, kat sayısı ve özel gereksinimlere göre belirlenir. Detaylı teklif almak için formu doldurmanız yeterlidir.",
        },
        {
          question: "Eşyalarım sigortalı mı?",
          answer:
            "Şehirlerarası tüm taşımacılık hizmetlerimiz sigortalıdır. Şehir içi taşımalarda ise talebinize göre ek sigorta opsiyonu sunuyoruz.",
        },
        {
          question: "Taşınma süresi ne kadar?",
          answer:
            "Şehir içi taşımalar genellikle aynı gün, şehirlerarası taşımalar ise 1-3 gün arasında tamamlanmaktadır. Detaylı süre için iletişime geçebilirsiniz.",
        },
        {
          question: "Ödemeyi nasıl yapabilirim?",
          answer:
            "Ödemelerinizi havale/EFT veya IBAN’a banka transferi yoluyla gerçekleştirebilirsiniz. Şu anda kredi kartı ile ödeme almıyoruz.",
        },
        {
          question: "Taşınma tarihi değiştirilebilir mi?",
          answer:
            "Evet, taşınma tarihinizi en az 24 saat önceden haber vererek değiştirebilirsiniz.",
        },
        {
          question: "Büyük eşyalar için özel hizmet var mı?",
          answer:
            "Evet, asansörlü taşımacılık hizmetimiz ile büyük ve ağır eşyalarınızı güvenle taşıyoruz.",
        },
        {
          question: "Tatil günlerinde hizmet veriyor musunuz?",
          answer:
            "Evet, hafta sonu ve resmi tatillerde de hizmet vermekteyiz. Talebinize göre uygun tarihi planlayabiliriz.",
        },
      ],
    },
    en: {
      title: "Frequently Asked Questions",
      subtitle: "Answers to your questions",
      faqs: [
        {
          question: "How are transportation prices determined?",
          answer:
            "Our prices are determined based on the amount of items, distance, number of floors, and special requirements. Just fill out the form to get a detailed quote.",
        },
        {
          question: "Are my belongings insured?",
          answer:
            "All our intercity transportation services are insured. For local moves within the city, we can offer additional insurance as an optional service upon request.",
        },
        {
          question: "How long does the move take?",
          answer:
            "Local moves are usually completed the same day, while intercity moves are completed within 1-3 days. Contact us for detailed timing.",
        },
        {
          question: "How can I make the payment?",
          answer:
            "You can make your payments via bank transfer or EFT to our IBAN account. We currently do not accept credit card payments.",
        },
        {
          question: "Can the moving date be changed?",
          answer:
            "Yes, you can change your moving date by notifying us at least 24 hours in advance.",
        },
        {
          question: "Is there special service for large items?",
          answer:
            "Yes, we safely transport your large and heavy items with our elevator moving service.",
        },
        {
          question: "Do you provide service on holidays?",
          answer:
            "Yes, we also provide service on weekends and public holidays. We can plan a suitable date according to your request.",
        },
      ],
    },
  };

  const current = content[lang];

  return (
    <section id="faq" className="py-20 bg-[color:var(--surface)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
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

        <div className="space-y-4">
          {current.faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="overflow-hidden border rounded-lg border-[color:var(--border-subtle)]"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 text-left flex justify-between items-center transition-colors bg-[color:var(--surface)] hover:bg-[color:var(--surface-alt)]"
              >
                <span className="font-semibold text-[color:var(--primary)]">
                  {faq.question}
                </span>
                <svg
                  className={`w-5 h-5 text-accent transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 py-4 text-[color:var(--text-main)] bg-[color:var(--surface-alt)]">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
