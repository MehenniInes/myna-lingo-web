"use client";

import { useLanguage } from "@/app/language-provider";
import SectionHeading from "./SectionHeading";

export default function HowItWorks() {
  const { t } = useLanguage();

  const steps = [
    [t("home.step1Title"), t("home.step1Body")],
    [t("home.step2Title"), t("home.step2Body")],
    [t("home.step3Title"), t("home.step3Body")],
    [t("home.step4Title"), t("home.step4Body")],
    [t("home.step5Title"), t("home.step5Body")],
  ];

  return (
    <section className="section how-section" id="how-it-works">
      <div className="page-container">
        <SectionHeading
          eyebrow={t("home.navHow")}
          title={t("home.howTitle")}
          copy={t("home.howSubtitle")}
        />
        <div className="how-grid">
          {steps.map(([title, copy], i) => (
            <article
              className="how-card"
              data-reveal
              key={title}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <span>{String(i + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}