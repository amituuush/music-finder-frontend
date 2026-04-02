// ─── Mock Data ───────────────────────────────────────────────────────────────

const ARTISTS = [
  {
    id: 'aroha-ngata',
    name: 'Aroha Ngata',
    genre: 'Indie Folk',
    tags: ['indie', 'folk', 'acoustic', 'introspective'],
    bio: 'Aroha Ngata is a New Zealand-born singer-songwriter whose music weaves together Māori influences with indie folk sensibility. Known for her ethereal vocals and intricate fingerpicking style, she has captivated audiences across the globe with intimate, story-driven songwriting. Her debut album "Tide & Shore" received widespread critical acclaim, earning comparisons to Bon Iver and Phoebe Bridgers. In 2023, Rolling Stone named her one of the "10 Artists Who Defined the Year."',
    followers: '284K',
    monthlyListeners: '1.2M',
    coverGradient: 'linear-gradient(135deg, #2D5A4E 0%, #1A3A2E 50%, #0D1E18 100%)',
    avatarBg: 'linear-gradient(135deg, #2D5A4E, #1A3A2E)',
    initials: 'AN',
    topTracks: ['tide-shore', 'golden-hour', 'monsoon-season'],
    similarArtists: ['marcello-ferreira', 'sable-vox', 'yuna-park'],
    albums: [
      { name: 'Tide & Shore', year: 2023, tracks: 11, gradient: 'linear-gradient(135deg, #2D5A4E, #1A3A2E)' },
      { name: 'Hollow Bones EP', year: 2021, tracks: 6, gradient: 'linear-gradient(135deg, #1A3A2E, #0D1E18)' }
    ]
  },
  {
    id: 'marcello-ferreira',
    name: 'Marcello Ferreira',
    genre: 'Jazz / Neo-Soul',
    tags: ['jazz', 'neo-soul', 'piano', 'instrumental'],
    bio: 'São Paulo-born pianist Marcello Ferreira blends traditional Brazilian jazz with contemporary neo-soul textures. A graduate of Berklee College of Music, his compositions are architectural in scope — each track a carefully constructed emotional landscape. His 2022 album "Cafézinho Sessions" spent 14 weeks on the Billboard Jazz chart and won a Latin Grammy for Best Jazz Album.',
    followers: '156K',
    monthlyListeners: '890K',
    coverGradient: 'linear-gradient(135deg, #3D2B1F 0%, #5C3D28 50%, #2A1A10 100%)',
    avatarBg: 'linear-gradient(135deg, #5C3D28, #2A1A10)',
    initials: 'MF',
    topTracks: ['midnight-espresso', 'cardamom', 'bossa-nova-reprise'],
    similarArtists: ['aroha-ngata', 'mirela-costa', 'yuna-park'],
    albums: [
      { name: 'Cafézinho Sessions', year: 2022, tracks: 9, gradient: 'linear-gradient(135deg, #3D2B1F, #5C3D28)' },
      { name: 'Latitude Zero', year: 2020, tracks: 12, gradient: 'linear-gradient(135deg, #2A1A10, #3D2B1F)' }
    ]
  },
  {
    id: 'sable-vox',
    name: 'Sable & Vox',
    genre: 'Dream Pop',
    tags: ['dream pop', 'shoegaze', 'atmospheric', 'ethereal'],
    bio: 'Sable & Vox is the project of Berlin-based duo Lena Schreiber and Jules Mirande. Their sound is a haze of reverb-drenched guitars, layered synths, and interlocking vocals that critics have dubbed "the most immersive listening experience of the decade." Their self-titled debut was recorded entirely in a repurposed Cold War bunker in Brandenburg, released to unanimous acclaim in 2023.',
    followers: '312K',
    monthlyListeners: '2.1M',
    coverGradient: 'linear-gradient(135deg, #1A1A3E 0%, #2D2B5E 50%, #1A1A2E 100%)',
    avatarBg: 'linear-gradient(135deg, #2D2B5E, #1A1A2E)',
    initials: 'SV',
    topTracks: ['glass-hours', 'soft-landing', 'neon-psalms'],
    similarArtists: ['aroha-ngata', 'the-crestline', 'mirela-costa'],
    albums: [
      { name: 'Sable & Vox', year: 2023, tracks: 10, gradient: 'linear-gradient(135deg, #1A1A3E, #2D2B5E)' },
      { name: 'Interiors', year: 2021, tracks: 8, gradient: 'linear-gradient(135deg, #2D2B5E, #1A1A3E)' }
    ]
  },
  {
    id: 'the-crestline',
    name: 'The Crestline',
    genre: 'Alt Rock',
    tags: ['alternative', 'rock', 'indie rock', 'post-punk'],
    bio: 'The Crestline formed in Glasgow in 2018 when childhood friends Rory McPhail and Siobhan Reilly began writing songs in a garage. What started as a two-piece has grown into a five-piece band whose anthemic, post-punk-inflected alt-rock has filled stages from King Tuts to Alexandra Palace. Their second album "Neon Psalms" debuted at #4 on the UK Albums Chart.',
    followers: '445K',
    monthlyListeners: '3.4M',
    coverGradient: 'linear-gradient(135deg, #1E3A5F 0%, #2C5282 50%, #1A2E48 100%)',
    avatarBg: 'linear-gradient(135deg, #2C5282, #1A2E48)',
    initials: 'TC',
    topTracks: ['northern-lights', 'neon-psalms', 'concrete-garden'],
    similarArtists: ['sable-vox', 'dax-holloway', 'aroha-ngata'],
    albums: [
      { name: 'Neon Psalms', year: 2023, tracks: 13, gradient: 'linear-gradient(135deg, #1E3A5F, #2C5282)' },
      { name: 'Below the Treeline', year: 2021, tracks: 10, gradient: 'linear-gradient(135deg, #1A2E48, #2C5282)' }
    ]
  },
  {
    id: 'yuna-park',
    name: 'Yuna Park',
    genre: 'R&B / Soul',
    tags: ['r&b', 'soul', 'pop', 'contemporary'],
    bio: 'Seoul-born, Los Angeles-based Yuna Park is one of the most distinctive voices in contemporary R&B. Her silky mezzo-soprano weaves through complex chord progressions that blend K-pop production sensibility with classic American soul. "Slow Burn," her breakthrough single, accumulated over 200 million streams and earned her a Grammy nomination for Best R&B Performance.',
    followers: '891K',
    monthlyListeners: '5.7M',
    coverGradient: 'linear-gradient(135deg, #3D1A2E 0%, #6B2D4E 50%, #2A1020 100%)',
    avatarBg: 'linear-gradient(135deg, #6B2D4E, #2A1020)',
    initials: 'YP',
    topTracks: ['slow-burn', 'late-night-radio', 'golden-hour'],
    similarArtists: ['aroha-ngata', 'marcello-ferreira', 'mirela-costa'],
    albums: [
      { name: 'Slow Burn', year: 2023, tracks: 12, gradient: 'linear-gradient(135deg, #3D1A2E, #6B2D4E)' },
      { name: 'Wavelength', year: 2022, tracks: 8, gradient: 'linear-gradient(135deg, #2A1020, #4A2038)' }
    ]
  },
  {
    id: 'dax-holloway',
    name: 'Dax Holloway',
    genre: 'Hip-Hop',
    tags: ['hip-hop', 'rap', 'conscious', 'lo-fi'],
    bio: 'Detroit native Dax Holloway makes the kind of hip-hop that rewards attention. His bars are dense with literary allusions, local history, and hard-won wisdom. Producer and lyricist, Dax self-records everything in his home studio on the east side of Detroit. His "Blue Monday" mixtape, released free on Bandcamp, has been downloaded over half a million times.',
    followers: '203K',
    monthlyListeners: '1.8M',
    coverGradient: 'linear-gradient(135deg, #1A1A1A 0%, #2D2D1E 50%, #1E1E0D 100%)',
    avatarBg: 'linear-gradient(135deg, #3D3D1E, #1E1E0D)',
    initials: 'DH',
    topTracks: ['blue-monday-reprise', 'concrete-garden', 'midnight-espresso'],
    similarArtists: ['the-crestline', 'sable-vox', 'yuna-park'],
    albums: [
      { name: 'Blue Monday', year: 2023, tracks: 16, gradient: 'linear-gradient(135deg, #2D2D1E, #1A1A1A)' },
      { name: 'East Side Almanac', year: 2021, tracks: 14, gradient: 'linear-gradient(135deg, #1E1E0D, #3D3D1E)' }
    ]
  },
  {
    id: 'mirela-costa',
    name: 'Mirela Costa',
    genre: 'Bossa Nova / MPB',
    tags: ['bossa nova', 'mpb', 'brazilian', 'acoustic'],
    bio: 'Rio de Janeiro-born Mirela Costa carries the torch of classic bossa nova into the 21st century. Her warm contralto voice and refined acoustic guitar work have earned her the nickname "the new Elis Regina." Mirela studied music at UFRJ and has performed at major festivals in over 30 countries, collaborating with artists from Gilberto Gil to Nick Mulvey.',
    followers: '98K',
    monthlyListeners: '670K',
    coverGradient: 'linear-gradient(135deg, #2A3D1A 0%, #3D5A28 50%, #1E2A12 100%)',
    avatarBg: 'linear-gradient(135deg, #3D5A28, #1E2A12)',
    initials: 'MC',
    topTracks: ['cardamom', 'bossa-nova-reprise', 'monsoon-season'],
    similarArtists: ['marcello-ferreira', 'aroha-ngata', 'yuna-park'],
    albums: [
      { name: 'Ipanema Sessions', year: 2022, tracks: 10, gradient: 'linear-gradient(135deg, #2A3D1A, #3D5A28)' },
      { name: 'Chuva de Verão', year: 2020, tracks: 11, gradient: 'linear-gradient(135deg, #3D5A28, #2A3D1A)' }
    ]
  }
];

