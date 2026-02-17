"use client";

import { useCallback, useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface TestimonialsProps {
  lang: "tr" | "en";
}

const Testimonials = ({ lang }: TestimonialsProps) => {
  const content = {
    tr: {
      title: "Müşteri Yorumları",
      subtitle: "Google üzerinden gelen gerçek geri bildirimler",
      testimonials: [
        {
          name: "Rabia Önal",
          feedback:
            "Çok düzenli ve hızlı çalıştılar, hiçbir eşyam zarar görmedi. Teşekkürler.",
          rating: 5,
        },
        {
          name: "Sedat Koca",
          feedback:
            "Gayet dürüst ve temiz çalışan bir esnaf, tavsiye ederim.",
          rating: 5,
        },
        {
          name: "Erol Yalçın",
          feedback:
            "Benim için en önemli şey verilen sözün zamanında tutulması ve işin en temiz, en düzgün şekilde yapılmasıdır. Bu şekilde çalışan kardeşlerimize canı gönülden teşekkür ederim.",
          rating: 5,
        },
      ],
    },
    en: {
      title: "Customer Reviews",
      subtitle: "Real feedback from our Google Business profile",
      testimonials: [
        {
          name: "Rabia Önal",
          feedback:
            "They worked in a very organized and fast way, none of my belongings were damaged. Thank you.",
          rating: 5,
        },
        {
          name: "Sedat Koca",
          feedback:
            "A very honest and clean-working company, I recommend them.",
          rating: 5,
        },
        {
          name: "Erol Yalçın",
          feedback:
            "For me the most important thing is keeping promises on time and doing the job in the cleanest and most proper way. I sincerely thank this team for working exactly like that.",
          rating: 5,
        },
      ],
    },
  };

  const current = content[lang];

  const scrollRef = useRef<HTMLDivElement | null>(null);

  const scrollByAmount = useCallback((direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    // On mobile: scroll by 1 card width, on desktop: scroll by 2 card widths
    const isMobile = window.innerWidth < 768;
    const cardsToShow = isMobile ? 1 : 2;
    const cardWidth = container.clientWidth / cardsToShow;
    const scrollAmount =
      direction === "left"
        ? -cardWidth * cardsToShow
        : cardWidth * cardsToShow;
    container.scrollBy({ left: scrollAmount, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const length = current.testimonials.length;
    if (length <= 1 || !scrollRef.current) return;

    const container = scrollRef.current;

    const id = setInterval(() => {
      if (!container) return;

      const maxScroll = container.scrollWidth - container.clientWidth;

      // If we're at (or very close to) the end, smoothly go back to the start
      if (container.scrollLeft >= maxScroll - 5) {
        container.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        scrollByAmount("right");
      }
    }, 4000);

    return () => clearInterval(id);
  }, [current.testimonials.length, scrollByAmount]);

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
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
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

        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-4 md:gap-6 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory"
          >
            {current.testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="snap-center w-full md:w-[calc(50%-12px)] flex-shrink-0 rounded-xl p-6 shadow-md bg-[color:var(--surface)] border border-[color:var(--border-subtle)]/70"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="font-semibold text-[color:var(--primary)]">
                    {testimonial.name}
                  </div>
                  <div className="flex items-center">
                    {renderStars(testimonial.rating)}
                  </div>
                </div>
                <p className="text-sm text-[color:var(--text-muted)] mb-1">
                  Google Yorumu
                </p>
                <p className="leading-relaxed text-[color:var(--text-main)]">
                  “{testimonial.feedback}”
                </p>
              </motion.div>
            ))}
          </div>
          <div className="mt-4 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => scrollByAmount("left")}
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[color:var(--surface)] text-[color:var(--primary)] shadow-md border border-[color:var(--border-subtle)]/80 hover:bg-[color:var(--surface-alt)] transition-colors"
              aria-label="Önceki yorumlar"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount("right")}
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[color:var(--surface)] text-[color:var(--primary)] shadow-md border border-[color:var(--border-subtle)]/80 hover:bg-[color:var(--surface-alt)] transition-colors"
              aria-label="Sonraki yorumlar"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
