export interface ImageSlotConfig {
  src: string;
  alt: string;
  objectPosition?: string;
  fit?: 'cover' | 'contain';
  placeholderLabel?: string;
}

export interface HeroSlide {
  id: string;
  tag: string;
  praharId: 'shringar' | 'rajbhog' | 'sandhya' | 'mangala';
  raga: string;
  title: string;
  subtitle: string;
  verseLines: [string, string];
  verseTranslation: string;
  verseSource: string;
  ctaUrl: string;
  image: ImageSlotConfig;
}

export interface AshtayamaWatch {
  id: string;
  name: string;
  hindiName: string;
  timeRange: string;
  startHour: number;
  endHour: number;
  raga: string;
  featuredPada: string;
  mood: string;
  image: ImageSlotConfig;
}

export interface GranthaEntry {
  id: string;
  scope: 'padavali' | 'mahagranth' | 'stotra';
  title: string;
  hindiTitle: string;
  author: string;
  countLabel: string;
  ragaOrMeter: string;
  sampleVerse: string;
  transliteration: string;
  purport: string;
  pathUrl: string;
  image: ImageSlotConfig;
}

export interface KrishnaArtwork {
  id: string;
  title: string;
  hindiTitle: string;
  src: string;
  alt: string;
  objectPosition?: string;
  fit?: 'cover' | 'contain';
}

export interface EcosystemProject {
  id: string;
  name: string;
  hindiName: string;
  category: string;
  domain: string;
  description: string;
  href: string;
  badge?: string;
  image: ImageSlotConfig;
}

export interface FooterColumn {
  heading: string;
  links: { label: string; href: string; external?: boolean }[];
}

