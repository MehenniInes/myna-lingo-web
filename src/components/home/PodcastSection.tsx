"use client";

import Link from "next/link";
import { useLanguage } from "@/app/language-provider";
import SectionHeading from "./SectionHeading";
import Arrow from "./Arrow";

// SAMPLE data: replace with real podcasts from your API later
const PODCASTS = [
  { id: 1, code: "EN", langKey: "home.langEn", levelKey: "home.podcastLevelBeginner", title: "Ordering at a café", words: 12 },
  { id: 2, code: "FR", langKey: "home.langFr", levelKey: "home.podcastLevelIntermediate", title: "Au marché", words: 18 },
  { id: 3, code: "ES", langKey: "home.langEs", levelKey: "home.podcastLevelAdvanced", title: "Viajar en tren", words: 24 },
  { id: 4, code: "DE", langKey: "home.langDe", levelKey: "home.podcastLevelBeginner", title: "Beim Bäcker", words: 10 },
] as const;

export default function PodcastSection() {
  const { t } = useLanguage();

  return (
    <section className="section course-section" id="podcasts">
      <div className="page-container">
        <SectionHeading
          eyebrow={t("home.podcastsBadge")}
          title={t("home.podcastsTitle")}
          copy={t("home.podcastsSubtitle")}
          action={{ label: t("home.viewAllPodcasts"), href: "/podcasts" }}
        />
        <div className="course-grid">
          {PODCASTS.map((p, i) => (
            <Link
              href="/podcasts"
              className={`course-card course-t${i + 1}`}
              data-reveal
              key={p.id}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="course-cover">
                <span>{p.code}</span>
                <i>{String(i + 1).padStart(2, "0")}</i>
              </div>
              <p className="course-meta">
                {t(p.langKey)} · {t(p.levelKey)}
              </p>
              <h3>{p.title}</h3>
              <div className="course-bottom">
                <span>{t("home.podcastVocabCount", { n: p.words })}</span>
                <Arrow />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}