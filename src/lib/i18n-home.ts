// lib/i18n-home.ts
// Extended i18n for the new homepage. Wraps the base i18n (lib/i18n.ts) and:
//   1) OVERRIDES some existing home.* keys to match the new
//      live-lessons + podcasts + games story.
//   2) ADDS all new keys used by the new homepage sections.
// Base file is NOT modified. After dropping this in, change the single import
// line in app/language-provider.tsx from "@/lib/i18n" to "@/lib/i18n-home".

import {
  translations as baseTranslations,
  LOCALE_DIR,
  LOCALE_LABELS,
  formatDateTime,
  formatShortDateTime,
  timeAgoShort,
} from "./i18n";
import type { Locale } from "./i18n";

// ---------------------------------------------------------------------------
// ENGLISH
// ---------------------------------------------------------------------------
const homeEn = {
  // --- OVERRIDES (existing keys, new copy) ---
  "home.heroTitle": "Speak a new language — for real, from day one",
  "home.heroSubtitle":
    "Live 1-on-1 lessons with real teachers, plus podcasts and vocabulary you can actually use. No recorded courses, no subscriptions — just real conversations.",
  "home.heroBadge": "Live lessons · Podcasts · Games",
  "home.step1Title": "Create your account",
  "home.step1Body": "Sign up as a student in under a minute — no card required.",
  "home.step2Title": "Choose a language",
  "home.step2Body":
    "Pick from 15 languages and find the teacher who fits your goals.",
  "home.step3Title": "Get credits",
  "home.step3Body":
    "Top up credits once and spend them on live time. No subscriptions.",

  // --- NEW: nav ---
  "home.navLiveLessons": "Live lessons",
  "home.navPodcasts": "Podcasts",
  "home.navGames": "Games",
  "home.navFaq": "FAQ",

  // --- NEW: CTAs ---
  "home.startLearning": "Start learning",
  "home.findTeacher": "Find a teacher",
  "home.viewAllLanguages": "View all languages",
  "home.viewAllPodcasts": "Browse podcasts",
  "home.viewFaq": "View all FAQs",

  // --- NEW: how it works steps 4 & 5 ---
  "home.step4Title": "Talk live + play games",
  "home.step4Body":
    "Jump on a video, voice or chat call. Practice with word-match, quizzes and sentence builders during the lesson.",
  "home.step5Title": "Listen to podcasts, build vocabulary",
  "home.step5Body":
    "Short podcasts per language with curated word lists (word, meaning, example) — learn between lessons.",

  // --- NEW: Live lessons section ---
  "home.liveBadge": "Live 1-on-1",
  "home.liveTitle": "Real lessons with real teachers",
  "home.liveSubtitle":
    "No recorded videos. Every lesson is a live conversation with a teacher who adapts to you.",
  "home.liveFeature1Title": "Video lessons",
  "home.liveFeature1Body":
    "Face-to-face conversation with your teacher — catch the intonation, see the mouth shapes.",
  "home.liveFeature2Title": "Voice-only calls",
  "home.liveFeature2Body":
    "Focus on listening and speaking. Perfect for quieter learners or on-the-go practice.",
  "home.liveFeature3Title": "Chat practice",
  "home.liveFeature3Body":
    "Type in the target language between calls to reinforce what you learned.",

  // --- NEW: Games section ---
  "home.gamesBadge": "In-call games",
  "home.gamesTitle": "Learning that doesn't feel like homework",
  "home.gamesSubtitle":
    "During the call, your teacher can drop in games to make the words stick.",
  "home.gameWordMatchTitle": "Word match",
  "home.gameWordMatchBody":
    "Match the word to its meaning before the timer runs out.",
  "home.gameQuizTitle": "Quick quiz",
  "home.gameQuizBody":
    "Rapid-fire questions on vocabulary and grammar from your last lesson.",
  "home.gamePictureTitle": "Picture guessing",
  "home.gamePictureBody":
    "Describe an image in the target language — teacher guesses, or vice versa.",
  "home.gameSentenceTitle": "Sentence builder",
  "home.gameSentenceBody":
    "Build sentences from shuffled words to master word order and connectors.",

  // --- NEW: Podcasts section ---
  "home.podcastsBadge": "Podcasts",
  "home.podcastsTitle": "Short podcasts, real vocabulary",
  "home.podcastsSubtitle":
    "Listen between lessons. Every podcast comes with a vocabulary list you can review and practice with your teacher.",
  "home.podcastVocabCount": "{n} words",
  "home.podcastLevel": "Level",
  "home.podcastLevelBeginner": "Beginner",
  "home.podcastLevelIntermediate": "Intermediate",
  "home.podcastLevelAdvanced": "Advanced",
  "home.podcastMin": "{n} min",

  // --- NEW: Featured languages ---
  "home.languagesTitle": "Languages you can learn",
  "home.languagesSubtitle":
    "Pick the language, we'll match you with a teacher.",
  "home.langAr": "Arabic",
  "home.langEn": "English",
  "home.langFr": "French",
  "home.langDe": "German",
  "home.langEs": "Spanish",
  "home.langZh": "Chinese",
  "home.langKo": "Korean",
  "home.langJa": "Japanese",
  "home.langRu": "Russian",
  "home.langIt": "Italian",
  "home.langTr": "Turkish",
  "home.langHi": "Hindi",
  "home.langUr": "Urdu",
  "home.langVi": "Vietnamese",
  "home.langFil": "Filipino",

  // --- NEW: Benefits ---
  "home.benefitsTitle": "Why Myna Lingo",
  "home.benefitsSubtitle":
    "Built for learners who want to actually speak — not just collect badges.",
  "home.benefit1Title": "Pay per minute, not per month",
  "home.benefit1Body":
    "Credits are spent only on live time. No subscriptions, no lock-in.",
  "home.benefit2Title": "Real, verified teachers",
  "home.benefit2Body":
    "Every teacher is ID-verified and reviewed before they can take calls.",
  "home.benefit3Title": "Podcasts + vocabulary",
  "home.benefit3Body":
    "Short podcasts with word lists help you build vocabulary between lessons.",
  "home.benefit4Title": "Games in every lesson",
  "home.benefit4Body":
    "Word match, quizzes, picture guessing — learning that feels like play.",

  // --- NEW: Credits ---
  "home.creditsTitle": "How credits work",
  "home.creditsSubtitle":
    "Credits are the currency for live time. Simple, transparent, no subscriptions.",
  "home.creditsHow1Title": "Buy credits once",
  "home.creditsHow1Body":
    "Top up in one go. No auto-renew, no monthly bill.",
  "home.creditsHow2Title": "Spend them on live time",
  "home.creditsHow2Body":
    "Every second on a call with a teacher uses credits — tracked to the second.",
  "home.creditsHow3Title": "No subscriptions",
  "home.creditsHow3Body":
    "You're never locked in. Use them at your own pace.",

  // --- NEW: Testimonials ---
  "home.testimonialsTitle": "What students say",
  "home.testimonialsSubtitle":
    "Real learners, real progress (placeholder copy — to be replaced with real testimonials).",

  // --- NEW: FAQ preview ---
  "home.faqTitle": "Frequently asked questions",
  "home.faqSubtitle": "Short answers to the questions we hear most.",
  "home.faqQ1": "Do I need to pay upfront?",
  "home.faqA1":
    "No — you can try a short free call with a teacher before buying any credits.",
  "home.faqQ2": "Are there recorded courses?",
  "home.faqA2":
    "No. Myna Lingo is 100% live. You learn with real teachers, plus podcasts and games.",
  "home.faqQ3": "Which languages can I learn?",
  "home.faqA3":
    "Arabic, English, French, German, Spanish, Chinese, Korean, Japanese, Russian, Italian, Turkish, Hindi, Urdu, Vietnamese and Filipino.",
};

