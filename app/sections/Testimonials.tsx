"use client";

import { motion } from "framer-motion";

interface TestimonialsProps {
  lang: "tr" | "en";
}

const Testimonials = ({ lang }: TestimonialsProps) => {
  const content = {
    tr: {
      title: "Müşteri Yorumları",
      subtitle: "Müşterilerimiz ne diyor?",
      testimonials: [
        {
          name: "Ahmet Yılmaz",
          feedback:
            "Çok profesyonel bir ekip. Eşyalarımız hiç zarar görmedi ve zamanında teslim edildi. Kesinlikle tavsiye ederim.",
          rating: 5,
        },
        {
          name: "Ayşe Demir",
          feedback:
            "Ankara'dan İstanbul'a taşınmamızı sorunsuz bir şekilde tamamladılar. İletişimleri çok iyiydi ve her zaman ulaşılabilirdiler.",
          rating: 5,
        },
        {
          name: "Mehmet Kaya",
          feedback:
            "Uygun fiyat ve kaliteli hizmet. Ekip çok nazik ve dikkatliydi. Tekrar taşınacak olsam yine onları tercih ederim.",
          rating: 5,
        },
        {
          name: "Zeynep Çelik",
          feedback:
            "Ofis taşıma işimiz için hizmet aldık. İşlerimiz hiç aksamadı ve her şey planlandığı gibi gerçekleşti. Teşekkürler!",
          rating: 5,
        },
      ],
    },
    en: {
      title: "Customer Reviews",
      subtitle: "What our customers say?",
      testimonials: [
        {
          name: "Ahmet Yılmaz",
          feedback:
            "A very professional team. Our belongings arrived without any damage and were delivered on time. Highly recommended.",
          rating: 5,
        },
        {
          name: "Ayşe Demir",
          feedback:
            "They completed our move from Ankara to Istanbul without any problems. Their communication was excellent and they were always reachable.",
          rating: 5,
        },
        {
          name: "Mehmet Kaya",
          feedback:
            "Affordable price and quality service. The team was very polite and careful. I would choose them again if I were to move.",
          rating: 5,
        },
        {
          name: "Zeynep Çelik",
          feedback:
            "We used their service for our office move. Our work didn't stop and everything happened as planned. Thanks!",
          rating: 5,
        },
      ],
    },
  };

  const current = content[lang];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <svg
        key={i}
        className={`w-5 h-5 ${
          i < rating ? "text-yellow-400" : "text-gray-300"
        }`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  return (
    <section
      id="testimonials"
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

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {current.testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow bg-[color:var(--surface)]"
            >
              <div className="flex items-center mb-4">
                {renderStars(testimonial.rating)}
              </div>
              <p className="mb-4 leading-relaxed text-[color:var(--text-main)]">
                "{testimonial.feedback}"
              </p>
              <div className="font-semibold text-[color:var(--primary)]">
                {testimonial.name}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
