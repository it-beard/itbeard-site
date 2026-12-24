// Language-independent site data: URLs, images, addresses.
// All human-readable text lives in content/*.md.

// Google Analytics: the id from Google's snippet for the site (src/lib/analytics.js). Empty — the
// site counts nothing, asks nothing about cookies and lets no Google address through its CSP.
export const ANALYTICS_ID = 'G-2F0C6NYP8Z'
// Google's own page on what it gets from sites that use its services — «Learn more» in the cookie bar
export const ANALYTICS_ABOUT_URL = 'https://policies.google.com/technologies/partner-sites'

// `lang` — a single code or an array for multilingual projects
export const PROJECTS = [
  {
    id: 'ciomnylos',
    url: 'https://youtube.com/@ciomnylos',
    image: '/images/ciomnylos-logo.webp',
    started: 2022,
    lang: 'be',
  },
  {
    id: 'kalasyai',
    url: 'https://kalasy.ai',
    image: '/images/kalasyai.webp',
    started: 2025,
    lang: 'be',
  },
  {
    id: 'aia',
    url: 'https://podcast.onvibe.io',
    image: '/images/onvibe.webp',
    started: 2025,
    lang: 'ru',
  },
  {
    id: 'evocode',
    url: 'https://evocoders.ai',
    image: '/images/evocode.webp',
    commercial: true,
    started: 2024,
    lang: ['ru', 'be'],
  },
  {
    id: 'setivir',
    url: 'https://setivir.art',
    image: '/images/setivir.webp',
    started: 2025,
    lang: 'be',
  },
  {
    id: 'vkl',
    url: 'https://vkl.world',
    image: '/images/vkl-logo.webp',
    started: 2022,
    lang: 'be',
  },
  {
    id: 'belarusai',
    url: 'https://telegram.me/belarusai',
    image: '/images/belarusai-logo.webp',
    started: 2023,
    lang: 'be',
  },
  {
    id: 'prabel',
    url: 'https://prabel.org/',
    image: '/images/prabel-logo.svg',
    started: 2026,
    lang: ['be', 'en'],
  },
]


