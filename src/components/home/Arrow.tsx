"use client";

import { useLanguage } from "@/app/language-provider";

// Points the right way in Arabic (RTL)
export default function Arrow() {
  const { dir } = useLanguage();
  return <span aria-hidden="true">{dir === "rtl" ? "←" : "→"}</span>;
}