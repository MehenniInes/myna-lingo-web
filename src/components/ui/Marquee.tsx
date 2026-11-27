"use client";

import type { ReactNode } from "react";
import { useLanguage } from "@/app/language-provider";

export default function Marquee({ children }: { children: ReactNode }) {
  const { dir } = useLanguage();
  return (
    <div className="marquee overflow-hidden" dir="ltr">
      <div className="marquee-track">
        <div className="flex shrink-0 gap-4 pr-4" dir={dir}>
          {children}
        </div>
        <div className="flex shrink-0 gap-4 pr-4" dir={dir} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}