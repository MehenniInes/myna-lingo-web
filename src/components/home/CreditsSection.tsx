"use client";

import Link from "next/link";
import { useLanguage } from "@/app/language-provider";
import Arrow from "./Arrow";

export default function CreditsSection() {
  const { t } = useLanguage();

  const points = [
    [t("home.creditsHow1Title"), t("home.creditsHow1Body")],
    [t("home.creditsHow2Title"), t("home.creditsHow2Body")],
    [t("home.creditsHow3Title"), t("home.creditsHow3Body")],
  ];

  return (
    <section className="section credits-section" id="credits">
      <div className="page-container credits-card" data-reveal>
        <div>
          <p className="eyebrow">{t("home.creditsEyebrow")}</p>
          <h2>{t("home.creditsTitle")}</h2>
          <p>{t("home.creditsSubtitle")}</p>
          <ul className="credit-points">
            {points.map(([title, copy]) => (
              <li key={title}>
                <strong>{title}</strong>
                <span>{copy}</span>
              </li>
            ))}
          </ul>
          <Link className="inline-link" href="/faq">
            {t("home.creditsLink")} <Arrow />
          </Link>
        </div>
        <div className="credit-visual" aria-hidden="true">
          <div className="credit-coin">M</div>
          <div className="credit-receipt">
            <span>{t("home.creditBalance")}</span>
            <strong>120</strong>
            <i />
            <small>{t("home.creditLive")}</small>
            <b>{t("home.creditSpent")}</b>
            <p className="credit-example">{t("home.creditExample")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}