"use client";

import { motion } from "framer-motion";
import { useState, FormEvent } from "react";

interface QuoteFormProps {
  lang: "tr" | "en";
}

const QuoteForm = ({ lang }: QuoteFormProps) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    fromAddress: "",
    toAddress: "",
    date: "",
    items: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const content = {
    tr: {
      title: "Ücretsiz Teklif Alın",
      subtitle: "Formu doldurun, size en uygun teklifi sunalım",
      fields: {
        name: "Ad Soyad",
        phone: "Telefon Numarası",
        fromAddress: "Mevcut Adres",
        toAddress: "Taşınılacak Adres",
        date: "Taşınma Tarihi",
        items: "Eşya Bilgisi",
      },
      submit: "Teklif Talebi Gönder",
      submitting: "Gönderiliyor...",
      success: "Talebiniz başarıyla gönderildi! En kısa sürede size dönüş yapacağız.",
      errors: {
        required: "Bu alan zorunludur",
        phone: "Geçerli bir telefon numarası giriniz",
      },
    },
    en: {
      title: "Get a Free Quote",
      subtitle: "Fill out the form and let us offer you the best quote",
      fields: {
        name: "Full Name",
        phone: "Phone Number",
        fromAddress: "Current Address",
        toAddress: "Destination Address",
        date: "Moving Date",
        items: "Item Information",
      },
      submit: "Send Quote Request",
      submitting: "Sending...",
      success: "Your request has been sent successfully! We will get back to you as soon as possible.",
      errors: {
        required: "This field is required",
        phone: "Please enter a valid phone number",
      },
    },
  };

  const current = content[lang];

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = current.errors.required;
    }

    if (!formData.phone.trim()) {
      newErrors.phone = current.errors.required;
    } else if (!/^[\d\s\-\+\(\)]+$/.test(formData.phone)) {
      newErrors.phone = current.errors.phone;
    }

    if (!formData.fromAddress.trim()) {
      newErrors.fromAddress = current.errors.required;
    }

    if (!formData.toAddress.trim()) {
      newErrors.toAddress = current.errors.required;
    }

    if (!formData.date) {
      newErrors.date = current.errors.required;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSuccess(false);

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    console.log("Quote Request:", formData);

    setIsSubmitting(false);
    setSuccess(true);

    // Reset form
    setFormData({
      name: "",
      phone: "",
      fromAddress: "",
      toAddress: "",
      date: "",
      items: "",
    });

    // Reset success message after 5 seconds
    setTimeout(() => setSuccess(false), 5000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <section
      id="quote"
      className="py-20 text-white bg-gradient-to-br from-[var(--primary-from)] to-[var(--primary-to)]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {current.title}
          </h2>
          <p className="text-lg text-white/80">{current.subtitle}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white/10 backdrop-blur-sm rounded-lg p-8 shadow-xl"
        >
          {success && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-green-100"
            >
              {current.success}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  {current.fields.name} *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg bg-white/10 border ${
                    errors.name ? "border-red-500" : "border-white/20"
                  } text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-accent`}
                  placeholder={current.fields.name}
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-300">{errors.name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  {current.fields.phone} *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg bg-white/10 border ${
                    errors.phone ? "border-red-500" : "border-white/20"
                  } text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-accent`}
                  placeholder="0535 296 24 22"
                />
                {errors.phone && (
                  <p className="mt-1 text-sm text-red-300">{errors.phone}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                {current.fields.fromAddress} *
              </label>
              <input
                type="text"
                name="fromAddress"
                value={formData.fromAddress}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg bg-white/10 border ${
                  errors.fromAddress ? "border-red-500" : "border-white/20"
                } text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-accent`}
                placeholder={current.fields.fromAddress}
              />
              {errors.fromAddress && (
                <p className="mt-1 text-sm text-red-300">
                  {errors.fromAddress}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                {current.fields.toAddress} *
              </label>
              <input
                type="text"
                name="toAddress"
                value={formData.toAddress}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-lg bg-white/10 border ${
                  errors.toAddress ? "border-red-500" : "border-white/20"
                } text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-accent`}
                placeholder={current.fields.toAddress}
              />
              {errors.toAddress && (
                <p className="mt-1 text-sm text-red-300">{errors.toAddress}</p>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  {current.fields.date} *
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg bg-white/10 border ${
                    errors.date ? "border-red-500" : "border-white/20"
                  } text-white focus:outline-none focus:ring-2 focus:ring-accent`}
                />
                {errors.date && (
                  <p className="mt-1 text-sm text-red-300">{errors.date}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                {current.fields.items}
              </label>
              <textarea
                name="items"
                value={formData.items}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                placeholder={lang === "tr" ? "Örn: 3+1 ev eşyası, buzdolabı, çamaşır makinesi..." : "E.g.: 3+1 furniture, refrigerator, washing machine..."}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-accent hover:bg-accent/90 text-white font-semibold px-8 py-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? current.submitting : current.submit}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default QuoteForm;
