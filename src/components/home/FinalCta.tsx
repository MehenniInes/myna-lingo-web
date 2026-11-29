"use client";

import Link from "next/link";
import { useLanguage } from "@/app/language-provider";
import Arrow from "./Arrow";

export default function FinalCta() {
  const { t } = useLanguage();

  return (
    <section className="final-cta">
      <div className="page-container final-cta-inner" data-reveal>
        <p className="eyebrow light">{t("home.finalEyebrow")}</p>
        <h2>{t("home.finalTitle")}</h2>
        <p className="final-sub">{t("home.finalSubtitle")}</p>
        <div>
          <Link className="button button-cream" href="/register">
            {t("home.startLearning")} <Arrow />
          </Link>
          <Link className="button button-ghost" href="/find-teacher">
            {t("home.findTeacher")}
          </Link>
        </div>
      </div>
    </section>
  );
}