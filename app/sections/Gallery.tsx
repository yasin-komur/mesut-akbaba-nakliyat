"use client";

import { motion } from "framer-motion";
import Image from "next/image";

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

  // Gallery images - numbered photos 1-6
  const galleryImages = [
    {
      src: "/1.jpeg",
      alt: lang === "tr" ? "Mesut Akbaba Nakliyat çalışmalarımızdan - 1" : "Mesut Akbaba Nakliyat work - 1",
    },
    {
      src: "/2.jpeg",
      alt: lang === "tr" ? "Mesut Akbaba Nakliyat çalışmalarımızdan - 2" : "Mesut Akbaba Nakliyat work - 2",
    },
    {
      src: "/3.jpeg",
      alt: lang === "tr" ? "Mesut Akbaba Nakliyat çalışmalarımızdan - 3" : "Mesut Akbaba Nakliyat work - 3",
    },
    {
      src: "/4.jpeg",
      alt: lang === "tr" ? "Mesut Akbaba Nakliyat çalışmalarımızdan - 4" : "Mesut Akbaba Nakliyat work - 4",
    },
    {
      src: "/5.jpeg",
      alt: lang === "tr" ? "Mesut Akbaba Nakliyat çalışmalarımızdan - 5" : "Mesut Akbaba Nakliyat work - 5",
    },
    {
      src: "/1.jpeg",
      alt: lang === "tr" ? "Mesut Akbaba Nakliyat çalışmalarımızdan - 6" : "Mesut Akbaba Nakliyat work - 6",
    },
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
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative aspect-square rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