// ---------------------------------------------------------------------------
// FRENCH
// ---------------------------------------------------------------------------
const homeFr = {
  "home.heroTitle": "Parlez une nouvelle langue — vraiment, dès le premier jour",
  "home.heroSubtitle":
    "Des cours en direct en tête-à-tête avec de vrais professeurs, plus des podcasts et du vocabulaire utile. Pas de cours enregistrés, pas d'abonnement — juste de vraies conversations.",
  "home.heroBadge": "Cours en direct · Podcasts · Jeux",
  "home.step1Title": "Créez votre compte",
  "home.step1Body": "Inscrivez-vous comme étudiant en moins d'une minute — sans carte.",
  "home.step2Title": "Choisissez une langue",
  "home.step2Body":
    "Choisissez parmi 15 langues et trouvez le professeur qui correspond à vos objectifs.",
  "home.step3Title": "Obtenez des crédits",
  "home.step3Body":
    "Rechargez des crédits une seule fois et utilisez-les pour du temps en direct. Sans abonnement.",

  "home.navLiveLessons": "Cours en direct",
  "home.navPodcasts": "Podcasts",
  "home.navGames": "Jeux",
  "home.navFaq": "FAQ",

  "home.startLearning": "Commencer à apprendre",
  "home.findTeacher": "Trouver un professeur",
  "home.viewAllLanguages": "Voir toutes les langues",
  "home.viewAllPodcasts": "Parcourir les podcasts",
  "home.viewFaq": "Voir toutes les FAQ",

  "home.step4Title": "Parlez en direct + jouez",
  "home.step4Body":
    "Passez un appel vidéo, vocal ou par chat. Pratiquez avec des jeux de mots et des quiz pendant la leçon.",
  "home.step5Title": "Écoutez des podcasts, enrichissez votre vocabulaire",
  "home.step5Body":
    "De courts podcasts par langue avec des listes de vocabulaire (mot, sens, exemple) — apprenez entre les leçons.",

  "home.liveBadge": "En direct 1-à-1",
  "home.liveTitle": "De vraies leçons avec de vrais professeurs",
  "home.liveSubtitle":
    "Aucune vidéo enregistrée. Chaque leçon est une conversation en direct avec un professeur qui s'adapte à vous.",
  "home.liveFeature1Title": "Leçons vidéo",
  "home.liveFeature1Body":
    "Conversation en face-à-face avec votre professeur — captez l'intonation, voyez la prononciation.",
  "home.liveFeature2Title": "Appels vocaux",
  "home.liveFeature2Body":
    "Concentrez-vous sur l'écoute et l'expression orale. Idéal pour les apprenants plus discrets.",
  "home.liveFeature3Title": "Pratique par chat",
  "home.liveFeature3Body":
    "Écrivez dans la langue cible entre les appels pour renforcer vos acquis.",

  "home.gamesBadge": "Jeux en appel",
  "home.gamesTitle": "Apprendre sans que ce soit une corvée",
  "home.gamesSubtitle":
    "Pendant l'appel, votre professeur peut ajouter des jeux pour ancrer les mots.",
  "home.gameWordMatchTitle": "Association de mots",
  "home.gameWordMatchBody":
    "Associez le mot à sa signification avant la fin du temps.",
  "home.gameQuizTitle": "Quiz rapide",
  "home.gameQuizBody":
    "Questions éclair sur le vocabulaire et la grammaire de votre dernière leçon.",
  "home.gamePictureTitle": "Deviner l'image",
  "home.gamePictureBody":
    "Décrivez une image dans la langue cible — le professeur devine, ou inversement.",
  "home.gameSentenceTitle": "Constructeur de phrases",
  "home.gameSentenceBody":
    "Construisez des phrases à partir de mots mélangés pour maîtriser l'ordre des mots.",

  "home.podcastsBadge": "Podcasts",
  "home.podcastsTitle": "Podcasts courts, vrai vocabulaire",
  "home.podcastsSubtitle":
    "Écoutez entre les leçons. Chaque podcast est accompagné d'une liste de vocabulaire à réviser avec votre professeur.",
  "home.podcastVocabCount": "{n} mots",
  "home.podcastLevel": "Niveau",
  "home.podcastLevelBeginner": "Débutant",
  "home.podcastLevelIntermediate": "Intermédiaire",
  "home.podcastLevelAdvanced": "Avancé",
  "home.podcastMin": "{n} min",

  "home.languagesTitle": "Langues que vous pouvez apprendre",
  "home.languagesSubtitle":
    "Choisissez la langue, nous vous trouvons un professeur.",
  "home.langAr": "Arabe",
  "home.langEn": "Anglais",
  "home.langFr": "Français",
  "home.langDe": "Allemand",
  "home.langEs": "Espagnol",
  "home.langZh": "Chinois",
  "home.langKo": "Coréen",
  "home.langJa": "Japonais",
  "home.langRu": "Russe",
  "home.langIt": "Italien",
  "home.langTr": "Turc",
  "home.langHi": "Hindi",
  "home.langUr": "Ourdou",
  "home.langVi": "Vietnamien",
  "home.langFil": "Philippin",

  "home.benefitsTitle": "Pourquoi Myna Lingo",
  "home.benefitsSubtitle":
    "Conçu pour ceux qui veulent vraiment parler — pas juste collectionner des badges.",
  "home.benefit1Title": "Payez à la minute, pas au mois",
  "home.benefit1Body":
    "Les crédits ne servent qu'au temps en direct. Sans abonnement, sans engagement.",
  "home.benefit2Title": "De vrais professeurs vérifiés",
  "home.benefit2Body":
    "Chaque professeur est vérifié et évalué avant de prendre des appels.",
  "home.benefit3Title": "Podcasts + vocabulaire",
  "home.benefit3Body":
    "De courts podcasts avec listes de mots vous aident entre les leçons.",
  "home.benefit4Title": "Des jeux à chaque leçon",
  "home.benefit4Body":
    "Association de mots, quiz, devinettes — apprendre en jouant.",

  "home.creditsTitle": "Comment fonctionnent les crédits",
  "home.creditsSubtitle":
    "Les crédits sont la monnaie du temps en direct. Simple, transparent, sans abonnement.",
  "home.creditsHow1Title": "Achetez des crédits",
  "home.creditsHow1Body":
    "Rechargez une fois. Pas de renouvellement automatique, pas de facture mensuelle.",
  "home.creditsHow2Title": "Dépensez-les en direct",
  "home.creditsHow2Body":
    "Chaque seconde d'appel consomme des crédits — suivis à la seconde.",
  "home.creditsHow3Title": "Aucun abonnement",
  "home.creditsHow3Body":
    "Vous n'êtes jamais engagé. Utilisez-les à votre rythme.",

  "home.testimonialsTitle": "Ce que disent les étudiants",
  "home.testimonialsSubtitle":
    "De vrais apprenants, de vrais progrès (contenu provisoire — à remplacer par de vrais témoignages).",

  "home.faqTitle": "Questions fréquentes",
  "home.faqSubtitle": "Réponses courtes aux questions les plus fréquentes.",
  "home.faqQ1": "Dois-je payer à l'avance ?",
  "home.faqA1":
    "Non — vous pouvez essayer un court appel gratuit avant d'acheter des crédits.",
  "home.faqQ2": "Y a-t-il des cours enregistrés ?",
  "home.faqA2":
    "Non. Myna Lingo est 100 % en direct. Vous apprenez avec de vrais professeurs, plus des podcasts et des jeux.",
  "home.faqQ3": "Quelles langues puis-je apprendre ?",
  "home.faqA3":
    "Arabe, anglais, français, allemand, espagnol, chinois, coréen, japonais, russe, italien, turc, hindi, ourdou, vietnamien et philippin.",
};