const SONGS = [
  {
    id: 'tide-shore',
    title: 'Tide & Shore',
    artist: 'Aroha Ngata',
    artistId: 'aroha-ngata',
    album: 'Tide & Shore',
    year: 2023,
    duration: '4:23',
    genres: ['indie folk', 'acoustic'],
    mood: ['melancholic', 'introspective'],
    bpm: 76,
    sources: ['Spotify', 'Apple Music', 'Tidal'],
    coverGradient: 'linear-gradient(135deg, #2D5A4E 0%, #1F4035 60%, #162D26 100%)',
    saved: true
  },
  {
    id: 'midnight-espresso',
    title: 'Midnight Espresso',
    artist: 'Marcello Ferreira',
    artistId: 'marcello-ferreira',
    album: 'Cafézinho Sessions',
    year: 2022,
    duration: '5:47',
    genres: ['jazz', 'neo-soul'],
    mood: ['late night', 'smooth'],
    bpm: 92,
    sources: ['Spotify', 'Tidal', 'Qobuz'],
    coverGradient: 'linear-gradient(135deg, #3D2B1F 0%, #5C3D28 60%, #2A1A10 100%)',
    saved: false
  },
  {
    id: 'glass-hours',
    title: 'Glass Hours',
    artist: 'Sable & Vox',
    artistId: 'sable-vox',
    album: 'Sable & Vox',
    year: 2023,
    duration: '6:12',
    genres: ['dream pop', 'shoegaze'],
    mood: ['ethereal', 'dreamy'],
    bpm: 68,
    sources: ['Spotify', 'Apple Music', 'Bandcamp'],
    coverGradient: 'linear-gradient(135deg, #1A1A3E 0%, #2D2B5E 60%, #1A1A2E 100%)',
    saved: true
  },
  {
    id: 'northern-lights',
    title: 'Northern Lights',
    artist: 'The Crestline',
    artistId: 'the-crestline',
    album: 'Neon Psalms',
    year: 2023,
    duration: '3:58',
    genres: ['alt rock', 'indie rock'],
    mood: ['energetic', 'anthemic'],
    bpm: 128,
    sources: ['Spotify', 'Apple Music', 'YouTube Music'],
    coverGradient: 'linear-gradient(135deg, #1E3A5F 0%, #2C5282 60%, #1A2E48 100%)',
    saved: false
  },
  {
    id: 'slow-burn',
    title: 'Slow Burn',
    artist: 'Yuna Park',
    artistId: 'yuna-park',
    album: 'Slow Burn',
    year: 2023,
    duration: '3:41',
    genres: ['r&b', 'soul'],
    mood: ['sensual', 'smooth'],
    bpm: 85,
    sources: ['Spotify', 'Apple Music', 'Tidal'],
    coverGradient: 'linear-gradient(135deg, #3D1A2E 0%, #6B2D4E 60%, #2A1020 100%)',
    saved: true
  },
  {
    id: 'golden-hour',
    title: 'Golden Hour',
    artist: 'Aroha Ngata',
    artistId: 'aroha-ngata',
    album: 'Tide & Shore',
    year: 2023,
    duration: '4:05',
    genres: ['indie folk', 'acoustic'],
    mood: ['hopeful', 'warm'],
    bpm: 82,
    sources: ['Spotify', 'Apple Music', 'Bandcamp'],
    coverGradient: 'linear-gradient(135deg, #4A3000 0%, #7A5200 60%, #4A3200 100%)',
    saved: false
  },
  {
    id: 'blue-monday-reprise',
    title: 'Blue Monday Reprise',
    artist: 'Dax Holloway',
    artistId: 'dax-holloway',
    album: 'Blue Monday',
    year: 2023,
    duration: '3:22',
    genres: ['hip-hop', 'conscious rap'],
    mood: ['reflective', 'gritty'],
    bpm: 88,
    sources: ['Spotify', 'Apple Music', 'Bandcamp'],
    coverGradient: 'linear-gradient(135deg, #1E1E0A 0%, #3D3D1A 60%, #2A2A12 100%)',
    saved: false
  },
  {
    id: 'cardamom',
    title: 'Cardamom',
    artist: 'Mirela Costa',
    artistId: 'mirela-costa',
    album: 'Ipanema Sessions',
    year: 2022,
    duration: '4:51',
    genres: ['bossa nova', 'mpb'],
    mood: ['romantic', 'warm'],
    bpm: 112,
    sources: ['Spotify', 'Tidal', 'Qobuz'],
    coverGradient: 'linear-gradient(135deg, #2A3D1A 0%, #3D5A28 60%, #1E2A12 100%)',
    saved: true
  },
  {
    id: 'neon-psalms',
    title: 'Neon Psalms',
    artist: 'The Crestline',
    artistId: 'the-crestline',
    album: 'Neon Psalms',
    year: 2023,
    duration: '4:33',
    genres: ['alt rock', 'post-punk'],
    mood: ['urgent', 'intense'],
    bpm: 142,
    sources: ['Spotify', 'Apple Music', 'YouTube Music'],
    coverGradient: 'linear-gradient(135deg, #1E2A4A 0%, #2C3E6B 60%, #1A2240 100%)',
    saved: false
  },
  {
    id: 'soft-landing',
    title: 'Soft Landing',
    artist: 'Sable & Vox',
    artistId: 'sable-vox',
    album: 'Sable & Vox',
    year: 2023,
    duration: '5:28',
    genres: ['dream pop', 'ambient'],
    mood: ['peaceful', 'floating'],
    bpm: 72,
    sources: ['Spotify', 'Apple Music', 'Bandcamp'],
    coverGradient: 'linear-gradient(135deg, #1E1A3E 0%, #3A2D6E 60%, #15122A 100%)',
    saved: true
  },
  {
    id: 'late-night-radio',
    title: 'Late Night Radio',
    artist: 'Yuna Park',
    artistId: 'yuna-park',
    album: 'Slow Burn',
    year: 2023,
    duration: '4:17',
    genres: ['r&b', 'pop'],
    mood: ['nostalgic', 'late night'],
    bpm: 79,
    sources: ['Spotify', 'Apple Music', 'Tidal'],
    coverGradient: 'linear-gradient(135deg, #2A1A3E 0%, #4A2D6E 60%, #1E1228 100%)',
    saved: false
  },
  {
    id: 'concrete-garden',
    title: 'Concrete Garden',
    artist: 'Dax Holloway',
    artistId: 'dax-holloway',
    album: 'Blue Monday',
    year: 2023,
    duration: '3:55',
    genres: ['hip-hop', 'lo-fi'],
    mood: ['gritty', 'hopeful'],
    bpm: 94,
    sources: ['Spotify', 'Bandcamp'],
    coverGradient: 'linear-gradient(135deg, #2A2A1E 0%, #3D3D2A 60%, #1E1E14 100%)',
    saved: false
  },
  {
    id: 'monsoon-season',
    title: 'Monsoon Season',
    artist: 'Aroha Ngata',
    artistId: 'aroha-ngata',
    album: 'Tide & Shore',
    year: 2023,
    duration: '5:02',
    genres: ['indie folk', 'ambient'],
    mood: ['melancholic', 'atmospheric'],
    bpm: 70,
    sources: ['Spotify', 'Apple Music', 'Tidal', 'Bandcamp'],
    coverGradient: 'linear-gradient(135deg, #1A2D3E 0%, #2A4A5E 60%, #121E28 100%)',
    saved: false
  },
  {
    id: 'bossa-nova-reprise',
    title: 'Bossa Nova Reprise',
    artist: 'Mirela Costa',
    artistId: 'mirela-costa',
    album: 'Ipanema Sessions',
    year: 2022,
    duration: '3:38',
    genres: ['bossa nova', 'jazz'],
    mood: ['joyful', 'sunny'],
    bpm: 120,
    sources: ['Spotify', 'Tidal', 'Qobuz'],
    coverGradient: 'linear-gradient(135deg, #3D4A1A 0%, #5A6E28 60%, #2A3412 100%)',
    saved: false
  }
];

