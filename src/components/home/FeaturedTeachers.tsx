"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/app/language-provider";
import { Wifi, ArrowRight } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

interface RealTeacher {
  id: string;
  firstName: string | null;
  lastName: string | null;
  bio: string | null;
  profilePhotoUrl: string | null;
  experienceYears: number | null;
  isOnline: boolean;
  requestedHourlyRateDA: number | null;
  user: { fullName: string };
  teacherLanguages: {
    id: string;
    serviceType: string;
    language: { id: string; name: string };
  }[];
}

export default function FeaturedTeachers() {
  const { t } = useLanguage();
  const [teachers, setTeachers] = useState<RealTeacher[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_URL}/teachers`, { signal: controller.signal })
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setTeachers(data.slice(0, 4));
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  return (
    <section id="teachers" className="px-6 py-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-myna-charcoal">
            {t("home.teachersTitle")}
          </h2>
          <p className="text-myna-charcoal/60 mt-3">
            {t("home.teachersSubtitle")}
          </p>
        </div>

        {teachers.length === 0 ? (
          <p className="text-center text-myna-charcoal/50 mt-10 text-sm">
            {t("home.teachersEmpty")}
          </p>
        ) : (
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {teachers.map((tc) => {
              const displayName =
                [tc.firstName, tc.lastName].filter(Boolean).join(" ") ||
                tc.user.fullName;
              const langs = tc.teacherLanguages.map((tl) => tl.language.name);

              return (
                <a
                  key={tc.id}
                  href={`/teachers/${tc.id}`}
                  className="bg-white rounded-3xl shadow-sm hover:shadow-md transition overflow-hidden group"
                >
                  <div className="relative aspect-square bg-myna-yellow/30 flex items-center justify-center">
                    {tc.profilePhotoUrl ? (
                      <img
                        src={tc.profilePhotoUrl}
                        alt={displayName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="font-display font-bold text-5xl text-myna-orange">
                        {displayName.charAt(0).toUpperCase()}
                      </span>
                    )}
                    {tc.isOnline && (
                      <span className="absolute top-3 start-3 bg-green-500 text-white text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1">
                        <Wifi size={10} /> {t("home.online")}
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <p className="font-semibold text-myna-charcoal truncate">
                      {displayName}
                    </p>
                    <p className="text-xs text-myna-charcoal/50 truncate mt-0.5">
                      {langs.join(" · ")}
                    </p>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-sm font-bold text-myna-orange">
                        {tc.requestedHourlyRateDA
                          ? `${tc.requestedHourlyRateDA} ${t("home.perHour")}`
                          : "—"}
                      </span>
                      <span className="text-xs font-semibold text-myna-charcoal/60 group-hover:text-myna-orange transition">
                        {t("home.viewProfile")} →
                      </span>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        )}

        <div className="text-center mt-10">
          <a
            href="/find-teacher"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-myna-charcoal text-white font-semibold text-sm hover:bg-myna-charcoal/90 transition"
          >
            {t("home.ctaBrowse")}
            <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}