// ═══════════════════════════════════════════════════════════════
// Instagram → site: every Reel / Carousel published on @gs.leslumiers
// becomes an article page at /actualites/<slug>/ (FR), /ar/…, /en/….
// How to add a post: docs/INSTAGRAM-TO-SITE.md
// ═══════════════════════════════════════════════════════════════

export type Lang = 'fr' | 'ar' | 'en';
export type L10n<T = string> = Record<Lang, T>;

export interface PostImage {
  src: string; // 1080w WebP
  src640?: string; // 640w WebP for srcset
  width: number;
  height: number;
  alt: L10n;
}

export interface PostVideo {
  src: string; // H.264 MP4, faststart
  poster: string; // WebP
  width: number;
  height: number;
  durationSec: number;
}

export interface PostText {
  title: string; // <title>, ≤ 60 characters
  description: string; // meta description, ≤ 160 characters
  h1: string;
  intro: string;
  sections: { h2: string; body: string[] }[];
  faq?: { question: string; answer: string }[];
}

export interface InstagramPost {
  slug: string; // French, lowercase, hyphens, no accents
  date: string; // YYYY-MM-DD (Instagram publish date)
  type: 'reel' | 'carousel';
  instagramUrl?: string;
  /** Drafts appear on previews only; production renders them noindex and unlisted. */
  draft?: boolean;
  cover: PostImage;
  video?: PostVideo;
  images?: PostImage[];
  related: { path: string; label: L10n }[];
  keywords?: string[];
  /** Instagram engagement when the post was last read (Apify). Drives the "Activités à la une" ranking. */
  engagement?: { likes: number; comments: number; views?: number; checkedAt: string };
  text: L10n<PostText>;
}