const COLLECTIONS = [
  {
    id: 'late-night-drives',
    name: 'Late Night Drives',
    description: 'For when the city is yours alone and the highway stretches dark ahead.',
    trackCount: 24,
    duration: '1h 42m',
    lastUpdated: '2 days ago',
    coverGradients: [
      'linear-gradient(135deg, #1A1A3E, #2D2B5E)',
      'linear-gradient(135deg, #2A1A3E, #4A2D6E)',
      'linear-gradient(135deg, #1E1A3E, #3A2D6E)',
      'linear-gradient(135deg, #1E2A4A, #2C3E6B)'
    ],
    tracks: ['glass-hours', 'soft-landing', 'late-night-radio', 'midnight-espresso', 'monsoon-season']
  },
  {
    id: 'sunday-morning-chill',
    name: 'Sunday Morning Chill',
    description: 'Slow mornings, coffee, and nowhere to be. The perfect Sunday soundtrack.',
    trackCount: 18,
    duration: '1h 15m',
    lastUpdated: '1 week ago',
    coverGradients: [
      'linear-gradient(135deg, #4A3000, #7A5200)',
      'linear-gradient(135deg, #2D5A4E, #1A3A2E)',
      'linear-gradient(135deg, #2A3D1A, #3D5A28)',
      'linear-gradient(135deg, #3D2B1F, #5C3D28)'
    ],
    tracks: ['golden-hour', 'cardamom', 'tide-shore', 'bossa-nova-reprise', 'slow-burn']
  },
  {
    id: 'rainy-day-moods',
    name: 'Rainy Day Moods',
    description: 'Rain on windows, muted light, and music that matches the weather perfectly.',
    trackCount: 21,
    duration: '1h 31m',
    lastUpdated: '3 days ago',
    coverGradients: [
      'linear-gradient(135deg, #1A2D3E, #2A4A5E)',
      'linear-gradient(135deg, #1E3A5F, #2C5282)',
      'linear-gradient(135deg, #2D5A4E, #1F4035)',
      'linear-gradient(135deg, #1A1A3E, #2D2B5E)'
    ],
    tracks: ['monsoon-season', 'glass-hours', 'northern-lights', 'tide-shore', 'soft-landing']
  },
  {
    id: 'focus-flow',
    name: 'Focus Flow',
    description: 'Instrumental and lo-fi tracks for deep work sessions and creative flow states.',
    trackCount: 31,
    duration: '2h 18m',
    lastUpdated: '5 days ago',
    coverGradients: [
      'linear-gradient(135deg, #1E1E0A, #3D3D1A)',
      'linear-gradient(135deg, #3D2B1F, #5C3D28)',
      'linear-gradient(135deg, #2A3D1A, #3D5A28)',
      'linear-gradient(135deg, #1A1A1A, #2D2D1E)'
    ],
    tracks: ['midnight-espresso', 'cardamom', 'concrete-garden', 'blue-monday-reprise', 'glass-hours']
  }
];

