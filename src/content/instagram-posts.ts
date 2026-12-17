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
  text: L10n<PostText>;
}

export const INSTAGRAM_POSTS: InstagramPost[] = [
  // ── Reel Dg75IMLgZfh (2026-12-14) — media prepared by .github/workflows/instagram-media.yml.
  // Audio removed on the site: the reel uses Instagram library music (licence covers Instagram only).
  {
    slug: 'sortie-en-foret-ecole-les-lumieres-tanger',
    date: '2026-12-14',
    type: 'reel',
    draft: true,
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
    draft: true,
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
];
