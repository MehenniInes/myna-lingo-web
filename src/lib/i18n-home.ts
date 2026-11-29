// lib/i18n-home.ts
// Extended i18n for the homepage. Wraps the base i18n (lib/i18n.ts) and:
//   1) OVERRIDES some existing home.* keys to match the live-lessons +
//      podcasts + games story.
//   2) ADDS all new keys used by the homepage sections.
// Base file is NOT modified. app/language-provider.tsx imports from here.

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
  // --- Overrides (existing keys, new copy) ---
  "home.heroTitle": "Speak a new language, for real, from day one",
  "home.heroSubtitle":
    "Live 1-on-1 lessons with real teachers, plus podcasts and vocabulary you can actually use. No recorded courses, no subscriptions, just real conversations.",
  "home.heroBadge": "Live lessons · Podcasts · Games",
  "home.step1Title": "Create your account",
  "home.step1Body": "Sign up as a student in under a minute.",
  "home.step2Title": "Choose a language",
  "home.step2Body":
    "Pick from 15 languages and find the teacher who fits your goals.",
  "home.step3Title": "Get credits",
  "home.step3Body":
    "Top up credits once and spend them on live time. No subscriptions.",

  // --- Nav ---
  "home.navHome": "Home",
  "home.navHow": "How it works",
  "home.navTeachers": "For teachers",
  "home.navContact": "Contact",
  "home.navLiveLessons": "Live lessons",
  "home.navPodcasts": "Podcasts",
  "home.navGames": "Games",
  "home.navFaq": "FAQ",
  "home.login": "Log in",
  "home.register": "Sign up",
  "home.menu": "Menu",

  // --- CTAs ---
  "home.startLearning": "Start learning",
  "home.findTeacher": "Find a teacher",
  "home.viewAllLanguages": "View all languages",
  "home.viewAllPodcasts": "Browse podcasts",
  "home.viewFaq": "View all FAQs",

  // --- How it works ---
  "home.howTitle": "How Mynalingo works",
  "home.howSubtitle":
    "From sign-up to your first conversation in five simple steps.",
  "home.step4Title": "Talk live and play games",
  "home.step4Body":
    "Join a video, voice or chat call. Practice with word match, quizzes and sentence builders during the lesson.",
  "home.step5Title": "Listen to podcasts, build vocabulary",
  "home.step5Body":
    "Short podcasts per language with curated word lists (word, meaning, example) to learn between lessons.",

  // --- Live lessons ---
  "home.liveBadge": "Live 1-on-1",
  "home.liveTitle": "Real lessons with real teachers",
  "home.liveSubtitle":
    "No recorded videos. Every lesson is a live conversation with a teacher who adapts to you.",
  "home.liveFeature1Title": "Video lessons",
  "home.liveFeature1Body":
    "Face-to-face conversation with your teacher. Catch the intonation and see how words are formed.",
  "home.liveFeature2Title": "Voice-only calls",
  "home.liveFeature2Body":
    "Focus on listening and speaking. Perfect for quieter learners or practice on the go.",
  "home.liveFeature3Title": "Chat practice",
  "home.liveFeature3Body":
    "Type in the target language between calls to reinforce what you learned.",

  // --- Games ---
  "home.gamesBadge": "In-call games",
  "home.gamesTitle": "Learning that doesn't feel like homework",
  "home.gamesSubtitle":
    "During the call, your teacher can add games to make the words stick.",
  "home.gameWordMatchTitle": "Word match",
  "home.gameWordMatchBody":
    "Match the word to its meaning before the timer runs out.",
  "home.gameQuizTitle": "Quick quiz",
  "home.gameQuizBody":
    "Rapid questions on vocabulary and grammar from your last lesson.",
  "home.gamePictureTitle": "Picture guessing",
  "home.gamePictureBody":
    "Describe an image in the target language. The teacher guesses, or the other way around.",
  "home.gameSentenceTitle": "Sentence builder",
  "home.gameSentenceBody":
    "Build sentences from shuffled words to master word order and connectors.",

  // --- Podcasts ---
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

  // --- Featured languages ---
  "home.languagesTitle": "Languages you can learn",
  "home.languagesSubtitle":
    "Pick the language and we'll match you with a teacher.",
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

  // --- Benefits ---
  "home.benefitsTitle": "Why Mynalingo",
  "home.benefitsSubtitle":
    "Built for learners who want to actually speak, not just collect badges.",
  "home.benefit1Title": "Pay per minute, not per month",
  "home.benefit1Body":
    "Credits are spent only on live time. No subscriptions, no lock-in.",
  "home.benefit2Title": "Real, verified teachers",
  "home.benefit2Body":
    "Every teacher is ID-verified and reviewed before they can take calls.",
  "home.benefit3Title": "Podcasts and vocabulary",
  "home.benefit3Body":
    "Short podcasts with word lists help you build vocabulary between lessons.",
  "home.benefit4Title": "Games in every lesson",
  "home.benefit4Body":
    "Word match, quizzes and picture guessing make practice feel lighter.",

  // --- Credits ---
  "home.creditsTitle": "How credits work",
  "home.creditsSubtitle":
    "Credits are the currency for live time. Simple, transparent, no subscriptions.",
  "home.creditsHow1Title": "Buy credits once",
  "home.creditsHow1Body": "Top up in one go. No auto-renew, no monthly bill.",
  "home.creditsHow2Title": "Spend them on live time",
  "home.creditsHow2Body":
    "Every second on a call with a teacher uses credits, tracked to the second.",
  "home.creditsHow3Title": "No subscriptions",
  "home.creditsHow3Body": "You're never locked in. Use them at your own pace.",

  // --- Testimonials ---
  "home.testimonialsTitle": "What students say",
  "home.testimonialsSubtitle": "Real learners, real progress.",

  // --- FAQ preview ---
  "home.faqTitle": "Frequently asked questions",
  "home.faqSubtitle": "Short answers to the questions we hear most.",
  "home.faqQ1": "Do I need to pay upfront?",
  "home.faqA1":
    "No. You only buy credits when you are ready to book live time with a teacher.",
  "home.faqQ2": "Are there recorded courses?",
  "home.faqA2":
    "No. Mynalingo is 100% live. You learn with real teachers, plus podcasts and games.",
  "home.faqQ3": "Which languages can I learn?",
  "home.faqA3":
    "Arabic, English, French, German, Spanish, Chinese, Korean, Japanese, Russian, Italian, Turkish, Hindi, Urdu, Vietnamese and Filipino.",

  // --- For teachers ---
  "home.teachEyebrow": "For teachers",
  "home.teachTitle": "Teach your language on Mynalingo",
  "home.teachSubtitle":
    "Apply to join our teachers and give live one-to-one lessons to students who want to speak your language.",
  "home.teachApply": "Apply to teach",
  "home.teachContinue": "Already started an application? Log in to continue.",
  "home.teachStepsTitle": "How to apply",
  "home.teachStep1Title": "Create an account",
  "home.teachStep1Body": "Sign up or log in, then choose Become a teacher.",
  "home.teachStep2Title": "Fill in your application",
  "home.teachStep2Body":
    "Add your profile, education, availability and the hourly rate you would like.",
  "home.teachStep3Title": "Upload your documents",
  "home.teachStep3Body":
    "Add an ID photo and a certificate for each language you want to teach.",
  "home.teachStep4Title": "Wait for approval",
  "home.teachStep4Body":
    "Our team reviews your application. Once approved, you can start teaching.",
  "home.teachBenefit1Title": "Live one-to-one lessons",
  "home.teachBenefit1Body":
    "Teach students by video, voice or chat call, and go online when you are available.",
  "home.teachBenefit2Title": "You tell us your rate",
  "home.teachBenefit2Body":
    "Share the hourly pay you would like. Our team reviews it and sets the final rate.",
  "home.teachBenefit3Title": "Clear tracking",
  "home.teachBenefit3Body":
    "Follow your teaching time and payments from your teacher dashboard.",

  // --- Final CTA ---
  "home.finalTitle": "Ready to start speaking?",
  "home.finalSubtitle": "Create your account and book your first live lesson.",

  // --- Footer ---
  "home.footerTagline": "Live language lessons with real teachers.",
  "home.footerExplore": "Explore",
  "home.footerContact": "Contact",
  "home.footerLegal": "Legal",
  "home.terms": "Terms and conditions",
  "home.privacy": "Privacy policy",
  "home.footerRights": "© {year} Mynalingo. All rights reserved.",

  // --- Figma redesign ---
  "home.heroEyebrow": "Learn a language. Open your world.",
  "home.trust1": "15 languages",
  "home.trust2": "Verified teachers",
  "home.trust3": "No subscriptions",
  "home.modesEyebrow": "Live and on your own",
  "home.modesTitle": "Practise live, then keep learning on your own.",
  "home.modesCopy":
    "Combine real conversations with a teacher and independent study with podcasts and vocabulary.",
  "home.modeLiveTitle": "Get personal support from a real teacher.",
  "home.modeLiveBody":
    "Book live sessions shaped around your level, your questions and your goals. Practise with games during the call.",
  "home.meetTeachers": "Meet teachers",
  "home.modePodEyebrow": "Podcasts and vocabulary",
  "home.modePodTitle": "Learn independently, whenever you are ready.",
  "home.modePodBody":
    "Listen to short podcasts and review their vocabulary lists at your own pace, between lessons.",
  "home.sessionsEyebrow": "Online teachers and live sessions",
  "home.sessionsTitle": "Learn when you're ready.",
  "home.sessionsBody":
    "Find available teachers online and connect through live chat or call. Practise, ask questions and learn through real conversations.",
  "home.sessionsCta": "Explore available teachers",
  "home.chatLabel": "Live chat sessions",
  "home.chatTitle": "Ask, practise and learn through direct conversation.",
  "home.chatBody":
    "Connect with available teachers through chat. Ask questions, practise your language skills and get guidance in real time.",
  "home.previewChat": "Live chat",
  "home.chatMsg1": "Let's work through your question.",
  "home.chatMsg2": "Can we practise this phrase?",
  "home.callLabel": "Live call sessions",
  "home.callTitle": "Build speaking confidence through live interaction.",
  "home.callBody":
    "Join video or voice calls with your teacher for real conversations, and play vocabulary games during the lesson.",
  "home.previewCall": "Live call",
  "home.callProgress": "Conversation in progress",
  "home.availNote": "Teacher availability is shown when you browse teachers.",
  "home.viewTeachers": "View teachers",
  "home.langEyebrow": "Featured languages",
  "home.langHeadline": "Start with the language that calls to you.",
  "home.benefitsHeadline": "Learning that feels clear, personal and possible.",
  "home.creditsEyebrow": "Simple credits",
  "home.creditsLink": "Read more in the FAQ",
  "home.creditBalance": "Credit balance",
  "home.creditLive": "Live lesson",
  "home.creditSpent": "− 20 credits",
  "home.creditExample": "Example only",
  "home.storiesEyebrow": "Learner stories",
  "home.storiesTitle": "Progress feels different when it feels personal.",
  // PLACEHOLDER testimonials: replace with real ones before launch
  "home.story1Quote":
    "“I finally stopped overthinking every sentence. My lessons gave me a safe place to speak and improve.”",
  "home.story1Person": "Nadia · English learner",
  "home.story2Quote":
    "“Short podcasts keep me moving during busy weeks, and live lessons help when I get stuck.”",
  "home.story2Person": "Jonas · Spanish learner",
  "home.story3Quote":
    "“Everything feels clear, from choosing a teacher to knowing what to practise next.”",
  "home.story3Person": "Elena · French learner",
  "home.faqEyebrow": "Questions, answered",
  "home.faqHeadline": "Start with clarity.",
  "home.finalEyebrow": "Begin today",
  "home.footerSlogan": "Learn with confidence. Teach with purpose.",
};

