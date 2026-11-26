"use client";

import { useLanguage } from "@/app/language-provider";
import { ArrowRight } from "lucide-react";

export default function FinalCta() {
  const { t } = useLanguage();

  return (
    <section className="px-6 py-16 bg-myna-yellow">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-myna-charcoal">
          {t("home.finalCtaTitle")}
        </h2>
        <p className="text-myna-charcoal/70 mt-3">
          {t("home.finalCtaBody")}
        </p>
        <div className="mt-8">
          <a
            href="/register"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-myna-charcoal text-white font-bold hover:bg-myna-charcoal/90 transition"
          >
            {t("home.startLearning")}
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}