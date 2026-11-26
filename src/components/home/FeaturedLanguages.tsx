"use client";

import { useLanguage } from "@/app/language-provider";
import { FEATURED_LANGUAGES } from "@/data/homepage-mock";

export default function FeaturedLanguages() {
  const { t } = useLanguage();

  return (
    <section id="languages" className="px-6 py-16 bg-white/60">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-myna-charcoal">
            {t("home.languagesTitle")}
          </h2>
          <p className="text-myna-charcoal/60 mt-3">
            {t("home.languagesSubtitle")}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {FEATURED_LANGUAGES.map((lang) => (
            <a
              key={lang.code}
              href={`/find-teacher?lang=${lang.code}`}
              className="bg-white rounded-2xl shadow-sm hover:shadow-md hover:bg-myna-yellow/20 transition p-4 flex items-center gap-3"
            >
              <span className="text-2xl" aria-hidden>
                {lang.flag}
              </span>
              <span className="text-sm font-semibold text-myna-charcoal truncate">
                {t(lang.nameKey)}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}