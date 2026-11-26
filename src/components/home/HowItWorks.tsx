"use client";

import { useLanguage } from "@/app/language-provider";
import type { TranslationKey } from "@/lib/i18n-home";

type Step = { n: string; titleKey: TranslationKey; bodyKey: TranslationKey };

const STEPS: Step[] = [
  { n: "01", titleKey: "home.step1Title", bodyKey: "home.step1Body" },
  { n: "02", titleKey: "home.step2Title", bodyKey: "home.step2Body" },
  { n: "03", titleKey: "home.step3Title", bodyKey: "home.step3Body" },
  { n: "04", titleKey: "home.step4Title", bodyKey: "home.step4Body" },
  { n: "05", titleKey: "home.step5Title", bodyKey: "home.step5Body" },
];

export default function HowItWorks() {
  const { t } = useLanguage();

  return (
    <section id="how-it-works" className="px-6 py-16 bg-white/60">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-myna-charcoal">
            {t("home.howTitle")}
          </h2>
          <p className="text-myna-charcoal/60 mt-3">{t("home.howSubtitle")}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {STEPS.map((s) => (
            <div key={s.n} className="bg-white rounded-3xl shadow-sm p-5">
              <span className="font-display font-bold text-2xl text-myna-orange">
                {s.n}
              </span>
              <h3 className="font-display font-bold text-base text-myna-charcoal mt-2">
                {t(s.titleKey)}
              </h3>
              <p className="text-sm text-myna-charcoal/60 mt-1 leading-relaxed">
                {t(s.bodyKey)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}