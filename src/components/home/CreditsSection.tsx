"use client";

import { useLanguage } from "@/app/language-provider";
import { Wallet, Timer, Ban } from "lucide-react";
import type { TranslationKey } from "@/lib/i18n-home";

type Row = {
  icon: typeof Wallet;
  step: string;
  titleKey: TranslationKey;
  bodyKey: TranslationKey;
};

const ROWS: Row[] = [
  { icon: Wallet, step: "1", titleKey: "home.creditsHow1Title", bodyKey: "home.creditsHow1Body" },
  { icon: Timer, step: "2", titleKey: "home.creditsHow2Title", bodyKey: "home.creditsHow2Body" },
  { icon: Ban, step: "3", titleKey: "home.creditsHow3Title", bodyKey: "home.creditsHow3Body" },
];

export default function CreditsSection() {
  const { t } = useLanguage();

  return (
    <section id="credits" className="px-6 py-16 bg-white/60">
      <div className="max-w-4xl mx-auto">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-myna-charcoal">
            {t("home.creditsTitle")}
          </h2>
          <p className="text-myna-charcoal/60 mt-3">
            {t("home.creditsSubtitle")}
          </p>
        </div>

        <div className="mt-10 grid gap-4">
          {ROWS.map((r) => {
            const Icon = r.icon;
            return (
              <div
                key={r.step}
                className="bg-white rounded-2xl shadow-sm p-5 flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-myna-orange/10 text-myna-orange flex items-center justify-center shrink-0">
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-myna-charcoal">
                    {t(r.titleKey)}
                  </h3>
                  <p className="text-sm text-myna-charcoal/60 mt-1 leading-relaxed">
                    {t(r.bodyKey)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}