const FEED_ITEMS = [
  { songId: 'glass-hours',        reason: 'Because you saved Tide & Shore',        reasonType: 'saved',      badge: 'For You' },
  { songId: 'slow-burn',          reason: 'Trending in R&B this week',              reasonType: 'trending',   badge: 'Trending' },
  { songId: 'midnight-espresso',  reason: 'Because you liked Late Night Radio',     reasonType: 'liked',      badge: 'For You' },
  { songId: 'northern-lights',    reason: 'New release from The Crestline',         reasonType: 'new',        badge: 'New Release' },
  { songId: 'cardamom',           reason: 'Because you saved Glass Hours',          reasonType: 'saved',      badge: 'For You' },
  { songId: 'soft-landing',       reason: 'Popular in Dream Pop this month',        reasonType: 'genre',      badge: 'Rising' },
  { songId: 'blue-monday-reprise',reason: "Editor's Pick: Best of Hip-Hop 2023",   reasonType: 'editorial',  badge: 'Editorial' },
  { songId: 'monsoon-season',     reason: 'Because you love Aroha Ngata',           reasonType: 'artist',     badge: 'For You' },
  { songId: 'concrete-garden',    reason: 'Fans of Blue Monday Reprise also love',  reasonType: 'saved',      badge: 'Recommended' },
  { songId: 'late-night-radio',   reason: 'Top track from Yuna Park',               reasonType: 'artist',     badge: 'Top Track' }
];

