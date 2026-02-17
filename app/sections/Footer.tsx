"use client";

import { motion } from "framer-motion";

interface FooterProps {
  lang: "tr" | "en";
}

const Footer = ({ lang }: FooterProps) => {
  const content = {
    tr: {
      company: "Mesut Akbaba Nakliyat",
      slogan: "Ankara'dan Türkiye'nin her yerine güvenli taşımacılık",
      quickLinks: "Hızlı Bağlantılar",
      contact: "İletişim",
      address: "Ankara, Türkiye",
      phone: "Telefon",
      email: "E-posta",
      copyright: "Tüm hakları saklıdır.",
      links: [
        { label: "Hizmetler", href: "#services" },
        { label: "Neden Biz", href: "#why-us" },
        { label: "Galeri", href: "#gallery" },
        { label: "Yorumlar", href: "#testimonials" },
        { label: "SSS", href: "#faq" },
        { label: "Teklif", href: "#quote" },
      ],
    },
    en: {
      company: "Mesut Akbaba Nakliyat",
      slogan: "Safe transportation from Ankara to all of Turkey",
      quickLinks: "Quick Links",
      contact: "Contact",
      address: "Ankara, Turkey",
      phone: "Phone",
      email: "Email",
      copyright: "All rights reserved.",
      links: [
        { label: "Services", href: "#services" },
        { label: "Why Us", href: "#why-us" },
        { label: "Gallery", href: "#gallery" },
        { label: "Reviews", href: "#testimonials" },
        { label: "FAQ", href: "#faq" },
        { label: "Quote", href: "#quote" },
      ],
    },
  };

  const current = content[lang];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="py-12 text-white bg-[color:var(--primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold mb-4">{current.company}</h3>
            <p className="text-gray-300">{current.slogan}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-lg font-semibold mb-4">{current.quickLinks}</h4>
            <ul className="space-y-2">
              {current.links.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className="text-gray-300 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold mb-4">{current.contact}</h4>
            <ul className="space-y-2 text-gray-300">
              <li>{current.address}</li>
              <li>
                <a href="tel:+905352962422" className="hover:text-accent transition-colors">
                  {current.phone}: +90 535 296 24 22
                </a>
              </li>
              <li>
                <a href="mailto:info@mesutakbabanakliyat.com" className="hover:text-accent transition-colors">
                  {current.email}: info@mesutakbabanakliyat.com
                </a>
              </li>
            </ul>
            <div className="mt-4">
              <a
                href="https://wa.me/905352962422"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-green-400 hover:text-green-300 transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="border-t border-white/20 pt-8 text-center text-gray-300"
        >
          <p>&copy; {new Date().getFullYear()} {current.company}. {current.copyright}</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
