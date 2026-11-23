---
mode: read
targets:
  - src/components/AuthorsSection.jsx
  - src/pages/Yazarlar.jsx
  - src/pages/YazarDetay.jsx
---

# Author discovery and profiles

This is a precisely scoped extension of the incumbent interface, implemented directly in code. The user specified a homepage slider, small author cards and individual detail pages. Preserve the existing dark navy surfaces, cyan links, Outfit typography and restrained borders; no replacement visual identity or approved image comp is involved.

## Reading path

Homepage author rail → author card → profile → published article. A “Tüm yazarlar” link, header link, footer link and profile breadcrumbs provide navigation to the directory. The slider offers native touch scrolling, keyboard scrolling and labelled previous/next buttons with disabled endpoints. Reduced-motion preference disables animated scrolling. Native anchors preserve modified clicks and new-tab behavior.

Desktop shows three cards in the slider and a two-column directory. Mobile exposes one full card with a glimpse of the next and a single-column directory. Profiles place biography beside articles on desktop and stack them on mobile. Respect long author names and future multiline biographies.

Use the four user-supplied names from `src/data/authors.js`. Biography, role, summary, portrait and LinkedIn fields remain available for later supplied content. Empty profiles show an honest biography placeholder and a useful publications link. Do not invent personal details or make inactive LinkedIn links.

## Verification

Production build and static generation succeeded with 48 articles, 39 core routes and 87 sitemap entries. Parent verified the twelve source paragraphs, author attribution, four profile routes, metadata and sitemap; browser checks covered desktop/mobile layout, slider endpoints, keyboard focus, mobile menu navigation, profile/article navigation and empty states. An independent finish reviewer found no material UI defects in the changed source and final captures. Publication is verified separately against the deployed version.

## Cover provenance

Generated using the built-in imagegen tool. The generated PNG is copied to `public/images/og/yapay-zeka-rontgeni-okur-peki-hastayi-kim-dinler.png`; the WebP version is `public/images/yapay-zeka-rontgeni-okur-peki-hastayi-kim-dinler-kapak.webp`. The on-page caption identifies it as an AI-generated illustration.

Generation prompt:

> Generate one landscape editorial cover photograph, 1536x1024, for a Turkish personal essay titled 'Yapay Zekâ Röntgeni Okur, Peki Hastayı Kim Dinler?' about listening to dental patients despite AI-assisted X-ray tools. Modern dental consultation room, authentic quiet human interaction, female dentist in her 50s seated listening attentively to adult female patient who is seated upright in a dental chair and holds up one open hand gently as an agreed stop signal. Dentist has put the dental mirror down and makes warm eye contact. On the left foreground a computer screen at an angle displays a believable panoramic dental radiograph with just one small understated cyan rectangular annotation on a tooth region, no readable words. The human conversation is the focus; the screen is secondary. Cinematic documentary editorial photography, natural soft window light, deep blue-grey and restrained cyan palette matching a dark technology publication, realistic anatomy and hands, calm and humane mood. Medium-wide horizontal composition, no text, no title, no logos, no watermarks. Fictional illustrative people, not portraits of the author.
