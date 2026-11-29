"use client";

import Link from "next/link";
import { useLanguage } from "@/app/language-provider";
import TextReveal from "@/components/ui/TextReveal";
import Arrow from "./Arrow";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="home-hero" id="home">
      <div className="hero-orb hero-orb-one" />
      <div className="hero-orb hero-orb-two" />
      <div className="page-container hero-center">
        <p className="eyebrow" data-reveal>
          {t("home.heroEyebrow")}
        </p>
        <h1>
          <TextReveal text={t("home.heroTitle")} />
        </h1>
        <p className="hero-copy" data-reveal style={{ animationDelay: "0.2s" }}>
          {t("home.heroSubtitle")}
        </p>
        <div
          className="hero-buttons"
          data-reveal
          style={{ animationDelay: "0.3s" }}
        >
          <Link className="button button-dark" href="/register">
            {t("home.startLearning")} <Arrow />
          </Link>
          <Link className="button button-outline" href="/find-teacher">
            {t("home.findTeacher")}
          </Link>
        </div>
        <div
          className="hero-trust"
          data-reveal
          style={{ animationDelay: "0.4s" }}
        >
          <span>{t("home.trust1")}</span>
          <i />
          <span>{t("home.trust2")}</span>
          <i />
          <span>{t("home.trust3")}</span>
        </div>
      </div>
    </section>
  );
}