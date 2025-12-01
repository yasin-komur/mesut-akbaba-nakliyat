"use client";

import { motion } from "framer-motion";

interface GalleryProps {
  lang: "tr" | "en";
}

const Gallery = ({ lang }: GalleryProps) => {
  const content = {
    tr: {
      title: "Galeri",
      subtitle: "Çalışmalarımızdan kareler",
    },
    en: {
      title: "Gallery",
      subtitle: "Moments from our work",
    },
  };

  const current = content[lang];

  // Placeholder images - in production, replace with actual images
  const imageColors = [
    "from-navy/80 to-navy/60",
    "from-accent/80 to-accent/60",
    "from-gray-400 to-gray-500",
    "from-blue-600 to-blue-400",
    "from-orange-500 to-orange-300",
    "from-teal-500 to-teal-300",
  ];

  return (
    <section id="gallery" className="py-20 bg-[color:var(--surface)]">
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {imageColors.map((color, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative aspect-square rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow bg-gradient-to-br ${color} flex items-center justify-center`}
            >
              <svg
                className="w-24 h-24 text-white/40"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