// ---------------------------------------------------------------------------
// FRENCH
// ---------------------------------------------------------------------------
const homeFr = {
  "home.heroTitle": "Parlez une nouvelle langue, vraiment, dès le premier jour",
  "home.heroSubtitle":
    "Des cours en direct en tête-à-tête avec de vrais professeurs, plus des podcasts et du vocabulaire utile. Pas de cours enregistrés, pas d'abonnement, juste de vraies conversations.",
  "home.heroBadge": "Cours en direct · Podcasts · Jeux",
  "home.step1Title": "Créez votre compte",
  "home.step1Body": "Inscrivez-vous comme étudiant en moins d'une minute.",
  "home.step2Title": "Choisissez une langue",
  "home.step2Body":
    "Choisissez parmi 15 langues et trouvez le professeur qui correspond à vos objectifs.",
  "home.step3Title": "Obtenez des crédits",
  "home.step3Body":
    "Rechargez des crédits une seule fois et utilisez-les pour du temps en direct. Sans abonnement.",

  "home.navHome": "Accueil",
  "home.navHow": "Comment ça marche",
  "home.navTeachers": "Pour les professeurs",
  "home.navContact": "Contact",
  "home.navLiveLessons": "Cours en direct",
  "home.navPodcasts": "Podcasts",
  "home.navGames": "Jeux",
  "home.navFaq": "FAQ",
  "home.login": "Connexion",
  "home.register": "S'inscrire",
  "home.menu": "Menu",

  "home.startLearning": "Commencer à apprendre",
  "home.findTeacher": "Trouver un professeur",
  "home.viewAllLanguages": "Voir toutes les langues",
  "home.viewAllPodcasts": "Parcourir les podcasts",
  "home.viewFaq": "Voir toutes les FAQ",

  "home.howTitle": "Comment fonctionne Mynalingo",
  "home.howSubtitle":
    "De l'inscription à votre première conversation en cinq étapes.",
  "home.step4Title": "Parlez en direct et jouez",
  "home.step4Body":
    "Rejoignez un appel vidéo, vocal ou par chat. Pratiquez avec des jeux de mots et des quiz pendant la leçon.",
  "home.step5Title": "Écoutez des podcasts, enrichissez votre vocabulaire",
  "home.step5Body":
    "De courts podcasts par langue avec des listes de vocabulaire (mot, sens, exemple) pour apprendre entre les leçons.",

  "home.liveBadge": "En direct 1-à-1",
  "home.liveTitle": "De vraies leçons avec de vrais professeurs",
  "home.liveSubtitle":
    "Aucune vidéo enregistrée. Chaque leçon est une conversation en direct avec un professeur qui s'adapte à vous.",
  "home.liveFeature1Title": "Leçons vidéo",
  "home.liveFeature1Body":
    "Conversation en face-à-face avec votre professeur. Captez l'intonation et voyez comment les mots se forment.",
  "home.liveFeature2Title": "Appels vocaux",
  "home.liveFeature2Body":
    "Concentrez-vous sur l'écoute et l'expression orale. Idéal pour les apprenants plus discrets ou en déplacement.",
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
    "Questions rapides sur le vocabulaire et la grammaire de votre dernière leçon.",
  "home.gamePictureTitle": "Deviner l'image",
  "home.gamePictureBody":
    "Décrivez une image dans la langue cible. Le professeur devine, ou inversement.",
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
    "Choisissez la langue et nous vous trouvons un professeur.",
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

  "home.benefitsTitle": "Pourquoi Mynalingo",
  "home.benefitsSubtitle":
    "Conçu pour ceux qui veulent vraiment parler, pas juste collectionner des badges.",
  "home.benefit1Title": "Payez à la minute, pas au mois",
  "home.benefit1Body":
    "Les crédits ne servent qu'au temps en direct. Sans abonnement, sans engagement.",
  "home.benefit2Title": "De vrais professeurs vérifiés",
  "home.benefit2Body":
    "Chaque professeur est vérifié et évalué avant de prendre des appels.",
  "home.benefit3Title": "Podcasts et vocabulaire",
  "home.benefit3Body":
    "De courts podcasts avec listes de mots vous aident entre les leçons.",
  "home.benefit4Title": "Des jeux à chaque leçon",
  "home.benefit4Body":
    "Association de mots, quiz et devinettes rendent la pratique plus légère.",

  "home.creditsTitle": "Comment fonctionnent les crédits",
  "home.creditsSubtitle":
    "Les crédits sont la monnaie du temps en direct. Simple, transparent, sans abonnement.",
  "home.creditsHow1Title": "Achetez des crédits",
  "home.creditsHow1Body":
    "Rechargez une fois. Pas de renouvellement automatique, pas de facture mensuelle.",
  "home.creditsHow2Title": "Dépensez-les en direct",
  "home.creditsHow2Body":
    "Chaque seconde d'appel avec un professeur consomme des crédits, suivis à la seconde.",
  "home.creditsHow3Title": "Aucun abonnement",
  "home.creditsHow3Body":
    "Vous n'êtes jamais engagé. Utilisez-les à votre rythme.",

  "home.testimonialsTitle": "Ce que disent les étudiants",
  "home.testimonialsSubtitle": "De vrais apprenants, de vrais progrès.",

  "home.faqTitle": "Questions fréquentes",
  "home.faqSubtitle": "Réponses courtes aux questions les plus fréquentes.",
  "home.faqQ1": "Dois-je payer à l'avance ?",
  "home.faqA1":
    "Non. Vous n'achetez des crédits que lorsque vous êtes prêt à réserver du temps en direct avec un professeur.",
  "home.faqQ2": "Y a-t-il des cours enregistrés ?",
  "home.faqA2":
    "Non. Mynalingo est 100 % en direct. Vous apprenez avec de vrais professeurs, plus des podcasts et des jeux.",
  "home.faqQ3": "Quelles langues puis-je apprendre ?",
  "home.faqA3":
    "Arabe, anglais, français, allemand, espagnol, chinois, coréen, japonais, russe, italien, turc, hindi, ourdou, vietnamien et philippin.",

  "home.teachEyebrow": "Pour les professeurs",
  "home.teachTitle": "Enseignez votre langue sur Mynalingo",
  "home.teachSubtitle":
    "Postulez pour rejoindre nos professeurs et donner des cours particuliers en direct à des étudiants qui veulent parler votre langue.",
  "home.teachApply": "Postuler pour enseigner",
  "home.teachContinue":
    "Candidature déjà commencée ? Connectez-vous pour la poursuivre.",
  "home.teachStepsTitle": "Comment postuler",
  "home.teachStep1Title": "Créez un compte",
  "home.teachStep1Body":
    "Inscrivez-vous ou connectez-vous, puis choisissez Devenir professeur.",
  "home.teachStep2Title": "Remplissez votre candidature",
  "home.teachStep2Body":
    "Ajoutez votre profil, votre formation, vos disponibilités et le tarif horaire souhaité.",
  "home.teachStep3Title": "Envoyez vos documents",
  "home.teachStep3Body":
    "Ajoutez une photo d'identité et un certificat pour chaque langue que vous souhaitez enseigner.",
  "home.teachStep4Title": "Attendez la validation",
  "home.teachStep4Body":
    "Notre équipe examine votre candidature. Une fois validée, vous pouvez commencer à enseigner.",
  "home.teachBenefit1Title": "Cours particuliers en direct",
  "home.teachBenefit1Body":
    "Enseignez par appel vidéo, vocal ou chat, et passez en ligne quand vous êtes disponible.",
  "home.teachBenefit2Title": "Vous indiquez votre tarif",
  "home.teachBenefit2Body":
    "Indiquez la rémunération horaire souhaitée. Notre équipe l'examine et fixe le tarif final.",
  "home.teachBenefit3Title": "Un suivi clair",
  "home.teachBenefit3Body":
    "Suivez votre temps d'enseignement et vos paiements depuis votre tableau de bord.",

  "home.finalTitle": "Prêt à parler ?",
  "home.finalSubtitle":
    "Créez votre compte et réservez votre premier cours en direct.",

  "home.footerTagline": "Cours de langues en direct avec de vrais professeurs.",
  "home.footerExplore": "Explorer",
  "home.footerContact": "Contact",
  "home.footerLegal": "Mentions légales",
  "home.terms": "Conditions générales",
  "home.privacy": "Politique de confidentialité",
  "home.footerRights": "© {year} Mynalingo. Tous droits réservés.",

  // --- Figma redesign ---
  "home.heroEyebrow": "Apprenez une langue. Ouvrez votre monde.",
  "home.trust1": "15 langues",
  "home.trust2": "Professeurs vérifiés",
  "home.trust3": "Sans abonnement",
  "home.modesEyebrow": "En direct et en autonomie",
  "home.modesTitle":
    "Pratiquez en direct, puis continuez à apprendre en autonomie.",
  "home.modesCopy":
    "Combinez de vraies conversations avec un professeur et un apprentissage autonome avec des podcasts et du vocabulaire.",
  "home.modeLiveTitle": "Un soutien personnel avec un vrai professeur.",
  "home.modeLiveBody":
    "Réservez des séances en direct adaptées à votre niveau, à vos questions et à vos objectifs. Pratiquez avec des jeux pendant l'appel.",
  "home.meetTeachers": "Rencontrer les professeurs",
  "home.modePodEyebrow": "Podcasts et vocabulaire",
  "home.modePodTitle": "Apprenez en autonomie, quand vous êtes prêt.",
  "home.modePodBody":
    "Écoutez de courts podcasts et révisez leurs listes de vocabulaire à votre rythme, entre les leçons.",
  "home.sessionsEyebrow": "Professeurs en ligne et séances en direct",
  "home.sessionsTitle": "Apprenez quand vous êtes prêt.",
  "home.sessionsBody":
    "Trouvez des professeurs disponibles en ligne et connectez-vous par chat ou appel en direct. Pratiquez, posez vos questions et apprenez à travers de vraies conversations.",
  "home.sessionsCta": "Voir les professeurs disponibles",
  "home.chatLabel": "Séances de chat en direct",
  "home.chatTitle":
    "Posez vos questions, pratiquez et apprenez par la conversation directe.",
  "home.chatBody":
    "Échangez avec des professeurs disponibles par chat. Posez vos questions, pratiquez la langue et recevez des conseils en temps réel.",
  "home.previewChat": "Chat en direct",
  "home.chatMsg1": "Voyons ensemble votre question.",
  "home.chatMsg2": "On peut pratiquer cette phrase ?",
  "home.callLabel": "Appels en direct",
  "home.callTitle": "Gagnez en confiance à l'oral grâce à l'échange en direct.",
  "home.callBody":
    "Rejoignez des appels vidéo ou vocaux avec votre professeur pour de vraies conversations, et jouez à des jeux de vocabulaire pendant la leçon.",
  "home.previewCall": "Appel en direct",
  "home.callProgress": "Conversation en cours",
  "home.availNote":
    "La disponibilité des professeurs s'affiche lorsque vous les parcourez.",
  "home.viewTeachers": "Voir les professeurs",
  "home.langEyebrow": "Langues à découvrir",
  "home.langHeadline": "Commencez par la langue qui vous attire.",
  "home.benefitsHeadline": "Un apprentissage clair, personnel et accessible.",
  "home.creditsEyebrow": "Des crédits simples",
  "home.creditsLink": "En savoir plus dans la FAQ",
  "home.creditBalance": "Solde de crédits",
  "home.creditLive": "Cours en direct",
  "home.creditSpent": "− 20 crédits",
  "home.creditExample": "Exemple uniquement",
  "home.storiesEyebrow": "Témoignages",
  "home.storiesTitle": "Le progrès a une autre saveur quand il est personnel.",
  // TEMPORAIRE : à remplacer par de vrais témoignages avant le lancement
  "home.story1Quote":
    "« J'ai enfin arrêté de trop réfléchir à chaque phrase. Mes cours m'ont donné un espace sûr pour parler et progresser. »",
  "home.story1Person": "Nadia · apprend l'anglais",
  "home.story2Quote":
    "« Les courts podcasts me font avancer pendant les semaines chargées, et les cours en direct m'aident quand je bloque. »",
  "home.story2Person": "Jonas · apprend l'espagnol",
  "home.story3Quote":
    "« Tout est clair, du choix du professeur à ce qu'il faut pratiquer ensuite. »",
  "home.story3Person": "Elena · apprend le français",
  "home.faqEyebrow": "Questions et réponses",
  "home.faqHeadline": "Commencez par la clarté.",
  "home.finalEyebrow": "Commencez aujourd'hui",
  "home.footerSlogan": "Apprenez en confiance. Enseignez avec conviction.",
};

