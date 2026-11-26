"use client";

import { useLanguage } from "@/app/language-provider";
import { FEATURED_PODCASTS } from "@/data/homepage-mock";
import { ArrowRight, Headphones, Clock } from "lucide-react";

export default function PodcastSection() {
  const { t } = useLanguage();

  return (
    <section id="podcasts" className="px-6 py-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-xl mx-auto">
          <span className="inline-block px-3 py-1.5 rounded-full bg-myna-orange/10 text-myna-orange text-xs font-bold uppercase tracking-wider">
            {t("home.podcastsBadge")}
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-myna-charcoal mt-3">
            {t("home.podcastsTitle")}
          </h2>
          <p className="text-myna-charcoal/60 mt-3">
            {t("home.podcastsSubtitle")}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {FEATURED_PODCASTS.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-3xl shadow-sm overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[16/9] bg-gradient-to-br from-myna-yellow/70 to-myna-orange/30 flex items-center justify-center">
                <span className="text-5xl" aria-hidden>
                  {p.emoji}
                </span>
                <span className="absolute top-3 end-3 bg-myna-charcoal text-white text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1">
                  <Clock size={10} />
                  {t("home.podcastMin", { n: p.durationMin })}
                </span>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs text-myna-charcoal/50 font-semibold">
                  <span>{p.language}</span>
                  <span aria-hidden>·</span>
                  <span>{t(p.levelKey)}</span>
                </div>
                <h3 className="font-display font-bold text-lg text-myna-charcoal mt-1 truncate">
                  {p.title}
                </h3>
                <p className="text-sm text-myna-orange font-semibold mt-2 flex items-center gap-1">
                  <Headphones size={14} />
                  {t("home.podcastVocabCount", { n: p.vocabCount })}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="/podcasts"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-myna-charcoal text-white font-semibold text-sm hover:bg-myna-charcoal/90 transition"
          >
            {t("home.viewAllPodcasts")}
            <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}