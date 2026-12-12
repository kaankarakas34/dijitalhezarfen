import { getAuthorByName } from './authors.js';
import { kaan, kaanAuthor } from './kaanIdentity.js';
import { SITE_ORIGIN, SITE_NAME, editorialTeam } from './site.js';
import { youtubeVideos } from './youtubeVideos.js';

export function articleAuthor(name) {
  if (name === SITE_NAME) return editorialTeam;
  if (name === kaan.name) return kaanAuthor();
  const author = getAuthorByName(name);
  return {
    '@type': 'Person',
    name,
    ...(author && { '@id': `${SITE_ORIGIN}/#person-${author.slug}`, url: `${SITE_ORIGIN}${author.path}` }),
    ...(author?.image && { image: `${SITE_ORIGIN}${author.image}` })
  };
}

export function articleSchemaType(article) {
  if (article.schemaType) return article.schemaType;
  return article.category === 'haber' ? 'NewsArticle' : 'Article';
}

export function formatPublicationDate(date, lang = 'tr') {
  return new Intl.DateTimeFormat(lang, { dateStyle: 'long', timeZone: 'Europe/Istanbul' }).format(new Date(date));
}

const articleCompanies = {
  'tim-cook-apple-miras': 'Apple',
  'yapay-zeka-calisanlar-meta-project-ot': 'Meta',
  'meta-ai-yatirimlari-sermaye-verimliligi': 'Meta'
};

export function articleAbout(slug, topic) {
  const company = articleCompanies[slug];
  return [
    ...(topic ? [{ '@type': 'Thing', name: topic }] : []),
    ...(company ? [{ '@type': 'Organization', name: company }] : [])
  ];
}

export function buildMediaVideoSchema() {
  return youtubeVideos.filter((video) => video.uploadDate).map((video) => ({
    '@type': 'VideoObject',
    '@id': `${SITE_ORIGIN}/medya#video-${video.id}`,
    name: video.title.tr,
    description: video.summary.tr,
    url: `https://www.youtube.com/watch?v=${video.id}`,
    thumbnailUrl: `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${video.id}`,
    uploadDate: video.uploadDate,
    duration: video.duration,
    inLanguage: 'tr',
    about: { '@type': 'Thing', name: video.tag.tr },
    creator: articleAuthor(video.author)
  }));
}