export const INSTAGRAM_POSTS: InstagramPost[] = [
  // ── Carousel DhI1SDPAFFW (2026-12-19), 10 slides — Cambridge parents meeting.
  {
    slug: 'cambridge-young-learners-ecole-les-lumieres-tanger',
    date: '2026-12-19',
    type: 'carousel',
    instagramUrl: 'https://www.instagram.com/p/DhI1SDPAFFW/',
    cover: { src: '/images/posts/cambridge-young-learners-ecole-les-lumieres-tanger/01.webp', src640: '/images/posts/cambridge-young-learners-ecole-les-lumieres-tanger/01-640.webp', width: 1080, height: 1350, alt: {"fr": "Réunion parents Cambridge English Young Learners à la bibliothèque des Lumières, Tanger", "ar": "لقاء أولياء الأمور حول امتحانات Cambridge Young Learners في مكتبة مدرسة الأنوار بطنجة", "en": "Cambridge English Young Learners parents’ meeting in the Les Lumières library, Tangier"} },
    images: [
      { src: '/images/posts/cambridge-young-learners-ecole-les-lumieres-tanger/01.webp', src640: '/images/posts/cambridge-young-learners-ecole-les-lumieres-tanger/01-640.webp', width: 1080, height: 1350, alt: {"fr": "Réunion parents Cambridge English Young Learners à la bibliothèque des Lumières, Tanger", "ar": "لقاء أولياء الأمور حول امتحانات Cambridge Young Learners في مكتبة مدرسة الأنوار بطنجة", "en": "Cambridge English Young Learners parents’ meeting in the Les Lumières library, Tangier"} },
      { src: '/images/posts/cambridge-young-learners-ecole-les-lumieres-tanger/02.webp', src640: '/images/posts/cambridge-young-learners-ecole-les-lumieres-tanger/02-640.webp', width: 1080, height: 1350, alt: {"fr": "Parents réunis avec le centre CALLIOPE, centre agréé Cambridge English", "ar": "أولياء الأمور مع مركز CALLIOPE المعتمد لدى Cambridge English", "en": "Parents meeting the CALLIOPE centre, a Cambridge English approved centre"} },
      { src: '/images/posts/cambridge-young-learners-ecole-les-lumieres-tanger/03.webp', src640: '/images/posts/cambridge-young-learners-ecole-les-lumieres-tanger/03-640.webp', width: 1080, height: 1350, alt: {"fr": "Les trois niveaux Young Learners : Pre A1 Starters, A1 Movers, A2 Flyers", "ar": "مستويات Young Learners الثلاثة: Pre A1 Starters وA1 Movers وA2 Flyers", "en": "The three Young Learners levels: Pre A1 Starters, A1 Movers, A2 Flyers"} },
      { src: '/images/posts/cambridge-young-learners-ecole-les-lumieres-tanger/04.webp', src640: '/images/posts/cambridge-young-learners-ecole-les-lumieres-tanger/04-640.webp', width: 1080, height: 1350, alt: {"fr": "Échelle des examens Cambridge, de Pre-A1 Starters à C1 Advanced", "ar": "سلّم امتحانات Cambridge من Pre-A1 Starters إلى C1 Advanced", "en": "Cambridge exam ladder from Pre-A1 Starters to C1 Advanced"} },
      { src: '/images/posts/cambridge-young-learners-ecole-les-lumieres-tanger/05.webp', src640: '/images/posts/cambridge-young-learners-ecole-les-lumieres-tanger/05-640.webp', width: 1080, height: 1350, alt: {"fr": "Durée de chaque épreuve Starters, Movers et Flyers en minutes", "ar": "مدة كل جزء من امتحانات Starters وMovers وFlyers بالدقائق", "en": "Length of each Starters, Movers and Flyers paper in minutes"} },
      { src: '/images/posts/cambridge-young-learners-ecole-les-lumieres-tanger/06.webp', src640: '/images/posts/cambridge-young-learners-ecole-les-lumieres-tanger/06-640.webp', width: 1080, height: 1350, alt: {"fr": "Chaque candidat reçoit un certificat de 1 à 5 boucliers", "ar": "كل مترشح يحصل على شهادة من 1 إلى 5 دروع", "en": "Every candidate receives a certificate with 1 to 5 shields"} },
      { src: '/images/posts/cambridge-young-learners-ecole-les-lumieres-tanger/07.webp', src640: '/images/posts/cambridge-young-learners-ecole-les-lumieres-tanger/07-640.webp', width: 1080, height: 1350, alt: {"fr": "Présentation : un examen qui motive sans faire peur", "ar": "عرض: امتحان يحفّز ولا يخيف", "en": "Presentation: an exam that motivates without scaring"} },
      { src: '/images/posts/cambridge-young-learners-ecole-les-lumieres-tanger/08.webp', src640: '/images/posts/cambridge-young-learners-ecole-les-lumieres-tanger/08-640.webp', width: 1080, height: 1350, alt: {"fr": "L’anglais commence en Grande Section, 3 heures par semaine, avec Cambridge Preparation", "ar": "الإنجليزية تبدأ من القسم الكبير، 3 ساعات في الأسبوع، ضمن Cambridge Preparation", "en": "English starts in Grande Section, 3 hours a week, with Cambridge Preparation"} },
      { src: '/images/posts/cambridge-young-learners-ecole-les-lumieres-tanger/09.webp', src640: '/images/posts/cambridge-young-learners-ecole-les-lumieres-tanger/09-640.webp', width: 1080, height: 1350, alt: {"fr": "Quel niveau pour votre enfant : Starters, Movers ou Flyers ?", "ar": "أي مستوى يناسب طفلكم: Starters أو Movers أو Flyers؟", "en": "Which level suits your child: Starters, Movers or Flyers?"} },
      { src: '/images/posts/cambridge-young-learners-ecole-les-lumieres-tanger/10.webp', src640: '/images/posts/cambridge-young-learners-ecole-les-lumieres-tanger/10-640.webp', width: 1080, height: 1350, alt: {"fr": "Contact du Groupe Scolaire Les Lumières pour en savoir plus sur Cambridge", "ar": "معلومات التواصل مع مجموعة مدارس الأنوار لمعرفة المزيد عن Cambridge", "en": "Groupe Scolaire Les Lumières contact details to learn more about Cambridge"} },
    ],
    related: [{ path: '/primaire-prive-tanger', label: { fr: 'Primaire privé à Tanger', ar: 'الابتدائي الخصوصي بطنجة', en: 'Private primary school in Tangier' } }, { path: '/maternelle-tanger', label: { fr: 'Maternelle à Tanger', ar: 'التعليم الأولي بطنجة', en: 'Kindergarten in Tangier' } }, { path: '/inscription-ecole-tanger', label: { fr: 'Inscriptions 2026-2027', ar: 'التسجيل 2026-2027', en: 'Admissions 2026-2027' } }],
    engagement: { likes: 29, comments: 2, checkedAt: '2026-12-22' },
    keywords: ["Cambridge Young Learners Tanger", "école anglais Cambridge Tanger", "امتحانات كامبريدج للأطفال طنجة"],
    text: {"fr": {"title": "Cambridge Young Learners à Tanger : niveaux et durée", "description": "Starters, Movers, Flyers : ce que les parents des Lumières à Tanger ont appris sur les examens Cambridge English Young Learners avec le centre CALLIOPE.", "h1": "Cambridge English Young Learners : ce qu’il faut savoir", "intro": "Le Groupe Scolaire Les Lumières, école privée trilingue à Tanger, a organisé dans sa bibliothèque une rencontre avec les parents et le centre CALLIOPE, agréé par Cambridge English. Au programme : le format des examens Young Learners pour les enfants et leur organisation. Voici l’essentiel, slide par slide.", "sections": [{"h2": "Quels sont les niveaux Cambridge Young Learners ?", "body": ["Il existe trois niveaux pour les enfants : Pre A1 Starters, A1 Movers et A2 Flyers. Ce sont les premières marches de l’échelle Cambridge, qui mène ensuite vers A2 Key, B1 Preliminary, B2 First et C1 Advanced."]}, {"h2": "Combien de temps dure chaque examen ?", "body": ["Selon les chiffres présentés lors de la rencontre, Starters dure 43 à 45 minutes au total (20 min d’écoute, 3 à 5 min d’oral, 20 min de lecture et écriture). Movers dure 60 à 62 minutes (25, 5 à 7 et 30 min). Flyers dure 72 à 74 minutes (25, 7 à 9 et 40 min)."]}, {"h2": "Mon enfant peut-il échouer ?", "body": ["Non : chaque candidat reçoit un certificat, avec 1 à 5 boucliers selon son résultat. Les épreuves sont courtes, dans un cadre rassurant, et offrent une évaluation externe des progrès selon les standards internationaux."]}, {"h2": "À partir de quand l’anglais est-il enseigné aux Lumières ?", "body": ["L’anglais commence dès la Grande Section, à raison de 3 heures par semaine, dans le programme Cambridge Preparation."]}], "faq": [{"question": "Qui organise les examens Young Learners présentés aux parents ?", "answer": "La rencontre a eu lieu avec le centre CALLIOPE, agréé par Cambridge English."}, {"question": "Comment contacter l’école pour en savoir plus ?", "answer": "Par WhatsApp au +212 666 63 69 74 ou au 0539 93 90 95. L’école se trouve Ribh2, Avenue Moulay Rachid, Val Fleuri, à Tanger."}]}, "ar": {"title": "امتحانات Cambridge Young Learners بطنجة: المستويات والمدة", "description": "Starters وMovers وFlyers: ما تعلّمه أولياء أمور مدرسة الأنوار بطنجة عن امتحانات Cambridge English للأطفال مع مركز CALLIOPE.", "h1": "شهادة Cambridge للصغار أيضاً: ما يجب معرفته", "intro": "نظّمت مجموعة مدارس الأنوار، المدرسة الخصوصية الثلاثية اللغة بطنجة، في مكتبة المدرسة لقاءً خاصاً بأولياء الأمور مع مركز CALLIOPE المعتمد لدى Cambridge English. تناول اللقاء صيغة امتحانات Young Learners وطريقة تنظيمها. هذه أهم المعلومات، شريحة بشريحة.", "sections": [{"h2": "ما هي مستويات Cambridge Young Learners؟", "body": ["هناك ثلاثة مستويات للأطفال: Pre A1 Starters وA1 Movers وA2 Flyers. وهي الدرجات الأولى في سلّم Cambridge الذي يتواصل نحو A2 Key وB1 Preliminary وB2 First وC1 Advanced."]}, {"h2": "كم يستغرق كل امتحان؟", "body": ["حسب الأرقام المقدَّمة في اللقاء، يستغرق Starters من 43 إلى 45 دقيقة (20 دقيقة استماع، ومن 3 إلى 5 دقائق تعبير شفهي، و20 دقيقة قراءة وكتابة). ويستغرق Movers من 60 إلى 62 دقيقة (25، ومن 5 إلى 7، و30 دقيقة). ويستغرق Flyers من 72 إلى 74 دقيقة (25، ومن 7 إلى 9، و40 دقيقة)."]}, {"h2": "هل يمكن أن يرسب طفلي؟", "body": ["لا: يحصل كل مترشح على شهادة، من 1 إلى 5 دروع حسب النتيجة. الامتحانات قصيرة في أجواء من التحفيز والرعاية، وتقدّم تقييماً خارجياً للتقدّم وفق المعايير الدولية."]}, {"h2": "متى يبدأ تعلّم الإنجليزية في مدرسة الأنوار؟", "body": ["يبدأ تعلّم الإنجليزية من القسم الكبير (Grande Section)، بمعدل 3 ساعات في الأسبوع، ضمن برنامج Cambridge Preparation."]}], "faq": [{"question": "من نظّم اللقاء حول امتحانات Young Learners؟", "answer": "جرى اللقاء مع مركز CALLIOPE المعتمد لدى Cambridge English."}, {"question": "كيف أتواصل مع المدرسة لمعرفة المزيد؟", "answer": "عبر واتساب على +212 666 63 69 74 أو الهاتف 0539 93 90 95. العنوان: Ribh2, Avenue Moulay Rachid, Val Fleuri – طنجة."}]}, "en": {"title": "Cambridge Young Learners in Tangier: levels and length", "description": "Starters, Movers, Flyers: what Les Lumières parents in Tangier learned about Cambridge English Young Learners exams with the CALLIOPE centre.", "h1": "Cambridge English Young Learners: what parents need to know", "intro": "Groupe Scolaire Les Lumières, a trilingual private school in Tangier, held a parents’ meeting in its library with the CALLIOPE centre, a Cambridge English approved centre. The topic: the format of the Young Learners exams for children and how they are organised. Here are the key points, slide by slide.", "sections": [{"h2": "What are the Cambridge Young Learners levels?", "body": ["There are three levels for children: Pre A1 Starters, A1 Movers and A2 Flyers. They are the first steps of the Cambridge ladder, which continues to A2 Key, B1 Preliminary, B2 First and C1 Advanced."]}, {"h2": "How long does each exam take?", "body": ["According to the figures presented at the meeting, Starters takes 43 to 45 minutes in total (20 min listening, 3 to 5 min speaking, 20 min reading and writing). Movers takes 60 to 62 minutes (25, 5 to 7 and 30 min). Flyers takes 72 to 74 minutes (25, 7 to 9 and 40 min)."]}, {"h2": "Can my child fail?", "body": ["No: every candidate receives a certificate, with 1 to 5 shields depending on the result. The papers are short, in a reassuring setting, and give an external assessment of progress against international standards."]}, {"h2": "When does English start at Les Lumières?", "body": ["English starts in Grande Section, 3 hours a week, as part of the Cambridge Preparation programme."]}], "faq": [{"question": "Who presented the Young Learners exams to parents?", "answer": "The meeting was held with the CALLIOPE centre, a Cambridge English approved centre."}, {"question": "How can I contact the school to find out more?", "answer": "By WhatsApp on +212 666 63 69 74 or by phone on 0539 93 90 95. The school is at Ribh2, Avenue Moulay Rachid, Val Fleuri, Tangier."}]}},
  },
  // ── Carousel Dfc3ojYjZMZ (2026-11-07), 11 slides — most-engaging post.
  {
    slug: 'marche-verte-ecole-les-lumieres-tanger',
    date: '2026-11-07',
    type: 'carousel',
    instagramUrl: 'https://www.instagram.com/p/Dfc3ojYjZMZ/',
    cover: { src: '/images/posts/marche-verte-ecole-les-lumieres-tanger/02.webp', src640: '/images/posts/marche-verte-ecole-les-lumieres-tanger/02-640.webp', width: 1080, height: 1080, alt: {"fr": "Élèves des Lumières aux couleurs du Maroc pour l’anniversaire de la Marche Verte (2/11)", "ar": "تلاميذ مدرسة الأنوار بألوان المغرب في ذكرى المسيرة الخضراء (2/11)", "en": "Les Lumières pupils in Morocco’s colours for the Green March anniversary (2/11)"} },
    images: [
      { src: '/images/posts/marche-verte-ecole-les-lumieres-tanger/01.webp', src640: '/images/posts/marche-verte-ecole-les-lumieres-tanger/01-640.webp', width: 1080, height: 1080, alt: {"fr": "« L’amour de la patrie dans nos cœurs » : élève des Lumières en tenue rouge pour la Marche Verte", "ar": "«حب الوطن في قلوبنا دائماً»: تلميذ من مدرسة الأنوار بزيّ أحمر في ذكرى المسيرة الخضراء", "en": "“Love of the homeland in our hearts”: a Les Lumières pupil in red for the Green March"} },
      { src: '/images/posts/marche-verte-ecole-les-lumieres-tanger/02.webp', src640: '/images/posts/marche-verte-ecole-les-lumieres-tanger/02-640.webp', width: 1080, height: 1080, alt: {"fr": "Élèves des Lumières aux couleurs du Maroc pour l’anniversaire de la Marche Verte (2/11)", "ar": "تلاميذ مدرسة الأنوار بألوان المغرب في ذكرى المسيرة الخضراء (2/11)", "en": "Les Lumières pupils in Morocco’s colours for the Green March anniversary (2/11)"} },
      { src: '/images/posts/marche-verte-ecole-les-lumieres-tanger/03.webp', src640: '/images/posts/marche-verte-ecole-les-lumieres-tanger/03-640.webp', width: 1080, height: 1080, alt: {"fr": "Élèves des Lumières aux couleurs du Maroc pour l’anniversaire de la Marche Verte (3/11)", "ar": "تلاميذ مدرسة الأنوار بألوان المغرب في ذكرى المسيرة الخضراء (3/11)", "en": "Les Lumières pupils in Morocco’s colours for the Green March anniversary (3/11)"} },
      { src: '/images/posts/marche-verte-ecole-les-lumieres-tanger/04.webp', src640: '/images/posts/marche-verte-ecole-les-lumieres-tanger/04-640.webp', width: 1025, height: 1025, alt: {"fr": "Élèves des Lumières aux couleurs du Maroc pour l’anniversaire de la Marche Verte (4/11)", "ar": "تلاميذ مدرسة الأنوار بألوان المغرب في ذكرى المسيرة الخضراء (4/11)", "en": "Les Lumières pupils in Morocco’s colours for the Green March anniversary (4/11)"} },
      { src: '/images/posts/marche-verte-ecole-les-lumieres-tanger/05.webp', src640: '/images/posts/marche-verte-ecole-les-lumieres-tanger/05-640.webp', width: 1080, height: 1080, alt: {"fr": "Élèves des Lumières aux couleurs du Maroc pour l’anniversaire de la Marche Verte (5/11)", "ar": "تلاميذ مدرسة الأنوار بألوان المغرب في ذكرى المسيرة الخضراء (5/11)", "en": "Les Lumières pupils in Morocco’s colours for the Green March anniversary (5/11)"} },
      { src: '/images/posts/marche-verte-ecole-les-lumieres-tanger/06.webp', src640: '/images/posts/marche-verte-ecole-les-lumieres-tanger/06-640.webp', width: 1080, height: 1080, alt: {"fr": "Élèves des Lumières aux couleurs du Maroc pour l’anniversaire de la Marche Verte (6/11)", "ar": "تلاميذ مدرسة الأنوار بألوان المغرب في ذكرى المسيرة الخضراء (6/11)", "en": "Les Lumières pupils in Morocco’s colours for the Green March anniversary (6/11)"} },
      { src: '/images/posts/marche-verte-ecole-les-lumieres-tanger/07.webp', src640: '/images/posts/marche-verte-ecole-les-lumieres-tanger/07-640.webp', width: 1080, height: 1080, alt: {"fr": "Élèves des Lumières aux couleurs du Maroc pour l’anniversaire de la Marche Verte (7/11)", "ar": "تلاميذ مدرسة الأنوار بألوان المغرب في ذكرى المسيرة الخضراء (7/11)", "en": "Les Lumières pupils in Morocco’s colours for the Green March anniversary (7/11)"} },
      { src: '/images/posts/marche-verte-ecole-les-lumieres-tanger/08.webp', src640: '/images/posts/marche-verte-ecole-les-lumieres-tanger/08-640.webp', width: 1080, height: 1080, alt: {"fr": "Élèves des Lumières aux couleurs du Maroc pour l’anniversaire de la Marche Verte (8/11)", "ar": "تلاميذ مدرسة الأنوار بألوان المغرب في ذكرى المسيرة الخضراء (8/11)", "en": "Les Lumières pupils in Morocco’s colours for the Green March anniversary (8/11)"} },
      { src: '/images/posts/marche-verte-ecole-les-lumieres-tanger/09.webp', src640: '/images/posts/marche-verte-ecole-les-lumieres-tanger/09-640.webp', width: 1080, height: 1080, alt: {"fr": "Élèves des Lumières aux couleurs du Maroc pour l’anniversaire de la Marche Verte (9/11)", "ar": "تلاميذ مدرسة الأنوار بألوان المغرب في ذكرى المسيرة الخضراء (9/11)", "en": "Les Lumières pupils in Morocco’s colours for the Green March anniversary (9/11)"} },
      { src: '/images/posts/marche-verte-ecole-les-lumieres-tanger/10.webp', src640: '/images/posts/marche-verte-ecole-les-lumieres-tanger/10-640.webp', width: 1080, height: 1080, alt: {"fr": "Élèves des Lumières aux couleurs du Maroc pour l’anniversaire de la Marche Verte (10/11)", "ar": "تلاميذ مدرسة الأنوار بألوان المغرب في ذكرى المسيرة الخضراء (10/11)", "en": "Les Lumières pupils in Morocco’s colours for the Green March anniversary (10/11)"} },
      { src: '/images/posts/marche-verte-ecole-les-lumieres-tanger/11.webp', src640: '/images/posts/marche-verte-ecole-les-lumieres-tanger/11-640.webp', width: 1080, height: 1080, alt: {"fr": "Élèves des Lumières aux couleurs du Maroc pour l’anniversaire de la Marche Verte (11/11)", "ar": "تلاميذ مدرسة الأنوار بألوان المغرب في ذكرى المسيرة الخضراء (11/11)", "en": "Les Lumières pupils in Morocco’s colours for the Green March anniversary (11/11)"} },
    ],
    related: [{ path: '/activites-parascolaires', label: { fr: 'Activités parascolaires', ar: 'الأنشطة الموازية', en: 'Extracurricular activities' } }, { path: '/maternelle-tanger', label: { fr: 'Maternelle à Tanger', ar: 'التعليم الأولي بطنجة', en: 'Kindergarten in Tangier' } }, { path: '/inscription-ecole-tanger', label: { fr: 'Inscriptions 2026-2027', ar: 'التسجيل 2026-2027', en: 'Admissions 2026-2027' } }],
    engagement: { likes: 65, comments: 5, checkedAt: '2026-12-22' },
    keywords: ["Marche Verte école Tanger", "fête nationale école privée Tanger", "المسيرة الخضراء مدرسة طنجة"],
    text: {"fr": {"title": "La Marche Verte fêtée à l’école Les Lumières, Tanger", "description": "En images : drapeaux, couronnes et maillots du Maroc, les élèves des Lumières à Tanger célèbrent le 51e anniversaire de la Marche Verte.", "h1": "Sur les pas de la Marche Verte : les élèves des Lumières en rouge et vert", "intro": "Le 6 novembre 2026, le Maroc a commémoré le 51e anniversaire de la Marche Verte. Au Groupe Scolaire Les Lumières, école privée trilingue à Tanger, les élèves ont célébré ce moment en rouge et vert : drapeaux, couronnes, masques et maillots du Maroc. Ce carrousel est la publication de l’école qui a reçu le plus d’interactions cet automne.", "sections": [{"h2": "Comment les élèves ont-ils célébré la Marche Verte ?", "body": ["Les élèves sont venus habillés aux couleurs du pays, drapeau à la main. Les plus jeunes portaient des couronnes et des masques étoilés fabriqués à l’école, les plus grands des maillots « Morocco ». Ensemble, ils ont défilé et posé dans la cour pour des photos souvenirs."]}, {"h2": "Pourquoi commémorer la Marche Verte à l’école ?", "body": ["Pour l’école, c’est l’occasion de relier l’histoire du pays à sa mission quotidienne : que les enfants connaissent leur histoire et construisent leur avenir par le savoir et le travail. Ces moments renforcent les valeurs d’unité, de citoyenneté et d’appartenance."]}, {"h2": "Quelles autres fêtes nationales l’école célèbre-t-elle ?", "body": ["Après la Marche Verte, les élèves ont aussi fêté la fête de l’Indépendance, le 18 novembre, avec une grande couronne réalisée en classe."]}], "faq": [{"question": "Quand la Marche Verte est-elle commémorée ?", "answer": "Chaque 6 novembre. En 2026, le Maroc a célébré son 51e anniversaire."}, {"question": "Où se trouve le Groupe Scolaire Les Lumières ?", "answer": "À Tanger, au quartier Val Fleuri. Les inscriptions 2026-2027 sont ouvertes."}]}, "ar": {"title": "ذكرى المسيرة الخضراء في مدرسة الأنوار بطنجة", "description": "بالصور: أعلام وتيجان وأقمصة المغرب، تلاميذ مدرسة الأنوار بطنجة يحتفلون بالذكرى الحادية والخمسين للمسيرة الخضراء.", "h1": "على خطى المسيرة الخضراء: تلاميذ الأنوار بالأحمر والأخضر", "intro": "يوم 6 نونبر 2026، خلّد المغرب الذكرى الحادية والخمسين للمسيرة الخضراء. وفي مجموعة مدارس الأنوار، المدرسة الخصوصية الثلاثية اللغة بطنجة، احتفل التلاميذ بالأحمر والأخضر: أعلام وتيجان وأقنعة وأقمصة المغرب. وهذا الكاروسيل هو منشور المدرسة الذي نال أكبر تفاعل هذا الخريف.", "sections": [{"h2": "كيف احتفل التلاميذ بذكرى المسيرة الخضراء؟", "body": ["جاء التلاميذ بألوان الوطن والأعلام في أيديهم. ارتدى الصغار تيجاناً وأقنعة مزيّنة بالنجمة صنعوها في المدرسة، وارتدى الكبار أقمصة «Morocco». ثم ساروا معاً والتقطوا صوراً تذكارية في ساحة المدرسة."]}, {"h2": "لماذا نخلّد ذكرى المسيرة الخضراء في المدرسة؟", "body": ["تراها المدرسة فرصة لوصل تاريخ الوطن برسالتها اليومية: أن يعرف أبناؤنا تاريخهم، وأن يكتبوا بالعلم والعمل صفحات مستقبلهم. وتقوّي هذه اللحظات قيم الوحدة والمواطنة والانتماء."]}, {"h2": "ما الأعياد الوطنية الأخرى التي تحتفل بها المدرسة؟", "body": ["بعد المسيرة الخضراء احتفل التلاميذ أيضاً بعيد الاستقلال يوم 18 نونبر، بإكليل كبير أنجزوه في القسم."]}], "faq": [{"question": "متى تُخلَّد ذكرى المسيرة الخضراء؟", "answer": "كل 6 نونبر. وفي 2026 احتفل المغرب بذكراها الحادية والخمسين."}, {"question": "أين توجد مجموعة مدارس الأنوار؟", "answer": "في طنجة، بحي فال فلوري. التسجيل للموسم 2026-2027 مفتوح."}]}, "en": {"title": "Green March celebrated at Les Lumières school, Tangier", "description": "In pictures: flags, crowns and Morocco shirts as Les Lumières pupils in Tangier celebrate the 51st anniversary of the Green March.", "h1": "In the footsteps of the Green March: Les Lumières pupils in red and green", "intro": "On 6 November 2026, Morocco marked the 51st anniversary of the Green March. At Groupe Scolaire Les Lumières, a trilingual private school in Tangier, pupils celebrated in red and green: flags, crowns, masks and Morocco shirts. This carousel is the school’s most engaging post this autumn.", "sections": [{"h2": "How did pupils celebrate the Green March?", "body": ["Pupils came dressed in the country’s colours, flags in hand. The youngest wore star-decorated crowns and masks made at school, the older ones “Morocco” shirts. Together they paraded and posed in the courtyard for souvenir photos."]}, {"h2": "Why commemorate the Green March at school?", "body": ["For the school, it links the country’s history to its daily mission: that children know their history and build their future through learning and work. These moments strengthen values of unity, citizenship and belonging."]}, {"h2": "What other national holidays does the school celebrate?", "body": ["After the Green March, pupils also celebrated Independence Day on 18 November, with a large wreath made in class."]}], "faq": [{"question": "When is the Green March commemorated?", "answer": "Every 6 November. In 2026, Morocco celebrated its 51st anniversary."}, {"question": "Where is Groupe Scolaire Les Lumières?", "answer": "In Tangier, in the Val Fleuri district. Admissions for 2026-2027 are open."}]}},
  },
  // ── Reel Df2TsjLtZTi (2026-11-17), original audio — most-engaging post when read (68 likes, 3,399 plays).
  {
    slug: 'une-journee-a-l-ecole-les-lumieres-tanger',
    date: '2026-11-17',
    type: 'reel',
    instagramUrl: 'https://www.instagram.com/p/Df2TsjLtZTi/',
    cover: { src: '/images/posts/une-journee-a-l-ecole-les-lumieres-tanger/poster.webp', src640: '/images/posts/une-journee-a-l-ecole-les-lumieres-tanger/poster-640.webp', width: 640, height: 1136, alt: {"fr": "Un élève des Lumières devant l'école à Tanger, au début de sa journée", "ar": "تلميذ من مدرسة الأنوار أمام المدرسة بطنجة في بداية يومه", "en": "A Les Lumières pupil outside the school in Tangier at the start of his day"} },
    video: { src: '/video/optimized/post-une-journee-a-l-ecole-les-lumieres-tanger.mp4', poster: '/images/posts/une-journee-a-l-ecole-les-lumieres-tanger/poster.webp', width: 720, height: 1280, durationSec: 42 },
    related: [{ path: '/primaire-prive-tanger', label: { fr: 'Primaire privé à Tanger', ar: 'الابتدائي الخصوصي بطنجة', en: 'Private primary school in Tangier' } }, { path: '/transport-scolaire', label: { fr: 'Transport scolaire', ar: 'النقل المدرسي', en: 'School transport' } }, { path: '/inscription-ecole-tanger', label: { fr: 'Inscriptions 2026-2027', ar: 'التسجيل 2026-2027', en: 'Admissions 2026-2027' } }],
    engagement: { likes: 70, comments: 1, views: 3433, checkedAt: '2026-12-22' },
    keywords: ['journée type école privée Tanger', 'vie scolaire Tanger', 'يوم في المدرسة طنجة'],
    text: {"fr": {"title": "Une journée à l’école Les Lumières, Tanger (vidéo)", "description": "En vidéo : la journée d’un élève au Groupe Scolaire Les Lumières à Tanger, de l’arrivée en bus au travail en classe et aux jeux avec ses camarades.", "h1": "Une journée aux Lumières : apprendre, jouer, découvrir", "intro": "À quoi ressemble une journée au Groupe Scolaire Les Lumières, école privée trilingue à Tanger ? Cette vidéo publiée sur Instagram suit un élève du matin jusqu’aux jeux avec ses camarades : l’arrivée à l’école, le travail en classe et les moments partagés entre amis. C’est la publication qui a le plus touché nos familles cet automne.", "sections": [{"h2": "Comment se déroule une journée aux Lumières ?", "body": ["La journée commence à l’entrée de l’école, où arrivent aussi les bus scolaires. En classe, les élèves travaillent sur leurs fiches, crayon en main, avec l’aide de leur enseignant. Entre deux temps d’apprentissage, ils se retrouvent dans les espaces communs pour bouger, rire et jouer ensemble."]}, {"h2": "Quelle place pour le jeu dans la journée ?", "body": ["Le jeu fait partie de l’apprentissage. Dans la vidéo, les élèves enchaînent des jeux d’adresse autour de plots : sauter, viser, attendre son tour et encourager les autres. Ces moments aident les enfants à se dépenser, à se concentrer ensuite en classe et à créer des liens solides."]}, {"h2": "Les élèves peuvent-ils venir en bus ?", "body": ["Oui. L’école propose un service de transport scolaire, visible dans la vidéo devant l’établissement. Les familles peuvent consulter les détails sur la page Transport scolaire du site."]}, {"h2": "Pour quels niveaux l’école accueille-t-elle les élèves ?", "body": ["Le Groupe Scolaire Les Lumières accueille les enfants de la maternelle au lycée, avec un enseignement trilingue : français, arabe et anglais."]}], "faq": [{"question": "Où se trouve l’école Les Lumières ?", "answer": "À Tanger, au quartier Val Fleuri. Les inscriptions 2026-2027 sont ouvertes."}, {"question": "L’école propose-t-elle un transport scolaire ?", "answer": "Oui, un service de transport scolaire est proposé. Les détails sont sur la page Transport scolaire."}]}, "ar": {"title": "يوم في مدرسة الأنوار بطنجة (فيديو)", "description": "بالفيديو: يوم تلميذ في مجموعة مدارس الأنوار بطنجة، من الوصول بالحافلة إلى العمل في القسم واللعب مع الزملاء.", "h1": "يوم في مدرسة الأنوار: تعلّم ولعب واكتشاف", "intro": "كيف يبدو يوم في مجموعة مدارس الأنوار، المدرسة الخصوصية الثلاثية اللغة بطنجة؟ يرافق هذا الفيديو المنشور على إنستغرام تلميذاً من الصباح إلى اللعب مع زملائه: الوصول إلى المدرسة، والعمل في القسم، واللحظات المشتركة مع الأصدقاء. وهو المنشور الذي تفاعلت معه عائلاتنا أكثر هذا الخريف.", "sections": [{"h2": "كيف يمرّ يوم التلميذ في مدرسة الأنوار؟", "body": ["يبدأ اليوم عند مدخل المدرسة حيث تصل الحافلات المدرسية أيضاً. وفي القسم يشتغل التلاميذ على أوراقهم بالقلم وبمساعدة أستاذهم. وبين فترات التعلّم يلتقون في الفضاءات المشتركة للحركة والضحك واللعب معاً."]}, {"h2": "ما مكانة اللعب في يوم التلميذ؟", "body": ["اللعب جزء من التعلّم. في الفيديو يتنقّل التلاميذ بين ألعاب مهارة حول الأقماع: القفز والتصويب وانتظار الدور وتشجيع الآخرين. تساعد هذه اللحظات الأطفال على تفريغ طاقتهم ثم التركيز في القسم، وعلى بناء صداقات متينة."]}, {"h2": "هل يمكن للتلاميذ القدوم بالحافلة؟", "body": ["نعم. توفّر المدرسة خدمة النقل المدرسي، وتظهر الحافلة في الفيديو أمام المؤسسة. ويمكن للعائلات الاطلاع على التفاصيل في صفحة النقل المدرسي."]}, {"h2": "ما المستويات التي تستقبلها المدرسة؟", "body": ["تستقبل مجموعة مدارس الأنوار الأطفال من التعليم الأولي إلى الثانوي، بتعليم ثلاثي اللغة: الفرنسية والعربية والإنجليزية."]}], "faq": [{"question": "أين توجد مدرسة الأنوار؟", "answer": "في طنجة، بحي فال فلوري. التسجيل للموسم 2026-2027 مفتوح."}, {"question": "هل توفّر المدرسة النقل المدرسي؟", "answer": "نعم، تتوفّر خدمة النقل المدرسي، والتفاصيل في صفحة النقل المدرسي."}]}, "en": {"title": "A day at Les Lumières school, Tangier (video)", "description": "Video: a pupil’s day at Groupe Scolaire Les Lumières in Tangier, from arriving by bus to classwork and games with classmates.", "h1": "A day at Les Lumières: learning, playing, discovering", "intro": "What does a day at Groupe Scolaire Les Lumières, a trilingual private school in Tangier, look like? This video posted on Instagram follows a pupil from the morning to playtime with classmates: arriving at school, working in class and sharing moments with friends. It is the post our families engaged with most this autumn.", "sections": [{"h2": "How does a day at Les Lumières go?", "body": ["The day starts at the school entrance, where the school buses also arrive. In class, pupils work on their worksheets, pencil in hand, with their teacher’s help. Between learning times, they meet in the shared spaces to move, laugh and play together."]}, {"h2": "What place does play have in the day?", "body": ["Play is part of learning. In the video, pupils move through skill games around cones: jumping, aiming, waiting their turn and cheering others on. These moments help children burn off energy, focus better in class afterwards and build strong friendships."]}, {"h2": "Can pupils come by bus?", "body": ["Yes. The school offers a school transport service, and the bus can be seen in the video outside the school. Families can find the details on the School transport page."]}, {"h2": "Which levels does the school welcome?", "body": ["Groupe Scolaire Les Lumières welcomes children from kindergarten to high school, with trilingual teaching in French, Arabic and English."]}], "faq": [{"question": "Where is Les Lumières school?", "answer": "In Tangier, in the Val Fleuri district. Admissions for 2026-2027 are open."}, {"question": "Does the school offer school transport?", "answer": "Yes, a school transport service is available. Details are on the School transport page."}]}},
  },
  // ── Reel Df22aOlNc_A (2026-11-17), original audio (38 likes, 6 comments, 3,366 plays).
  {
    slug: 'petits-reves-grands-metiers-ecole-les-lumieres-tanger',
    date: '2026-11-17',
    type: 'reel',
    instagramUrl: 'https://www.instagram.com/p/Df22aOlNc_A/',
    cover: { src: '/images/posts/petits-reves-grands-metiers-ecole-les-lumieres-tanger/poster.webp', src640: '/images/posts/petits-reves-grands-metiers-ecole-les-lumieres-tanger/poster-640.webp', width: 720, height: 1280, alt: {"fr": "Élève des Lumières en blouse blanche devant le tableau interactif, qui répond « Que veux-tu devenir ? »", "ar": "تلميذة من مدرسة الأنوار بوزرة بيضاء أمام السبورة التفاعلية تجيب: ماذا تريد أن تصبح؟", "en": "A Les Lumières pupil in a white coat at the interactive board, answering “What do you want to be?”"} },
    video: { src: '/video/optimized/post-petits-reves-grands-metiers-ecole-les-lumieres-tanger.mp4', poster: '/images/posts/petits-reves-grands-metiers-ecole-les-lumieres-tanger/poster.webp', width: 720, height: 1280, durationSec: 24 },
    related: [{ path: '/primaire-prive-tanger', label: { fr: 'Primaire privé à Tanger', ar: 'الابتدائي الخصوصي بطنجة', en: 'Private primary school in Tangier' } }, { path: '/activites-parascolaires', label: { fr: 'Activités parascolaires', ar: 'الأنشطة الموازية', en: 'Extracurricular activities' } }, { path: '/inscription-ecole-tanger', label: { fr: 'Inscriptions 2026-2027', ar: 'التسجيل 2026-2027', en: 'Admissions 2026-2027' } }],
    engagement: { likes: 38, comments: 6, views: 3392, checkedAt: '2026-12-22' },
    keywords: ['activité métiers école Tanger', 'école privée Tanger projet', 'ماذا تريد أن تصبح'],
    text: {"fr": {"title": "« Que veux-tu devenir ? » : les rêves des élèves", "description": "En vidéo : au tableau interactif, les élèves des Lumières à Tanger écrivent le métier de leurs rêves, déguisés en médecin, enseignante ou gardien de but.", "h1": "Petits rêves aujourd’hui, grandes ambitions demain", "intro": "« Que veux-tu devenir quand tu seras grand ? » Au Groupe Scolaire Les Lumières, école privée trilingue à Tanger, les élèves ont répondu à cette question au tableau interactif de leur classe. Chacun est venu écrire son métier rêvé, souvent déguisé pour l’occasion. La vidéo publiée sur Instagram a suscité de nombreux commentaires des familles.", "sections": [{"h2": "Comment s’est déroulée l’activité ?", "body": ["La question était écrite en arabe sur le tableau interactif. Un par un, les élèves sont venus y inscrire leur réponse, puis se présenter devant la classe. Blouse blanche et stéthoscope pour la future médecin, tenue et gants de gardien de but, enseignante en herbe : chaque enfant a montré avec fierté le métier qui le fait rêver."]}, {"h2": "Pourquoi parler des métiers dès l’école primaire ?", "body": ["Imaginer son avenir donne du sens à ce que l’on apprend. Écrire sa réponse, la présenter et écouter celle des autres travaille aussi l’expression écrite et orale, la confiance en soi et le respect des choix de chacun."]}, {"h2": "Quelle est la place des outils numériques en classe ?", "body": ["Les classes utilisent des tableaux interactifs, comme le montre la vidéo. Ils rendent les activités plus vivantes et permettent à chaque élève de participer au tableau."]}], "faq": [{"question": "Dans quelles langues les élèves apprennent-ils aux Lumières ?", "answer": "L’enseignement est trilingue : français, arabe et anglais, de la maternelle au lycée."}, {"question": "Comment inscrire mon enfant ?", "answer": "Les inscriptions 2026-2027 sont ouvertes. Toutes les étapes sont sur la page Inscriptions."}]}, "ar": {"title": "ماذا تريد أن تصبح؟ أحلام تلاميذ مدرسة الأنوار", "description": "بالفيديو: على السبورة التفاعلية، يكتب تلاميذ مدرسة الأنوار بطنجة مهنة أحلامهم، متنكّرين في زيّ طبيبة أو أستاذة أو حارس مرمى.", "h1": "أحلام صغيرة اليوم… وطموحات كبيرة غداً", "intro": "«ماذا تريد أن تصبح عندما تكبر؟» في مجموعة مدارس الأنوار، المدرسة الخصوصية الثلاثية اللغة بطنجة، أجاب التلاميذ عن هذا السؤال على السبورة التفاعلية في قسمهم. جاء كل واحد ليكتب مهنة أحلامه، وكثير منهم بزيّها. وقد تفاعلت العائلات كثيراً مع هذا الفيديو على إنستغرام.", "sections": [{"h2": "كيف جرى النشاط؟", "body": ["كُتب السؤال بالعربية على السبورة التفاعلية، وتقدّم التلاميذ واحداً تلو الآخر ليكتبوا جوابهم ثم يقدّموا أنفسهم أمام القسم. وزرة بيضاء وسمّاعة للطبيبة المستقبلية، وزيّ وقفّازات لحارس المرمى، وأستاذة صغيرة: أظهر كل طفل بفخر المهنة التي يحلم بها."]}, {"h2": "لماذا نتحدّث عن المهن منذ الابتدائي؟", "body": ["تخيّل المستقبل يعطي معنى لما نتعلّمه. وكتابة الجواب وتقديمه والإنصات لأجوبة الآخرين تنمّي أيضاً التعبير الكتابي والشفهي والثقة بالنفس واحترام اختيارات الجميع."]}, {"h2": "ما مكانة الأدوات الرقمية في القسم؟", "body": ["تستعمل الأقسام سبورات تفاعلية كما يظهر في الفيديو، فتصبح الأنشطة أكثر حيوية ويشارك كل تلميذ على السبورة."]}], "faq": [{"question": "بأي لغات يتعلّم التلاميذ في مدرسة الأنوار؟", "answer": "التعليم ثلاثي اللغة: الفرنسية والعربية والإنجليزية، من التعليم الأولي إلى الثانوي."}, {"question": "كيف أسجّل طفلي؟", "answer": "التسجيل للموسم 2026-2027 مفتوح، وكل الخطوات في صفحة التسجيل."}]}, "en": {"title": "“What do you want to be?” Les Lumières pupils’ dreams", "description": "Video: at the interactive board, Les Lumières pupils in Tangier write their dream job, dressed as a doctor, a teacher or a goalkeeper.", "h1": "Small dreams today, big ambitions tomorrow", "intro": "“What do you want to be when you grow up?” At Groupe Scolaire Les Lumières, a trilingual private school in Tangier, pupils answered this question on their classroom’s interactive board. Each came up to write their dream job, many dressed for the part. Families commented widely on the video posted on Instagram.", "sections": [{"h2": "How did the activity go?", "body": ["The question was written in Arabic on the interactive board. One by one, pupils came up to write their answer and present themselves to the class. A white coat and stethoscope for the future doctor, a goalkeeper’s kit and gloves, a budding teacher: each child proudly showed the job they dream of."]}, {"h2": "Why talk about jobs in primary school?", "body": ["Imagining the future gives meaning to what children learn. Writing an answer, presenting it and listening to others also builds written and spoken expression, self-confidence and respect for everyone’s choices."]}, {"h2": "What role do digital tools play in class?", "body": ["Classrooms use interactive boards, as the video shows. They make activities livelier and let every pupil take part at the board."]}], "faq": [{"question": "In which languages do pupils learn at Les Lumières?", "answer": "Teaching is trilingual: French, Arabic and English, from kindergarten to high school."}, {"question": "How do I enrol my child?", "answer": "Admissions for 2026-2027 are open. Every step is on the Admissions page."}]}},
  },
  // ── Carousel Df4yhpSjZWr (2026-11-18), 11 slides (26 likes, 4 comments).
  {
    slug: 'fete-de-l-independance-ecole-les-lumieres-tanger',
    date: '2026-11-18',
    type: 'carousel',
    instagramUrl: 'https://www.instagram.com/p/Df4yhpSjZWr/',
    cover: { src: '/images/posts/fete-de-l-independance-ecole-les-lumieres-tanger/02.webp', src640: '/images/posts/fete-de-l-independance-ecole-les-lumieres-tanger/02-640.webp', width: 1080, height: 1437, alt: {"fr": "Enfants des Lumières réunis autour de la couronne de la fête de l’Indépendance", "ar": "أطفال الأنوار ملتفّون حول إكليل عيد الاستقلال", "en": "Les Lumières children gathered around the Independence Day wreath"} },
    images: [
      { src: '/images/posts/fete-de-l-independance-ecole-les-lumieres-tanger/01.webp', src640: '/images/posts/fete-de-l-independance-ecole-les-lumieres-tanger/01-640.webp', width: 1080, height: 1437, alt: {"fr": "Visuel « En souvenir de la fête de l’Indépendance » du Groupe Scolaire Les Lumières", "ar": "تصميم «في ذكرى عيد الاستقلال» لمجموعة مدارس الأنوار", "en": "“In memory of Independence Day” visual from Groupe Scolaire Les Lumières"} },
      { src: '/images/posts/fete-de-l-independance-ecole-les-lumieres-tanger/02.webp', src640: '/images/posts/fete-de-l-independance-ecole-les-lumieres-tanger/02-640.webp', width: 1080, height: 1437, alt: {"fr": "Enfants des Lumières réunis autour de la couronne de la fête de l’Indépendance", "ar": "أطفال الأنوار ملتفّون حول إكليل عيد الاستقلال", "en": "Les Lumières children gathered around the Independence Day wreath"} },
      { src: '/images/posts/fete-de-l-independance-ecole-les-lumieres-tanger/03.webp', src640: '/images/posts/fete-de-l-independance-ecole-les-lumieres-tanger/03-640.webp', width: 1080, height: 1437, alt: {"fr": "Élève de maternelle des Lumières posant dans la couronne verte de la fête de l’Indépendance (3/11)", "ar": "طفل من التعليم الأولي بمدرسة الأنوار داخل إكليل عيد الاستقلال الأخضر (3/11)", "en": "Les Lumières kindergarten pupil posing in the green Independence Day wreath (3/11)"} },
      { src: '/images/posts/fete-de-l-independance-ecole-les-lumieres-tanger/04.webp', src640: '/images/posts/fete-de-l-independance-ecole-les-lumieres-tanger/04-640.webp', width: 1080, height: 1437, alt: {"fr": "Élève de maternelle des Lumières posant dans la couronne verte de la fête de l’Indépendance (4/11)", "ar": "طفل من التعليم الأولي بمدرسة الأنوار داخل إكليل عيد الاستقلال الأخضر (4/11)", "en": "Les Lumières kindergarten pupil posing in the green Independence Day wreath (4/11)"} },
      { src: '/images/posts/fete-de-l-independance-ecole-les-lumieres-tanger/05.webp', src640: '/images/posts/fete-de-l-independance-ecole-les-lumieres-tanger/05-640.webp', width: 1080, height: 1437, alt: {"fr": "Élève de maternelle des Lumières posant dans la couronne verte de la fête de l’Indépendance (5/11)", "ar": "طفل من التعليم الأولي بمدرسة الأنوار داخل إكليل عيد الاستقلال الأخضر (5/11)", "en": "Les Lumières kindergarten pupil posing in the green Independence Day wreath (5/11)"} },
      { src: '/images/posts/fete-de-l-independance-ecole-les-lumieres-tanger/06.webp', src640: '/images/posts/fete-de-l-independance-ecole-les-lumieres-tanger/06-640.webp', width: 1080, height: 1437, alt: {"fr": "Élève de maternelle des Lumières posant dans la couronne verte de la fête de l’Indépendance (6/11)", "ar": "طفل من التعليم الأولي بمدرسة الأنوار داخل إكليل عيد الاستقلال الأخضر (6/11)", "en": "Les Lumières kindergarten pupil posing in the green Independence Day wreath (6/11)"} },
      { src: '/images/posts/fete-de-l-independance-ecole-les-lumieres-tanger/07.webp', src640: '/images/posts/fete-de-l-independance-ecole-les-lumieres-tanger/07-640.webp', width: 1080, height: 1437, alt: {"fr": "Élève de maternelle des Lumières posant dans la couronne verte de la fête de l’Indépendance (7/11)", "ar": "طفل من التعليم الأولي بمدرسة الأنوار داخل إكليل عيد الاستقلال الأخضر (7/11)", "en": "Les Lumières kindergarten pupil posing in the green Independence Day wreath (7/11)"} },
      { src: '/images/posts/fete-de-l-independance-ecole-les-lumieres-tanger/08.webp', src640: '/images/posts/fete-de-l-independance-ecole-les-lumieres-tanger/08-640.webp', width: 1080, height: 1437, alt: {"fr": "Élève de maternelle des Lumières posant dans la couronne verte de la fête de l’Indépendance (8/11)", "ar": "طفل من التعليم الأولي بمدرسة الأنوار داخل إكليل عيد الاستقلال الأخضر (8/11)", "en": "Les Lumières kindergarten pupil posing in the green Independence Day wreath (8/11)"} },
      { src: '/images/posts/fete-de-l-independance-ecole-les-lumieres-tanger/09.webp', src640: '/images/posts/fete-de-l-independance-ecole-les-lumieres-tanger/09-640.webp', width: 1080, height: 1437, alt: {"fr": "Élève de maternelle des Lumières posant dans la couronne verte de la fête de l’Indépendance (9/11)", "ar": "طفل من التعليم الأولي بمدرسة الأنوار داخل إكليل عيد الاستقلال الأخضر (9/11)", "en": "Les Lumières kindergarten pupil posing in the green Independence Day wreath (9/11)"} },
      { src: '/images/posts/fete-de-l-independance-ecole-les-lumieres-tanger/10.webp', src640: '/images/posts/fete-de-l-independance-ecole-les-lumieres-tanger/10-640.webp', width: 1080, height: 1437, alt: {"fr": "Élève de maternelle des Lumières posant dans la couronne verte de la fête de l’Indépendance (10/11)", "ar": "طفل من التعليم الأولي بمدرسة الأنوار داخل إكليل عيد الاستقلال الأخضر (10/11)", "en": "Les Lumières kindergarten pupil posing in the green Independence Day wreath (10/11)"} },
      { src: '/images/posts/fete-de-l-independance-ecole-les-lumieres-tanger/11.webp', src640: '/images/posts/fete-de-l-independance-ecole-les-lumieres-tanger/11-640.webp', width: 1080, height: 1437, alt: {"fr": "Élève de maternelle des Lumières posant dans la couronne verte de la fête de l’Indépendance (11/11)", "ar": "طفل من التعليم الأولي بمدرسة الأنوار داخل إكليل عيد الاستقلال الأخضر (11/11)", "en": "Les Lumières kindergarten pupil posing in the green Independence Day wreath (11/11)"} },
    ],
    related: [{ path: '/maternelle-tanger', label: { fr: 'Maternelle à Tanger', ar: 'التعليم الأولي بطنجة', en: 'Kindergarten in Tangier' } }, { path: '/activites-parascolaires', label: { fr: 'Activités parascolaires', ar: 'الأنشطة الموازية', en: 'Extracurricular activities' } }, { path: '/inscription-ecole-tanger', label: { fr: 'Inscriptions 2026-2027', ar: 'التسجيل 2026-2027', en: 'Admissions 2026-2027' } }],
    engagement: { likes: 27, comments: 4, checkedAt: '2026-12-22' },
    keywords: ['fête de l’Indépendance école Tanger', 'maternelle Tanger activité', 'عيد الاستقلال مدرسة طنجة'],
    text: {"fr": {"title": "Fête de l’Indépendance à l’école Les Lumières, Tanger", "description": "En images : les enfants des Lumières à Tanger célèbrent la fête de l’Indépendance du Maroc avec une grande couronne fabriquée en classe.", "h1": "Les enfants des Lumières fêtent l’Indépendance du Maroc", "intro": "Le 18 novembre, le Maroc célèbre sa fête de l’Indépendance. Au Groupe Scolaire Les Lumières, école privée trilingue à Tanger, les plus jeunes ont marqué ce jour avec joie et fierté. Chaque enfant a posé dans une grande couronne verte, décorée aux couleurs du pays. Les onze images publiées sur Instagram racontent ce moment.", "sections": [{"h2": "Comment les enfants ont-ils célébré la fête de l’Indépendance ?", "body": ["Les enfants ont réalisé une grande couronne verte ornée d’étoiles, de drapeaux, d’une couronne royale et des mots « Dieu, la Patrie, le Roi ». Tour à tour, chacun est venu se placer au centre, sourire aux lèvres, pour une photo souvenir dans la cour de l’école."]}, {"h2": "Pourquoi célébrer les fêtes nationales à l’école ?", "body": ["Ces moments font découvrir aux enfants l’histoire de leur pays de façon simple et vivante. Ils renforcent le sentiment d’appartenance, le respect des symboles nationaux et la fierté d’être Marocain, dès le plus jeune âge."]}, {"h2": "Quelles activités pour les enfants de maternelle ?", "body": ["En maternelle, l’apprentissage passe beaucoup par le jeu, les arts et les projets en groupe, comme cette couronne réalisée ensemble. Découvrez le programme sur la page Maternelle à Tanger."]}], "faq": [{"question": "L’école célèbre-t-elle les fêtes nationales ?", "answer": "Oui. Les fêtes nationales comme la fête de l’Indépendance sont marquées par des activités avec les élèves."}, {"question": "À partir de quel âge l’école accueille-t-elle les enfants ?", "answer": "Dès la maternelle, jusqu’au lycée. Les inscriptions 2026-2027 sont ouvertes."}]}, "ar": {"title": "عيد الاستقلال في مدرسة الأنوار بطنجة", "description": "بالصور: أطفال مدرسة الأنوار بطنجة يحتفلون بعيد الاستقلال المجيد بإكليل كبير صنعوه في القسم.", "h1": "أطفال مدرسة الأنوار يحتفلون بعيد الاستقلال", "intro": "يحتفل المغرب يوم 18 نونبر بعيد الاستقلال المجيد. وفي مجموعة مدارس الأنوار، المدرسة الخصوصية الثلاثية اللغة بطنجة، عاش الصغار هذا اليوم بفرح وفخر، إذ وقف كل طفل داخل إكليل أخضر كبير مزيّن بألوان الوطن. تحكي الصور الإحدى عشرة المنشورة على إنستغرام هذه اللحظة.", "sections": [{"h2": "كيف احتفل الأطفال بعيد الاستقلال؟", "body": ["صنع الأطفال إكليلاً أخضر كبيراً مزيّناً بالنجوم والأعلام والتاج الملكي وكلمات «الله، الوطن، الملك». ثم وقف كل واحد في وسطه بابتسامة عريضة لالتقاط صورة تذكارية في ساحة المدرسة."]}, {"h2": "لماذا نحتفل بالأعياد الوطنية في المدرسة؟", "body": ["تعرّف هذه اللحظات الأطفال بتاريخ وطنهم بطريقة بسيطة وحيّة، وتقوّي لديهم الانتماء واحترام الرموز الوطنية والاعتزاز بالمغرب منذ الصغر."]}, {"h2": "ما الأنشطة المقترحة لأطفال التعليم الأولي؟", "body": ["في التعليم الأولي يمرّ التعلّم كثيراً عبر اللعب والفنون والمشاريع الجماعية، مثل هذا الإكليل الذي أنجزه الأطفال معاً. اكتشفوا البرنامج في صفحة التعليم الأولي بطنجة."]}], "faq": [{"question": "هل تحتفل المدرسة بالأعياد الوطنية؟", "answer": "نعم. تُخلَّد الأعياد الوطنية مثل عيد الاستقلال بأنشطة مع التلاميذ."}, {"question": "من أي سن تستقبل المدرسة الأطفال؟", "answer": "من التعليم الأولي إلى الثانوي. التسجيل للموسم 2026-2027 مفتوح."}]}, "en": {"title": "Independence Day at Les Lumières school, Tangier", "description": "In pictures: Les Lumières children in Tangier celebrate Morocco’s Independence Day with a large wreath made in class.", "h1": "Les Lumières children celebrate Morocco’s Independence Day", "intro": "On 18 November, Morocco celebrates its Independence Day. At Groupe Scolaire Les Lumières, a trilingual private school in Tangier, the youngest pupils marked the day with joy and pride. Each child posed inside a large green wreath decorated in the country’s colours. The eleven pictures posted on Instagram tell the story.", "sections": [{"h2": "How did the children celebrate Independence Day?", "body": ["The children made a large green wreath decorated with stars, flags, a royal crown and the words “God, the Nation, the King”. One by one, each stood in the middle with a big smile for a souvenir photo in the school courtyard."]}, {"h2": "Why celebrate national holidays at school?", "body": ["These moments introduce children to their country’s history in a simple, lively way. They strengthen a sense of belonging, respect for national symbols and pride in Morocco from an early age."]}, {"h2": "What activities do kindergarten children do?", "body": ["In kindergarten, learning happens largely through play, arts and group projects, like this wreath made together. Discover the programme on the Kindergarten in Tangier page."]}], "faq": [{"question": "Does the school celebrate national holidays?", "answer": "Yes. National holidays such as Independence Day are marked with activities with the pupils."}, {"question": "From what age does the school welcome children?", "answer": "From kindergarten to high school. Admissions for 2026-2027 are open."}]}},
  },
  // ── Reel Dg75IMLgZfh (2026-12-14) — media prepared by .github/workflows/instagram-media.yml.
  // Audio removed on the site: the reel uses Instagram library music (licence covers Instagram only).
  {
    slug: 'sortie-en-foret-ecole-les-lumieres-tanger',
    date: '2026-12-14',
    type: 'reel',
    instagramUrl: 'https://www.instagram.com/p/Dg75IMLgZfh/',
    cover: {
      src: '/images/posts/sortie-en-foret-ecole-les-lumieres-tanger/poster.webp',
      src640: '/images/posts/sortie-en-foret-ecole-les-lumieres-tanger/poster-640.webp',
      width: 1080,
      height: 1920,
      alt: {
        fr: 'Élèves du Groupe Scolaire Les Lumières en casquette rouge pendant une sortie en forêt près de Tanger',
        ar: 'تلاميذ مجموعة مدارس الأنوار بقبعات حمراء خلال رحلة إلى الغابة قرب طنجة',
        en: 'Les Lumières pupils in red caps during a forest outing near Tangier',
      },
    },
    video: {
      src: '/video/optimized/post-sortie-en-foret-ecole-les-lumieres-tanger.mp4',
      poster: '/images/posts/sortie-en-foret-ecole-les-lumieres-tanger/poster.webp',
      width: 720,
      height: 1280,
      durationSec: 18,
    },
    related: [
      { path: '/activites-parascolaires', label: { fr: 'Activités parascolaires', ar: 'الأنشطة الموازية', en: 'Extracurricular activities' } },
      { path: '/primaire-prive-tanger', label: { fr: 'Primaire privé à Tanger', ar: 'الابتدائي الخصوصي بطنجة', en: 'Private primary school in Tangier' } },
      { path: '/inscription-ecole-tanger', label: { fr: 'Inscriptions 2026-2027', ar: 'التسجيل 2026-2027', en: 'Admissions 2026-2027' } },
    ],
    engagement: { likes: 27, comments: 1, views: 1402, checkedAt: '2026-12-22' },
    keywords: ['sortie scolaire forêt Tanger', 'sortie scolaire école privée Tanger', 'رحلة مدرسية طنجة'],
    text: {
      fr: {
        title: 'Sortie en forêt de l’école Les Lumières à Tanger',
        description:
          'En vidéo : les élèves du Groupe Scolaire Les Lumières en sortie en forêt près de Tanger. Marche, course et souvenirs partagés avec l’équipe pédagogique.',
        h1: 'Une aventure en forêt pour les élèves des Lumières',
        intro:
          'Le 14 décembre 2026, les élèves du Groupe Scolaire Les Lumières, école privée trilingue à Tanger, ont passé une journée en forêt. Casquettes rouges de l’école sur la tête, ils ont marché sous les pins, se sont lancés dans une course et ont partagé de beaux moments entre amis. La vidéo publiée sur Instagram en montre les meilleurs instants.',
        sections: [
          {
            h2: 'Qu’ont fait les élèves pendant la sortie en forêt ?',
            body: [
              'La journée a commencé par une longue marche en groupe sur les sentiers, entre les arbres. Les élèves ont ensuite participé à une course organisée par l’équipe pédagogique, avec un parcours balisé. Rires, encouragements et esprit d’équipe : la vidéo montre une journée active, passée entièrement en plein air.',
            ],
          },
          {
            h2: 'Pourquoi organiser des sorties en plein air ?',
            body: [
              'Sortir de la classe permet aux enfants de bouger, de respirer et d’observer la nature autrement qu’à travers un livre. Une sortie apprend aussi à vivre en groupe : suivre les consignes, rester ensemble, attendre les autres et encourager ses camarades pendant une course.',
              'Ces moments renforcent les liens entre élèves et avec les enseignants, et laissent des souvenirs qui comptent dans une année scolaire.',
            ],
          },
          {
            h2: 'Comment les élèves sont-ils encadrés pendant une sortie ?',
            body: [
              'Les sorties sont préparées et accompagnées par l’équipe pédagogique de l’école. Les élèves portent la casquette rouge des Lumières, ce qui permet de repérer le groupe facilement. L’école remercie son équipe pour cette belle journée.',
            ],
          },
          {
            h2: 'Quelles autres sorties l’école organise-t-elle ?',
            body: [
              'Chaque année, Les Lumières organise trois sorties : une régionale, une nationale et une internationale. Elles s’ajoutent aux activités parascolaires : sport, théâtre, musique et arts.',
            ],
          },
        ],
        faq: [
          {
            question: 'Les sorties scolaires sont-elles encadrées aux Lumières ?',
            answer: 'Oui. Chaque sortie est préparée et accompagnée par l’équipe pédagogique de l’école.',
          },
          {
            question: 'Combien de sorties l’école organise-t-elle par an ?',
            answer: 'Trois sorties par an : une régionale, une nationale et une internationale.',
          },
          {
            question: 'Où se trouve le Groupe Scolaire Les Lumières ?',
            answer: 'À Tanger, au quartier Val Fleuri. Les inscriptions 2026-2027 sont ouvertes.',
          },
        ],
      },
      ar: {
        title: 'رحلة مدرسة الأنوار إلى الغابة بطنجة (فيديو)',
        description:
          'بالفيديو: تلاميذ مجموعة مدارس الأنوار في رحلة إلى الغابة قرب طنجة. مشي بين الأشجار وسباق وذكريات مع الفريق التربوي.',
        h1: 'مغامرة في الغابة لتلاميذ مدرسة الأنوار',
        intro:
          'يوم 14 دجنبر 2026، قضى تلاميذ مجموعة مدارس الأنوار، المدرسة الخصوصية الثلاثية اللغة بطنجة، يوماً في الغابة. بقبعات المدرسة الحمراء، مشوا بين أشجار الصنوبر وشاركوا في سباق وتقاسموا لحظات جميلة مع أصدقائهم. يعرض الفيديو المنشور على إنستغرام أجمل لحظات هذا اليوم.',
        sections: [
          {
            h2: 'ماذا فعل التلاميذ خلال رحلة الغابة؟',
            body: [
              'بدأ اليوم بمشي جماعي طويل في مسالك الغابة بين الأشجار. ثم شارك التلاميذ في سباق نظّمه الفريق التربوي على مسار محدَّد. ضحك وتشجيع وروح فريق: يُظهر الفيديو يوماً نشيطاً قضاه التلاميذ كله في الهواء الطلق.',
            ],
          },
          {
            h2: 'لماذا تنظّم المدرسة خرجات في الهواء الطلق؟',
            body: [
              'الخروج من القسم يتيح للأطفال الحركة والتنفس واكتشاف الطبيعة بطريقة مختلفة عن الكتاب. وتعلّمهم الخرجة أيضاً العيش في مجموعة: اتباع التعليمات، والبقاء معاً، وانتظار الآخرين، وتشجيع الزملاء أثناء السباق.',
              'تقوّي هذه اللحظات الروابط بين التلاميذ ومع أساتذتهم، وتترك ذكريات لا تُنسى في السنة الدراسية.',
            ],
          },
          {
            h2: 'كيف يُؤطَّر التلاميذ خلال الخرجة؟',
            body: [
              'يُحضّر الفريق التربوي للمدرسة كل خرجة ويرافق التلاميذ طوالها. ويرتدي التلاميذ قبعة الأنوار الحمراء، فيسهل التعرّف على المجموعة. وتشكر المدرسة فريقها التربوي على هذا اليوم الجميل.',
            ],
          },
          {
            h2: 'ما الخرجات الأخرى التي تنظّمها المدرسة؟',
            body: [
              'تنظّم مدرسة الأنوار كل سنة ثلاث خرجات: جهوية ووطنية ودولية، إلى جانب الأنشطة الموازية من رياضة ومسرح وموسيقى وفنون.',
            ],
          },
        ],
        faq: [
          {
            question: 'هل الخرجات المدرسية مؤطَّرة في مدرسة الأنوار؟',
            answer: 'نعم. يُحضّر الفريق التربوي كل خرجة ويرافق التلاميذ طوالها.',
          },
          {
            question: 'كم خرجة تنظّمها المدرسة في السنة؟',
            answer: 'ثلاث خرجات في السنة: جهوية ووطنية ودولية.',
          },
          {
            question: 'أين توجد مجموعة مدارس الأنوار؟',
            answer: 'في طنجة، بحي فال فلوري. التسجيل للموسم 2026-2027 مفتوح.',
          },
        ],
      },
      en: {
        title: 'Les Lumières school forest outing, Tangier (video)',
        description:
          'Video: pupils of Groupe Scolaire Les Lumières on a forest outing near Tangier. A walk under the trees, a race and memories shared with their teachers.',
        h1: 'A forest adventure for Les Lumières pupils',
        intro:
          'On 14 December 2026, pupils of Groupe Scolaire Les Lumières, a trilingual private school in Tangier, spent a day in the forest. Wearing the school’s red caps, they walked under the pines, took part in a race and shared good times with friends. The video posted on Instagram shows the best moments.',
        sections: [
          {
            h2: 'What did pupils do on the forest outing?',
            body: [
              'The day began with a long group walk along the forest paths. Pupils then took part in a race set up by the teaching team on a marked course. Laughter, cheering and team spirit: the video shows an active day spent entirely outdoors.',
            ],
          },
          {
            h2: 'Why organise outdoor trips?',
            body: [
              'Leaving the classroom lets children move, breathe fresh air and discover nature beyond the textbook. A trip also teaches group life: following instructions, staying together, waiting for others and cheering on classmates during a race.',
              'These moments strengthen bonds between pupils and with their teachers, and leave memories that matter in a school year.',
            ],
          },
          {
            h2: 'How are pupils supervised on a trip?',
            body: [
              'Each trip is prepared and accompanied by the school’s teaching team. Pupils wear the red Les Lumières cap, which makes the group easy to spot. The school thanks its team for this lovely day.',
            ],
          },
          {
            h2: 'What other trips does the school organise?',
            body: [
              'Every year, Les Lumières organises three trips: a regional, a national and an international one, alongside extracurricular activities such as sport, theatre, music and arts.',
            ],
          },
        ],
        faq: [
          {
            question: 'Are school trips supervised at Les Lumières?',
            answer: 'Yes. Each trip is prepared and accompanied by the school’s teaching team.',
          },
          {
            question: 'How many trips does the school organise each year?',
            answer: 'Three trips a year: a regional, a national and an international one.',
          },
          {
            question: 'Where is Groupe Scolaire Les Lumières?',
            answer: 'In Tangier, in the Val Fleuri district. Admissions for 2026-2027 are open.',
          },
        ],
      },
    },
  },
  // ── Carousel Dg3LEnYgDDp (2026-12-12), 6 slides — media prepared by the workflow.
  {
    slug: 'sortie-au-parc-ecole-les-lumieres-tanger',
    date: '2026-12-12',
    type: 'carousel',
    instagramUrl: 'https://www.instagram.com/p/Dg3LEnYgDDp/',
    cover: {
      src: '/images/posts/sortie-au-parc-ecole-les-lumieres-tanger/01.webp',
      src640: '/images/posts/sortie-au-parc-ecole-les-lumieres-tanger/01-640.webp',
      width: 1024,
      height: 1280,
      alt: {
        fr: 'Enfants des Lumières en pique-nique sur l’herbe d’un parc à Tanger, casquettes rouges et sacs colorés',
        ar: 'أطفال مدرسة الأنوار في نزهة على عشب حديقة بطنجة، بقبعات حمراء وحقائب ملوّنة',
        en: 'Les Lumières children picnicking on the grass of a park in Tangier, in red caps with colourful bags',
      },
    },
    images: [
      {
        src: '/images/posts/sortie-au-parc-ecole-les-lumieres-tanger/01.webp',
        src640: '/images/posts/sortie-au-parc-ecole-les-lumieres-tanger/01-640.webp',
        width: 1024,
        height: 1280,
        alt: {
          fr: 'Une journée de joie sous le soleil : les enfants des Lumières assis sur l’herbe du parc',
          ar: 'يوم من المرح تحت الشمس: أطفال الأنوار جالسون على عشب الحديقة',
          en: 'A fun day in the sun: Les Lumières children sitting on the park lawn',
        },
      },
      {
        src: '/images/posts/sortie-au-parc-ecole-les-lumieres-tanger/02.webp',
        src640: '/images/posts/sortie-au-parc-ecole-les-lumieres-tanger/02-640.webp',
        width: 1024,
        height: 1280,
        alt: {
          fr: 'Collation sur l’herbe : des enfants des Lumières sourient avec leur goûter',
          ar: 'وجبة خفيفة على العشب: أطفال الأنوار يبتسمون مع لمجتهم',
          en: 'Snack on the grass: Les Lumières children smiling with their snacks',
        },
      },
      {
        src: '/images/posts/sortie-au-parc-ecole-les-lumieres-tanger/03.webp',
        src640: '/images/posts/sortie-au-parc-ecole-les-lumieres-tanger/03-640.webp',
        width: 1024,
        height: 1280,
        alt: {
          fr: 'L’heure du jeu : un enfant sur une balançoire et un autre sur un jeu à ressort',
          ar: 'وقت اللعب: طفل على الأرجوحة وآخر على لعبة نابضية',
          en: 'Playtime: a child on a swing and another on a spring rider',
        },
      },
      {
        src: '/images/posts/sortie-au-parc-ecole-les-lumieres-tanger/04.webp',
        src640: '/images/posts/sortie-au-parc-ecole-les-lumieres-tanger/04-640.webp',
        width: 1024,
        height: 1280,
        alt: {
          fr: 'Aventures à bord du bateau : des enfants jouent sur l’aire de jeux en forme de navire',
          ar: 'مغامرات على متن السفينة: أطفال يلعبون في ملعب على شكل سفينة',
          en: 'Adventures on board the ship: children playing on a ship-shaped playground',
        },
      },
      {
        src: '/images/posts/sortie-au-parc-ecole-les-lumieres-tanger/05.webp',
        src640: '/images/posts/sortie-au-parc-ecole-les-lumieres-tanger/05-640.webp',
        width: 1024,
        height: 1280,
        alt: {
          fr: 'Souvenirs inoubliables : mosaïque de photos de la sortie au parc',
          ar: 'ذكريات لا تُنسى: مجموعة صور من النزهة في الحديقة',
          en: 'Unforgettable memories: a collage of photos from the park outing',
        },
      },
      {
        src: '/images/posts/sortie-au-parc-ecole-les-lumieres-tanger/06.webp',
        src640: '/images/posts/sortie-au-parc-ecole-les-lumieres-tanger/06-640.webp',
        width: 1024,
        height: 1280,
        alt: {
          fr: 'Merci à notre équipe pédagogique pour cette belle journée avec nos enfants',
          ar: 'شكراً لفريقنا التربوي على هذا اليوم الجميل مع أطفالنا',
          en: 'Thank you to our teaching team for this lovely day with our children',
        },
      },
    ],
    related: [
      { path: '/maternelle-tanger', label: { fr: 'Maternelle à Tanger', ar: 'التعليم الأولي بطنجة', en: 'Kindergarten in Tangier' } },
      { path: '/activites-parascolaires', label: { fr: 'Activités parascolaires', ar: 'الأنشطة الموازية', en: 'Extracurricular activities' } },
      { path: '/inscription-ecole-tanger', label: { fr: 'Inscriptions 2026-2027', ar: 'التسجيل 2026-2027', en: 'Admissions 2026-2027' } },
    ],
    engagement: { likes: 18, comments: 1, checkedAt: '2026-12-22' },
    keywords: ['sortie au parc école Tanger', 'pique-nique école privée Tanger', 'نزهة مدرسية طنجة'],
    text: {
      fr: {
        title: 'Sortie au parc des enfants des Lumières | Tanger',
        description:
          'En images : pique-nique, balançoires et aventures sur le bateau de l’aire de jeux pour les enfants du Groupe Scolaire Les Lumières à Tanger.',
        h1: 'Une journée au parc pour les enfants des Lumières',
        intro:
          'Le 12 décembre 2026, les enfants du Groupe Scolaire Les Lumières, école privée trilingue à Tanger, ont passé une journée au parc. Au programme : jeux en plein air, collation sur l’herbe et aventures à bord du bateau de l’aire de jeux. Les six images publiées sur Instagram racontent cette belle journée.',
        sections: [
          {
            h2: 'Comment s’est passée la journée au parc ?',
            body: [
              'Sous un beau soleil d’hiver, les enfants se sont installés sur des nattes, sur l’herbe, avec leurs sacs et leurs casquettes rouges. Ils ont partagé une collation entre amis, puis sont partis jouer : balançoires, jeux à ressort et, surtout, le grand bateau de l’aire de jeux, où chacun a pu jouer au capitaine.',
            ],
          },
          {
            h2: 'Qu’apprennent les enfants pendant une sortie au parc ?',
            body: [
              'Pour les plus jeunes, le jeu libre en plein air développe l’équilibre, la coordination et la confiance en soi. Partager un goûter sur l’herbe apprend aussi à attendre son tour, à ranger ses affaires et à prendre soin des autres.',
              'Ces sorties prolongent ce que les enfants vivent en classe, à travers le mouvement, la découverte et le plaisir d’être ensemble.',
            ],
          },
          {
            h2: 'Qui accompagne les enfants pendant la sortie ?',
            body: [
              'Les enfants sont accompagnés par l’équipe pédagogique de l’école tout au long de la journée. La casquette rouge des Lumières aide à repérer chaque enfant du groupe. L’école remercie son équipe pour ce beau moment.',
            ],
          },
        ],
        faq: [
          {
            question: 'L’école organise-t-elle des sorties pour les plus petits ?',
            answer: 'Oui. Les enfants profitent de sorties en plein air comme cette journée au parc, encadrées par l’équipe pédagogique.',
          },
          {
            question: 'Combien de sorties l’école organise-t-elle par an ?',
            answer: 'Trois sorties par an : une régionale, une nationale et une internationale, en plus des sorties de proximité.',
          },
          {
            question: 'Comment inscrire mon enfant aux Lumières ?',
            answer: 'Les inscriptions 2026-2027 sont ouvertes. Toutes les étapes sont sur la page Inscriptions du site.',
          },
        ],
      },
      ar: {
        title: 'نزهة أطفال مدرسة الأنوار في الحديقة | طنجة',
        description:
          'بالصور: نزهة ووجبة خفيفة على العشب وأرجوحات ومغامرات على سفينة الملعب لأطفال مجموعة مدارس الأنوار بطنجة.',
        h1: 'يوم في الحديقة لأطفال مدرسة الأنوار',
        intro:
          'يوم 12 دجنبر 2026، قضى أطفال مجموعة مدارس الأنوار، المدرسة الخصوصية الثلاثية اللغة بطنجة، يوماً في الحديقة: لعب في الهواء الطلق، ووجبة خفيفة على العشب، ومغامرات على متن سفينة الملعب. تحكي الصور الست المنشورة على إنستغرام هذا اليوم الجميل.',
        sections: [
          {
            h2: 'كيف مرّ يوم النزهة في الحديقة؟',
            body: [
              'تحت شمس الشتاء الجميلة، جلس الأطفال على أفرشة فوق العشب بحقائبهم وقبعاتهم الحمراء. تقاسموا وجبة خفيفة مع أصدقائهم، ثم انطلقوا للعب: أرجوحات وألعاب نابضية، وخاصة السفينة الكبيرة في الملعب حيث لعب كل واحد دور القبطان.',
            ],
          },
          {
            h2: 'ماذا يتعلّم الأطفال خلال نزهة في الحديقة؟',
            body: [
              'بالنسبة للصغار، ينمّي اللعب الحر في الهواء الطلق التوازن والتناسق والثقة بالنفس. وتعلّمهم مشاركة الوجبة على العشب انتظار الدور وترتيب أغراضهم والاهتمام بالآخرين.',
              'تكمّل هذه الخرجات ما يعيشه الأطفال في القسم، من خلال الحركة والاكتشاف ومتعة التواجد معاً.',
            ],
          },
          {
            h2: 'من يرافق الأطفال خلال النزهة؟',
            body: [
              'يرافق الفريق التربوي للمدرسة الأطفال طوال اليوم، وتساعد قبعة الأنوار الحمراء على التعرّف على كل طفل في المجموعة. وتشكر المدرسة فريقها على هذه اللحظة الجميلة.',
            ],
          },
        ],
        faq: [
          {
            question: 'هل تنظّم المدرسة خرجات للأطفال الصغار؟',
            answer: 'نعم. يستفيد الأطفال من خرجات في الهواء الطلق مثل هذا اليوم في الحديقة، بتأطير من الفريق التربوي.',
          },
          {
            question: 'كم خرجة تنظّمها المدرسة في السنة؟',
            answer: 'ثلاث خرجات في السنة: جهوية ووطنية ودولية، إضافة إلى خرجات قريبة.',
          },
          {
            question: 'كيف أسجّل طفلي في مدرسة الأنوار؟',
            answer: 'التسجيل للموسم 2026-2027 مفتوح، وكل الخطوات في صفحة التسجيل على الموقع.',
          },
        ],
      },
      en: {
        title: 'Les Lumières children’s park outing | Tangier',
        description:
          'In pictures: a picnic, swings and adventures on the playground ship for the children of Groupe Scolaire Les Lumières in Tangier.',
        h1: 'A day at the park for Les Lumières children',
        intro:
          'On 12 December 2026, children of Groupe Scolaire Les Lumières, a trilingual private school in Tangier, spent a day at the park: outdoor play, a snack on the grass and adventures on board the playground ship. The six pictures posted on Instagram tell the story of this lovely day.',
        sections: [
          {
            h2: 'How did the day at the park go?',
            body: [
              'Under a bright winter sun, the children settled on mats on the grass with their bags and red caps. They shared a snack with friends, then went off to play: swings, spring riders and, above all, the big playground ship, where everyone got to be captain.',
            ],
          },
          {
            h2: 'What do children learn on a park outing?',
            body: [
              'For the youngest, free outdoor play builds balance, coordination and self-confidence. Sharing a snack on the grass also teaches them to wait their turn, tidy their things and look after others.',
              'These outings extend what children experience in class, through movement, discovery and the joy of being together.',
            ],
          },
          {
            h2: 'Who looks after the children on the outing?',
            body: [
              'The school’s teaching team stays with the children all day, and the red Les Lumières cap helps spot every child in the group. The school thanks its team for this lovely moment.',
            ],
          },
        ],
        faq: [
          {
            question: 'Does the school organise outings for younger children?',
            answer: 'Yes. Children enjoy outdoor outings like this day at the park, supervised by the teaching team.',
          },
          {
            question: 'How many trips does the school organise each year?',
            answer: 'Three trips a year: a regional, a national and an international one, plus local outings.',
          },
          {
            question: 'How do I enrol my child at Les Lumières?',
            answer: 'Admissions for 2026-2027 are open. Every step is on the site’s Admissions page.',
          },
        ],
      },
    },
  },
  // ── Carousel DgZyLW7gEO8 (2026-12-01), 10 slides — family tree workshop.
  {"slug":"arbre-genealogique-ecole-les-lumieres-tanger","date":"2026-12-01","type":"carousel","instagramUrl":"https://www.instagram.com/p/DgZyLW7gEO8/","cover":{"src":"/images/posts/arbre-genealogique-ecole-les-lumieres-tanger/02.webp","src640":"/images/posts/arbre-genealogique-ecole-les-lumieres-tanger/02-640.webp","width":1080,"height":1137,"alt":{"fr":"Enfant de maternelle collant les photos de sa famille sur son arbre généalogique","ar":"طفل في التعليم الأولي يلصق صور أفراد عائلته على شجرة العائلة","en":"Kindergarten child gluing family photos onto a family tree"}},"images":[{"src":"/images/posts/arbre-genealogique-ecole-les-lumieres-tanger/01.webp","src640":"/images/posts/arbre-genealogique-ecole-les-lumieres-tanger/01-640.webp","width":1080,"height":1137,"alt":{"fr":"Affiche de l’atelier créatif « Arbre généalogique » des Lumières, Tanger","ar":"ملصق الورشة الإبداعية «شجرة العائلة» في مدرسة الأنوار بطنجة","en":"Poster of the “Family tree” creative workshop at Les Lumières, Tangier"}},{"src":"/images/posts/arbre-genealogique-ecole-les-lumieres-tanger/02.webp","src640":"/images/posts/arbre-genealogique-ecole-les-lumieres-tanger/02-640.webp","width":1080,"height":1137,"alt":{"fr":"Enfant de maternelle collant les photos de sa famille sur son arbre généalogique","ar":"طفل في التعليم الأولي يلصق صور أفراد عائلته على شجرة العائلة","en":"Kindergarten child gluing family photos onto a family tree"}},{"src":"/images/posts/arbre-genealogique-ecole-les-lumieres-tanger/03.webp","src640":"/images/posts/arbre-genealogique-ecole-les-lumieres-tanger/03-640.webp","width":1080,"height":1137,"alt":{"fr":"Élève souriant pendant l’atelier arbre généalogique en classe","ar":"تلميذ مبتسم خلال نشاط شجرة العائلة في القسم","en":"Smiling pupil during the family tree workshop in class"}},{"src":"/images/posts/arbre-genealogique-ecole-les-lumieres-tanger/04.webp","src640":"/images/posts/arbre-genealogique-ecole-les-lumieres-tanger/04-640.webp","width":1080,"height":1137,"alt":{"fr":"Fillette décorant son arbre généalogique avec des photos de sa famille","ar":"طفلة تزيّن شجرة عائلتها بصور أفراد أسرتها","en":"Girl decorating her family tree with family photos"}},{"src":"/images/posts/arbre-genealogique-ecole-les-lumieres-tanger/05.webp","src640":"/images/posts/arbre-genealogique-ecole-les-lumieres-tanger/05-640.webp","width":1080,"height":1136,"alt":{"fr":"Élève collant les feuilles de son arbre généalogique","ar":"تلميذ يلصق أوراق شجرة عائلته","en":"Pupil gluing the leaves of his family tree"}},{"src":"/images/posts/arbre-genealogique-ecole-les-lumieres-tanger/06.webp","src640":"/images/posts/arbre-genealogique-ecole-les-lumieres-tanger/06-640.webp","width":1080,"height":1136,"alt":{"fr":"Deux arbres généalogiques terminés sur la table de la classe","ar":"شجرتا عائلة مكتملتان على طاولة القسم","en":"Two finished family trees on the classroom table"}},{"src":"/images/posts/arbre-genealogique-ecole-les-lumieres-tanger/07.webp","src640":"/images/posts/arbre-genealogique-ecole-les-lumieres-tanger/07-640.webp","width":1080,"height":1136,"alt":{"fr":"La classe de maternelle montre ses arbres généalogiques terminés","ar":"قسم التعليم الأولي يعرض أشجار العائلة المكتملة","en":"The kindergarten class shows its finished family trees"}},{"src":"/images/posts/arbre-genealogique-ecole-les-lumieres-tanger/08.webp","src640":"/images/posts/arbre-genealogique-ecole-les-lumieres-tanger/08-640.webp","width":956,"height":1006,"alt":{"fr":"Enfants fiers de leur arbre généalogique autour de la table","ar":"أطفال فخورون بشجرة عائلتهم حول الطاولة","en":"Children proud of their family trees around the table"}},{"src":"/images/posts/arbre-genealogique-ecole-les-lumieres-tanger/09.webp","src640":"/images/posts/arbre-genealogique-ecole-les-lumieres-tanger/09-640.webp","width":1080,"height":1136,"alt":{"fr":"Une autre classe présente ses arbres généalogiques","ar":"قسم آخر يعرض أشجار العائلة","en":"Another class presents its family trees"}},{"src":"/images/posts/arbre-genealogique-ecole-les-lumieres-tanger/10.webp","src640":"/images/posts/arbre-genealogique-ecole-les-lumieres-tanger/10-640.webp","width":1080,"height":1136,"alt":{"fr":"Élèves tenant leur arbre généalogique dans une classe colorée des Lumières","ar":"تلاميذ يحملون شجرة عائلتهم في قسم ملوّن بمدرسة الأنوار","en":"Pupils holding their family trees in a colourful Les Lumières classroom"}}],"related":[{"path":"/maternelle-tanger","label":{"fr":"Maternelle à Tanger","ar":"التعليم الأولي بطنجة","en":"Kindergarten in Tangier"}},{"path":"/activites-parascolaires","label":{"fr":"Activités parascolaires","ar":"الأنشطة الموازية","en":"Extracurricular activities"}},{"path":"/inscription-ecole-tanger","label":{"fr":"Inscriptions 2026-2027","ar":"التسجيل 2026-2027","en":"Admissions 2026-2027"}}],"engagement":{"likes":25,"comments":1,"checkedAt":"2026-12-22"},"keywords":["activité arbre généalogique maternelle","maternelle Tanger activité","شجرة العائلة نشاط الأطفال"],"text":{"fr":{"title":"Atelier arbre généalogique en maternelle, Tanger","description":"En images : les enfants de maternelle des Lumières à Tanger créent leur arbre généalogique avec les photos de leur famille. Un atelier créatif et émouvant.","h1":"L’arbre généalogique, un atelier créatif pour nos petits","intro":"Le 1er décembre 2026, les enfants de maternelle du Groupe Scolaire Les Lumières, école privée trilingue à Tanger, ont participé à l’atelier « Arbre généalogique ». Chacun a construit son propre arbre et y a collé les photos de sa famille. Les dix images publiées sur Instagram montrent leur travail et leurs sourires.","sections":[{"h2":"Comment se déroule l’atelier arbre généalogique ?","body":["Chaque enfant reçoit un grand arbre en carton, avec un tronc, des branches et des cercles vides. Avec de la colle et beaucoup d’attention, il y place les photos de ses parents, frères, sœurs et grands-parents. À la fin, la classe pose fièrement avec les arbres terminés."]},{"h2":"Qu’apprennent les enfants avec cette activité ?","body":["L’atelier aide les enfants à reconnaître et à nommer les membres de leur famille, à comprendre les liens entre eux et à parler de leurs proches devant la classe. Il développe aussi la motricité fine : découper, coller, placer chaque photo au bon endroit.","Comme le dit l’école : la famille est la première racine d’où grandissent l’amour et l’appartenance."]},{"h2":"Quelle place pour les ateliers créatifs en maternelle ?","body":["En maternelle, les enfants apprennent beaucoup par le jeu, les arts plastiques et les projets concrets. Découvrez le programme sur la page Maternelle à Tanger."]}],"faq":[{"question":"À quel âge proposer l’activité arbre généalogique ?","answer":"Dès la maternelle. Aux Lumières, l’atelier a été proposé aux plus jeunes élèves, avec des photos de leur famille."},{"question":"À partir de quel âge l’école accueille-t-elle les enfants ?","answer":"Dès la maternelle, jusqu’au lycée. Les inscriptions 2026-2027 sont ouvertes."}]},"ar":{"title":"نشاط شجرة العائلة في مدرسة الأنوار بطنجة","description":"بالصور: أطفال التعليم الأولي في مدرسة الأنوار بطنجة يصنعون شجرة عائلتهم بصور أفراد أسرهم، في ورشة إبداعية مليئة بالمشاعر.","h1":"شجرة العائلة: ورشة إبداعية لأطفالنا","intro":"يوم 1 دجنبر 2026، شارك أطفال التعليم الأولي في مجموعة مدارس الأنوار، المدرسة الخصوصية الثلاثية اللغة بطنجة، في ورشة «شجرة العائلة». صنع كل طفل شجرته الخاصة وألصق عليها صور أفراد عائلته. تعرض الصور العشر المنشورة على إنستغرام عملهم وابتساماتهم.","sections":[{"h2":"كيف تجري ورشة شجرة العائلة؟","body":["يتسلّم كل طفل شجرة كبيرة من الورق المقوّى بجذع وأغصان ودوائر فارغة. وبالغراء وكثير من التركيز، يضع فيها صور والديه وإخوته وأجداده. وفي النهاية، يقف القسم بفخر مع الأشجار المكتملة."]},{"h2":"ماذا يتعلّم الأطفال من هذا النشاط؟","body":["يساعد النشاط الأطفال على التعرّف على أفراد عائلتهم وتسميتهم، وفهم الروابط بينهم، والحديث عن أقاربهم أمام القسم. كما ينمّي المهارات الحركية الدقيقة: القص واللصق ووضع كل صورة في مكانها.","وكما تقول المدرسة: العائلة هي الجذور الأولى التي ينمو منها الحب والانتماء."]},{"h2":"ما مكانة الورشات الإبداعية في التعليم الأولي؟","body":["في التعليم الأولي يتعلّم الأطفال كثيراً عبر اللعب والفنون التشكيلية والمشاريع الملموسة. اكتشفوا البرنامج في صفحة التعليم الأولي بطنجة."]}],"faq":[{"question":"في أي سن يناسب نشاط شجرة العائلة؟","answer":"منذ التعليم الأولي. في مدرسة الأنوار، قُدّمت الورشة لأصغر التلاميذ بصور عائلاتهم."},{"question":"من أي سن تستقبل المدرسة الأطفال؟","answer":"من التعليم الأولي إلى الثانوي. التسجيل للموسم 2026-2027 مفتوح."}]},"en":{"title":"Family tree workshop in kindergarten, Tangier","description":"In pictures: Les Lumières kindergarten children in Tangier build their own family tree with photos of their family. A creative and heartfelt workshop.","h1":"The family tree: a creative workshop for our little ones","intro":"On 1 December 2026, kindergarten children at Groupe Scolaire Les Lumières, a trilingual private school in Tangier, took part in a “Family tree” workshop. Each child built their own tree and glued on photos of their family. The ten pictures posted on Instagram show their work and their smiles.","sections":[{"h2":"How does the family tree workshop work?","body":["Each child receives a large cardboard tree with a trunk, branches and empty circles. With glue and plenty of care, they place photos of their parents, brothers, sisters and grandparents. At the end, the class proudly poses with the finished trees."]},{"h2":"What do children learn from this activity?","body":["The workshop helps children recognise and name family members, understand how they are related and talk about their loved ones in front of the class. It also builds fine motor skills: cutting, gluing and placing each photo in the right spot.","As the school puts it: family is the first root from which love and belonging grow."]},{"h2":"What role do creative workshops play in kindergarten?","body":["In kindergarten, children learn a great deal through play, art and hands-on projects. Discover the programme on the Kindergarten in Tangier page."]}],"faq":[{"question":"At what age does the family tree activity work?","answer":"From kindergarten. At Les Lumières, the workshop was offered to the youngest pupils, with photos of their families."},{"question":"From what age does the school welcome children?","answer":"From kindergarten to high school. Admissions for 2026-2027 are open."}]}}},
  // ── Reel DgLBAuotuec (2026-11-25) — kindergarten painting, original audio.
  {"slug":"atelier-dessin-maternelle-ecole-les-lumieres-tanger","date":"2026-11-25","type":"reel","instagramUrl":"https://www.instagram.com/p/DgLBAuotuec/","cover":{"src":"/images/posts/atelier-dessin-maternelle-ecole-les-lumieres-tanger/poster.webp","src640":"/images/posts/atelier-dessin-maternelle-ecole-les-lumieres-tanger/poster-640.webp","width":512,"height":910,"alt":{"fr":"Enfants de maternelle peignant à l’aquarelle en classe aux Lumières, Tanger","ar":"أطفال التعليم الأولي يرسمون بالألوان المائية في القسم بمدرسة الأنوار بطنجة","en":"Kindergarten children painting with watercolours in class at Les Lumières, Tangier"}},"video":{"src":"/video/optimized/post-atelier-dessin-maternelle-ecole-les-lumieres-tanger.mp4","poster":"/images/posts/atelier-dessin-maternelle-ecole-les-lumieres-tanger/poster.webp","width":720,"height":1280,"durationSec":30},"related":[{"path":"/maternelle-tanger","label":{"fr":"Maternelle à Tanger","ar":"التعليم الأولي بطنجة","en":"Kindergarten in Tangier"}},{"path":"/activites-parascolaires","label":{"fr":"Activités parascolaires","ar":"الأنشطة الموازية","en":"Extracurricular activities"}},{"path":"/inscription-ecole-tanger","label":{"fr":"Inscriptions 2026-2027","ar":"التسجيل 2026-2027","en":"Admissions 2026-2027"}}],"engagement":{"likes":21,"comments":1,"views":772,"checkedAt":"2026-12-22"},"keywords":["atelier peinture maternelle Tanger","activité créative maternelle","الرسم للأطفال طنجة"],"text":{"fr":{"title":"Atelier peinture en maternelle aux Lumières, Tanger","description":"En vidéo : les enfants de maternelle des Lumières à Tanger découvrent la peinture, les couleurs et le pinceau. Un atelier pour apprendre par l’expérience.","h1":"Petites mains, grande créativité : l’atelier peinture","intro":"Le 25 novembre 2026, les enfants de maternelle du Groupe Scolaire Les Lumières, école privée trilingue à Tanger, ont pris leurs pinceaux. Peinture à l’eau, feuilles de couleur et beaucoup de concentration : la vidéo publiée sur Instagram montre un atelier où chaque enfant crée à son rythme.","sections":[{"h2":"Que font les enfants pendant l’atelier peinture ?","body":["Assis autour des tables de la classe, les enfants trempent leur pinceau, choisissent leurs couleurs et peignent sur de grandes feuilles. Certains mélangent les teintes, d’autres remplissent soigneusement une forme. Chacun repart avec une œuvre qui lui ressemble."]},{"h2":"Pourquoi la peinture est-elle utile en maternelle ?","body":["La vidéo résume les objectifs : apprendre par l’expérience, découvrir le monde des couleurs, développer la concentration et les habiletés, et laisser libre cours à l’imagination. Tenir un pinceau prépare aussi la main à l’écriture."]},{"h2":"Comment l’école accompagne-t-elle la créativité ?","body":["Aux Lumières, les arts font partie du quotidien en maternelle et se prolongent dans les activités parascolaires. Le message de l’école : accueillir la créativité des enfants aujourd’hui pour éclairer le chemin de leurs rêves demain."]}],"faq":[{"question":"Les enfants de maternelle font-ils des activités artistiques ?","answer":"Oui. La peinture, le dessin et les ateliers créatifs font partie des activités régulières en maternelle aux Lumières."},{"question":"À partir de quel âge l’école accueille-t-elle les enfants ?","answer":"Dès la maternelle, jusqu’au lycée. Les inscriptions 2026-2027 sont ouvertes."}]},"ar":{"title":"ورشة الرسم في التعليم الأولي بمدرسة الأنوار بطنجة","description":"بالفيديو: أطفال التعليم الأولي في مدرسة الأنوار بطنجة يكتشفون الرسم والألوان والفرشاة، في ورشة للتعلّم من خلال التجربة.","h1":"بأنامل صغيرة وإبداع كبير: ورشة الرسم","intro":"يوم 25 نونبر 2026، أمسك أطفال التعليم الأولي في مجموعة مدارس الأنوار، المدرسة الخصوصية الثلاثية اللغة بطنجة، بفرشاتهم. ألوان مائية وأوراق ملوّنة وكثير من التركيز: يعرض الفيديو المنشور على إنستغرام ورشة يبدع فيها كل طفل على طريقته.","sections":[{"h2":"ماذا يفعل الأطفال خلال ورشة الرسم؟","body":["حول طاولات القسم، يغمس الأطفال فرشاتهم ويختارون ألوانهم ويرسمون على أوراق كبيرة. بعضهم يمزج الألوان، وآخرون يملؤون شكلاً بعناية. ويخرج كل طفل بعمل يشبهه."]},{"h2":"لماذا يفيد الرسم في التعليم الأولي؟","body":["يلخّص الفيديو الأهداف: نتعلّم من خلال التجربة، نكتشف عالم الألوان، ننمّي التركيز والمهارات، ونطلق العنان للخيال. كما أن الإمساك بالفرشاة يهيّئ اليد للكتابة."]},{"h2":"كيف ترافق المدرسة إبداع الأطفال؟","body":["في مدرسة الأنوار، الفنون جزء من الحياة اليومية في التعليم الأولي، وتمتد إلى الأنشطة الموازية. ورسالة المدرسة: نحتضن إبداعهم اليوم، ونضيء طريق أحلامهم غداً."]}],"faq":[{"question":"هل يمارس أطفال التعليم الأولي أنشطة فنية؟","answer":"نعم. الرسم والتلوين والورشات الإبداعية جزء من الأنشطة المنتظمة في التعليم الأولي بمدرسة الأنوار."},{"question":"من أي سن تستقبل المدرسة الأطفال؟","answer":"من التعليم الأولي إلى الثانوي. التسجيل للموسم 2026-2027 مفتوح."}]},"en":{"title":"Kindergarten painting workshop at Les Lumières, Tangier","description":"Video: Les Lumières kindergarten children in Tangier discover painting, colours and the brush. A workshop to learn by doing.","h1":"Little hands, big creativity: the painting workshop","intro":"On 25 November 2026, kindergarten children at Groupe Scolaire Les Lumières, a trilingual private school in Tangier, picked up their brushes. Watercolours, coloured paper and lots of focus: the video posted on Instagram shows a workshop where each child creates at their own pace.","sections":[{"h2":"What do children do in the painting workshop?","body":["Seated around the classroom tables, the children dip their brushes, choose their colours and paint on large sheets. Some mix shades, others carefully fill in a shape. Each one leaves with a piece of work that is truly theirs."]},{"h2":"Why is painting useful in kindergarten?","body":["The video sums up the goals: learning by doing, discovering the world of colours, building concentration and skills, and letting imagination run free. Holding a brush also prepares the hand for writing."]},{"h2":"How does the school support creativity?","body":["At Les Lumières, the arts are part of daily life in kindergarten and continue in extracurricular activities. The school’s message: nurture children’s creativity today to light the way to their dreams tomorrow."]}],"faq":[{"question":"Do kindergarten children do art activities?","answer":"Yes. Painting, drawing and creative workshops are regular activities in kindergarten at Les Lumières."},{"question":"From what age does the school welcome children?","answer":"From kindergarten to high school. Admissions for 2026-2027 are open."}]}}},
  // ── Reel DfxBU9aAzdC (2026-11-15) — English and the five senses, original audio.
  {"slug":"anglais-les-cinq-sens-ecole-les-lumieres-tanger","date":"2026-11-15","type":"reel","instagramUrl":"https://www.instagram.com/p/DfxBU9aAzdC/","cover":{"src":"/images/posts/anglais-les-cinq-sens-ecole-les-lumieres-tanger/poster.webp","src640":"/images/posts/anglais-les-cinq-sens-ecole-les-lumieres-tanger/poster-640.webp","width":720,"height":1280,"alt":{"fr":"Élève des Lumières tenant une carte « This is my… » pendant un cours d’anglais sur les sens","ar":"تلميذ في مدرسة الأنوار يحمل بطاقة «This is my» خلال حصة الإنجليزية عن الحواس","en":"Les Lumières pupil holding a “This is my…” card during an English lesson on the senses"}},"video":{"src":"/video/optimized/post-anglais-les-cinq-sens-ecole-les-lumieres-tanger.mp4","poster":"/images/posts/anglais-les-cinq-sens-ecole-les-lumieres-tanger/poster.webp","width":720,"height":1280,"durationSec":17},"related":[{"path":"/actualites/cambridge-young-learners-ecole-les-lumieres-tanger","label":{"fr":"Cambridge Young Learners aux Lumières","ar":"امتحانات Cambridge للصغار","en":"Cambridge Young Learners at Les Lumières"}},{"path":"/maternelle-tanger","label":{"fr":"Maternelle à Tanger","ar":"التعليم الأولي بطنجة","en":"Kindergarten in Tangier"}},{"path":"/inscription-ecole-tanger","label":{"fr":"Inscriptions 2026-2027","ar":"التسجيل 2026-2027","en":"Admissions 2026-2027"}}],"engagement":{"likes":35,"comments":2,"views":2479,"checkedAt":"2026-12-22"},"keywords":["anglais maternelle Tanger","école anglais enfants Tanger","تعلم الإنجليزية للأطفال طنجة"],"text":{"fr":{"title":"« This is me! » : l’anglais en maternelle, Tanger","description":"En vidéo : les élèves des Lumières à Tanger apprennent l’anglais en jouant avec les cinq sens. « This is my eye », « This is my mouth »… et beaucoup de rires.","h1":"« This is me! » : apprendre l’anglais avec les cinq sens","intro":"Le 15 novembre 2026, les jeunes élèves du Groupe Scolaire Les Lumières, école privée trilingue à Tanger, ont présenté une activité d’anglais pleine d’humour. Chacun tient une carte percée « This is my… » devant son visage et montre son œil, son nez ou sa bouche. La vidéo publiée sur Instagram en garde la trace.","sections":[{"h2":"Comment se passe cette activité d’anglais ?","body":["Chaque enfant fabrique une carte en papier avec la phrase « This is my… » et une petite fenêtre découpée. Il la place devant son visage pour montrer une partie du corps et dit la phrase en anglais. Le jeu relie le vocabulaire aux sens : voir, sentir, goûter, entendre et toucher."]},{"h2":"Pourquoi apprendre l’anglais en jouant ?","body":["À cet âge, les enfants retiennent mieux ce qu’ils vivent. Fabriquer, montrer et dire à voix haute fixe les mots et donne confiance pour parler devant les autres."]},{"h2":"À partir de quand l’anglais est-il enseigné aux Lumières ?","body":["L’anglais commence dès la Grande Section, à raison de 3 heures par semaine, dans le cadre du programme Cambridge Preparation. Les élèves peuvent ensuite passer les examens Cambridge Young Learners."]}],"faq":[{"question":"L’école enseigne-t-elle l’anglais en maternelle ?","answer":"Oui. L’anglais commence en Grande Section, 3 heures par semaine, avec le programme Cambridge Preparation."},{"question":"À partir de quel âge l’école accueille-t-elle les enfants ?","answer":"Dès la maternelle, jusqu’au lycée. Les inscriptions 2026-2027 sont ouvertes."}]},"ar":{"title":"«This is me!»: الإنجليزية للصغار في مدرسة الأنوار","description":"بالفيديو: تلاميذ مدرسة الأنوار بطنجة يتعلّمون الإنجليزية باللعب مع الحواس الخمس: «This is my eye» و«This is my mouth» وكثير من الضحك.","h1":"«This is me!»: نتعلّم الإنجليزية مع الحواس الخمس","intro":"يوم 15 نونبر 2026، قدّم صغار مجموعة مدارس الأنوار، المدرسة الخصوصية الثلاثية اللغة بطنجة، نشاطاً ممتعاً في اللغة الإنجليزية. يحمل كل طفل بطاقة مثقوبة كُتب عليها «This is my…» أمام وجهه، ويُظهر عينه أو أنفه أو فمه. ويحفظ الفيديو المنشور على إنستغرام هذه اللحظة.","sections":[{"h2":"كيف يجري هذا النشاط؟","body":["يصنع كل طفل بطاقة ورقية فيها عبارة «This is my…» ونافذة صغيرة مقصوصة، ثم يضعها أمام وجهه ليُظهر جزءاً من جسمه ويقول الجملة بالإنجليزية. ويربط اللعب بين الكلمات والحواس: النظر والشم والتذوق والسمع واللمس."]},{"h2":"لماذا نتعلّم الإنجليزية باللعب؟","body":["في هذا السن، يحفظ الأطفال ما يعيشونه أكثر. الصنع والإظهار والقول بصوت عالٍ يثبّت الكلمات ويمنحهم الثقة للحديث أمام الآخرين."]},{"h2":"متى يبدأ تعلّم الإنجليزية في مدرسة الأنوار؟","body":["يبدأ تعلّم الإنجليزية من القسم الكبير (Grande Section)، بمعدل 3 ساعات في الأسبوع، ضمن برنامج Cambridge Preparation، ويمكن للتلاميذ بعدها اجتياز امتحانات Cambridge Young Learners."]}],"faq":[{"question":"هل تدرّس المدرسة الإنجليزية في التعليم الأولي؟","answer":"نعم. تبدأ الإنجليزية من القسم الكبير، 3 ساعات في الأسبوع، ضمن برنامج Cambridge Preparation."},{"question":"من أي سن تستقبل المدرسة الأطفال؟","answer":"من التعليم الأولي إلى الثانوي. التسجيل للموسم 2026-2027 مفتوح."}]},"en":{"title":"“This is me!”: English for young kids, Tangier","description":"Video: Les Lumières pupils in Tangier learn English by playing with the five senses. “This is my eye”, “This is my mouth”… and plenty of laughter.","h1":"“This is me!”: learning English with the five senses","intro":"On 15 November 2026, young pupils at Groupe Scolaire Les Lumières, a trilingual private school in Tangier, presented a playful English activity. Each child holds a “This is my…” card with a cut-out window in front of their face and shows an eye, nose or mouth. The video posted on Instagram captures the moment.","sections":[{"h2":"How does this English activity work?","body":["Each child makes a paper card with the phrase “This is my…” and a small cut-out window. They hold it in front of their face to show a part of the body and say the sentence in English. The game links vocabulary to the senses: sight, smell, taste, hearing and touch."]},{"h2":"Why learn English through play?","body":["At this age, children remember best what they experience. Making, showing and saying words out loud fixes the vocabulary and gives them confidence to speak in front of others."]},{"h2":"When does English start at Les Lumières?","body":["English starts in Grande Section (final kindergarten year), 3 hours a week, as part of the Cambridge Preparation programme. Pupils can then sit the Cambridge Young Learners exams."]}],"faq":[{"question":"Does the school teach English in kindergarten?","answer":"Yes. English starts in Grande Section, 3 hours a week, with the Cambridge Preparation programme."},{"question":"From what age does the school welcome children?","answer":"From kindergarten to high school. Admissions for 2026-2027 are open."}]}}},
];
