"use client";

import { useLanguage } from "@/app/language-provider";
import { ArrowRight } from "lucide-react";
import type { TranslationKey } from "@/lib/i18n-home";

type FaqItem = { qKey: TranslationKey; aKey: TranslationKey };

const FAQS: FaqItem[] = [
  { qKey: "home.faqQ1", aKey: "home.faqA1" },
  { qKey: "home.faqQ2", aKey: "home.faqA2" },
  { qKey: "home.faqQ3", aKey: "home.faqA3" },
];

export default function FaqPreview() {
  const { t } = useLanguage();

  return (
    <section id="faq-preview" className="px-6 py-16 bg-white/60">
      <div className="max-w-3xl mx-auto">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-myna-charcoal">
            {t("home.faqTitle")}
          </h2>
          <p className="text-myna-charcoal/60 mt-3">
            {t("home.faqSubtitle")}
          </p>
        </div>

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

        <div className="text-center mt-8">
          <a
            href="/faq"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-myna-charcoal text-white font-semibold text-sm hover:bg-myna-charcoal/90 transition"
          >
            {t("home.viewFaq")}
            <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}