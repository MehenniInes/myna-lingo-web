"use client";

import { useLanguage } from "@/app/language-provider";
import { CreditCard, ShieldCheck, Headphones, Gamepad2 } from "lucide-react";
import type { TranslationKey } from "@/lib/i18n-home";

type Benefit = {
  icon: typeof CreditCard;
  titleKey: TranslationKey;
  bodyKey: TranslationKey;
};

const BENEFITS: Benefit[] = [
  { icon: CreditCard, titleKey: "home.benefit1Title", bodyKey: "home.benefit1Body" },
  { icon: ShieldCheck, titleKey: "home.benefit2Title", bodyKey: "home.benefit2Body" },
  { icon: Headphones, titleKey: "home.benefit3Title", bodyKey: "home.benefit3Body" },
  { icon: Gamepad2, titleKey: "home.benefit4Title", bodyKey: "home.benefit4Body" },
];

export default function Benefits() {
  const { t } = useLanguage();

  return (
    <section id="benefits" className="px-6 py-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-myna-charcoal">
            {t("home.benefitsTitle")}
          </h2>
          <p className="text-myna-charcoal/60 mt-3">
            {t("home.benefitsSubtitle")}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BENEFITS.map((b, i) => {
            const Icon = b.icon;
            return (
              <div key={i} className="bg-white rounded-3xl shadow-sm p-6">
                <div className="w-12 h-12 rounded-2xl bg-myna-yellow/50 text-myna-charcoal flex items-center justify-center">
                  <Icon size={22} />
                </div>
                <h3 className="font-display font-bold text-base text-myna-charcoal mt-4">
                  {t(b.titleKey)}
                </h3>
                <p className="text-sm text-myna-charcoal/60 mt-2 leading-relaxed">
                  {t(b.bodyKey)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}