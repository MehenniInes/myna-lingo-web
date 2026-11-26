// data/homepage-mock.ts
// Mock data for homepage sections without a backend endpoint yet.
// Swap each export for an API call when the endpoint exists.
// Language NAMES come from i18n (home.langXx). Only structural data lives here.

import type { TranslationKey } from "@/lib/i18n-home";

export type LanguageCard = {
  code: string;
  nameKey: TranslationKey;
  flag: string;
};

export const FEATURED_LANGUAGES: LanguageCard[] = [
  { code: "ar",  nameKey: "home.langAr",  flag: "🇸🇦" },
  { code: "en",  nameKey: "home.langEn",  flag: "🇬🇧" },
  { code: "fr",  nameKey: "home.langFr",  flag: "🇫🇷" },
  { code: "de",  nameKey: "home.langDe",  flag: "🇩🇪" },
  { code: "es",  nameKey: "home.langEs",  flag: "🇪🇸" },
  { code: "zh",  nameKey: "home.langZh",  flag: "🇨🇳" },
  { code: "ko",  nameKey: "home.langKo",  flag: "🇰🇷" },
  { code: "ja",  nameKey: "home.langJa",  flag: "🇯🇵" },
  { code: "ru",  nameKey: "home.langRu",  flag: "🇷🇺" },
  { code: "it",  nameKey: "home.langIt",  flag: "🇮🇹" },
  { code: "tr",  nameKey: "home.langTr",  flag: "🇹🇷" },
  { code: "hi",  nameKey: "home.langHi",  flag: "🇮🇳" },
  { code: "ur",  nameKey: "home.langUr",  flag: "🇵🇰" },
  { code: "vi",  nameKey: "home.langVi",  flag: "🇻🇳" },
  { code: "fil", nameKey: "home.langFil", flag: "🇵🇭" },
];

export type GameCard = {
  id: string;
  emoji: string;
  titleKey: TranslationKey;
  bodyKey: TranslationKey;
};

export const IN_CALL_GAMES: GameCard[] = [
  {
    id: "word-match",
    emoji: "🧩",
    titleKey: "home.gameWordMatchTitle",
    bodyKey: "home.gameWordMatchBody",
  },
  {
    id: "quick-quiz",
    emoji: "⚡",
    titleKey: "home.gameQuizTitle",
    bodyKey: "home.gameQuizBody",
  },
  {
    id: "picture-guess",
    emoji: "🖼️",
    titleKey: "home.gamePictureTitle",
    bodyKey: "home.gamePictureBody",
  },
  {
    id: "sentence-builder",
    emoji: "🔤",
    titleKey: "home.gameSentenceTitle",
    bodyKey: "home.gameSentenceBody",
  },
];

export type PodcastCard = {
  id: string;
  // Content fields (podcast titles + language names are content, not UI copy):
  title: string;
  language: string;
  languageCode: string;
  emoji: string;
  durationMin: number;
  vocabCount: number;
  // Translated UI fields:
  levelKey: TranslationKey;
};

export const FEATURED_PODCASTS: PodcastCard[] = [
  {
    id: "pod-morning-algiers",
    title: "Morning in Algiers",
    language: "Arabic",
    languageCode: "ar",
    emoji: "🇩🇿",
    durationMin: 8,
    vocabCount: 12,
    levelKey: "home.podcastLevelBeginner",
  },
  {
    id: "pod-small-talk-work",
    title: "Small Talk at Work",
    language: "English",
    languageCode: "en",
    emoji: "🇬🇧",
    durationMin: 10,
    vocabCount: 18,
    levelKey: "home.podcastLevelIntermediate",
  },
  {
    id: "pod-cafe-culture",
    title: "Café Culture",
    language: "French",
    languageCode: "fr",
    emoji: "🇫🇷",
    durationMin: 7,
    vocabCount: 15,
    levelKey: "home.podcastLevelIntermediate",
  },
];

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: { en: string; fr: string; ar: string };
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Lina B.",
    role: "Student · Arabic → English",
    quote: {
      en: "The podcasts plus weekly calls were exactly what I needed. I finally speak at work without freezing.",
      fr: "Les podcasts et les appels hebdomadaires sont exactement ce qu'il me fallait. Je parle enfin au travail sans bloquer.",
      ar: "البودكاست والمكالمات الأسبوعية كانا بالضبط ما أحتاجه. أخيرًا أتحدث في العمل بثقة.",
    },
  },
  {
    id: "t2",
    name: "Yassine K.",
    role: "Student · French → Spanish",
    quote: {
      en: "The games during calls make vocabulary stick. I don't feel like I'm studying.",
      fr: "Les jeux pendant les appels ancrent le vocabulaire. Je n'ai pas l'impression d'étudier.",
      ar: "الألعاب أثناء المكالمات تجعل المفردات تبقى. لا أشعر أنني أذاكر.",
    },
  },
  {
    id: "t3",
    name: "Sarah M.",
    role: "Parent",
    quote: {
      en: "My daughter actually asks for her lessons. The teachers are patient and the games keep her engaged.",
      fr: "Ma fille demande ses leçons d'elle-même. Les professeurs sont patients et les jeux la captivent.",
      ar: "ابنتي تطلب حصصها بنفسها. الأساتذة صبورون والألعاب تُبقيها مندمجة.",
    },
  },
];