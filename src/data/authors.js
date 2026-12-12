import { kaan, kaanProfileRoutes } from './kaanIdentity.js';

// Localized text fields accept { tr: '...', en: '...' }.
export const authors = [
  {
    slug: kaan.slug,
    name: kaan.name,
    initials: 'KK',
    image: kaan.portrait.path,
    role: kaan.role,
    summary: { tr: kaanProfileRoutes.tr.description, en: kaanProfileRoutes.en.description },
    linkedin: kaan.linkedin
  },
  { slug: 'haydar-karakas', name: 'Haydar Karakaş', initials: 'HK' },
  { slug: 'deniz-toren', name: 'Deniz Tören', initials: 'DT' },
  {
    slug: 'yesim-sahin-yaman', name: 'Yeşim Şahin Yaman', initials: 'YŞY',
    image: '/images/authors/yesim-sahin-yaman.jpg',
    imagePosition: 'center 35%',
    role: { tr: 'Yazar · Emekli Diş Hekimi', en: 'Writer · Retired Dentist' },
    summary: {
      tr: 'Evvel Zaman İçinde ve Seramik Öyküler’in yazarı. Roman, öykü, şiir ve kısa film senaryosu üzerine çalışmaktadır.',
      en: 'Author of Evvel Zaman İçinde and Seramik Öyküler. Her literary work spans novels, short stories, poetry and short film scripts.'
    },
    biography: {
      tr: '1970 doğumlu Yeşim Şahin Yaman, Hacettepe Üniversitesi Diş Hekimliği Fakültesi mezunudur. Yirmi altı yıl diş hekimliği yaptıktan sonra meslek hayatından emekli olmuştur. İstanbul Üniversitesi Açık ve Uzaktan Eğitim Fakültesinde Sosyoloji, Anadolu Üniversitesi Açıköğretim Fakültesinde Halkla İlişkiler ve Reklamcılık alanlarında öğrenimini sürdürmektedir.\n\nEdebiyat çalışmalarında roman, öykü, şiir ve kısa film senaryosuna yoğunlaşmaktadır. Evvel Zaman İçinde ve Seramik Öyküler adlı eserleri bulunmaktadır. İnsan ilişkileri, toplumsal yaşam, bellek, vicdan ve bireyin iç dünyası yazılarında öne çıkan temalardır. Yalova’da yaşamaktadır.',
      en: 'Born in 1970, Yeşim Şahin Yaman graduated from Hacettepe University’s Faculty of Dentistry. She retired after practising dentistry for twenty-six years. She is continuing her studies in Sociology at Istanbul University’s Faculty of Open and Distance Education and in Public Relations and Advertising at Anadolu University’s Open Education Faculty.\n\nHer literary work focuses on novels, short stories, poetry and short film scripts. Her works include Evvel Zaman İçinde and Seramik Öyküler. Human relationships, social life, memory, conscience and the inner world of the individual are prominent themes in her writing. She lives in Yalova.'
    }
  }
].map((author) => ({
  image: '',
  role: { tr: '', en: '' },
  summary: { tr: '', en: '' },
  biography: { tr: '', en: '' },
  linkedin: '',
  ...author,
  path: `/yazarlar/${author.slug}`
}));

export const getAuthorBySlug = (slug) => authors.find((author) => author.slug === slug);
export const getAuthorByName = (name) => authors.find((author) => author.name === name);
export const authorText = (value, lang = 'tr') =>
  typeof value === 'string' ? value : value?.[lang === 'en' ? 'en' : 'tr'] || value?.tr || '';

export const getAuthorArticles = (author, articles) =>
  articles.filter((article) => article.author === author.name && Boolean(article.source));

// Preserve native new-tab / modified-click behavior on profile and article links.
export function navigateAuthorLink(event, path, onNavigate) {
  if (!onNavigate || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  onNavigate(path);
}
