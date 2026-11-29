import type { ComponentType } from "react";
import {
  DZ,
  GB,
  FR,
  DE,
  ES,
  CN,
  KR,
  JP,
  RU,
  IT,
  TR,
  IN,
  PK,
  VN,
  PH,
} from "country-flag-icons/react/3x2";
import type { TranslationKey } from "@/lib/i18n-home";

export type LanguageItem = {
  code: string;
  native: string;
  labelKey: TranslationKey;
  Flag: ComponentType<{ className?: string }>;
};

export const LANGUAGES: LanguageItem[] = [
  { code: "ar", native: "العربية", labelKey: "home.langAr", Flag: DZ },
  { code: "en", native: "English", labelKey: "home.langEn", Flag: GB },
  { code: "fr", native: "Français", labelKey: "home.langFr", Flag: FR },
  { code: "de", native: "Deutsch", labelKey: "home.langDe", Flag: DE },
  { code: "es", native: "Español", labelKey: "home.langEs", Flag: ES },
  { code: "zh", native: "中文", labelKey: "home.langZh", Flag: CN },
  { code: "ko", native: "한국어", labelKey: "home.langKo", Flag: KR },
  { code: "ja", native: "日本語", labelKey: "home.langJa", Flag: JP },
  { code: "ru", native: "Русский", labelKey: "home.langRu", Flag: RU },
  { code: "it", native: "Italiano", labelKey: "home.langIt", Flag: IT },
  { code: "tr", native: "Türkçe", labelKey: "home.langTr", Flag: TR },
  { code: "hi", native: "हिन्दी", labelKey: "home.langHi", Flag: IN },
  { code: "ur", native: "اردو", labelKey: "home.langUr", Flag: PK },
  { code: "vi", native: "Tiếng Việt", labelKey: "home.langVi", Flag: VN },
  { code: "fil", native: "Filipino", labelKey: "home.langFil", Flag: PH },
];