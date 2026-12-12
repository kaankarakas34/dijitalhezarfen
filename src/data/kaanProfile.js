import { SITE_ORIGIN, SITE_NAME, WEBSITE_ID } from './site.js';
import { kaan, kaanAuthor, kaanSameAs, kaanProfileUrl } from './kaanIdentity.js';
import { booksTr, sectionAnchors, sectionsTr, summaryTr } from './kaanProfileTr.js';
import { bookCopyEn, sectionsEn, summaryEn } from './kaanProfileEn.js';

export const profileContent = {
  tr: { summary: summaryTr, sections: sectionsTr, books: booksTr },
  en: {
    summary: summaryEn,
    sections: sectionsEn,
    books: booksTr.map((book) => ({ ...book, ...bookCopyEn[book.id] }))
  }
};

const englishAnchors = {
  'Growth and business systems architecture': 'buyume-sistemleri',
  'Health tourism digital marketing': 'pazarlama',
  'Diagnosing and rebuilding growth systems': 'enkaz-kaldirici',
  'From leads to sales operations': 'hasta-kazanimi',
  Event4Network: 'event4network',
  'Evaluating a startup': 'degerlendirme',
  'Choosing partners': 'ortaklik',
  'The 3S growth approach': '3s',
  Apple: 'apple',
  'Toys“R”Us and Tupperware': 'toys-r-us',
  'Meta and Y Combinator': 'meta'
};

export const profileHeadingIds = { ...sectionAnchors, ...englishAnchors };

const linkedinPartnership = 'https://tr.linkedin.com/posts/kaan-karakas_k%C3%B6t%C3%BC-bir-ortak-k%C3%B6t%C3%BC-bir-fikirden-daha-h%C4%B1zl%C4%B1-activity-7492142655607410688-RSjj';
const startupVideo = 'https://www.youtube.com/watch?v=X8BuD6qlmbA';

export const profileLinks = {
  'saglik-turizmi': [
    [kaan.overseasProfile, 'Overseas Marketing’de Kaan Karakaş’ın uzmanlık profili', 'Kaan Karakaş’s specialist profile at Overseas Marketing'],
    ['https://www.overseas.marketing/basari-hikayeleri', 'Overseas Marketing’in yayımladığı vaka analizleri', 'Case studies published by Overseas Marketing'],
    ['https://www.overseas.marketing/referanslar', 'Overseas Marketing referansları', 'Overseas Marketing client references']
  ],
  overseas: [[kaan.ventures.overseas.url, 'Overseas Marketing', 'Overseas Marketing']],
  event4network: [[kaan.ventures.event4network.url, 'Event4Network', 'Event4Network']],
  phronarch: [[kaan.ventures.phronarch.url, 'Phronarch', 'Phronarch']],
  ortaklik: [[linkedinPartnership, 'Ortaklık üzerine LinkedIn yazısı', 'LinkedIn post about startup partners']],
  apple: [
    ['/yayinlar/tim-cook-apple-miras', 'Tim Cook’un Apple’a bıraktığı miras', 'The legacy Tim Cook left Apple (Turkish)'],
    ['https://www.youtube.com/watch?v=lDa1QuSBnqs', 'Steve Jobs’un Apple stratejisi', 'Steve Jobs’s Apple strategy (Turkish)']
  ],
  'toys-r-us': [
    ['https://www.youtube.com/watch?v=1CwbcdcBDe4', 'Toys“R”Us video analizi', 'Toys“R”Us video case (Turkish)'],
    ['https://www.youtube.com/watch?v=HRnM46raoCw', 'Tupperware video analizi', 'Tupperware video case (Turkish)']
  ],
  meta: [
    ['/yayinlar/yapay-zeka-calisanlar-meta-project-ot', 'Meta Project OT analizi', 'Analysis of Meta Project OT (Turkish)'],
    ['https://www.youtube.com/watch?v=o-5n3DZc2IM', 'Y Combinator ve beş girişim fikri', 'Y Combinator and five startup ideas (Turkish)']
  ],
  kaynaklar: [
    [kaan.linkedin, 'Kaan Karakaş’ın LinkedIn profili', 'Kaan Karakaş on LinkedIn'],
    [kaan.youtube, 'Dijital Hezarfen YouTube kanalı', 'Dijital Hezarfen YouTube channel'],
    [kaan.shorts, 'Growth tavsiyeleri ve YouTube Shorts', 'Growth advice and YouTube Shorts'],
    ['/medya', 'Dijital Hezarfen medya arşivi', 'Dijital Hezarfen media archive'],
    ['/rehberler/geo', 'Dijital Hezarfen’in Türkçe GEO rehberi', 'Dijital Hezarfen’s GEO guide (Turkish)']
  ]
};