// dormant projects (no `closed`) are listed first, then closed ones by close year
// `startedMonth` and `closedMonth` (1–12) are optional
// `types` — categories for the archive filter; a project may belong to several
// `lang` — a single code or an array for multilingual projects
export const ARCHIVE_PROJECTS = [
  {
    id: 'itbeard',
    image: '/images/itbeard-300.webp',
    started: 2018,
    dormant: true,
    url: 'https://youtube.com/@itbeard',
    lang: 'ru',
    types: ['video'],
  },
  {
    id: 'uladar',
    image: '/images/uladar-logo.webp',
    started: 2025,
    dormant: true,
    url: 'https://www.youtube.com/@uladarbel',
    lang: 'be',
    types: ['video', 'art'],
  },
  {
    id: 'multitrack-switcher',
    image: '/images/multitrack-switcher-logo.svg',
    started: 2023,
    startedMonth: 4,
    dormant: true,
    url: 'https://it-beard.github.io/multitrack-switcher/',
    lang: ['be', 'pl', 'en'],
    types: ['code'],
  },
  {
    id: 'formananova',
    image: '/images/formananova-logo.svg',
    started: 2026,
    closed: 2027,
    closedMonth: 1,
    hideDuration: true,
    url: 'https://formananova.itbeard.com/',
    lang: ['be', 'pl', 'en'],
    types: ['community', 'code'],
  },
  {
    id: 'lex-kartynnik',
    image: '/images/lex-kartynnik-logo.webp',
    started: 2023,
    closed: 2026,
    closedMonth: 12,
    url: 'https://www.youtube.com/channel/UCrdwRUaU3ieEf8UkSTzwT7Q',
    lang: 'en',
    types: ['video'],
  },
  {
    id: 'slam-timer',
    image: '/images/slam-timer-logo.svg',
    started: 2026,
    closed: 2026,
    hideDuration: true,
    url: 'https://timer.itbeard.com/',
    lang: ['be', 'en'],
    types: ['code'],
  },
  {
    id: 'alias',
    image: '/images/alias-bel-logo.svg',
    started: 2026,
    closed: 2026,
    hideDuration: true,
    url: 'https://alias.itbeard.com/',
    lang: 'be',
    types: ['code', 'games'],
  },
  {
    id: 'elist',
    image: '/images/elist-logo.webp',
    started: 2026,
    closed: 2026,
    hideDuration: true,
    url: 'https://elist.itbeard.com/',
    lang: ['be', 'en'],
    types: ['code'],
  },
  {
    id: 'tvoj-ai',
    image: '/images/tvoj-ai-logo.svg',
    started: 2026,
    closed: 2026,
    hideDuration: true,
    url: 'https://competence.school/',
    lang: 'be',
    types: ['education'],
  },
  {
    id: 'autaspynam',
    image: '/images/autaspynam-logo.svg',
    started: 2026,
    closed: 2026,
    hideDuration: true,
    lang: 'be',
    types: ['education'],
  },
  {
    id: 'genai-devhub',
    image: '/images/genai-devhub-logo.webp',
    started: 2025,
    closed: 2026,
    url: 'https://www.skool.com/genai-devhub-5702',
    lang: 'en',
    types: ['community', 'education'],
  },
  {
    id: 'bloggers-cms',
    image: '/images/bloggers-cms-logo.svg',
    started: 2021,
    closed: 2025,
    url: 'https://github.com/it-beard/bloggers-cms',
    lang: ['ru'],
    types: ['code'],
  },
  {
    id: 'aia-podcast',
    image: '/images/aia-logo.webp',
    started: 2023,
    closed: 2025,
    url: 'https://www.youtube.com/channel/UCxjs3aUQ9OnufZQZaCH-E4w',
    lang: 'ru',
    types: ['podcast', 'video'],
  },
  {
    // community project with a bilingual (en/ru) audience
    id: 'aia-catalog',
    image: '/images/aia-catalog-logo.webp',
    started: 2024,
    closed: 2025,
    url: 'https://awclub.github.io/catalog/',
    lang: ['ru', 'en'],
    types: ['code', 'community'],
  },
  {
    id: 'letapis',
    image: '/images/vkl-logo.webp',
    started: 2023,
    closed: 2025,
    url: 'https://github.com/it-beard/writefreely-vkl',
    lang: 'be',
    types: ['code', 'community'],
  },
  {
    id: 'nerodina',
    image: '/images/nerodina-logo.webp',
    started: 2023,
    closed: 2025,
    url: 'https://www.youtube.com/playlist?list=PLdmSK1Qzu987ZTif0PGiZEdTSCH5PlBF_',
    lang: 'ru',
    types: ['video'],
  },
  {
    id: 'dunkelsaga',
    image: '/images/dunkelsaga-logo.webp',
    started: 2025,
    closed: 2025,
    url: 'https://www.youtube.com/@dunkelsaga',
    lang: 'de',
    types: ['art'],
  },
  {
    id: 'beard-news',
    image: '/images/beard-news-logo.webp',
    started: 2022,
    closed: 2024,
    lang: 'ru',
    types: ['podcast'],
  },
  {
    id: 'imbalanced-dialogues',
    image: '/images/imbadial-logo.webp',
    started: 2024,
    closed: 2024,
    url: 'https://www.youtube.com/@imbadial',
    lang: 'en',
    types: ['podcast', 'video'],
  },
  {
    id: 'itbeard-shorts',
    image: '/images/itbeard-shorts-logo.webp',
    started: 2022,
    closed: 2023,
    hideDuration: true,
    url: 'https://www.youtube.com/playlist?list=PLhf2AM9rZ9b_DbNadCzxi7zfga9pB_3NK',
    lang: 'ru',
    types: ['video'],
  },
  {
    id: 'darkless',
    image: '/images/logo_tl.webp',
    started: 2021,
    closed: 2022,
    url: 'https://thedarkless.mave.digital/',
    lang: 'ru',
    types: ['podcast', 'video'],
  },
  {
    id: 'visual-studio',
    image: '/images/visual-studio-podcast.webp',
    started: 2019,
    closed: 2019,
    url: 'https://soundcloud.com/visualnaya-studia',
    lang: 'ru',
    types: ['podcast'],
  },
  {
    id: 'it-strana',
    image: '/images/it-strana-logo.webp',
    started: 2017,
    closed: 2019,
    lang: 'ru',
    types: ['community'],
  },
  {
    id: 'genesis',
    image: '/images/genesis_it_academy_logo.webp',
    started: 2018,
    closed: 2019,
    lang: 'ru',
    types: ['education'],
  },
  {
    // international project with a bilingual (en/ru) audience
    id: 'pushka',
    image: '/images/pushka-logo.webp',
    started: 2015,
    closed: 2018,
    lang: ['ru', 'en'],
    types: ['education', 'code'],
  },
  {
    id: 'tribute-to-xonix',
    image: '/images/tribute-to-xonix-logo.webp',
    started: 2016,
    closed: 2016,
    hideDuration: true,
    url: 'https://www.youtube.com/watch?v=w5W_BYinCXg',
    lang: 'en',
    types: ['code', 'games'],
  },
  {
    // trilingual (be/ru/en) marketplace showcase
    id: 'svarog',
    image: '/images/svarog-logo.webp',
    started: 2016,
    closed: 2016,
    hideDuration: true,
    lang: ['be', 'ru', 'en'],
    types: ['code', 'community'],
  },
  {
    id: 'svecha',
    image: '/images/svecha-logo.webp',
    started: 2016,
    closed: 2016,
    hideDuration: true,
    lang: 'ru',
    types: ['code', 'community'],
  },
  {
    id: 'physlib',
    image: '/images/physlib_logo.webp',
    started: 2010,
    closed: 2016,
    lang: 'ru',
    types: ['education', 'community', 'code'],
  },
  {
    id: 'bel-forum',
    image: '/images/bel-forum.webp',
    started: 2008,
    closed: 2010,
    lang: 'ru',
    types: ['community', 'code'],
  },
]

