"use client";

import { useLanguage } from "@/app/language-provider";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import type { TranslationKey } from "@/lib/i18n-home";

type Faq = { qKey: TranslationKey; aKey: TranslationKey };

// Same 3 items shown in the homepage FAQ preview.
// Expand this list when you're ready — the page reads from one place.
const FAQS: Faq[] = [
  { qKey: "home.faqQ1", aKey: "home.faqA1" },
  { qKey: "home.faqQ2", aKey: "home.faqA2" },
  { qKey: "home.faqQ3", aKey: "home.faqA3" },
];

export default function FaqPage() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen bg-cream">
      <Navbar />
      <section className="px-6 py-16">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-myna-charcoal text-center">
            {t("home.faqTitle")}
          </h1>
          <p className="text-myna-charcoal/60 mt-3 text-center">
            {t("home.faqSubtitle")}
          </p>

          <div className="mt-10 space-y-3">
            {FAQS.map((f, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-sm p-5">
                <p className="font-semibold text-myna-charcoal text-sm">
                  {t(f.qKey)}
                </p>
                <p className="text-sm text-myna-charcoal/60 mt-2 leading-relaxed">
                  {t(f.aKey)}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href="/"
              className="text-sm font-semibold text-myna-orange hover:underline"
            >
              {t("legal.backHome")}
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}