// ---------------------------------------------------------------------------
// ARABIC
// ---------------------------------------------------------------------------
const homeAr = {
  "home.heroTitle": "تحدّث لغة جديدة فعليًا، من اليوم الأول",
  "home.heroSubtitle":
    "حصص مباشرة فردية مع أساتذة حقيقيين، بالإضافة إلى بودكاست ومفردات يمكنك استخدامها فعلًا. بدون دورات مسجّلة وبدون اشتراكات، فقط محادثات حقيقية.",
  "home.heroBadge": "حصص مباشرة · بودكاست · ألعاب",
  "home.step1Title": "أنشئ حسابك",
  "home.step1Body": "سجّل كطالب في أقل من دقيقة.",
  "home.step2Title": "اختر لغة",
  "home.step2Body": "اختر من بين 15 لغة واعثر على الأستاذ المناسب لأهدافك.",
  "home.step3Title": "احصل على رصيد",
  "home.step3Body":
    "اشحن رصيدك مرة واحدة واستخدمه للوقت المباشر. بدون اشتراكات.",

  "home.navHome": "الرئيسية",
  "home.navHow": "كيف تعمل",
  "home.navTeachers": "للأساتذة",
  "home.navContact": "اتصل بنا",
  "home.navLiveLessons": "حصص مباشرة",
  "home.navPodcasts": "البودكاست",
  "home.navGames": "الألعاب",
  "home.navFaq": "الأسئلة الشائعة",
  "home.login": "تسجيل الدخول",
  "home.register": "إنشاء حساب",
  "home.menu": "القائمة",

  "home.startLearning": "ابدأ التعلم",
  "home.findTeacher": "ابحث عن أستاذ",
  "home.viewAllLanguages": "عرض كل اللغات",
  "home.viewAllPodcasts": "تصفّح البودكاست",
  "home.viewFaq": "عرض كل الأسئلة",

  "home.howTitle": "كيف تعمل Mynalingo",
  "home.howSubtitle": "من التسجيل إلى أول محادثة لك في خمس خطوات بسيطة.",
  "home.step4Title": "تحدّث مباشرة والعب",
  "home.step4Body":
    "انضم إلى مكالمة فيديو أو صوت أو دردشة. تدرّب بألعاب الكلمات والاختبارات السريعة أثناء الحصة.",
  "home.step5Title": "استمع للبودكاست وابنِ مفرداتك",
  "home.step5Body":
    "بودكاست قصير لكل لغة مع قوائم مفردات مختارة (كلمة، معنى، مثال) لتتعلم بين الحصص.",

  "home.liveBadge": "مباشر فردي",
  "home.liveTitle": "حصص حقيقية مع أساتذة حقيقيين",
  "home.liveSubtitle":
    "لا فيديوهات مسجّلة. كل حصة محادثة مباشرة مع أستاذ يتكيّف معك.",
  "home.liveFeature1Title": "حصص فيديو",
  "home.liveFeature1Body":
    "محادثة وجهًا لوجه مع أستاذك. التقط النبرة وشاهد كيف تُنطق الكلمات.",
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
  "home.gameWordMatchBody": "طابق الكلمة مع معناها قبل انتهاء الوقت.",
  "home.gameQuizTitle": "اختبار سريع",
  "home.gameQuizBody": "أسئلة سريعة عن المفردات والقواعد من درسك الأخير.",
  "home.gamePictureTitle": "تخمين الصورة",
  "home.gamePictureBody": "صِف صورة باللغة الهدف. يخمّن الأستاذ أو العكس.",
  "home.gameSentenceTitle": "بناء الجمل",
  "home.gameSentenceBody":
    "ابنِ جملًا من كلمات مبعثرة لإتقان ترتيب الكلمات وأدوات الربط.",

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
  "home.languagesSubtitle": "اختر اللغة وسنطابقك مع أستاذ.",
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

  "home.benefitsTitle": "لماذا Mynalingo",
  "home.benefitsSubtitle":
    "مصمّمة لمن يريد التحدث فعلًا، لا مجرد جمع الشارات.",
  "home.benefit1Title": "ادفع بالدقيقة، لا بالشهر",
  "home.benefit1Body":
    "الرصيد يُستهلك فقط على الوقت المباشر. بدون اشتراكات وبدون التزام.",
  "home.benefit2Title": "أساتذة حقيقيون موثّقون",
  "home.benefit2Body": "كل أستاذ موثّق ومراجَع قبل استقبال المكالمات.",
  "home.benefit3Title": "بودكاست ومفردات",
  "home.benefit3Body":
    "بودكاست قصير مع قوائم كلمات يساعدك على بناء مفرداتك بين الحصص.",
  "home.benefit4Title": "ألعاب في كل حصة",
  "home.benefit4Body":
    "مطابقة الكلمات والاختبارات وتخمين الصور تجعل التدريب أخف.",

  "home.creditsTitle": "كيف يعمل الرصيد",
  "home.creditsSubtitle":
    "الرصيد هو عملة الوقت المباشر. بسيط وشفاف وبدون اشتراكات.",
  "home.creditsHow1Title": "اشترِ رصيدًا مرة واحدة",
  "home.creditsHow1Body": "اشحن دفعة واحدة. بدون تجديد تلقائي أو فاتورة شهرية.",
  "home.creditsHow2Title": "استخدمه على الوقت المباشر",
  "home.creditsHow2Body":
    "كل ثانية في مكالمة مع أستاذ تستهلك رصيدًا، ويُحتسب بالثانية.",
  "home.creditsHow3Title": "بدون اشتراكات",
  "home.creditsHow3Body": "لا التزام. استخدم رصيدك بالوتيرة التي تناسبك.",

  "home.testimonialsTitle": "ماذا يقول الطلاب",
  "home.testimonialsSubtitle": "متعلمون حقيقيون، وتقدّم حقيقي.",

  "home.faqTitle": "الأسئلة الشائعة",
  "home.faqSubtitle": "إجابات قصيرة لأكثر الأسئلة تكرارًا.",
  "home.faqQ1": "هل يجب أن أدفع مقدمًا؟",
  "home.faqA1":
    "لا. تشتري الرصيد فقط عندما تكون مستعدًا لحجز وقت مباشر مع أستاذ.",
  "home.faqQ2": "هل توجد دورات مسجّلة؟",
  "home.faqA2":
    "لا. Mynalingo مباشرة 100%. تتعلم مع أساتذة حقيقيين، بالإضافة إلى بودكاست وألعاب.",
  "home.faqQ3": "أي لغات يمكنني تعلمها؟",
  "home.faqA3":
    "العربية، الإنجليزية، الفرنسية، الألمانية، الإسبانية، الصينية، الكورية، اليابانية، الروسية، الإيطالية، التركية، الهندية، الأردية، الفيتنامية، والفلبينية.",

  "home.teachEyebrow": "للأساتذة",
  "home.teachTitle": "درّس لغتك على Mynalingo",
  "home.teachSubtitle":
    "قدّم طلبك للانضمام إلى أساتذتنا وقدّم حصصًا مباشرة فردية لطلاب يريدون التحدث بلغتك.",
  "home.teachApply": "قدّم طلب التدريس",
  "home.teachContinue": "بدأت طلبك من قبل؟ سجّل الدخول لمتابعته.",
  "home.teachStepsTitle": "كيف تقدّم طلبك",
  "home.teachStep1Title": "أنشئ حسابًا",
  "home.teachStep1Body": "سجّل أو ادخل إلى حسابك، ثم اختر «كن أستاذًا».",
  "home.teachStep2Title": "املأ طلبك",
  "home.teachStep2Body":
    "أضف ملفك الشخصي وتعليمك وأوقات توفرك والأجر بالساعة الذي تريده.",
  "home.teachStep3Title": "ارفع وثائقك",
  "home.teachStep3Body": "أضف صورة هوية وشهادة لكل لغة تريد تدريسها.",
  "home.teachStep4Title": "انتظر الموافقة",
  "home.teachStep4Body":
    "يراجع فريقنا طلبك. بعد الموافقة يمكنك بدء التدريس.",
  "home.teachBenefit1Title": "حصص مباشرة فردية",
  "home.teachBenefit1Body":
    "درّس الطلاب عبر مكالمة فيديو أو صوت أو دردشة، واتصل بالإنترنت عندما تكون متاحًا.",
  "home.teachBenefit2Title": "أنت تحدّد الأجر المطلوب",
  "home.teachBenefit2Body":
    "اذكر الأجر بالساعة الذي تريده. يراجعه فريقنا ويحدّد السعر النهائي.",
  "home.teachBenefit3Title": "متابعة واضحة",
  "home.teachBenefit3Body": "تابع وقت التدريس والمدفوعات من لوحة الأستاذ.",

  "home.finalTitle": "جاهز لتبدأ التحدث؟",
  "home.finalSubtitle": "أنشئ حسابك واحجز أول حصة مباشرة لك.",

  "home.footerTagline": "حصص لغات مباشرة مع أساتذة حقيقيين.",
  "home.footerExplore": "استكشف",
  "home.footerContact": "اتصل بنا",
  "home.footerLegal": "قانوني",
  "home.terms": "الشروط والأحكام",
  "home.privacy": "سياسة الخصوصية",
  "home.footerRights": "© {year} Mynalingo. جميع الحقوق محفوظة.",

  // --- Figma redesign ---
  "home.heroEyebrow": "تعلّم لغة. وافتح عالمك.",
  "home.trust1": "15 لغة",
  "home.trust2": "أساتذة موثّقون",
  "home.trust3": "بدون اشتراكات",
  "home.modesEyebrow": "مباشر ومستقل",
  "home.modesTitle": "تدرّب مباشرة، ثم واصل التعلم بمفردك.",
  "home.modesCopy":
    "اجمع بين محادثات حقيقية مع أستاذ ودراسة مستقلة عبر البودكاست والمفردات.",
  "home.modeLiveTitle": "دعم شخصي من أستاذ حقيقي.",
  "home.modeLiveBody":
    "احجز حصصًا مباشرة تناسب مستواك وأسئلتك وأهدافك، وتدرّب بالألعاب أثناء المكالمة.",
  "home.meetTeachers": "تعرّف على الأساتذة",
  "home.modePodEyebrow": "بودكاست ومفردات",
  "home.modePodTitle": "تعلّم باستقلالية، متى كنت مستعدًا.",
  "home.modePodBody":
    "استمع إلى بودكاست قصير وراجع قوائم مفرداته بوتيرتك الخاصة بين الحصص.",
  "home.sessionsEyebrow": "أساتذة متصلون وحصص مباشرة",
  "home.sessionsTitle": "تعلّم عندما تكون مستعدًا.",
  "home.sessionsBody":
    "اعثر على أساتذة متاحين الآن وتواصل معهم عبر الدردشة أو المكالمة المباشرة. تدرّب واطرح أسئلتك وتعلّم من خلال محادثات حقيقية.",
  "home.sessionsCta": "استكشف الأساتذة المتاحين",
  "home.chatLabel": "حصص دردشة مباشرة",
  "home.chatTitle": "اسأل وتدرّب وتعلّم عبر محادثة مباشرة.",
  "home.chatBody":
    "تواصل مع الأساتذة المتاحين عبر الدردشة. اطرح أسئلتك وتدرّب على مهاراتك اللغوية واحصل على توجيه فوري.",
  "home.previewChat": "دردشة مباشرة",
  "home.chatMsg1": "لنحلّ سؤالك معًا.",
  "home.chatMsg2": "هل يمكننا التدرّب على هذه العبارة؟",
  "home.callLabel": "حصص مكالمات مباشرة",
  "home.callTitle": "ابنِ ثقتك في التحدث عبر التفاعل المباشر.",
  "home.callBody":
    "انضم إلى مكالمات فيديو أو صوت مع أستاذك لمحادثات حقيقية، والعب ألعاب المفردات أثناء الحصة.",
  "home.previewCall": "مكالمة مباشرة",
  "home.callProgress": "المحادثة جارية",
  "home.availNote": "تظهر أوقات توفر الأساتذة عند تصفحهم.",
  "home.viewTeachers": "عرض الأساتذة",
  "home.langEyebrow": "لغات مميّزة",
  "home.langHeadline": "ابدأ باللغة التي تناديك.",
  "home.benefitsHeadline": "تعلّم واضح وشخصي وممكن.",
  "home.creditsEyebrow": "رصيد بسيط",
  "home.creditsLink": "اقرأ المزيد في الأسئلة الشائعة",
  "home.creditBalance": "رصيدك",
  "home.creditLive": "حصة مباشرة",
  "home.creditSpent": "− 20 رصيدًا",
  "home.creditExample": "مثال فقط",
  "home.storiesEyebrow": "قصص المتعلمين",
  "home.storiesTitle": "للتقدّم طعم مختلف حين يكون شخصيًا.",
  // مؤقت: استبدلها بشهادات حقيقية قبل الإطلاق
  "home.story1Quote":
    "«توقفت أخيرًا عن الإفراط في التفكير في كل جملة. منحتني حصصي مكانًا آمنًا للتحدث والتحسن.»",
  "home.story1Person": "نادية · متعلمة الإنجليزية",
  "home.story2Quote":
    "«البودكاست القصير يبقيني متقدمًا في الأسابيع المزدحمة، والحصص المباشرة تساعدني حين أتعثر.»",
  "home.story2Person": "يوناس · متعلم الإسبانية",
  "home.story3Quote":
    "«كل شيء واضح، من اختيار الأستاذ إلى معرفة ما أتدرّب عليه بعد ذلك.»",
  "home.story3Person": "إيلينا · متعلمة الفرنسية",
  "home.faqEyebrow": "أسئلة وأجوبة",
  "home.faqHeadline": "ابدأ بوضوح.",
  "home.finalEyebrow": "ابدأ اليوم",
  "home.footerSlogan": "تعلّم بثقة. علّم بهدف.",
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