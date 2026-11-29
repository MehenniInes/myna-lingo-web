"use client";

import { CircleHelp, Image as ImageIcon, Shuffle, Type } from "lucide-react";
import { useLanguage } from "@/app/language-provider";
import SectionHeading from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

export default function CallGames() {
  const { t } = useLanguage();

  const games = [
    {
      icon: Shuffle,
      title: t("home.gameWordMatchTitle"),
      body: t("home.gameWordMatchBody"),
    },
    {
      icon: CircleHelp,
      title: t("home.gameQuizTitle"),
      body: t("home.gameQuizBody"),
    },
    {
      icon: ImageIcon,
      title: t("home.gamePictureTitle"),
      body: t("home.gamePictureBody"),
    },
    {
      icon: Type,
      title: t("home.gameSentenceTitle"),
      body: t("home.gameSentenceBody"),
    },
  ];

  return (
    <section id="games" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={t("home.gamesBadge")}
          title={t("home.gamesTitle")}
          subtitle={t("home.gamesSubtitle")}
        />

        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {games.map(({ icon: Icon, title, body }) => (
            <StaggerItem key={title}>
              <div className="h-full rounded-2xl border border-myna-brown/10 bg-myna-cream p-6 transition hover:-translate-y-1 hover:shadow-myna">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-myna-brown text-myna-yellow">
                  <Icon size={22} />
                </span>
                <h3 className="mt-5 text-base font-semibold text-myna-brown">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-myna-charcoal/70">
                  {body}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}