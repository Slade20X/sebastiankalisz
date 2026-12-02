export interface Partner {
  id: string;
  name: string;
  category: string;
  description: string;
  bonuses: string[];
  code: string;
  url: string;
  accentFrom: string;
  accentTo: string;
  logoLetter: string;
  ageRestricted?: boolean;
}

export interface Skin {
  id: string;
  name: string;
  weapon: string;
  image: string;
  condition: 'Factory New' | 'Minimal Wear' | 'Field-Tested' | 'Well-Worn' | 'Battle-Scarred';
  value: string;
  status: 'Aktywne' | 'Wkrótce' | 'Zakończone';
  isKnife: boolean;
  minDeposit?: string;
  participants: number;
  maxParticipants: number;
  description: string;
  rules: string[];
  entryUrl: string;
}

export interface YoutubeVideo {
  id: string;
  title: string;
  thumbnail: string;
  views: string;
  date: string;
  url: string;
}

export interface SocialStat {
  id: string;
  label: string;
  value: string;
  icon: 'discord' | 'kick' | 'youtube' | 'instagram';
  url: string;
  followers: string;
}

export const streamerConfig = {
  streamerName: 'ADONIS',
  username: '@ADONIS',
  tagline: 'CS2 • Kick • YouTube',
  avatar:
    'https://i.imgur.com/Npxhdsy.jpeg',
  logo: 'M',
  creatorCode: 'ADONIS',
  email: 'kontakt.skalisz@gmail.com',
  isLive: false,
  liveViewers: 1842,

  kickUrl: 'https://kick.com/sebastiankaliszz',
  youtubeUrl: 'https://www.youtube.com/channel/UC_AGnJ095ghPMUEQKlo7pqg',
  discordUrl: 'https://discord.gg/YKKjzxrygH',
  instagramUrl: 'https://www.instagram.com/sebastiankalisz_/',

  stats: {
    partners: '3+',
    mainGame: 'CS2',
    community: '24/7',
  },

  socialStats: [
    { id: 'discord', label: 'osób na Discordzie', value: '12,400+', icon: 'discord', url: 'https://discord.gg/YKKjzxrygH', followers: '500+' },
    { id: 'kick', label: 'obserwujących na Kick', value: '38,200+', icon: 'kick', url: 'https://kick.com/sebastiankaliszz', followers: '700+' },
    { id: 'youtube', label: 'subskrybentów YouTube', value: '54,900+', icon: 'youtube', url: 'https://www.youtube.com/channel/UC_AGnJ095ghPMUEQKlo7pqg', followers: '7,100+' },
    { id: 'instagram', label: 'obserwujących na Instagramie', value: '21,700+', icon: 'instagram', url: 'https://www.instagram.com/sebastiankalisz_/', followers: '68,700+' },
  ] satisfies SocialStat[],
};

export const partners: Partner[] = [
  {
    id: 'casehug',
    name: 'CASEHUG',
    category: 'SKRZYNIE • CASE',
    description: 'Otwieraj skrzynki CS2 z codziennymi promocjami i bonusami startowymi dla nowych użytkowników.',
    bonuses: ['20% do wpłaty', 'DARMOWE 4zł na start', 'CODZIENNE darmowe skrzynie!'],
    code: 'ADONIS',
    url: 'https://casehug.com/r/ADONIS',
    accentFrom: '#FF1F70',
    accentTo: '#7C3AED',
    logoLetter: 'C',
    ageRestricted: true,
  },
];

