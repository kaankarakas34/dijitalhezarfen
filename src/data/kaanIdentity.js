import { SITE_ORIGIN } from './site.js';
import { YOUTUBE_CHANNEL_URL } from './youtubeVideos.js';

export const kaan = {
  slug: 'kaan-karakas',
  name: 'Kaan Karakaş',
  alternateName: ['Kaan Karakas', 'Dijital Hezarfen'],
  // Retain the identifier already used by the published author and article pages.
  id: `${SITE_ORIGIN}/#person-kaan-karakas`,
  portrait: { path: '/images/authors/kaan-karakas.jpg', width: 900, height: 900 },
  linkedin: 'https://www.linkedin.com/in/kaan-karakas/',
  overseasProfile: 'https://www.overseas.marketing/ekip/kaan-karakas',
  youtube: YOUTUBE_CHANNEL_URL,
  shorts: 'https://www.youtube.com/@dijitalhezarfen/shorts',
  role: {
    tr: 'Girişimci, Büyüme ve İşletme Sistemleri Mimarı, Sağlık Turizmi Pazarlama Uzmanı, Girişim Mentorü ve Yazar',
    en: 'Entrepreneur, Growth and Business Systems Architect, Health Tourism Marketing Specialist, Startup Mentor and Writer'
  },
  expertise: {
    tr: ['Büyüme sistemleri', 'Dijital pazarlama', 'Sağlık turizmi pazarlaması', 'Uluslararası hasta kazanımı', 'CRM ve satış otomasyonu', 'Girişim mentorluğu'],
    en: ['Growth systems', 'Digital marketing', 'Health tourism marketing', 'International patient acquisition', 'CRM and sales automation', 'Startup mentorship']
  },
  ventures: {
    overseas: { id: `${SITE_ORIGIN}/#overseas-marketing`, name: 'Overseas Marketing', url: 'https://www.overseas.marketing/' },
    event4network: { id: `${SITE_ORIGIN}/#event4network`, name: 'Event4Network', url: 'https://www.event4network.com/' },
    phronarch: { id: `${SITE_ORIGIN}/#phronarch`, name: 'Phronarch', url: 'https://phronarch.nexus/' }
  }
};

export const kaanProfileRoutes = {
  tr: {
    path: '/yazarlar/kaan-karakas', lang: 'tr', locale: 'tr_TR',
    title: 'Kaan Karakaş Kimdir? | Girişimci, Growth Systems Architect ve Yazar',
    h1: 'Kaan Karakaş Kimdir?',
    description: 'Kaan Karakaş; Overseas Marketing ve Phronarch kurucusu, Event4Network kurucu ortağı, girişim mentorü, Growth Systems Architect ve Dijital Hezarfen mahlasının sahibidir.'
  },
  en: {
    path: '/en/kaan-karakas', lang: 'en', locale: 'en_US',
    title: 'Kaan Karakas | Entrepreneur, Growth Systems Architect & Writer',
    h1: 'Who is Kaan Karakaş?',
    description: 'Kaan Karakas is an entrepreneur, growth and business systems architect, health tourism marketing specialist, startup mentor, writer and creator of Dijital Hezarfen.'
  }
};

export const kaanProfileUrl = `${SITE_ORIGIN}${kaanProfileRoutes.tr.path}`;
export const kaanSameAs = [kaan.linkedin, kaan.youtube, kaan.overseasProfile];

export function getKaanProfileRoute(path) {
  return Object.values(kaanProfileRoutes).find((route) => route.path === path);
}

export function kaanAuthor() {
  return { '@type': 'Person', '@id': kaan.id, name: kaan.name, url: kaanProfileUrl };
}