// Everything that lives on an itbeard.com subdomain (timer.itbeard.com, …): the /sites
// page lists it. A project gets there just by having such a `url` above; `page`/`section`
// say where its card text lives, `card` is the address of that full card.
const onItbeardDomain = (p) => Boolean(p.url) && /\.itbeard\.com$/.test(new URL(p.url).hostname)
export const SITES = [
  ...PROJECTS.map((p) => ({ ...p, page: 'index', section: 'projects', card: '/#projects' })),
  ...ARCHIVE_PROJECTS.map((p) => ({ ...p, page: 'archive', section: 'intro', card: `/archive#${p.id}` })),
].filter(onItbeardDomain)

// `icon` names an icon in src/components/Icon.jsx
export const CONTACT_LINKS = {
  email: {
    href: 'mailto:iamitbeard@gmail.com',
    text: 'iamitbeard@gmail.com',
    icon: 'at',
    color: '#E2434E',
  },
  telegram: {
    href: 'https://telegram.me/iamitbeard',
    text: 'telegram.me/iamitbeard',
    icon: 'telegram',
    color: '#2A9DD6',
  },
  whatsapp: {
    href: 'https://wa.me/itbeard',
    text: 'wa.me/itbeard',
    icon: 'whatsapp',
    color: '#25D366',
  },
  mastodon: {
    href: 'https://vkl.world/@itbeard',
    text: 'vkl.world/@itbeard',
    icon: 'mastodon',
    color: '#8c7dff',
  },
  instagram: {
    href: 'https://instagram.com/iamitbeard',
    text: 'instagram.com/iamitbeard',
    icon: 'instagram',
    color: '#E1306C',
  },
  github: {
    href: 'https://github.com/itbeard',
    text: 'github.com/itbeard',
    icon: 'github',
    color: '#e8e8e8',
  },
  linkedin: {
    href: 'https://www.linkedin.com/in/akartynnik',
    text: 'linkedin.com/in/akartynnik',
    icon: 'linkedin',
    color: '#4c9ce8',
  },
  'blog-telegram': {
    href: 'https://telegram.me/itbeard',
    text: 'telegram.me/itbeard',
    icon: 'telegram',
    color: '#2A9DD6',
  },
  'ciomnylos-telegram': {
    href: 'https://telegram.me/ciomnylos',
    text: 'telegram.me/ciomnylos',
    icon: 'telegram',
    color: '#2A9DD6',
  },
}