export const profileQuotes = [
  ['Girişimci, üstün nitelikli insan gücüdür.', null, 'Girişimcinin geliştirebileceği nitelikler', 'The capabilities founders can develop'],
  ['Projeye inan ama iman etme.', null, 'Varsayımları sınamak ve yeni bilgiyle karar değiştirmek', 'Testing assumptions and changing course'],
  ['Zaferin kesinliğiyle değil, zaferin umuduyla.', null, 'Belirsizlik karşısında harekete geçmek', 'Taking action under uncertainty'],
  ['Belirsizliğin karşısında harekete geçebilmek.', null, 'Risk, karar ve irade', 'Risk, judgment and agency'],
  ['Her kurulan iş startup değildir!', startupVideo, 'Bir girişimin ölçeklenebilir iş modeli', 'What makes a business a scalable startup'],
  ['Keşfetmeyi keşfetmek.', null, 'Yeni bilgi ve düşünme biçimlerini fark etmek', 'Discovering new fields and ways of thinking'],
  ['İnsanı insan yapan şey aslında zihnidir.', '/yayinlar/insani-insan-yapan-sey-aslinda-zihnidir', 'İnsan zihni, hafıza ve benlik', 'The mind, memory and the self'],
  ['3S: Scalable, Sustainable, Smart.', null, 'Büyüme sistemleri için üç ölçüt', 'Three criteria for growth systems'],
  ['Kötü bir ortak, kötü bir fikirden daha hızlı girişim batırabilir.', linkedinPartnership, 'Girişimlerde ortak seçimi', 'Choosing startup partners'],
  ['Yapay zekâ mesleklerimizi değil, o mesleklerden para kazanma biçimimizi bitiriyor.', null, 'Yapay zekâ ve mesleklerin gelir modelleri', 'AI and the income models of professions']
];

