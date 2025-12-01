"use client";

import { useState } from "react";
import Navigation from "./components/Navigation";
import Hero from "./sections/Hero";
import Services from "./sections/Services";
import WhyUs from "./sections/WhyUs";
import Coverage from "./sections/Coverage";
import Gallery from "./sections/Gallery";
import Testimonials from "./sections/Testimonials";
import FAQ from "./sections/FAQ";
import QuoteForm from "./sections/QuoteForm";
import Footer from "./sections/Footer";

export default function Home() {
  const [lang, setLang] = useState<"tr" | "en">("tr");

  return (
    <main className="min-h-screen">
      <Navigation lang={lang} setLang={setLang} />
      <Hero lang={lang} />
      <Services lang={lang} />
      <WhyUs lang={lang} />
      <Coverage lang={lang} />
      <Gallery lang={lang} />
      <Testimonials lang={lang} />
      <FAQ lang={lang} />
      <QuoteForm lang={lang} />
      <Footer lang={lang} />
    </main>
  );
}