export const KRISHNA_GALLERY: KrishnaArtwork[] = [
  {
    id: 'k-08',
    title: 'Kamal Akash Darshan',
    hindiTitle: 'कमल आकाश दर्शन',
    src: '/images/krishna/krishna-08.webp',
    alt: 'Joyful Bal Krishna ascending amidst white clouds and pink lotuses — Vrindopnishad',
    objectPosition: 'center 25%',
  },
  {
    id: 'l-govardhan',
    title: 'Giriraj Govardhan Leela',
    hindiTitle: 'गिरिराज गोवर्धन लीला',
    src: '/images/leela/govardhan-storm.webp',
    alt: 'Shri Krishna effortlessly lifting Govardhan Hill to shelter Braj villagers — Vrindopnishad',
    objectPosition: 'center 30%',
  },
  {
    id: 'k-05',
    title: 'Divya Prism Bansuri',
    hindiTitle: 'दिव्य वंशी आभा',
    src: '/images/krishna/krishna-05.webp',
    alt: 'Kishor Krishna with luminous halo and crystal prism rays — Vrindopnishad',
    objectPosition: 'center 22%',
  },
  {
    id: 'l-monsoon',
    title: 'Savan Varsha Anand',
    hindiTitle: 'सावन वर्षा आनंद',
    src: '/images/leela/monsoon-joy.webp',
    alt: 'Bal Krishna joyfully welcoming golden monsoon raindrops in Vrindavan — Vrindopnishad',
    objectPosition: 'center 24%',
  },
  {
    id: 'k-09',
    title: 'Venu Naad Ras',
    hindiTitle: 'वेणु नाद रस',
    src: '/images/krishna/krishna-09.webp',
    alt: 'Shri Krishna playing bansuri flute with swirling lotus ribbons — Vrindopnishad',
    objectPosition: 'center 22%',
  },
  {
    id: 'l-sunset',
    title: 'Sandhya Swarna Bansuri',
    hindiTitle: 'संध्या स्वर्ण वंशी',
    src: '/images/leela/golden-sunset.webp',
    alt: 'Shri Krishna beneath the golden Vrindavan sunset — Vrindopnishad',
    objectPosition: 'center 22%',
  },
  {
    id: 'l-raindrop',
    title: 'Bindu Vismaya Leela',
    hindiTitle: 'बिन्दु विस्मय लीला',
    src: '/images/leela/enchanted-raindrop.webp',
    alt: 'Little Krishna gazing in wonder at a sunlit leaf raindrop — Vrindopnishad',
    objectPosition: 'center 22%',
  },
  {
    id: 'l-honeybee',
    title: 'Madhukar Keli',
    hindiTitle: 'मधुकर केलि',
    src: '/images/leela/honeybee-play.webp',
    alt: 'Playful Bal Krishna watching a buzzing honeybee amidst golden flowers — Vrindopnishad',
    objectPosition: 'center 25%',
  },
  {
    id: 'l-matki',
    title: 'Makhan Matki Jhanki',
    hindiTitle: 'माखन मटकी झाँकी',
    src: '/images/leela/peeking-butter-pot.webp',
    alt: 'Mischievous Bal Krishna peeking joyfully from behind an earthen butter pot — Vrindopnishad',
    objectPosition: 'center 24%',
  },
  {
    id: 'k-12',
    title: 'Swarna Halo & Mayur',
    hindiTitle: 'स्वर्ण आभा एवं मयूर',
    src: '/images/krishna/krishna-12.webp',
    alt: 'Bal Krishna standing with bansuri flute, peacock, and golden halo — Vrindopnishad',
    objectPosition: 'center center',
    fit: 'contain',
  },
  {
    id: 'k-13',
    title: 'Morpankh Anand',
    hindiTitle: 'मोरपंख आनंद',
    src: '/images/krishna/krishna-13.webp',
    alt: 'Bal Krishna leaping joyfully amidst shimmering peacock feathers — Vrindopnishad',
    objectPosition: 'center 25%',
  },
  {
    id: 'k-14',
    title: 'Vrindavan Upavan',
    hindiTitle: 'वृन्दावन उपवन',
    src: '/images/krishna/krishna-14.webp',
    alt: 'Sparkling Bal Krishna amidst sunlit Vrindavan meadow blooms — Vrindopnishad',
    objectPosition: 'center 22%',
  },
  {
    id: 'k-04',
    title: 'Arunodaya Heart Window',
    hindiTitle: 'अरुणोदय झरोखा',
    src: '/images/krishna/krishna-04.webp',
    alt: 'Bal Krishna smiling behind golden sunrise heart-shaped misty glass — Vrindopnishad',
    objectPosition: 'center 26%',
  },
  {
    id: 'k-06',
    title: 'Pushpa Dhyan',
    hindiTitle: 'पुष्प ध्यान',
    src: '/images/krishna/krishna-06.webp',
    alt: 'Meditating Bal Krishna seated amidst pastel flowers — Vrindopnishad',
    objectPosition: 'center 22%',
  },
  {
    id: 'k-01',
    title: 'Kusum Vrishti',
    hindiTitle: 'कुसुम वृष्टि',
    src: '/images/krishna/krishna-01.webp',
    alt: 'Winking Bal Krishna surrounded by pastel spring blossoms — Vrindopnishad',
    objectPosition: 'center 22%',
  },
  {
    id: 'k-02',
    title: 'Varsha Mayur Pankh',
    hindiTitle: 'वर्षा मयूर पंख',
    src: '/images/krishna/krishna-02.webp',
    alt: 'Bal Krishna holding a rainbow peacock feather behind raindrop glass — Vrindopnishad',
    objectPosition: 'center 25%',
  },
  {
    id: 'k-03',
    title: 'Swadhyaya Kutir',
    hindiTitle: 'स्वाध्याय कुटीर',
    src: '/images/krishna/krishna-03.webp',
    alt: 'Bal Krishna smiling at sunlit reading desk — Vrindopnishad',
    objectPosition: 'center 22%',
  },
  {
    id: 'k-07',
    title: 'Utsav Pavan',
    hindiTitle: 'उत्सव पवन',
    src: '/images/krishna/krishna-07.webp',
    alt: 'Winking Bal Krishna in festive breeze with rose silk ribbons — Vrindopnishad',
    objectPosition: 'center 22%',
  },
  {
    id: 'k-10',
    title: 'Gulab Smriti',
    hindiTitle: 'गुलाब स्मृति',
    src: '/images/krishna/krishna-10.webp',
    alt: 'Winking Bal Krishna amidst pastel pink clouds — Vrindopnishad',
    objectPosition: 'center 22%',
  },
  {
    id: 'k-11',
    title: 'Path Sahayak',
    hindiTitle: 'पाठ सहायक',
    src: '/images/krishna/krishna-11.webp',
    alt: 'Bal Krishna holding digital devotional reading companion — Vrindopnishad',
    objectPosition: 'center 22%',
  },
];

