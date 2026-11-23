// Add approved profile copy and LinkedIn URLs here when supplied.
// Localized text fields accept { tr: '...', en: '...' }.
export const authors = [
  { slug: 'kaan-karakas', name: 'Kaan Karakaş', initials: 'KK' },
  { slug: 'haydar-karakas', name: 'Haydar Karakaş', initials: 'HK' },
  { slug: 'deniz-toren', name: 'Deniz Tören', initials: 'DT' },
  { slug: 'yesim-sahin-yaman', name: 'Yeşim Şahin Yaman', initials: 'YŞY' }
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
