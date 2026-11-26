"use client";

import { useLanguage } from "@/app/language-provider";

export default function TeacherCta() {
  const { t } = useLanguage();

  return (
    <section className="px-6 py-16">
      <div className="max-w-6xl mx-auto bg-gradient-to-br from-myna-orange to-myna-orange/80 rounded-3xl p-8 md:p-12 text-white">
        <div className="grid md:grid-cols-[1fr_auto] gap-8 items-center">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-bold">
              {t("home.teacherCtaTitle")}
            </h2>
            <p className="text-white/90 mt-2 max-w-xl">
              {t("home.teacherCtaBody")}
            </p>
          </div>
          <a
            href="/become-a-teacher"
            className="inline-block px-7 py-3.5 rounded-full bg-white text-myna-orange font-semibold hover:bg-myna-yellow transition whitespace-nowrap"
          >
            {t("home.teacherCtaButton")}
          </a>
        </div>
      </div>
    </section>
  );
}