export const profileFaq = {
  tr: [
    ['Dijital Hezarfen kimdir?', 'Dijital Hezarfen, girişimci ve yazar Kaan Karakaş’ın kişisel mahlası ve yayın kimliğidir.', 'dijital-hezarfen'],
    ['Kaan Karakaş’ın şirketleri nelerdir?', 'Kaan Karakaş, Overseas Marketing ve Phronarch’ın kurucusu, Event4Network’ün kurucu ortağıdır. Pardus Business Chamber, Event4Network bünyesindeki kapalı iş grubudur.', 'girisimler'],
    ['Kaan Karakaş ne iş yapıyor?', 'Büyüme ve işletme sistemleri tasarlar. Dijital pazarlama, satış, CRM, teknoloji ve operasyon süreçlerini bir araya getirir. Girişimlere mentorluk yapar ve Dijital Hezarfen adıyla yayın üretir.', 'buyume-sistemleri'],
    ['Kaan Karakaş sağlık turizminde ne yapıyor?', 'Overseas Marketing aracılığıyla uluslararası hasta kazanımı, doktor markası, performans pazarlaması, CRM ve satış otomasyonu üzerine çalışır.', 'saglik-turizmi'],
    ['Kaan Karakaş girişim mentorü mü?', 'Evet. Kurucularla değer önerisi, ürün-pazar uyumu, finansal sürdürülebilirlik, pazara giriş ve organizasyon tasarımı üzerine çalışır.', 'mentorluk'],
    ['Kaan Karakaş’ın kitapları yayımlandı mı?', 'Biyografide adı geçen altı kitap kamuya açık olarak yayımlanmamıştır. Belirsizliğin Karşısında Harekete Geçebilmek araştırma ve hazırlık aşamasındadır.', 'kitaplar'],
    ['Kaan Karakaş hangi şirketleri analiz etti?', 'Apple’ın yeniden büyümesini ve Tim Cook dönemini, Toys“R”Us ve Tupperware’in çöküşünü ve Meta’nın Project OT çalışmasını ele aldı.', 'sirket-analizleri'],
    ['Büyüme eğitimleri nereden takip edilir?', 'Dijital Hezarfen YouTube kanalında uzun formatlı girişimcilik ve iş modeli içerikleri, Shorts koleksiyonunda kısa growth tavsiyeleri bulunur.', 'videolar']
  ],
  en: [
    ['Who is Dijital Hezarfen?', 'Dijital Hezarfen is the personal alias and publishing identity of entrepreneur and writer Kaan Karakaş.', 'dijital-hezarfen'],
    ['Which companies did Kaan Karakas found?', 'He founded Overseas Marketing and Phronarch and co-founded Event4Network. Pardus Business Chamber is a closed group within Event4Network.', 'girisimler'],
    ['What does Kaan Karakas do?', 'He designs business growth systems that connect marketing, sales, CRM, software and operations. He also mentors founders and publishes as Dijital Hezarfen.', 'buyume-sistemleri'],
    ['What is his work in health tourism?', 'Through Overseas Marketing, he works on international patient acquisition, doctor branding, performance marketing, CRM and sales automation.', 'saglik-turizmi'],
    ['Does Kaan Karakas mentor startups?', 'Yes. He advises founders on value propositions, product–market fit, financial sustainability, go-to-market decisions and organizational design.', 'mentorluk'],
    ['Has Kaan Karakas published any of these books?', 'The six projects listed in his biography are unpublished. Belirsizliğin Karşısında Harekete Geçebilmek is in research and preparation.', 'kitaplar'],
    ['Which companies has he analysed?', 'His published work includes Apple’s turnaround and Tim Cook era, the declines of Toys“R”Us and Tupperware, and Meta’s Project OT.', 'sirket-analizleri'],
    ['Where can I find his growth education videos?', 'The Dijital Hezarfen YouTube channel carries long-form episodes. Growth tips are also collected in the channel’s Shorts.', 'videolar']
  ]
};

export function buildKaanProfileSchema(route) {
  const { lang } = route;
  const url = `${SITE_ORIGIN}${route.path}`;
  const { overseas, event4network, phronarch } = kaan.ventures;
  const pageId = `${url}#webpage`;
  const organizations = [overseas, event4network, phronarch].map(({ id, name, url }) => ({
    '@type': 'Organization', '@id': id, name, url, founder: { '@id': kaan.id }
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage', '@id': pageId, url, name: route.h1, description: route.description,
        inLanguage: lang,
        isPartOf: { '@type': 'WebSite', '@id': WEBSITE_ID, name: SITE_NAME, url: `${SITE_ORIGIN}/` },
        mainEntity: { '@id': kaan.id },
        breadcrumb: { '@id': `${url}#breadcrumb` }
      },
      {
        ...kaanAuthor(),
        alternateName: kaan.alternateName,
        image: {
          '@type': 'ImageObject', '@id': `${kaanProfileUrl}#portrait`,
          contentUrl: `${SITE_ORIGIN}${kaan.portrait.path}`,
          width: kaan.portrait.width, height: kaan.portrait.height
        },
        description: profileContent[lang].summary,
        jobTitle: kaan.role[lang],
        knowsAbout: kaan.expertise[lang],
        sameAs: kaanSameAs,
        affiliation: organizations.map((organization) => ({ '@id': organization['@id'] })),
        alumniOf: { '@type': 'CollegeOrUniversity', name: lang === 'tr' ? 'İstanbul Üniversitesi' : 'Istanbul University' }
      },
      ...organizations,
      {
        '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: lang === 'tr' ? 'Ana sayfa' : 'Home', item: `${SITE_ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: lang === 'tr' ? 'Yazarlar' : 'Authors', item: `${SITE_ORIGIN}/yazarlar` },
          { '@type': 'ListItem', position: 3, name: kaan.name, item: url }
        ]
      },
      ...profileContent[lang].books.map((book) => ({
        '@type': 'CreativeWork', '@id': `${kaanProfileUrl}#${book.id}`, name: book.name,
        url: `${url}#${book.id}`, description: book.description, creativeWorkStatus: book.status,
        author: { '@id': kaan.id }
      }))
    ]
  };
}
