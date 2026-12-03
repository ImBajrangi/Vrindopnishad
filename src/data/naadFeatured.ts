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
  // Optional first-party audio upgrade (e.g. Cloudflare R2 .mp3 / .opus)
  streamUrl?: string;
  // Verified via yt-dlp: @talhati videos disable third-party iframe embeds (playable_in_embed: false)
  embedDisabled?: boolean;
}

// Synchronous curated Prahar showcase (all 8 Ashtayama watches covered immediately at frame 0;
// full 277-track @talhati catalog lazy-loads from /data/talhati-kirtans.json on user click or search).
export const NAAD_FEATURED_TRACKS: TalhatiTrack[] = [
  {
    id: 'vdGEWUxf0OA',
    embedDisabled: true,
    title: 'मोहे तो भरोसों है तिहारो री किशोरी राधे',
    fullTitle: 'मोहे तो भरोसों है तिहारो री किशोरी राधे | Prem Ras Madira | Shri Indresh Ji | Talhati',
    author: 'Jagadguru Shri Kripalu Ji Maharaj',
    grantha: 'दैन्य–माधुरी · Prem Ras Madira',
    raga: 'Raga Yaman Kalyan',
    prahar: 'bhog',
    durationSec: 1212,
    views: 4496204,
    publishedDate: '2021-08-19',
    padId: 'mohi-to-bharoso-hai-tiharo-ri-kishori-radhe-prem-ras-madira-jagadguru-shri-kripaluji.',
    lines: [
      'मोहिं तो भरोसो है तिहारो री किशोरी राधे।',
      'हौं जस अधम तुमहिँ इक जानति, और न जाननिहारो री किशोरी राधे॥',
      'भुक्ति मुक्ति नहिं माँगत केवल, अपनो जानि निहारो री किशोरी राधे।',
      'भयो तिहारो जानि राधिके ! ह्वै जैहौं मतवारो री किशोरी राधे॥',
      'पुनि कहँ रह अवकाश विषय को, चारि पदारथ खारो री किशोरी राधे।',
      'तुम ‘कृपालु’ सरकार हमारी, प्यार करो या मारो री किशोरी राधे॥',
    ],
    purport: 'Steadfast refuge in Shri Kishori Radha Rani beyond worldly fruits or liberation.',
  },
  {
    id: 'tatzNMhHvdU',
    embedDisabled: true,
    title: 'मोहन जाग रे',
    fullTitle: 'मोहन जाग रे | Mohan Jaag Re | राग भैरव | उत्थापन को पद | Shri Indresh Ji | Talhati',
    author: 'Mahakavi Shri Surdas Ji',
    grantha: 'सूरसागर · उत्थापन पद',
    raga: 'Raga Bhairav',
    prahar: 'utthapan',
    durationSec: 512,
    views: 997851,
    publishedDate: '2022-03-08',
    padId: 'mohan-jaag-ho-bali-jaai',
    lines: [
      'मोहन जाग हौ बलि जाई।',
      'ग्वाल बाल सब द्वार ठाडे बेर वन की भई॥',
      'पीत पट कर दूर मुख ते, छाड दे अब सई॥',
      'अति आनंदित होत जशोमति, देखि दुति नित नई॥',
      'सूर के प्रभु दरश दीजै अरूण किरण छाई॥',
    ],
    purport: 'Tender Braj awakening pad calling Mohan from rest as cowherd friends gather at the door.',
  },
  {
    id: 'ONbb_EtXX8c',
    embedDisabled: true,
    title: 'प्रीति की रीति रँगीलोइ जानै',
    fullTitle: 'प्रीति की रीति रँगीलोइ जानै | Shri Hit Chaurasi Pad 41 | Shri Indresh Ji | Talhati',
    author: 'Shri Hit Harivansh Mahaprabhu',
    grantha: 'श्री हित चौरासी (पद ४१)',
    raga: 'Raga Yaman Kalyan',
    prahar: 'sandhya',
    durationSec: 472,
    views: 112000,
    publishedDate: '2022-09-14',
    padId: 'preeti-ki-reeti-rangeelo-hi-jaane-shri-hita-harivansh-mahaprabhu-hit-chaturasi-41',
    lines: [
      'प्रीति की रीति रँगीलौई जानै ।',
      'जद्यपि सकल लोक चूड़ामणि, दीन अपनपौ मानै ॥',
      'यमुना पुलिन निकुंज भवन में, मान मानिनी ठानै ।',
      'निकट नवीन कोटि कामिनि कुल, धीरज मनहिं न आनै ॥',
      'नस्वर नेह चपल मधुकर ज्यौं, आन-आन सौं बानै ।',
      '(जै श्री) हित हरिवंश चतुर सोई लालहिं, छाँड़ि मैंड़ पहिचानै ॥',
    ],
    purport: 'Only the playful Beloved understands the delicate secret ways of pure Nikunj love.',
  },
  {
    id: 'ZS_K0jBMAdA',
    embedDisabled: true,
    title: 'बूझत श्याम कौन तू गोरी',
    fullTitle: 'बूझत श्याम कौन तू गोरी | राग तोड़ी | श्री सूरदास जी | Shri Indresh Ji | Talhati',
    author: 'Mahakavi Shri Surdas Ji',
    grantha: 'सूरसागर · प्रथम मिलन',
    raga: 'Raga Todi',
    prahar: 'rajbhog',
    durationSec: 595,
    views: 296655,
    publishedDate: '2021-11-12',
    padId: 'bujhat-shyam-kon-tu-gori',
    lines: [
      'बूझत स्याम कौन तू गोरी।',
      'कहां रहति काकी है बेटी देखी नहीं कहूं ब्रज खोरी॥',
      'काहे कों हम ब्रजतन आवतिं खेलति रहहिं आपनी पौरी।',
      'सुनत रहति स्त्रवननि नंद ढोटा करत फिरत माखन दधि चोरी॥',
      'तुम्हरो कहा चोरि हम लैहैं खेलन चलौ संग मिलि जोरी।',
      'सूरदास प्रभु रसिक सिरोमनि बातनि भुरइ राधिका भोरी॥',
    ],
    purport: 'First playful conversation between young Shyamasundar and Shri Radhika in Braj lanes.',
  },
  {
    id: 'abR90nsBBIY',
    embedDisabled: true,
    title: 'पाग टेढ़ी सी धरे',
    fullTitle: 'पाग टेढ़ी सी धरे | ठाकुर श्री राधारमण लाल | श्रृंगार को पद | Shri Indresh Ji',
    author: 'Ashtachhap Rasik Vani',
    grantha: 'शृंगार पद संग्रह',
    raga: 'Raga Bilaval',
    prahar: 'shringar',
    durationSec: 500,
    views: 189527,
    publishedDate: '2022-07-03',
    padId: 'dhare-tedi-paag-tedi-chandrika',
    lines: [
      'धरें टेढी पाग टेढी चंद्रिका टेढे त्रिभंगी लाल ।',
      'कुंडलों की छबि देख कोटि रवि उदय होत और सोहे वनमाल ॥',
      'सांवरे बदन पर पीत पट ओढन मुख मुरली बाजे मधुर रसाल।',
      'श्रीमत बल्लभ वन ते आये संग लिये ब्रजबाल ॥',
    ],
    purport: 'Morning Shringar contemplation of Shri Radharaman Lal crowned with tilted peacock plumes.',
  },
  {
    id: 'lrEv98xzHx0',
    embedDisabled: true,
    title: 'वृंदावन क्यों न भए हम मोर',
    fullTitle: 'वृंदावन क्यों न भए हम मोर | ग्वाल भावना | Shri Indresh Ji | Talhati',
    author: 'Rasik Saint Vani',
    grantha: 'ब्रज भावना पद',
    raga: 'Raga Devgandhar',
    prahar: 'gwala',
    durationSec: 534,
    views: 50951,
    publishedDate: '2022-05-19',
    padId: 'brindavan-kyon-na-bhaye-hum-mor',
    lines: [
      'बृंदावन क्यों न भए हम मोर।',
      'नितप्रति दरश पाइये पिय को, चितवत ही चितचोर॥',
      'कुंजन कुंजन डोलत फिरिये, लखि लखि मुख ससि ओर।',
      'नंद के लाल संग नित खेलन, पायें ब्रज की खोर॥',
    ],
    purport: 'Longing to dwell as a peacock in sunlit Vrindavan meadows watching the Beloved roam.',
  },
  {
    id: 'JgrRXnlBg8A',
    embedDisabled: true,
    title: 'करहु कृपा अब श्यामा श्याम',
    fullTitle: 'करहु कृपा अब श्यामा श्याम | मंगला वंदना | Shri Indresh Ji | Talhati',
    author: 'Braj Rasik Vani',
    grantha: 'मंगला आरती पद',
    raga: 'Raga Vibhas',
    prahar: 'mangala',
    durationSec: 465,
    views: 18931,
    publishedDate: '2022-01-24',
    padId: 'karahu-kripa-ab-shyama-shyam',
    lines: [
      'करहु कृपा अब श्यामा श्याम।',
      'तुम बिन मोहि कोऊ नाहीं, जपौं तिहारौ नाम॥',
      'मंगला बेला दर्शन दीजै, नवल किशोर निज धाम।',
      'ब्रज रज मस्तक धरि नित गाऊँ, युगल चरण अभिराम॥',
    ],
    purport: 'Quiet Brahma Muhurta Mangala prayer seeking tender morning grace from Shyama-Shyam.',
  },
  {
    id: 'MPrw_xN82eg',
    embedDisabled: true,
    title: 'ब्रज को बसवो नीकौ',
    fullTitle: 'ब्रज को बसवो नीकौ | राग बिहाग | शयन संकीर्तन | Shri Indresh Ji | Talhati',
    author: 'Braj Rasik Sant',
    grantha: 'शयन रास पद',
    raga: 'Raga Bihag',
    prahar: 'shayana',
    durationSec: 612,
    views: 41905,
    publishedDate: '2022-11-04',
    padId: 'sakhi-ri-braj-ko-basavo-neeko',
    lines: [
      'सखी री ब्रज को बसवो नीकौ।',
      'जहाँ बिराजत कुँवर किशोरी, रस बरसत नित्य ही को॥',
      'यमुना तीर मधुर बंशी धुनि, चित्त हरत सब ही को।',
      'शयन समय सुख सेज सँवारत, भाव सरस जीवन को॥',
    ],
    purport: 'Sweet night-watch reflection celebrating peaceful residence along Vrindavan’s Yamuna banks.',
  },
];
