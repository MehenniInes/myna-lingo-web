"use client";

import Link from "next/link";
import { User } from "lucide-react";
import { useLanguage } from "@/app/language-provider";
import SectionHeading from "./SectionHeading";
import Arrow from "./Arrow";

export default function LearningModes() {
  const { t } = useLanguage();

  return (
    <section className="section white" id="learning-modes">
      <div className="page-container">
        <SectionHeading
          eyebrow={t("home.modesEyebrow")}
          title={t("home.modesTitle")}
          copy={t("home.modesCopy")}
        />
        <div className="learning-modes">
          <article className="mode-card mode-peach" data-reveal>
            <span className="card-number">01</span>
            <div className="mode-visual faces" aria-hidden="true">
              <span>
                <User size={56} strokeWidth={1.75} />
              </span>
              <span>
                <User size={56} strokeWidth={1.75} />
              </span>
            </div>
            <p className="eyebrow">{t("home.navLiveLessons")}</p>
            <h3>{t("home.modeLiveTitle")}</h3>
            <p>{t("home.modeLiveBody")}</p>
            <Link className="inline-link" href="/find-teacher">
              {t("home.meetTeachers")} <Arrow />
            </Link>
          </article>

          <article
            className="mode-card mode-soft"
            data-reveal
            style={{ animationDelay: "0.12s" }}
          >
            <span className="card-number">02</span>
            <div className="mode-visual course-lines" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <p className="eyebrow">{t("home.modePodEyebrow")}</p>
            <h3>{t("home.modePodTitle")}</h3>
            <p>{t("home.modePodBody")}</p>
            {/* TODO: confirm the real podcasts page route */}
            <Link className="inline-link" href="/podcasts">
              {t("home.viewAllPodcasts")} <Arrow />
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}