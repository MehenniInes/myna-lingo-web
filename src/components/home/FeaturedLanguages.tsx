"use client";

import Link from "next/link";
import { useLanguage } from "@/app/language-provider";
import SectionHeading from "./SectionHeading";
import { LANGUAGES } from "./languages";

export default function FeaturedLanguages() {
  const { t, dir } = useLanguage();

  return (
    <section className="section language-section" id="languages">
      <div className="page-container">
        <SectionHeading
          eyebrow={t("home.langEyebrow")}
          title={t("home.langHeadline")}
          action={{
            label: t("home.viewAllLanguages"),
            href: "/find-teacher",
          }}
        />
      </div>
      {/* dir="ltr" keeps the strip moving the same way in Arabic */}
      <div className="language-marquee" dir="ltr">
        <div className="language-track">
          {[...LANGUAGES, ...LANGUAGES].map((l, i) => (
            <Link
              key={`${l.code}-${i}`}
              dir={dir}
              className={`language-card tone-${((i % LANGUAGES.length) % 5) + 1}`}
              href={`/find-teacher?lang=${l.code}`}
            >
              <div className="top">
                <span className="native">{l.native}</span>
                <l.Flag className="flag" />
              </div>
              <h3>{t(l.labelKey)}</h3>
              <p>{t("home.findTeacher")}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}