// ---------------------------------------------------------------------------
// ARABIC
// ---------------------------------------------------------------------------
const homeAr = {
  "home.heroTitle": "تحدّث لغة جديدة — فعليًا، من اليوم الأول",
  "home.heroSubtitle":
    "حصص مباشرة فردية مع أساتذة حقيقيين، بالإضافة إلى بودكاست ومفردات يمكنك استخدامها فعلاً. بدون دورات مسجّلة، بدون اشتراكات — فقط محادثات حقيقية.",
  "home.heroBadge": "حصص مباشرة · بودكاست · ألعاب",
  "home.step1Title": "أنشئ حسابك",
  "home.step1Body": "سجّل كطالب في أقل من دقيقة — بدون بطاقة.",
  "home.step2Title": "اختر لغة",
  "home.step2Body":
    "اختر من بين 15 لغة واعثر على الأستاذ المناسب لأهدافك.",
  "home.step3Title": "احصل على رصيد",
  "home.step3Body":
    "اشحن رصيدك مرة واحدة واستخدمه للوقت المباشر. بدون اشتراكات.",

  "home.navLiveLessons": "حصص مباشرة",
  "home.navPodcasts": "البودكاست",
  "home.navGames": "الألعاب",
  "home.navFaq": "الأسئلة الشائعة",

  "home.startLearning": "ابدأ التعلم",
  "home.findTeacher": "ابحث عن أستاذ",
  "home.viewAllLanguages": "عرض كل اللغات",
  "home.viewAllPodcasts": "تصفّح البودكاست",
  "home.viewFaq": "عرض كل الأسئلة",

  "home.step4Title": "تحدّث مباشرة + العب",
  "home.step4Body":
    "ابدأ مكالمة فيديو أو صوت أو دردشة. تدرّب بألعاب الكلمات والاختبارات السريعة أثناء الحصة.",
  "home.step5Title": "استمع للبودكاست وابنِ مفرداتك",
  "home.step5Body":
    "بودكاست قصير لكل لغة مع قوائم مفردات مختارة (كلمة، معنى، مثال) — تعلّم بين الحصص.",

  "home.liveBadge": "مباشر فردي",
  "home.liveTitle": "حصص حقيقية مع أساتذة حقيقيين",
  "home.liveSubtitle":
    "لا فيديوهات مسجّلة. كل حصة محادثة مباشرة مع أستاذ يتكيّف معك.",
  "home.liveFeature1Title": "حصص فيديو",
  "home.liveFeature1Body":
    "محادثة وجهًا لوجه مع أستاذك — شاهد النطق وافهم الإيقاع.",
  "home.liveFeature2Title": "مكالمات صوتية",
  "home.liveFeature2Body":
    "ركّز على الاستماع والتحدث. مثالي للمتعلمين الهادئين أو أثناء التنقل.",
  "home.liveFeature3Title": "تدريب بالدردشة",
  "home.liveFeature3Body":
    "اكتب باللغة الهدف بين المكالمات لترسيخ ما تعلمته.",

  "home.gamesBadge": "ألعاب داخل المكالمة",
  "home.gamesTitle": "تعلّم لا يشبه الواجبات",
  "home.gamesSubtitle":
    "أثناء المكالمة، يمكن لأستاذك إضافة ألعاب لتثبيت الكلمات.",
  "home.gameWordMatchTitle": "مطابقة الكلمات",
  "home.gameWordMatchBody":
    "طابق الكلمة مع معناها قبل انتهاء الوقت.",
  "home.gameQuizTitle": "اختبار سريع",
  "home.gameQuizBody":
    "أسئلة سريعة عن المفردات والقواعد من درسك الأخير.",
  "home.gamePictureTitle": "تخمين الصورة",
  "home.gamePictureBody":
    "صِف صورة باللغة الهدف — يخمّن الأستاذ أو العكس.",
  "home.gameSentenceTitle": "بناء الجمل",
  "home.gameSentenceBody":
    "ابنِ جملًا من كلمات مبعثرة لإتقان ترتيب الكلمات والروابط.",

  "home.podcastsBadge": "بودكاست",
  "home.podcastsTitle": "بودكاست قصير، مفردات حقيقية",
  "home.podcastsSubtitle":
    "استمع بين الحصص. كل بودكاست يأتي بقائمة مفردات يمكنك مراجعتها والتدرب عليها مع أستاذك.",
  "home.podcastVocabCount": "{n} كلمة",
  "home.podcastLevel": "المستوى",
  "home.podcastLevelBeginner": "مبتدئ",
  "home.podcastLevelIntermediate": "متوسط",
  "home.podcastLevelAdvanced": "متقدم",
  "home.podcastMin": "{n} دقيقة",

  "home.languagesTitle": "لغات يمكنك تعلمها",
  "home.languagesSubtitle": "اختر اللغة، وسنطابقك مع أستاذ.",
  "home.langAr": "العربية",
  "home.langEn": "الإنجليزية",
  "home.langFr": "الفرنسية",
  "home.langDe": "الألمانية",
  "home.langEs": "الإسبانية",
  "home.langZh": "الصينية",
  "home.langKo": "الكورية",
  "home.langJa": "اليابانية",
  "home.langRu": "الروسية",
  "home.langIt": "الإيطالية",
  "home.langTr": "التركية",
  "home.langHi": "الهندية",
  "home.langUr": "الأردية",
  "home.langVi": "الفيتنامية",
  "home.langFil": "الفلبينية",

  "home.benefitsTitle": "لماذا Myna Lingo",
  "home.benefitsSubtitle":
    "مبني لمن يريد التحدث فعلاً — لا مجرد جمع الشارات.",
  "home.benefit1Title": "ادفع بالدقيقة، لا بالشهر",
  "home.benefit1Body":
    "الرصيد يُستهلك فقط على الوقت المباشر. بدون اشتراكات، بدون التزام.",
  "home.benefit2Title": "أساتذة حقيقيون موثقون",
  "home.benefit2Body":
    "كل أستاذ موثّق ومراجع قبل استقبال المكالمات.",
  "home.benefit3Title": "بودكاست + مفردات",
  "home.benefit3Body":
    "بودكاست قصير مع قوائم كلمات يساعدك على البناء بين الحصص.",
  "home.benefit4Title": "ألعاب في كل حصة",
  "home.benefit4Body":
    "مطابقة كلمات، اختبارات، تخمين صور — تعلّم يشبه اللعب.",

  "home.creditsTitle": "كيف يعمل الرصيد",
  "home.creditsSubtitle":
    "الرصيد هو عملة الوقت المباشر. بسيط وشفاف وبدون اشتراكات.",
  "home.creditsHow1Title": "اشترِ رصيدًا مرة واحدة",
  "home.creditsHow1Body":
    "اشحن دفعة واحدة. بدون تجديد تلقائي أو فاتورة شهرية.",
  "home.creditsHow2Title": "استخدمه على الوقت المباشر",
  "home.creditsHow2Body":
    "كل ثانية في مكالمة مع أستاذ تستهلك رصيدًا — يُحتسب بالثانية.",
  "home.creditsHow3Title": "بدون اشتراكات",
  "home.creditsHow3Body":
    "لا التزام. استخدم رصيدك بالوتيرة التي تناسبك.",

  "home.testimonialsTitle": "ماذا يقول الطلاب",
  "home.testimonialsSubtitle":
    "متعلمون حقيقيون، تقدم حقيقي (محتوى مؤقت — استبدله بشهادات حقيقية).",

  "home.faqTitle": "الأسئلة الشائعة",
  "home.faqSubtitle": "إجابات قصيرة لأكثر الأسئلة تكرارًا.",
  "home.faqQ1": "هل يجب أن أدفع مقدمًا؟",
  "home.faqA1":
    "لا — يمكنك تجربة مكالمة قصيرة مجانية مع أستاذ قبل شراء أي رصيد.",
  "home.faqQ2": "هل توجد دورات مسجّلة؟",
  "home.faqA2":
    "لا. Myna Lingo مباشر 100%. تتعلم مع أساتذة حقيقيين، بالإضافة إلى بودكاست وألعاب.",
  "home.faqQ3": "أي لغات يمكنني تعلمها؟",
  "home.faqA3":
    "العربية، الإنجليزية، الفرنسية، الألمانية، الإسبانية، الصينية، الكورية، اليابانية، الروسية، الإيطالية، التركية، الهندية، الأردية، الفيتنامية، والفلبينية.",
};

// ---------------------------------------------------------------------------
// MERGE + EXPORTS
// ---------------------------------------------------------------------------
export const translations = {
  en: { ...baseTranslations.en, ...homeEn },
  fr: { ...baseTranslations.fr, ...homeFr },
  ar: { ...baseTranslations.ar, ...homeAr },
} as const;

export type TranslationKey = keyof typeof translations.en;

export function t(
  locale: Locale,
  key: TranslationKey,
  vars?: Record<string, string | number>
): string {
  const dict = translations[locale] ?? translations.en;
  let str: string = (dict as any)[key] ?? (translations.en as any)[key] ?? key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      str = str.replace(new RegExp(`\\{${k}\\}`, "g"), String(v));
    }
  }
  return str;
}

export {
  LOCALE_DIR,
  LOCALE_LABELS,
  formatDateTime,
  formatShortDateTime,
  timeAgoShort,
};
export type { Locale };