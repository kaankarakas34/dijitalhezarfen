# Dijital Hezarfen

Dijital Hezarfen is a Turkish-first publication and ecosystem website. The existing site presents technology, finance and entrepreneurship articles alongside its Akademi, Uygulama and Büyüme & Yatırım services. The interface also offers English navigation.

## Author directory

The homepage introduces authors through a horizontally scrollable card rail. `/yazarlar` lists the authors, and each card opens an individual profile. Profiles show their published articles and link to article pages.

The user supplied these names:

- Kaan Karakaş
- Haydar Karakaş
- Deniz Tören
- Yeşim Şahin Yaman

The user supplies biographies and LinkedIn profiles separately. Yeşim Şahin Yaman's supplied biography and portrait are now available; her LinkedIn URL and the other authors' profile details remain pending. Keep unsupplied fields empty and use initials until actual portraits are provided. Existing article content retains its existing attribution.

## First Yeşim Şahin Yaman publication

The user supplied the title and all twelve paragraphs of “Yapay Zekâ Röntgeni Okur, Peki Hastayı Kim Dinler?” and requested publication. Preserve the supplied Turkish body. Its cover is an AI-generated editorial illustration of a consultation, not a portrait of the author. It appears in the homepage lead, publication archive and the author's profile.

## Delivery constraints

- Preserve the existing visual identity and surrounding site behavior.
- Support mobile, desktop, keyboard navigation and reduced motion.
- Keep native URLs usable for direct loads and modified clicks.
- React and Vite own the interface; `scripts/generate-ssg.js` produces static HTML, metadata and the sitemap.
- Publishing uses the existing `kaankarakas34/dijitalhezarfen` repository and its connected Vercel project and domains.

Scoped interface direction and cover provenance: [.impeccable/surfaces/yazarlar.md](.impeccable/surfaces/yazarlar.md).
