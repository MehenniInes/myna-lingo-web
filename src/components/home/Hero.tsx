"use client";

import { useLanguage } from "@/app/language-provider";
import { Sparkles, ArrowRight } from "lucide-react";
import TextReveal from "@/components/ui/TextReveal";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="px-6 pt-12 pb-16 md:pt-20 md:pb-24">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-myna-yellow/40 text-myna-charcoal text-xs font-bold uppercase tracking-wider">
            <Sparkles size={12} />
            {t("home.heroBadge")}
          </span>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-myna-charcoal mt-4 leading-tight">
            <TextReveal text={t("home.heroTitle")} />
          </h1>
          <p className="text-lg text-myna-charcoal/70 mt-4 max-w-lg">
            {t("home.heroSubtitle")}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a
              href="/register"
              className="px-7 py-3.5 rounded-full font-semibold bg-myna-orange text-white hover:bg-myna-orange/90 transition flex items-center justify-center gap-2"
            >
              {t("home.startLearning")}
              <ArrowRight size={16} />
            </a>
            <a
              href="/find-teacher"
              className="px-7 py-3.5 rounded-full font-semibold bg-white text-myna-charcoal border border-myna-charcoal/15 hover:bg-myna-yellow/20 transition text-center"
            >
              {t("home.findTeacher")}
            </a>
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="absolute w-72 h-72 md:w-96 md:h-96 rounded-full bg-myna-yellow/40 blur-3xl" />
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full bg-myna-yellow flex items-center justify-center shadow-xl overflow-hidden border-4 border-white">
            <img src="/myna-logo.png" alt="Myna Lingo mascot" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}