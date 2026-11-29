"use client";

import { useLanguage } from "@/app/language-provider";

export default function Benefits() {
  const { t } = useLanguage();

  const items = [
    [t("home.benefit1Title"), t("home.benefit1Body")],
    [t("home.benefit2Title"), t("home.benefit2Body")],
    [t("home.benefit3Title"), t("home.benefit3Body")],
    [t("home.benefit4Title"), t("home.benefit4Body")],
  ];

  return (
    <section className="section benefits-section" id="benefits">
      <div className="page-container benefits-grid">
        <div data-reveal>
          <p className="eyebrow light">{t("home.benefitsTitle")}</p>
          <h2>{t("home.benefitsHeadline")}</h2>
        </div>
        <div className="benefit-list">
          {items.map(([title, copy], i) => (
            <div
              data-reveal
              key={title}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <span>{String(i + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}