export const skins: Skin[] = [
  {
    id: 'Knife',
    name: '★ Knife',
    weapon: 'Knife',
    image: 'https://i.imgur.com/4CG9EsT.png',
    condition: 'Field-Tested',
    value: '1319 PLN',
    status: 'Aktywne',
    isKnife: true,
    minDeposit: '40 PLN',

    participants: 147,
    maxParticipants: 0,
    description: '★ Huntsman Knife | Gamma Doppler — emeraldowy blask fazy 2 w wykończeniu Factory New.',
    rules: ['Minimalna wpłata u partnera: 10 PLN', 'Użyj kodu ADONIS', 'Zgłoś się przyciskiem "Weź udział"'],
    entryUrl: 'https://casehug.com/r/ADONIS',
  },  {
    id: 'Knife',
    name: '★ Knife',
    weapon: 'Knife',
    image: 'https://i.imgur.com/BtR2JEs.png',
    condition: 'Field-Tested',
    value: '1313 PLN',
    status: 'Aktywne',
    isKnife: true,
    minDeposit: '20 PLN',

    participants: 147,
    maxParticipants: 0,
    description: '★ Huntsman Knife | Gamma Doppler — emeraldowy blask fazy 2 w wykończeniu Factory New.',
    rules: ['Minimalna wpłata u partnera: 10 PLN', 'Użyj kodu ADONIS', 'Zgłoś się przyciskiem "Weź udział"'],
    entryUrl: 'https://casehug.com/r/ADONIS',
  },  {
    id: 'Knife',
    name: '★ Knife',
    weapon: 'Knife',
    image: 'https://i.imgur.com/yS0WbTy.png',
    condition: 'Well-Worn',
    value: '671 PLN',
    status: 'Aktywne',
    isKnife: true,
    minDeposit: '40 PLN',

    participants: 147,
    maxParticipants: 0,
    description: '★ Huntsman Knife | Gamma Doppler — emeraldowy blask fazy 2 w wykończeniu Factory New.',
    rules: ['Minimalna wpłata u partnera: 10 PLN', 'Użyj kodu ADONIS', 'Zgłoś się przyciskiem "Weź udział"'],
    entryUrl: 'https://casehug.com/r/ADONIS',
  },  {
    id: 'Knife',
    name: '★ Knife',
    weapon: 'Knife',
    image: 'https://i.imgur.com/0WCFAxU.png',
    condition: 'Factory New',
    value: '4592 PLN',
    status: 'Aktywne',
    isKnife: true,
    minDeposit: '50 PLN',

    participants: 147,
    maxParticipants: 0,
    description: '★ Huntsman Knife | Gamma Doppler — emeraldowy blask fazy 2 w wykończeniu Factory New.',
    rules: ['Minimalna wpłata u partnera: 10 PLN', 'Użyj kodu ADONIS', 'Zgłoś się przyciskiem "Weź udział"'],
    entryUrl: 'https://casehug.com/r/ADONIS',
  },  {
    id: 'Knife',
    name: '★ Knife',
    weapon: 'Knife',
    image: 'https://i.imgur.com/UHMgOoS.png',
    condition: 'Field-Tested',
    value: '644 PLN',
    status: 'Aktywne',
    isKnife: true,
    minDeposit: '10 PLN',

    participants: 147,
    maxParticipants: 0,
    description: '★ Huntsman Knife | Gamma Doppler — emeraldowy blask fazy 2 w wykończeniu Factory New.',
    rules: ['Minimalna wpłata u partnera: 10 PLN', 'Użyj kodu ADONIS', 'Zgłoś się przyciskiem "Weź udział"'],
    entryUrl: 'https://casehug.com/r/ADONIS',
  },  {
    id: 'Gloves',
    name: '★ Gloves',
    weapon: 'Gloves',
    image: 'https://i.imgur.com/i7gQOEQ.png',
    condition: 'Field-Tested',
    value: '550 PLN',
    status: 'Aktywne',
    isKnife: true,
    minDeposit: '10 PLN',
    participants: 147,
    maxParticipants: 0,
    description: '★ Huntsman Knife | Gamma Doppler — emeraldowy blask fazy 2 w wykończeniu Factory New.',
    rules: ['Minimalna wpłata u partnera: 10 PLN', 'Użyj kodu ADONIS', 'Zgłoś się przyciskiem "Weź udział"'],
    entryUrl: 'https://casehug.com/r/ADONIS',
  },
];

export const youtubeVideos: YoutubeVideo[] = [
  {
    id: 'yt-1',
    title: 'CLUTCH 1v5 na Mirage — nie wierzyłem że to się uda',
    thumbnail: 'https://images.pexels.com/photos/9072394/pexels-photo-9072394.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    views: '182 tys. wyświetleń',
    date: '3 dni temu',
    url: 'https://www.youtube.com/@ADONIS',
  },
  {
    id: 'yt-2',
    title: 'Otwieram skrzynki do momentu wypadnięcia noża — CASEHUG',
    thumbnail: 'https://images.pexels.com/photos/7862518/pexels-photo-7862518.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    views: '96 tys. wyświetleń',
    date: '6 dni temu',
    url: 'https://www.youtube.com/@ADONIS',
  },
  {
    id: 'yt-3',
    title: 'Rozdaję Karambita widzowi — GIVEAWAY na żywo',
    thumbnail: 'https://images.pexels.com/photos/9072388/pexels-photo-9072388.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    views: '241 tys. wyświetleń',
    date: '9 dni temu',
    url: 'https://www.youtube.com/@ADONIS',
  },
];

export const streamOfflineBackground =
  'https://images.pexels.com/photos/9072216/pexels-photo-9072216.jpeg?auto=compress&cs=tinysrgb&h=650&w=1200';
