"use client";

import { useLanguage } from "@/app/language-provider";
import { Video, Mic, MessageCircle } from "lucide-react";
import type { TranslationKey } from "@/lib/i18n-home";

type Feature = {
  icon: typeof Video;
  titleKey: TranslationKey;
  bodyKey: TranslationKey;
};

const FEATURES: Feature[] = [
  { icon: Video, titleKey: "home.liveFeature1Title", bodyKey: "home.liveFeature1Body" },
  { icon: Mic, titleKey: "home.liveFeature2Title", bodyKey: "home.liveFeature2Body" },
  { icon: MessageCircle, titleKey: "home.liveFeature3Title", bodyKey: "home.liveFeature3Body" },
];

export default function LiveLessons() {
  const { t } = useLanguage();

  return (
    <section id="live-lessons" className="px-6 py-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-xl mx-auto">
          <span className="inline-block px-3 py-1.5 rounded-full bg-myna-orange/10 text-myna-orange text-xs font-bold uppercase tracking-wider">
            {t("home.liveBadge")}
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-myna-charcoal mt-3">
            {t("home.liveTitle")}
          </h2>
          <p className="text-myna-charcoal/60 mt-3">{t("home.liveSubtitle")}</p>
        </div>

        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="bg-white rounded-3xl shadow-sm p-6">
                <div className="w-12 h-12 rounded-2xl bg-myna-orange/10 text-myna-orange flex items-center justify-center">
                  <Icon size={22} />
                </div>
                <h3 className="font-display font-bold text-lg text-myna-charcoal mt-4">
                  {t(f.titleKey)}
                </h3>
                <p className="text-sm text-myna-charcoal/60 mt-2 leading-relaxed">
                  {t(f.bodyKey)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}