export const CRYPTO_WALLETS = [
  {
    coin: 'BTC',
    address: 'bc1qvr9areesmfukpphe2es2q339p42yyr7pph73ty',
  },
  {
    coin: 'ETH',
    address: '0xedd9B89632c3d0F774a1204fC8F2B9378dC17beB',
  },
  {
    coin: 'TON',
    address: 'UQC86cyjCPr_GMCMF7egShO835tgntiBGceZwVr9ilFp_14u',
  },
  {
    coin: 'USDT (ERC-20, BEP-20)',
    address: '0xedd9B89632c3d0F774a1204fC8F2B9378dC17beB',
  },
  {
    coin: 'USDT (TRC-20)',
    address: 'TUXAXsM2EEwj6Yu4ragkYDS3riwiSQMEuL',
  },
  {
    coin: 'USDT (TON)',
    address: 'UQC86cyjCPr_GMCMF7egShO835tgntiBGceZwVr9ilFp_14u',
  },
]

export const MEDIAKIT_URL =
  'https://docs.google.com/document/d/1IYkdSA9oy5wozg7wVaC673yZ2h8VG0jQVsOkjy9bVe0/edit?tab=t.0'

export const REDIRECTS = {
  mediakit: 'https://itbeard.com/assets/mediakit-itbeard_en.pdf',
  'mediakit-more': 'https://docs.google.com/document/d/1IYkdSA9oy5wozg7wVaC673yZ2h8VG0jQVsOkjy9bVe0',
  'evo-calendar':
    'https://calendar.google.com/calendar/embed?src=144869480c3c1c44b3063bfe8f4a20168383e25a13c351c0b2d35ef2b4eee971%40group.calendar.google.com&ctz=Europe%2FWarsaw',
  'evo-calendar-bel':
    'https://calendar.google.com/calendar/embed?src=300af6791f868b0c579dcd7babaf74b2601e5465c68046c27cfdfe201a35ef49%40group.calendar.google.com&ctz=Europe%2FWarsaw',
  'sponsors-discord': 'https://discord.gg/78qkQJjH2b',
}

