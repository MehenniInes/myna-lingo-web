"use client";

import Link from "next/link";
import { useLanguage } from "@/app/language-provider";
import Arrow from "./Arrow";

export default function FaqPreview() {
  const { t } = useLanguage();

  const faqs = [
    [t("home.faqQ1"), t("home.faqA1")],
    [t("home.faqQ2"), t("home.faqA2")],
    [t("home.faqQ3"), t("home.faqA3")],
  ];

  return (
    <section className="section faq-preview white" id="faq">
      <div className="page-container faq-preview-grid">
        <div data-reveal>
          <p className="eyebrow">{t("home.faqEyebrow")}</p>
          <h2>{t("home.faqHeadline")}</h2>
          <p>{t("home.faqSubtitle")}</p>
          <Link className="button button-dark" href="/faq">
            {t("home.viewFaq")} <Arrow />
          </Link>
        </div>
        <div className="faq-list">
          {faqs.map(([question, answer], i) => (
            <details
              data-reveal
              key={question}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <summary>
                {question}
                <span>+</span>
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}