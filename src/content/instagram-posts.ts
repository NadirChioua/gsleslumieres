// ═══════════════════════════════════════════════════════════════
// Instagram → site: every Reel / Carousel published on @gs.leslumiers
// becomes an article page at /actualites/<slug>/ (FR), /ar/…, /en/….
// How to add a post: docs/INSTAGRAM-TO-SITE.md
// ═══════════════════════════════════════════════════════════════
import { SCHOOL_MEDIA } from '@/lib/media';
import { SCHOOL_IMAGES } from '@/lib/school-images';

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
  text: L10n<PostText>;
}

export const INSTAGRAM_POSTS: InstagramPost[] = [
  // DEMO (draft): built only from media already on the site, to test the template on a preview.
  // Delete it when the first real Instagram post is added.
  {
    slug: 'sport-a-l-ecole-les-lumieres-tanger',
    date: '2026-12-17',
    type: 'reel',
    draft: true,
    cover: {
      src: SCHOOL_IMAGES.activities.sport,
      width: 1280,
      height: 960,
      alt: {
        fr: "Élèves pendant une activité sportive encadrée au Groupe Scolaire Les Lumières à Tanger",
        ar: 'تلاميذ خلال نشاط رياضي مؤطَّر في مجموعة مدارس الأنوار بطنجة',
        en: 'Pupils during a supervised sports activity at Groupe Scolaire Les Lumières in Tangier',
      },
    },
    video: { src: SCHOOL_MEDIA.sport.src, poster: SCHOOL_IMAGES.activities.sport, width: 1280, height: 720, durationSec: 30 },
    related: [
      { path: '/activites-parascolaires', label: { fr: 'Activités parascolaires', ar: 'الأنشطة الموازية', en: 'Extracurricular activities' } },
      { path: '/primaire-prive-tanger', label: { fr: 'Primaire privé à Tanger', ar: 'الابتدائي الخصوصي بطنجة', en: 'Private primary school in Tangier' } },
      { path: '/inscription-ecole-tanger', label: { fr: 'Inscriptions 2026-2027', ar: 'التسجيل 2026-2027', en: 'Admissions 2026-2027' } },
    ],
    keywords: ['sport école Tanger', 'activités sportives école privée Tanger'],
    text: {
      fr: {
        title: 'Le sport à l’école Les Lumières Tanger (vidéo)',
        description:
          'En vidéo : une séance de sport encadrée au Groupe Scolaire Les Lumières, école privée trilingue à Tanger. Discipline, énergie et esprit d’équipe.',
        h1: 'Le sport à l’école Les Lumières : une séance en vidéo',
        intro:
          'Au Groupe Scolaire Les Lumières, école privée trilingue à Tanger, le sport fait partie du quotidien des élèves. Cette courte vidéo montre une séance encadrée dans l’enceinte de l’école.',
        sections: [
          {
            h2: 'Pourquoi le sport est-il important à l’école ?',
            body: [
              'Bouger chaque semaine aide les enfants à mieux se concentrer en classe, à gérer leur énergie et à prendre confiance en eux. Les séances sont pensées pour chaque âge, de la maternelle au lycée.',
              'Le sport apprend aussi des règles simples : écouter, attendre son tour, encourager ses camarades et accepter de perdre comme de gagner.',
            ],
          },
          {
            h2: 'Comment les séances sont-elles encadrées ?',
            body: [
              'Les activités se déroulent dans l’établissement, sous la responsabilité de l’équipe pédagogique. Les parents savent où se trouvent leurs enfants et qui les accompagne.',
              'Chaque année, le cross-country de l’école réunit les élèves autour de l’esprit sportif et du dépassement de soi.',
            ],
          },
          {
            h2: 'Quelles autres activités les élèves pratiquent-ils ?',
            body: [
              'Le sport s’ajoute au théâtre, à la musique, aux arts et aux sorties scolaires. Chaque élève peut ainsi trouver l’activité où il s’épanouit le plus.',
            ],
          },
        ],
        faq: [
          {
            question: 'Le sport fait-il partie du programme aux Lumières ?',
            answer:
              'Oui. Des séances encadrées ont lieu au sein de l’école, et un cross-country est organisé chaque année.',
          },
          {
            question: 'Où se trouve le Groupe Scolaire Les Lumières ?',
            answer: 'L’école se trouve à Tanger, au quartier Val Fleuri. Les inscriptions 2026-2027 sont ouvertes.',
          },
        ],
      },
      ar: {
        title: 'الرياضة في مدرسة الأنوار بطنجة (فيديو)',
        description:
          'بالفيديو: حصة رياضية مؤطَّرة في مجموعة مدارس الأنوار، مدرسة خصوصية ثلاثية اللغة بطنجة. انضباط وحيوية وروح الفريق.',
        h1: 'الرياضة في مدرسة الأنوار: حصة بالفيديو',
        intro:
          'في مجموعة مدارس الأنوار، المدرسة الخصوصية الثلاثية اللغة بطنجة، الرياضة جزء من يوم التلميذ. يعرض هذا الفيديو القصير حصة رياضية مؤطَّرة داخل المدرسة.',
        sections: [
          {
            h2: 'لماذا الرياضة مهمة في المدرسة؟',
            body: [
              'الحركة كل أسبوع تساعد الأطفال على التركيز في القسم وتنظيم طاقتهم وبناء ثقتهم بأنفسهم. الحصص مصمَّمة لكل سن، من التعليم الأولي إلى الثانوي.',
              'وتعلّم الرياضة قواعد بسيطة: الإنصات، وانتظار الدور، وتشجيع الزملاء، وتقبّل الخسارة كما الفوز.',
            ],
          },
          {
            h2: 'كيف تُؤطَّر الحصص الرياضية؟',
            body: [
              'تجري الأنشطة داخل المؤسسة وتحت مسؤولية الفريق التربوي، فيعرف الآباء أين أبناؤهم ومن يرافقهم.',
              'وكل سنة يجمع العدْو الريفي للمدرسة التلاميذَ حول الروح الرياضية وتجاوز الذات.',
            ],
          },
          {
            h2: 'ما الأنشطة الأخرى التي يمارسها التلاميذ؟',
            body: ['تنضاف الرياضة إلى المسرح والموسيقى والفنون والخرجات المدرسية، ليجد كل تلميذ النشاط الذي يتألق فيه.'],
          },
        ],
        faq: [
          {
            question: 'هل الرياضة جزء من البرنامج في مدرسة الأنوار؟',
            answer: 'نعم. تُنظَّم حصص مؤطَّرة داخل المدرسة، وعدْو ريفي كل سنة.',
          },
          {
            question: 'أين توجد مجموعة مدارس الأنوار؟',
            answer: 'توجد المدرسة في طنجة، بحي فال فلوري. التسجيل للموسم 2026-2027 مفتوح.',
          },
        ],
      },
      en: {
        title: 'Sport at Les Lumières school, Tangier (video)',
        description:
          'Video: a supervised sports session at Groupe Scolaire Les Lumières, a trilingual private school in Tangier. Discipline, energy and team spirit.',
        h1: 'Sport at Les Lumières: a session on video',
        intro:
          'At Groupe Scolaire Les Lumières, a trilingual private school in Tangier, sport is part of pupils’ everyday life. This short video shows a supervised session inside the school.',
        sections: [
          {
            h2: 'Why does sport matter at school?',
            body: [
              'Moving every week helps children focus in class, manage their energy and build confidence. Sessions are designed for each age, from kindergarten to high school.',
              'Sport also teaches simple rules: listen, wait your turn, cheer on classmates, and accept losing as well as winning.',
            ],
          },
          {
            h2: 'How are the sessions supervised?',
            body: [
              'Activities take place on the school grounds, under the responsibility of the teaching team, so parents know where their children are and who is with them.',
              'Every year, the school cross-country run brings pupils together around team spirit and pushing their limits.',
            ],
          },
          {
            h2: 'What other activities do pupils take part in?',
            body: ['Sport sits alongside theatre, music, arts and school trips, so every pupil can find the activity where they shine.'],
          },
        ],
        faq: [
          {
            question: 'Is sport part of the programme at Les Lumières?',
            answer: 'Yes. Supervised sessions take place at school, and a cross-country run is held every year.',
          },
          {
            question: 'Where is Groupe Scolaire Les Lumières?',
            answer: 'The school is in Tangier, in the Val Fleuri district. Admissions for 2026-2027 are open.',
          },
        ],
      },
    },
  },
  // DEMO carousel (draft), from photos already on the site. Delete with the demo above.
  {
    slug: 'sortie-scolaire-les-lumieres-tanger-en-images',
    date: '2026-12-16',
    type: 'carousel',
    draft: true,
    cover: {
      src: SCHOOL_IMAGES.activities.trip1,
      width: 1280,
      height: 576,
      alt: { fr: 'Élèves des Lumières en sortie scolaire', ar: 'تلاميذ الأنوار في خرجة مدرسية', en: 'Les Lumières pupils on a school trip' },
    },
    images: [
      { src: SCHOOL_IMAGES.activities.trip1, width: 1280, height: 576, alt: { fr: 'Élèves des Lumières en sortie scolaire', ar: 'تلاميذ الأنوار في خرجة مدرسية', en: 'Les Lumières pupils on a school trip' } },
      { src: SCHOOL_IMAGES.activities.trip2, width: 1600, height: 720, alt: { fr: 'Groupe d’élèves pendant une sortie des Lumières', ar: 'مجموعة من التلاميذ خلال خرجة للأنوار', en: 'A group of pupils during a Les Lumières trip' } },
      { src: SCHOOL_IMAGES.activities.trip3, width: 1280, height: 576, alt: { fr: 'Découverte en plein air pendant une sortie scolaire', ar: 'اكتشاف في الهواء الطلق خلال خرجة مدرسية', en: 'Outdoor discovery during a school trip' } },
    ],
    related: [
      { path: '/activites-parascolaires', label: { fr: 'Activités parascolaires', ar: 'الأنشطة الموازية', en: 'Extracurricular activities' } },
      { path: '/inscription-ecole-tanger', label: { fr: 'Inscriptions 2026-2027', ar: 'التسجيل 2026-2027', en: 'Admissions 2026-2027' } },
    ],
    keywords: ['sortie scolaire Tanger', 'voyage scolaire école privée Tanger'],
    text: {
      fr: {
        title: 'Sortie scolaire des Lumières en images | Tanger',
        description: 'En images : une sortie scolaire des élèves du Groupe Scolaire Les Lumières, école privée trilingue à Tanger. Trois sorties sont organisées chaque année.',
        h1: 'Sortie scolaire des Lumières : les souvenirs en images',
        intro: 'Découvrir, apprendre et partager hors de la classe : voici quelques images d’une sortie scolaire des élèves du Groupe Scolaire Les Lumières à Tanger.',
        sections: [
          {
            h2: 'Combien de sorties scolaires l’école organise-t-elle ?',
            body: ['Les Lumières organise trois sorties par an : une régionale, une nationale et une internationale. Chaque sortie permet aux élèves de découvrir un lieu, d’apprendre autrement et de créer des souvenirs avec leurs camarades et leurs enseignants.'],
          },
          {
            h2: 'Qu’apportent les sorties aux élèves ?',
            body: ['Une sortie complète ce qui est vu en classe. Les élèves observent, posent des questions et apprennent à vivre en groupe, dans le respect des règles et des autres.'],
          },
        ],
        faq: [{ question: 'Les sorties font-elles partie de la vie scolaire aux Lumières ?', answer: 'Oui, trois sorties sont organisées chaque année : régionale, nationale et internationale.' }],
      },
      ar: {
        title: 'خرجة مدرسية لمدرسة الأنوار بالصور | طنجة',
        description: 'بالصور: خرجة مدرسية لتلاميذ مجموعة مدارس الأنوار، مدرسة خصوصية ثلاثية اللغة بطنجة. ثلاث خرجات تُنظَّم كل سنة.',
        h1: 'خرجة مدرسية للأنوار: ذكريات بالصور',
        intro: 'الاكتشاف والتعلّم والمشاركة خارج القسم: هذه بعض صور خرجة مدرسية لتلاميذ مجموعة مدارس الأنوار بطنجة.',
        sections: [
          {
            h2: 'كم خرجة مدرسية تنظّمها المدرسة؟',
            body: ['تنظّم مدرسة الأنوار ثلاث خرجات في السنة: جهوية ووطنية ودولية. تتيح كل خرجة للتلاميذ اكتشاف مكان جديد والتعلّم بطريقة مختلفة وصنع ذكريات مع زملائهم وأساتذتهم.'],
          },
          {
            h2: 'ماذا تضيف الخرجات للتلاميذ؟',
            body: ['تكمّل الخرجة ما يُدرَس في القسم. يلاحظ التلاميذ ويطرحون الأسئلة ويتعلّمون العيش في مجموعة مع احترام القواعد والآخرين.'],
          },
        ],
        faq: [{ question: 'هل الخرجات جزء من الحياة المدرسية في الأنوار؟', answer: 'نعم، تُنظَّم ثلاث خرجات كل سنة: جهوية ووطنية ودولية.' }],
      },
      en: {
        title: 'Les Lumières school trip in pictures | Tangier',
        description: 'In pictures: a school trip with pupils of Groupe Scolaire Les Lumières, a trilingual private school in Tangier. Three trips are organised every year.',
        h1: 'Les Lumières school trip: memories in pictures',
        intro: 'Discovering, learning and sharing outside the classroom: here are a few pictures from a school trip with pupils of Groupe Scolaire Les Lumières in Tangier.',
        sections: [
          {
            h2: 'How many school trips does the school organise?',
            body: ['Les Lumières organises three trips a year: a regional, a national and an international one. Each trip lets pupils discover a new place, learn differently and make memories with classmates and teachers.'],
          },
          {
            h2: 'What do trips bring to pupils?',
            body: ['A trip builds on what is taught in class. Pupils observe, ask questions and learn to live as a group, respecting rules and others.'],
          },
        ],
        faq: [{ question: 'Are trips part of school life at Les Lumières?', answer: 'Yes, three trips are organised every year: regional, national and international.' }],
      },
    },
  },
];
