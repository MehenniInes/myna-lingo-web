"use client";

import { useLanguage } from "@/app/language-provider";
import { TESTIMONIALS } from "@/data/homepage-mock";
import { Quote } from "lucide-react";

export default function Testimonials() {
  const { t, locale } = useLanguage();

  return (
    <section id="testimonials" className="px-6 py-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-myna-charcoal">
            {t("home.testimonialsTitle")}
          </h2>
          <p className="text-myna-charcoal/60 mt-3">
            {t("home.testimonialsSubtitle")}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((tm) => (
            <div key={tm.id} className="bg-white rounded-3xl shadow-sm p-6 flex flex-col">
              <Quote className="text-myna-orange/40" size={28} />
              <p className="text-sm text-myna-charcoal/80 mt-3 leading-relaxed flex-1">
                “{tm.quote[locale]}”
              </p>
              <div className="mt-5 pt-4 border-t border-myna-charcoal/10">
                <p className="font-semibold text-sm text-myna-charcoal">
                  {tm.name}
                </p>
                <p className="text-xs text-myna-charcoal/50 mt-0.5">
                  {tm.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}