// Vinyl collection — the /vinyl page.
// `year` is the album's own year, not the year of this particular pressing;
// `label`/`catno` are filled in only where the copy on the shelf confirms them.
// `tags` drive the filter chips; the per-record notes live in content/vinyl.md.
// `person: true` files the record under the surname of the first name on the sleeve
// (Ravel under R, James Brown under B); a band stands under its name, without «The».
const RECORDS = [
  {
    id: 'ravel-bolero',
    artist: 'Maurice Ravel · Leonard Bernstein',
    person: true,
    title: 'Boléro / La Valse / Rapsodie espagnole',
    year: 1958,
    label: 'Vinyl Passion Classical',
    catno: 'VPC 85030',
    tags: ['classic'],
  },
  {
    id: 'beethoven-emperor',
    artist: 'Ludwig van Beethoven · Wilhelm Kempff',
    person: true,
    title: 'Piano Concerto No. 5 «Emperor» / «Moonlight» Sonata',
    year: 1967,
    label: 'Deutsche Grammophon',
    catno: 'SMG-2015',
    tags: ['classic'],
  },
  {
    id: 'bremen-musicians',
    artist: 'Генадзь Гладкоў · Юры Энцін',
    person: true,
    title: 'Бременские музыканты',
    year: 1969,
    label: 'Мелодыя',
    catno: 'Д-24107-08',
    tags: ['kids'],
  },
  {
    id: 'pesniary-2',
    artist: 'Песьняры',
    title: 'Песняры II',
    year: 1974,
    label: 'Мелодыя',
    catno: '33С 04655-56',
    tags: ['bel'],
  },
  {
    id: 'pink-floyd-animals',
    artist: 'Pink Floyd',
    title: 'Animals',
    year: 1977,
    label: 'Harvest',
    tags: ['rock'],
  },
  {
    id: 'pink-floyd-the-wall',
    artist: 'Pink Floyd',
    title: 'The Wall',
    year: 1979,
    label: 'Harvest',
    tags: ['rock'],
  },
  {
    id: 'prodigy-fat-of-the-land',
    artist: 'The Prodigy',
    title: 'The Fat of the Land',
    year: 1997,
    label: 'XL Recordings',
    tags: ['electro'],
  },
  {
    id: 'massive-attack-mezzanine',
    artist: 'Massive Attack',
    title: 'Mezzanine',
    year: 1998,
    label: 'Virgin',
    tags: ['electro'],
  },
  {
    id: 'michael-jackson-number-ones',
    artist: 'Michael Jackson',
    person: true,
    title: 'Number Ones',
    year: 2003,
    label: 'Epic',
    tags: ['funk'],
  },
  {
    id: 'biaz-nazvy-zyvie-rock-n-roll',
    artist: 'Biaz Nazvy',
    title: 'Žyvie Rock-n-roll!',
    year: 2006,
    tags: ['bel', 'rock'],
  },
  {
    id: 'noize-mc-greatest-hits-2',
    artist: 'Noize MC',
    title: 'The Greatest Hits Vol. 2',
    year: 2010,
    tags: ['rock'],
  },
  {
    id: 'jmors-electricity',
    artist: 'J:Морс',
    title: 'Электричество',
    year: 2010,
    tags: ['bel', 'rock'],
  },
  {
    id: 'volski-hramadaznaustva',
    artist: 'Лявон Вольскі',
    person: true,
    title: 'Hramadaznaŭstva',
    year: 2014,
    tags: ['bel', 'rock'],
  },
  {
    id: 'phil-collins-the-singles',
    artist: 'Phil Collins',
    person: true,
    title: 'The Singles',
    year: 2016,
    label: 'Atlantic',
    catno: '603497808106',
    tags: ['rock'],
  },
  {
    id: 'frank-sinatra-ultimate-christmas',
    artist: 'Frank Sinatra',
    person: true,
    title: 'Ultimate Christmas',
    year: 2017,
    label: 'Capitol',
    tags: ['jazz'],
  },
  {
    id: 'james-brown-collected',
    artist: 'James Brown',
    person: true,
    title: 'Collected',
    year: 2020,
    label: 'Music On Vinyl',
    tags: ['funk'],
  },
  {
    id: 'pink-floyd-wembley-1974',
    artist: 'Pink Floyd',
    title: 'The Dark Side of the Moon — Live at Wembley 1974',
    year: 2023,
    label: 'Pink Floyd Records',
    tags: ['rock'],
  },
  {
    id: 'meute-jubel',
    artist: 'MEUTE',
    title: 'Jubel — Best of 10 Years',
    year: 2025,
    tags: ['electro'],
  },
]

// When a record joined the shelf: each day lists its records in the order they were added.
// Every record not listed here stood on the shelf from the first day. A new batch gets its
// own day at the bottom; the «by date added» order on /vinyl reads this.
const FIRST_DAY = '2026-09-21'
const ADDED = {
  '2026-09-28': ['prodigy-fat-of-the-land'],
  '2026-10-19': ['michael-jackson-number-ones', 'phil-collins-the-singles'],
  '2026-11-16': ['biaz-nazvy-zyvie-rock-n-roll'],
  '2026-12-15': ['massive-attack-mezzanine', 'frank-sinatra-ultimate-christmas'],
}
const ADDED_ON = Object.fromEntries(Object.entries(ADDED).flatMap(([day, ids]) => ids.map((id) => [id, day])))

export const VINYL = RECORDS.map((r) => ({
  ...r,
  added: ADDED_ON[r.id] ?? FIRST_DAY,
  image: `/images/vinyl/${r.id}.webp`,
}))

// Records being hunted for — the carousel at the top of /vinyl.
// `disc` picks a record style for the tile (see .vinyl-disc-* in main.css); `url` is where it is sold.
export const WANTED_VINYL = [
  {
    id: 'noize-mc-exit-to-the-city',
    artist: 'Noize MC',
    title: 'Выход в город',
    year: 2021,
    label: 'Noize MC Shop EU',
    format: '2LP · 180 g · clear / purple yolk',
    disc: 'yolk',
    url: 'https://noizemc.shop/products/exit-to-the-city-purple-yolk-2lp',
  },
].map((r) => ({ ...r, image: `/images/vinyl/${r.id}.webp` }))
