export const SITE_ORIGIN = 'https://www.dijitalhezarfen.com';
export const SITE_NAME = 'Dijital Hezarfen';
export const WEBSITE_ID = `${SITE_ORIGIN}/#website`;

// This ID represents the site's editorial team across existing publications.
export const editorialTeam = {
  '@type': 'Organization',
  '@id': `${SITE_ORIGIN}/#organization`,
  name: 'Dijital Hezarfen Editör Ekibi',
  alternateName: SITE_NAME,
  url: `${SITE_ORIGIN}/yayinlar`,
  logo: { '@type': 'ImageObject', url: `${SITE_ORIGIN}/favicon.svg` }
};
