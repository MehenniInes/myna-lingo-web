"use client";

import Link from "next/link";
import { useLanguage } from "@/app/language-provider";
import Arrow from "./Arrow";

// TODO: confirm this is the real path of the teacher application wizard
const APPLY_HREF = "/become-teacher";

export default function ForTeachers() {
  const { t } = useLanguage();

  const benefits = [
    [t("home.teachBenefit1Title"), t("home.teachBenefit1Body")],
    [t("home.teachBenefit2Title"), t("home.teachBenefit2Body")],
    [t("home.teachBenefit3Title"), t("home.teachBenefit3Body")],
  ];

  const steps = [
    [t("home.teachStep1Title"), t("home.teachStep1Body")],
    [t("home.teachStep2Title"), t("home.teachStep2Body")],
    [t("home.teachStep3Title"), t("home.teachStep3Body")],
    [t("home.teachStep4Title"), t("home.teachStep4Body")],
  ];

  return (
    <section className="section join-teacher-section" id="for-teachers">
      <div className="page-container">
        <div className="join-teacher-intro" data-reveal>
          <div>
            <p className="eyebrow light">{t("home.teachEyebrow")}</p>
            <h2>{t("home.teachTitle")}</h2>
          </div>
          <div>
            <p>{t("home.teachSubtitle")}</p>
            <Link className="button button-cream" href={APPLY_HREF}>
              {t("home.teachApply")} <Arrow />
            </Link>
            <p className="join-note">
              <Link className="inline-link inline-link-light" href="/login">
                {t("home.teachContinue")}
              </Link>
            </p>
          </div>
        </div>

        <div className="join-teacher-benefits">
          {benefits.map(([title, copy], i) => (
            <article
              data-reveal
              key={title}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <span>{String(i + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>

        <h3 className="join-steps-title" data-reveal>
          {t("home.teachStepsTitle")}
        </h3>
        <div className="join-steps">
          {steps.map(([title, copy], i) => (
            <article
              data-reveal
              key={title}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <span>{i + 1}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>

        <div className="join-final" data-reveal>
          <Link className="button button-cream" href={APPLY_HREF}>
            {t("home.teachApply")} <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}