const USER_PROFILE = {
  name: 'Alex Rivera',
  username: '@alexrivera',
  initials: 'AR',
  avatarGradient: 'linear-gradient(135deg, #2D5A4E, #1A3A2E)',
  savedSongs: 47,
  playlists: 4,
  following: 12,
  memberSince: 'March 2022',
  topGenres: [
    { name: 'Indie Folk',   percentage: 34, color: '#BBE1C3' },
    { name: 'Dream Pop',    percentage: 22, color: '#A7CDBD' },
    { name: 'R&B / Soul',   percentage: 18, color: '#869D7A' },
    { name: 'Jazz',         percentage: 14, color: '#91785D' },
    { name: 'Alt Rock',     percentage:  8, color: '#8B5D33' },
    { name: 'Hip-Hop',      percentage:  4, color: '#5A4030' }
  ],
  topArtists: ['aroha-ngata', 'sable-vox', 'yuna-park', 'marcello-ferreira'],
  recentlyPlayed: ['glass-hours', 'tide-shore', 'slow-burn', 'midnight-espresso', 'cardamom'],
  listeningStats: {
    minutesThisWeek: 847,
    songsDiscovered: 23,
    topDay: 'Thursday'
  }
};

// Source → badge class mapping
const SOURCE_CLASS = {
  'Spotify':      'spotify',
  'Apple Music':  'apple',
  'Tidal':        'tidal',
  'Bandcamp':     'bandcamp',
  'YouTube Music':'youtube',
  'Qobuz':        'qobuz'
};

// Reason type → dot color
const REASON_COLOR = {
  saved:     '#BBE1C3',
  trending:  '#91785D',
  liked:     '#A7CDBD',
  new:       '#BBE1C3',
  genre:     '#869D7A',
  editorial: '#869D7A',
  artist:    '#A7CDBD'
};
