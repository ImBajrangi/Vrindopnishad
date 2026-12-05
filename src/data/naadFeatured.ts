export type PraharKey =
  | 'mangala'
  | 'shringar'
  | 'gwala'
  | 'rajbhog'
  | 'utthapan'
  | 'bhog'
  | 'sandhya'
  | 'shayana';

export interface TalhatiTrack {
  id: string;
  title: string;
  fullTitle: string;
  author: string;
  grantha: string;
  raga: string;
  prahar: PraharKey;
  durationSec: number;
  views: number;
  publishedDate: string;
  padId: string | null;
  lines: string[];
  purport: string;
  streamUrl?: string;
  embeddable?: boolean;
  embedDisabled?: boolean;
}

// Curated 8-Prahar showcase strictly verified playable_in_embed=True & public via live audit.
export const NAAD_FEATURED_TRACKS: TalhatiTrack[] = [
  {
    id: 'J7gcSQCWtks',
    embeddable: true,
    title: 'लग रही आस करूँ व्रज वास',
    fullTitle: 'लग रही आस करूँ व्रज वास | ब्रज वास पद',
    author: 'घासीराम',
    grantha: 'सामान्य पद',
    raga: 'Raga Yaman Kalyan',
    prahar: 'sandhya',
    durationSec: 62,
    views: 12627,
    publishedDate: '2021-10-12',
    padId: 'lg-rhi-aas-kru-brjvas-trhti-govrdhn-ki-men',
    lines: [
      'लग रही आस करू ब्रजवास, तरहटी गोवरधन की में ।',
      'भजन करूॅं और ध्यान धरूॅं, छैया कदमन को मैं ॥',
      'सदा करूॅं सत्संग मण्डली सन्त जनन की में॥',
      'पलकन डगर बुहार रेणुका ब्रज गलियन की मैं।',
      'शीश चढा रज अंग लिपटाउॅं, कृष्ण चरणन की मैं।',
      'करूॅं गंग स्नान मानसी, हरन अघन की मैं।',
      'अभिलाषी प्यासी रहें अंखियॉ, हरि दरशन की मैं॥',
      'भूख लगै घर घर ते भिक्षा, करूॅं द्विजन की मैं।',
      'गंगाजल में धोय भेंट करूॅं, नन्द नन्दन की मैं॥',
      'शीत प्रसादहि पाय, करूॅं शुद्धी निज तन की मैं।',
      'सेवा में मैं सदॉं रहूॅं, नही बैकुण्ठ भवन की मैं।',
      'घासीराम शरण पहुॅंचे, गिरिराज धरन की मैं॥',
    ],
    purport: 'Heartfelt yearning to dwell beneath the Kadamba groves near Govardhan and sweep Braj lanes in humble devotion.',
  },
  {
    id: 'APkKAj-uc-o',
    embeddable: true,
    title: 'हमारें माई स्यामा जू कौ राज',
    fullTitle: 'हमारें माई स्यामा जू कौ राज | श्री विट्ठल विपुल देव जी की वाणी',
    author: 'श्री विठ्ठल विपुल देव जी महाराज',
    grantha: 'श्री विट्ठल विपुल देव जी की वाणी',
    raga: 'Raga Yaman Kalyan',
    prahar: 'bhog',
    durationSec: 524,
    views: 9998,
    publishedDate: '2022-04-08',
    padId: 'humare-mai-shyama-ju-ko-raj',
    lines: [
      'हमारें माई स्यामा जू कौ राज ।',
      'जाके अधीन सदाई साँवरौ या ब्रज कौ सिरताज ॥१॥',
      'यह जोरी अविचल वृन्दावन नाहिं आन सों काज ।',
      'श्री विट्ठल विपुल बिहारिनि के बल दिन जलधर ज्यौ गाज ॥२॥',
    ],
    purport: 'Joyous proclamation of Swamini Shri Shyama Ju’s sovereign reign in eternal Vrindavan Nikunj.',
  },
  {
    id: 'KA7GDTyISIQ',
    embeddable: true,
    title: 'प्रगट्यो सब ब्रज को सिंगार',
    fullTitle: 'प्रगट्यो सब ब्रज को सिंगार | परमानंद सागर',
    author: 'श्री परमानन्द दास',
    grantha: 'परमानंद सागर',
    raga: 'Raga Sarang',
    prahar: 'rajbhog',
    durationSec: 457,
    views: 5041,
    publishedDate: '2022-06-18',
    padId: 'pragatyo-sab-vraj-ko-singaar-shri-paramanand-das-ji',
    lines: [
      'प्रगट्यो सब व्रज को सिंगार।',
      'कीरती कूख अवतरी कन्या सुन्दरता को सार॥',
      'नखसिक रूप कहाँ लों बरनो कोटिक मन बलिहार।',
      'परमानन्द वृषभानु नन्दनी जोरी नंददुलार॥',
    ],
    purport: 'Raga Sarang glorification of Shri Vrishabhanu-Nandini Adornments manifesting as the beauty of all Braj.',
  },
  {
    id: '_0tmzPGR-fA',
    embeddable: true,
    title: 'श्री गिरिराज वास में पाऊँ',
    fullTitle: 'श्री गिरिराज वास में पाऊँ | ब्रज रस पद',
    author: 'विविध रसिक संत',
    grantha: 'सामान्य पद',
    raga: 'Raga Yaman Kalyan',
    prahar: 'gwala',
    durationSec: 182,
    views: 5211,
    publishedDate: '2022-02-15',
    padId: 'shri-giriraj-bas-men-paoon-brj-tj-baikunth-n-jaoo',
    lines: [
      'श्री गिरिराज बास में पाऊॅं, ब्रज तज बैकुंठ न जाऊ ॥',
      'बिचरु मैं लता पतन में, गिरिराज तरहटी बन में ।',
      'अन्यौर जतीपुरा जन में, राधाकुण्ड गोबरधन में ।',
      'कुण्डन में कर अस्नान, करू जलपान परयो रहूॅं रजमें।',
      'दीजो प्रभु बारम्बार जनम मोय ब्रज में ॥',
      'पक्षिन में मोर बनयौ, कदमन में बास करयौ ।',
      'नेत्र सफल जब होंय, करू दरशन निज हिय हरसाऊॅं।',
    ],
    purport: 'Preference for humble residence amidst Govardhan groves, Mansi Ganga, and Radha Kund over Vaikuntha itself.',
  },
  {
    id: 'nvqSmYJSbzE',
    embeddable: true,
    title: 'बिहारी तेरे नैना रूप भरे',
    fullTitle: 'बिहारी तेरे नैना रूप भरे | श्री ललितमोहिनी देव जू की वाणी',
    author: 'श्री ललितमोहिनी देव',
    grantha: 'श्री ललितमोहिनी देव जू की वाणी',
    raga: 'Raga Bilaval',
    prahar: 'shringar',
    durationSec: 452,
    views: 3342,
    publishedDate: '2022-05-11',
    padId: 'bihari-tere-naina-roop-bhare-shri-lalitmohini-dev-shri-lalitmohini-dev-ju-ki-vani-43',
    lines: [
      'बिहारी तेरे नैंना रूप भरे।',
      'निरखि निरखि प्यारी राधे कों अनत न कहूँ टरे ॥१॥',
      'सुख कौ सार समूह किसोरी उमँगि उमँगि अंकौ भरे।',
      'श्रीललितमोहिनी की निजु जीवनि उर सों उरजि अरे ॥२॥',
    ],
    purport: 'Morning Bilaval meditation gazing upon Bihariji’s radiant eyes transfixed in eternal fondness on Shri Radhika.',
  },
  {
    id: 'e1UEMMTvPvI',
    embeddable: true,
    title: 'तुम मुख चंद चकोर ये नैना',
    fullTitle: 'तुम मुख चंद चकोर ये नैना | रसिक वाणी',
    author: 'श्री बिहारिन देव जी',
    grantha: 'रसिक वाणी',
    raga: 'Raga Yaman Kalyan',
    prahar: 'utthapan',
    durationSec: 367,
    views: 7513,
    publishedDate: '2022-08-22',
    padId: 'tuv-mukh-chnd-chkor-ye-naina',
    lines: [
      'तुव मुख चंद चकोर ये नैना|',
      'अति आरति अनुरागी लंपट भूल गई गति पलहू लगै ना॥',
      'अरबरात मिलिबे को निसिदिन मिलेइ रहत मनु कबहूँ मिलै ना|',
      'भगवत रसिक रसिक की बातै रसिक बिना कोउ समुझि सकै ना॥',
    ],
    purport: 'Devotional longing comparing eager eyes to the chakora bird ceaselessly beholding the moon-like Beloved.',
  },
  {
    id: '9pOYn6WoMss',
    embeddable: true,
    title: 'रामकृष्ण कहियै उठि भोर',
    fullTitle: 'रामकृष्ण कहियै उठि भोर | प्रातः वंदना',
    author: 'Vrindopnishad Rasik Vani',
    grantha: 'Sacred Kirtan Sanctuary',
    raga: 'Raga Vibhas',
    prahar: 'mangala',
    durationSec: 656,
    views: 7357,
    publishedDate: '2022-01-19',
    padId: null,
    lines: [],
    purport: 'Quiet dawn Brahma-Muhurta awakening chanting the divine Names.',
  },
  {
    id: 'DYoKcx0fxCI',
    embeddable: true,
    title: 'जमुना जल में है करत किलोले',
    fullTitle: 'जमुना जल में है करत किलोले | जल विहार पद',
    author: 'Vrindopnishad Rasik Vani',
    grantha: 'Sacred Kirtan Sanctuary',
    raga: 'Raga Bihag',
    prahar: 'shayana',
    durationSec: 239,
    views: 8424,
    publishedDate: '2022-11-12',
    padId: null,
    lines: [],
    purport: 'Nighttime Yamuna waterside pastime contemplation in Raga Bihag.',
  },
];