export const SITE_CONTENT = {
  brand: {
    name: 'Vrindopnishad',
    hindi: 'वृन्दोपनिषद्',
    pathDomain: 'path.vrindopnishad.in',
    pathUrl: 'https://path.vrindopnishad.in/',
    tagline: 'Sacred Braj Ras & Sanatan Wisdom Sanctuary',
    copyright: '© 2026 Vrindopnishad. All rights reserved.',
  },

  nav: [
    { label: 'Services', href: '#ecosystem' },
    { label: 'Gallery', href: '#darshan-gallery' },
    { label: 'Ashtayama', href: '#ashtayama' },
    { label: 'Path', href: '#grantha-explorer' },
    { label: 'Connect', href: '#connect' },
  ],

  hero: {
    eyebrow: 'VRINDOPNISHAD · BRAJ & SANATAN PLATFORM',
    headline: 'Vrindavan, alive in verse & devotion.',
    description: 'Devotion meets Upanishadic stillness — 47,914+ Braj & Vedic verses, temple timings & six portals.',
    primaryCta: 'Open Path Sanctuary',
    secondaryCta: 'Explore Services',
    metrics: [
      { value: '47,914+', label: 'Verses' },
      { value: '6', label: 'Platforms' },
      { value: '131', label: 'Saints' },
      { value: '8', label: 'Daily Sevas' },
    ],
    slides: [
      {
        id: 'slide-cosmic-1',
        tag: 'Vrinda + Upanishad · Union',
        praharId: 'shringar',
        raga: 'Raga Bilaval',
        title: 'Vrindopnishad Sanctuary',
        subtitle: 'Where Braj bhakti meets timeless Sanskrit & Upanishadic wisdom',
        verseLines: [
          'नित्य नव वृन्दावन रस सार,',
          'सकल शास्त्र सिन्धु को आधार ॥',
        ],
        verseTranslation: 'Ever-fresh nectar of Vrindavan rasa — the silent living essence uniting every Upanishad and sacred text.',
        verseSource: 'Vrindopnishad Tradition · Braj & Vedanta',
        ctaUrl: 'https://path.vrindopnishad.in/',
        image: {
          src: '/images/krshn/vrindopnishad-digital-universe.webp',
          alt: 'Luminous prismatic Shri Krishna in cosmic Vrindavan light — Vrindopnishad',
          objectPosition: 'center 18%',
        },
      },
      {
        id: 'slide-darshan-2',
        tag: 'Vrinda · Rasik Padavali',
        praharId: 'rajbhog',
        raga: 'Raga Sarang',
        title: '15,213+ Bilingual Padas',
        subtitle: 'Read 131 saints with Laila script, IAST & Bhavarth',
        verseLines: [
          'जोई-जोई प्यारो करै सोई मोहि भावै,',
          'भावै मोहि जोई सोई-सोई करैं प्यारे ॥',
        ],
        verseTranslation: 'Whatever pleases my Beloved delights my heart; whatever pleases me, my Beloved lovingly performs.',
        verseSource: 'Shri Hit Chaurasi · Pad 1',
        ctaUrl: 'https://bhav.vrindopnishad.in/pad/joi-joi-pyaro-kare-soi-mohi-bhaave-pada-written-by-shri-hita-harivansh-mahaprabhu',
        image: {
          src: '/images/path/darshan-radhavallabh-peacock.webp',
          alt: 'Shri Radhavallabh Lal peacock feather darshan at Vrindavan',
          objectPosition: 'center 24%',
        },
      },
      {
        id: 'slide-shringar-3',
        tag: 'Vrinda · IST Temple Clock',
        praharId: 'mangala',
        raga: 'Raga Vibhas',
        title: '8-Watch Ashtayama',
        subtitle: 'Live hourly sync with Vrindavan darshan & prescribed ragas',
        verseLines: [
          'अति अनूपम अनुराग परस्पर,',
          'सुनि अभूत भूतल पर जोरी ॥',
        ],
        verseTranslation: 'Incomparable mutual love; never before seen or heard on earth is such a sacred pair.',
        verseSource: 'Shri Hit Chaurasi · Pad 3',
        ctaUrl: 'https://bhav.vrindopnishad.in/?tab=padavali',
        image: {
          src: '/images/path/darshan-mayur-mukut.webp',
          alt: 'Shri Radha Raman Lal Mayur Mukut Shringar darshan in royal sapphire silks',
          objectPosition: 'center 26%',
        },
      },
      {
        id: 'slide-upanishad-4',
        tag: 'Upanishad · Mahagranths & Sanskrit',
        praharId: 'sandhya',
        raga: 'Raga Yaman Kalyan',
        title: 'Mahagranths & Portals',
        subtitle: 'Bhagavatam, Ramayana, Gita, 84 Kos Yatra & Sanskrit study',
        verseLines: [
          'सत्यं परं धीमहि। जन्माद्यस्य यतोऽन्वयात्,',
          'इतरतश्चार्थेष्वभिज्ञः स्वराट् ॥',
        ],
        verseTranslation: 'We meditate upon that Supreme Reality from whom creation, sustenance, and dissolution eternally unfold.',
        verseSource: 'Shrimad Bhagavatam · 1.1.1',
        ctaUrl: 'https://path.vrindopnishad.in/',
        image: {
          src: '/images/leela/flute-at-sunrise.webp',
          alt: 'Shri Krishna playing the morning bansuri over Vrindavan rivers at golden sunrise',
          objectPosition: 'center 32%',
        },
      },
    ] as HeroSlide[],
  },

  ashtayama: {
    eyebrow: 'LIVE IST ASHTAYAMA WATCH',
    heading: 'Live Vrindavan Seva.',
    subtitle: 'Synced hourly to Vrindavan temple darshan & ragas.',
    watches: [
      {
        id: 'mangala',
        name: 'Mangala',
        hindiName: 'मंगला आरती',
        timeRange: '04:00 – 06:30 IST',
        startHour: 4,
        endHour: 6.5,
        raga: 'Raga Vibhas / Lalit',
        featuredPada: 'Shri Mangala Ashtakam & Brahma Muhurta Jagan',
        mood: 'Quiet dawn awakening at Vrindavan nikunj as oil lamps illuminate the sanctum.',
        image: {
          src: '/images/leela/tender-diya.webp',
          alt: 'Little Krishna gently cradling a glowing brass diya at Mangala dawn',
          objectPosition: 'center 25%',
        },
      },
      {
        id: 'shringar',
        name: 'Shringar',
        hindiName: 'शृंगार दर्शन',
        timeRange: '06:30 – 09:00 IST',
        startHour: 6.5,
        endHour: 9,
        raga: 'Raga Bilaval / Ahir Bhairav',
        featuredPada: 'Hit Chaurasi — "Joee-Joee Pyaro Kare"',
        mood: 'Fresh jasmine garlands, golden crown adornment, and morning peacock darshan.',
        image: {
          src: '/images/leela/shy-lotus-dawn.webp',
          alt: 'Bal Krishna adorned amidst fresh dawn pink lotuses during Shringar seva',
          objectPosition: 'center 24%',
        },
      },
      {
        id: 'gwala',
        name: 'Gwala',
        hindiName: 'ग्वाल लीला',
        timeRange: '09:00 – 10:30 IST',
        startHour: 9,
        endHour: 10.5,
        raga: 'Raga Devgandhar',
        featuredPada: 'Sur Sagar — Venugeet & Govardhan Leela',
        mood: 'Playful departure with Sakhas into sun-warmed green Braj meadows.',
        image: {
          src: '/images/leela/calf-embrace.webp',
          alt: 'Bal Krishna fondly embracing a gentle white Braj calf in morning light',
          objectPosition: 'center 24%',
        },
      },
      {
        id: 'rajbhog',
        name: 'Rajbhog',
        hindiName: 'राजभोग दर्शन',
        timeRange: '10:30 – 13:00 IST',
        startHour: 10.5,
        endHour: 13,
        raga: 'Raga Sarang',
        featuredPada: 'Radha Sudha Nidhi — "Yasyah Kadapi"',
        mood: 'Midday royal flute offering amidst golden yellow silk and cool kunja breezes.',
        image: {
          src: '/images/leela/makhan-handi.webp',
          alt: 'Joyful Krishna reaching the golden-hour makhan handi with Sakhas',
          objectPosition: 'center 26%',
        },
      },
      {
        id: 'utthapan',
        name: 'Utthapan',
        hindiName: 'उत्थापन',
        timeRange: '15:30 – 16:30 IST',
        startHour: 15.5,
        endHour: 16.5,
        raga: 'Raga Dhanashri / Bhimpalasi',
        featuredPada: 'Kelimal — Madhyanha-Uttara Vani',
        mood: 'Joyful afternoon awakening surrounded by fanning peacock feathers and radiant energy.',
        image: {
          src: '/images/leela/carved-door-peek.webp',
          alt: 'Mischievous Bal Krishna peeking playfully past a carved afternoon courtyard door',
          objectPosition: 'center 24%',
        },
      },
      {
        id: 'bhog',
        name: 'Bhog',
        hindiName: 'संध्या भोग',
        timeRange: '16:30 – 18:00 IST',
        startHour: 16.5,
        endHour: 18,
        raga: 'Raga Gauri',
        featuredPada: 'Nitya Yamunashtakam & Braj Swadhyaya',
        mood: 'Late-afternoon flower-adorned seating for fruits, makhan-mishri, and quiet kirtan.',
        image: {
          src: '/images/leela/butter-mischief.webp',
          alt: 'Joyful Bal Krishna sharing fresh makhan mischief with Sakhas in Vrindavan',
          objectPosition: 'center 25%',
        },
      },
      {
        id: 'sandhya',
        name: 'Sandhya',
        hindiName: 'संध्या आरती',
        timeRange: '18:00 – 20:00 IST',
        startHour: 18,
        endHour: 20,
        raga: 'Raga Yaman Kalyan',
        featuredPada: 'Chaurasi Pad — Sandhya Aarti Kirtan',
        mood: 'Twilight stardust glow echoed by conch shells, bells, and evening lamps.',
        image: {
          src: '/images/leela/firefly-glow.webp',
          alt: 'Bal Krishna cupping glowing twilight fireflies by dusk waters in Vrindavan',
          objectPosition: 'center 28%',
        },
      },
      {
        id: 'shayana',
        name: 'Shayana',
        hindiName: 'शयन दर्शन',
        timeRange: '20:00 – 04:00 IST',
        startHour: 20,
        endHour: 24,
        raga: 'Raga Bageshri / Bihag',
        featuredPada: 'Byahlo & Podhane Padavali (Shayana Kirtan)',
        mood: 'Quiet indoor bedside lamp glow and soft curtains as Vrindavan rests for the night.',
        image: {
          src: '/images/leela/moonlit-reflection.webp',
          alt: 'Serene Bal Krishna gazing at the tranquil full moon reflection at Shayana night',
          objectPosition: 'center 28%',
        },
      },
    ] as AshtayamaWatch[],
  },

  granthas: {
    eyebrow: 'PATH.VRINDOPNISHAD.IN · PREVIEW',
    heading: 'Inside Path Sanctuary.',
    subtitle: 'Authentic Braj & Sanskrit verses in Laila calligraphy.',
    entries: [
      {
        id: 'hit-chaurasi',
        scope: 'padavali',
        title: 'Shri Hit Chaurasi',
        hindiTitle: 'श्री हित चौरासी',
        author: 'Shri Hit Harivansh Mahaprabhu',
        countLabel: '84 Canonical Padas',
        ragaOrMeter: 'Raga Vibhas · Braj Bhasha',
        sampleVerse: 'जोई-जोई प्यारो करै सोई मोहि भावै।\nभावै मोहि जोई सोई-सोई करै प्यारे॥',
        transliteration: 'Joi-joi pyaro karai soi mohi bhavai | Bhavai mohi joi soi-soi karai pyare ||',
        purport:
          'Whatever brings joy to my Beloved becomes my sole delight; in mutual selfless love, two hearts move in complete sacred harmony.',
        pathUrl: 'https://path.vrindopnishad.in/',
        image: {
          src: '/images/leela/sparrow-sunrise.webp',
          alt: 'Bal Krishna playing bansuri alongside a perched morning sparrow at sunrise',
          objectPosition: 'center 22%',
        },
      },
      {
        id: 'radha-sudha-nidhi',
        scope: 'padavali',
        title: 'Radha Sudha Nidhi',
        hindiTitle: 'श्री राधा सुधा निधि',
        author: 'Shri Hit Harivansh Mahaprabhu',
        countLabel: '270 Sanskrit Shlokas',
        ragaOrMeter: 'Shardulvikridita · Sanskrit',
        sampleVerse: 'यस्याः कदापि वसनाञ्चलखेलनोत्थ-\nधन्यातिधन्यपवनेन कृतार्थमानी।',
        transliteration: 'Yasyah kadapi vasananchala-khelanottha-dhanyatidhanya-pavanena kritarthamani |',
        purport:
          'Even the slightest breeze lifting the hem of Shri Radhika’s garment fulfills the deepest longing of the liberated heart.',
        pathUrl: 'https://path.vrindopnishad.in/',
        image: {
          src: '/images/leela/cosmic-dewdrop.webp',
          alt: 'Little Krishna gazing in cosmic wonder at a prism dewdrop',
          objectPosition: 'center 24%',
        },
      },
      {
        id: 'kelimal',
        scope: 'padavali',
        title: 'Kelimal Padavali',
        hindiTitle: 'केलिमाल पद्यावली',
        author: 'Swami Haridas Ji Maharaj',
        countLabel: '110 Rasik Padas',
        ragaOrMeter: 'Dhrupad · Raga Kedar',
        sampleVerse: 'माई री सहज जोरी प्रगट भई, जु रंग की गौर-श्याम घन-दामिनि जैसे।',
        transliteration: 'Mai ri sahaj jori pragat bhai, ju rang ki gaur-shyam ghan-damini jaise |',
        purport:
          'O Sakhi, behold the effortless eternal union—luminous golden radiance paired with deep raincloud sapphire like lightning within a cloud.',
        pathUrl: 'https://path.vrindopnishad.in/',
        image: {
          src: '/images/leela/lotus-pond.webp',
          alt: 'Serene Bal Krishna amidst blooming lotus leaves at nikunj waters',
          objectPosition: 'center 28%',
        },
      },
      {
        id: 'shrimad-bhagavatam',
        scope: 'mahagranth',
        title: 'Shrimad Bhagavatam',
        hindiTitle: 'श्रीमद्भागवत महापुराण',
        author: 'Maharshi Vedavyasa',
        countLabel: '12 Skandhas · 18,000+ Shlokas',
        ragaOrMeter: 'Anushtubh · Sanskrit & Hindi',
        sampleVerse: 'सत्यं परं धीमहि।\nजन्माद्यस्य यतोऽन्वयादितरतश्चार्थेष्वभिज्ञः स्वराट्॥',
        transliteration: 'Janmady asya yato ’nvayad itaratas chartheshv abhijnah svarat | Satyam param dhimahi ||',
        purport:
          'We meditate upon that Supreme Absolute Truth from whom the creation, sustenance, and dissolution of the cosmos eternally proceed.',
        pathUrl: 'https://path.vrindopnishad.in/',
        image: {
          src: '/images/leela/peacock-feather-wonder.webp',
          alt: 'Bal Krishna reaching joyfully toward a floating iridescent peacock feather',
          objectPosition: 'center 22%',
        },
      },
      {
        id: 'valmiki-ramayana',
        scope: 'mahagranth',
        title: 'Valmiki Ramayana',
        hindiTitle: 'श्रीमद् वाल्मीकि रामायण',
        author: 'Adi Kavi Maharshi Valmiki',
        countLabel: '7 Kandas · 24,000 Shlokas',
        ragaOrMeter: 'Anushtubh Chhanda · Sanskrit',
        sampleVerse: 'तपःस्वाध्यायनिरतं तपस्वी वाग्विदां वरम्।\nनारदं परिपप्रच्छ वाल्मीकिर्मुनिपुङ्गवम्॥',
        transliteration: 'Tapah-svadhyaya-niratam tapasvi vagvidam varam | Naradam paripaprachchha Valmikir muni-pungavam ||',
        purport:
          'Devoted to austerity and sacred scriptural study, Sage Valmiki inquired of Narada, the foremost among the wise, regarding the ideal embodied dharma.',
        pathUrl: 'https://path.vrindopnishad.in/',
        image: {
          src: '/images/leela/young-rama-sunrise.webp',
          alt: 'Young Shri Rama holding the golden bow at Ayodhya palace sunrise',
          objectPosition: 'center 22%',
        },
      },
      {
        id: 'nitya-stotra',
        scope: 'stotra',
        title: 'Nitya Stotra & Aarti Sangrah',
        hindiTitle: 'नित्य स्तोत्र एवं आरती',
        author: 'Sanatan Upasana Sampradaya',
        countLabel: 'Daily Stotras · 8 Prahar Seva',
        ragaOrMeter: 'Chhanda · Morning & Sandhya',
        sampleVerse: 'कस्तूरीतिलकं ललाटपटले वक्षःस्थले कौस्तुभं।\nनासाग्रे वरमौक्तिकं करतले वेणुं करे कङ्कणम्॥',
        transliteration: 'Kasturi-tilakam lalata-patale vakshah-sthale kaustubham | Nasagre vara-mauktikam karatale venum kare kankanam ||',
        purport:
          'With musk tilak adorning His forehead, the Kaustubha gem shining upon His chest, a pearl at His nose, and the flute held lovingly in His hands—we bow to Balagopal.',
        pathUrl: 'https://path.vrindopnishad.in/',
        image: {
          src: '/images/leela/sunlit-petals.webp',
          alt: 'Joyful Bal Krishna reaching gently through sunlit morning lotus petals',
          objectPosition: 'center 22%',
        },
      },
    ] as GranthaEntry[],
  },

  ecosystem: {
    eyebrow: 'OUR PLATFORMS & SERVICES',
    heading: 'Six Living Portals.',
    subtitle: 'One connected sanctuary spanning scriptural reading, devotional art, 84 Kos yatra, satvik meals & Sanskrit learning.',
    projects: [
      {
        id: 'path',
        name: 'Vrindopnishad Path',
        hindiName: 'वृन्दोपनिषद् पाठ',
        category: 'Scripture Sanctuary',
        domain: 'path.vrindopnishad.in',
        badge: 'Flagship',
        description: '47,914+ Braj padas, Mahagranths & live IST Ashtayama.',
        href: 'https://path.vrindopnishad.in/',
        image: {
          src: '/images/leela/glowing-conch.webp',
          alt: 'Serene Shri Krishna with glowing Panchajanya conch for Vrindopnishad Path',
          objectPosition: 'center 25%',
        },
      },
      {
        id: 'vrinda-tours',
        name: 'Vrinda Tours',
        hindiName: 'वृन्दा टूर्स',
        category: 'Brij Yatra & Travels',
        domain: 'to.vrindopnishad.in',
        description: '84 Kos Braj Parikrama tours, temple darshan & stays.',
        href: 'https://to.vrindopnishad.in/',
        image: {
          src: '/images/leela/river-sunrise.webp',
          alt: 'Krishna playing morning flute beside serene Yamuna bends for Vrinda Tours',
          objectPosition: 'center 62%',
        },
      },
      {
        id: 'chitra-vrinda',
        name: 'Chitra Vrinda',
        hindiName: 'चित्र वृन्दा',
        category: 'Sacred Art Archive',
        domain: 'pic.vrindopnishad.in',
        description: 'Shri Krishna artworks, temple jhanki & curated galleries.',
        href: 'https://pic.vrindopnishad.in/',
        image: {
          src: '/images/leela/holi-celebration.webp',
          alt: 'Joyful Braj Holi gulal celebration for Chitra Vrinda Art Archive',
          objectPosition: 'center 22%',
        },
      },
      {
        id: 'bhav',
        name: 'Bhav Sanctuary',
        hindiName: 'भाव संगम',
        category: 'Daily Reflections',
        domain: 'bhav.vrindopnishad.in',
        description: 'Daily meditative Rasik quotes & festival notes.',
        href: 'https://bhav.vrindopnishad.in/',
        image: {
          src: '/images/leela/heartfelt-sunrise.webp',
          alt: 'Bal Krishna smiling warmly behind frosted sunrise glass for Bhav Sanctuary',
          objectPosition: 'center 30%',
        },
      },
      {
        id: 'foody-vrinda',
        name: 'Foody Vrinda',
        hindiName: 'फूडी वृन्दा',
        category: 'Satvik Kitchen',
        domain: 'eat.vrindopnishad.in',
        description: 'Pure satvik Braj meals & prasadam delivery.',
        href: 'https://eat.vrindopnishad.in/',
        image: {
          src: '/images/leela/golden-laddu.webp',
          alt: 'Mischievous Bal Krishna holding golden festive laddu for Foody Vrinda',
          objectPosition: 'center 24%',
        },
      },
      {
        id: 'skill-tadka',
        name: 'skillTadka',
        hindiName: 'स्किल तड़का',
        category: 'Learning Studio',
        domain: 'edu.vrindopnishad.in',
        description: 'Sanskrit & modern creative skill courses.',
        href: 'https://edu.vrindopnishad.in/',
        image: {
          src: '/images/leela/butterfly-moment.webp',
          alt: 'Curious Bal Krishna admiring a sunlit butterfly for skillTadka Learning Studio',
          objectPosition: 'center 24%',
        },
      },
    ] as EcosystemProject[],
  },

  connect: {
    eyebrow: 'STAY CONNECTED',
    heading: 'Follow Daily Darshan & Releases.',
    description: 'Join WhatsApp Darshan channels or get seasonal festival & art notes.',
    whatsappChannelUrl: 'https://whatsapp.com/channel/0029Vb6UR3Z9mrGcDXbHzA1Q',
    darshanGroupUrl: 'https://chat.whatsapp.com/LUMjP73wwyY9C1DNYeyoGu',
  },

  footer: {
    columns: [
      {
        heading: 'Path Sanctuary',
        links: [
          { label: 'Vrindopnishad Path', href: 'https://path.vrindopnishad.in/', external: true },
          { label: 'Live Ashtayama Seva', href: '#ashtayama' },
          { label: 'Grantha Preview', href: '#grantha-explorer' },
          { label: 'Krishna Gallery', href: '#darshan-gallery' },
        ],
      },
      {
        heading: 'Vrindopnishad Ecosystem',
        links: [
          { label: 'Vrinda Tours (Travels)', href: 'https://to.vrindopnishad.in/', external: true },
          { label: 'Chitra Vrinda', href: 'https://pic.vrindopnishad.in/', external: true },
          { label: 'Foody Vrinda', href: 'https://eat.vrindopnishad.in/', external: true },
          { label: 'Bhav Sanctuary', href: 'https://bhav.vrindopnishad.in/', external: true },
          { label: 'skillTadka (Edu)', href: 'https://edu.vrindopnishad.in/', external: true },
        ],
      },
      {
        heading: 'Community & Channels',
        links: [
          { label: 'Instagram', href: 'https://www.instagram.com/vrindopnishad/', external: true },
          { label: 'YouTube', href: 'https://www.youtube.com/@vrindopnishad/', external: true },
          { label: 'Facebook', href: 'https://www.facebook.com/vrindopnishad/', external: true },
          { label: 'Pinterest', href: 'https://www.pinterest.com/vrindopnishad/', external: true },
          { label: 'WhatsApp Channel', href: 'https://whatsapp.com/channel/0029Vb6UR3Z9mrGcDXbHzA1Q', external: true },
          { label: 'Daily Darshan Group', href: 'https://chat.whatsapp.com/LUMjP73wwyY9C1DNYeyoGu', external: true },
        ],
      },
    ] as FooterColumn[],
  },
};
