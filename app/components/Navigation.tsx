"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface NavigationProps {
  lang: "tr" | "en";
  setLang: (lang: "tr" | "en") => void;
}

const Navigation = ({ lang, setLang }: NavigationProps) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.dataset.theme = theme === "dark" ? "dark" : "";
  }, [theme]);

  const navItems = {
    tr: [
      { label: "Hizmetler", href: "#services" },
      { label: "Neden Biz", href: "#why-us" },
      { label: "Galeri", href: "#gallery" },
      { label: "Yorumlar", href: "#testimonials" },
      { label: "SSS", href: "#faq" },
      { label: "Teklif", href: "#quote" },
    ],
    en: [
      { label: "Services", href: "#services" },
      { label: "Why Us", href: "#why-us" },
      { label: "Gallery", href: "#gallery" },
      { label: "Reviews", href: "#testimonials" },
      { label: "FAQ", href: "#faq" },
      { label: "Quote", href: "#quote" },
    ],
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "shadow-lg" : "backdrop-blur-sm"
      } bg-[color:var(--nav-bg)]`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <a
              href="#hero"
              className="text-2xl font-bold text-[color:var(--text-main)]"
            >
              Mesut Akbaba Nakliyat
            </a>
          </div>

          <div className="hidden md:flex md:items-center md:space-x-8">
            {navItems[lang].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => scrollToSection(e, item.href)}
                className="font-medium transition-colors text-[color:var(--text-muted)] hover:text-[color:var(--accent)]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              className="hidden px-3 py-2 text-sm font-medium transition-colors border rounded-lg sm:inline-flex items-center gap-1 text-[color:var(--text-muted)] hover:text-[color:var(--accent)] border-[color:var(--border-subtle)] hover:border-[color:var(--accent)] bg-[color:var(--surface)]/60"
            >
              <span>{theme === "light" ? "🌙" : "☀️"}</span>
              <span>{theme === "light" ? "Koyu Tema" : "Açık Tema"}</span>
            </button>
            <button
              onClick={() => setLang(lang === "tr" ? "en" : "tr")}
              className="hidden px-4 py-2 text-sm font-medium transition-colors border rounded-lg sm:block text-[color:var(--text-muted)] hover:text-[color:var(--accent)] border-[color:var(--border-subtle)] hover:border-[color:var(--accent)] bg-[color:var(--surface)]/60"
            >
              {lang === "tr" ? "EN" : "TR"}
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-[color:var(--text-main)] md:hidden"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t py-4 border-[color:var(--border-subtle)] bg-[color:var(--surface)]/95"
          >
            <div className="flex flex-col space-y-4">
              {navItems[lang].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className="px-2 font-medium transition-colors text-[color:var(--text-muted)] hover:text-[color:var(--accent)]"
                >
                  {item.label}
                </a>
              ))}
              <button
                onClick={() => setLang(lang === "tr" ? "en" : "tr")}
                className="self-start px-4 py-2 text-sm font-medium transition-colors border rounded-lg text-[color:var(--text-muted)] hover:text-[color:var(--accent)] border-[color:var(--border-subtle)] hover:border-[color:var(--accent)] bg-[color:var(--surface)]/60"
              >
                {lang === "tr" ? "EN" : "TR"}
              </button>
              <button
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                className="self-start px-4 py-2 text-sm font-medium transition-colors border rounded-lg text-[color:var(--text-muted)] hover:text-[color:var(--accent)] border-[color:var(--border-subtle)] hover:border-[color:var(--accent)] bg-[color:var(--surface)]/60"
              >
                {theme === "light" ? "Koyu Tema" : "Açık Tema"}
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navigation;
