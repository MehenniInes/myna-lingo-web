"use client";

import { useLanguage } from "@/app/language-provider";
import SectionHeading from "./SectionHeading";

// PLACEHOLDER testimonials (see i18n): replace with real ones before launch
const STORIES = [
  { quote: "home.story1Quote", person: "home.story1Person" },
  { quote: "home.story2Quote", person: "home.story2Person" },
  { quote: "home.story3Quote", person: "home.story3Person" },
] as const;

export default function Testimonials() {
  const { t } = useLanguage();

  return (
    <section className="section testimonials" id="stories">
      <div className="page-container">
        <SectionHeading
          eyebrow={t("home.storiesEyebrow")}
          title={t("home.storiesTitle")}
        />
        <div className="testimonial-grid">
          {STORIES.map((s, i) => (
            <figure
              data-reveal
              key={s.person}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="quote-mark">“</div>
              <blockquote>{t(s.quote)}</blockquote>
              <figcaption>{t(s.person)}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}