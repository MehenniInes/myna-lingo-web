"use client";

import { useLanguage } from "@/app/language-provider";
import { IN_CALL_GAMES } from "@/data/homepage-mock";

export default function CallGames() {
  const { t } = useLanguage();

  return (
    <section id="games" className="px-6 py-16 bg-white/60">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-xl mx-auto">
          <span className="inline-block px-3 py-1.5 rounded-full bg-myna-yellow/60 text-myna-charcoal text-xs font-bold uppercase tracking-wider">
            {t("home.gamesBadge")}
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-myna-charcoal mt-3">
            {t("home.gamesTitle")}
          </h2>
          <p className="text-myna-charcoal/60 mt-3">{t("home.gamesSubtitle")}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {IN_CALL_GAMES.map((g) => (
            <div
              key={g.id}
              className="bg-white rounded-3xl shadow-sm p-6 text-center"
            >
              <div className="text-4xl mb-3" aria-hidden>
                {g.emoji}
              </div>
              <h3 className="font-display font-bold text-base text-myna-charcoal">
                {t(g.titleKey)}
              </h3>
              <p className="text-sm text-myna-charcoal/60 mt-2 leading-relaxed">
                {t(g.bodyKey)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}