import { Fragment, useEffect } from 'react';
import { getAuthorArticles, getAuthorBySlug } from '../data/authors';
import { articles, articleCategories } from '../data/articles';
import { kaan, kaanProfileRoutes } from '../data/kaanIdentity';
import { buildKaanProfileSchema, profileContent, profileFaq, profileHeadingIds, profileLinks, profileQuotes } from '../data/kaanProfile';
import { growthShorts, youtubeVideos } from '../data/youtubeVideos';

const copy = {
  tr: {
    home: 'Ana sayfa', authors: 'Yazarlar', breadcrumb: 'Sayfa yolu', contents: 'İçindekiler',
    faq: 'Sık sorulan sorular', details: 'Ayrıntılar', biography: 'Kaan Karakaş’ın sağladığı biyografi',
    source: 'Yayın kaynağı', date: 'Yayın durumu', articles: 'makale', openVideo: 'YouTube’da izle',
    relatedArticle: 'İlgili makale', caseNote: 'Bu vaka analizleri ve referanslar Overseas Marketing’in ajans çalışmalarına aittir.',
    media: 'Medya arşivi', shorts: 'Kısa büyüme videoları'
  },
  en: {
    home: 'Home', authors: 'Authors', breadcrumb: 'Breadcrumb', contents: 'Contents',
    faq: 'Frequently asked questions', details: 'Read more', biography: 'Biography supplied by Kaan Karakaş',
    source: 'Publication source', date: 'Publication status', articles: 'articles', openVideo: 'Watch on YouTube',
    relatedArticle: 'Companion article (Turkish)', caseNote: 'These case studies and client references describe work by the Overseas Marketing agency.',
    media: 'Media archive', shorts: 'Short growth videos'
  }
};

function inlineText(text) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) => (
    part.startsWith('**') ? <strong key={index}>{part.slice(2, -2)}</strong> : part
  ));
}

function SourceLinks({ id, lang }) {
  const links = profileLinks[id];
  if (!links) return null;
  return <ul className="profile-source-links">{links.map(([href, tr, en]) => (
    <li key={href}><a href={href}>{lang === 'tr' ? tr : en}</a></li>
  ))}</ul>;
}

function BiographyBody({ lines, lang }) {
  const blocks = [];
  let lastHeading;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith('- ')) {
      const items = [line.slice(2)];
      while (lines[i + 1]?.startsWith('- ')) items.push(lines[++i].slice(2));
      blocks.push(<ul key={i}>{items.map((item) => <li key={item}>{inlineText(item)}</li>)}</ul>);
    } else if (line.startsWith('##')) {
      if (lastHeading) blocks.push(<SourceLinks key={lastHeading} id={lastHeading} lang={lang} />);
      const nested = line.startsWith('### ');
      const title = line.slice(nested ? 4 : 3);
      const Heading = nested ? 'h4' : 'h3';
      lastHeading = profileHeadingIds[title] || (['Overseas Marketing', 'Phronarch', 'Dijital Hezarfen'].includes(title) ? title.toLowerCase().replaceAll(' ', '-') : undefined);
      blocks.push(<Heading key={i} id={lastHeading}>{title}</Heading>);
    } else {
      blocks.push(<p key={i}>{inlineText(line)}</p>);
    }
  }
  if (lastHeading) blocks.push(<SourceLinks key={lastHeading} id={lastHeading} lang={lang} />);
  return blocks;
}

const publications = getAuthorArticles(getAuthorBySlug(kaan.slug), articles)
  .filter((article) => article.publishedAt)
  .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
const publicationTopics = {
  'ben-bu-fikire-2-milyon-dolar-yatirim-alirim': ['Girişim ve yatırım', 'Startups and investment'],
  'tim-cook-apple-miras': ['Şirket stratejisi ve vaka analizleri', 'Company strategy and case studies'],
  'yapay-zeka-calisanlar-meta-project-ot': ['Şirket stratejisi ve vaka analizleri', 'Company strategy and case studies'],
  'insani-insan-yapan-sey-aslinda-zihnidir': ['İnsan zihni ve teknoloji', 'The human mind and technology'],
  'bir-sonraki-esiniz-humanoid-olabilir': ['İnsan zihni ve teknoloji', 'The human mind and technology'],
  'bilgisayar-kavrami-degisiyor': ['Yapay zekâ ve teknoloji', 'AI and technology'],
  'yapay-zekayi-kapatmakta-cok-mu-gec-kaldik': ['Yapay zekâ ve teknoloji', 'AI and technology'],
  'gpt-6-astra-ve-agi-cagi': ['Yapay zekâ ve teknoloji', 'AI and technology']
};

function Publications({ lang }) {
  const groups = new Map();
  for (const article of publications) {
    const topic = publicationTopics[article.slug]?.[lang === 'tr' ? 0 : 1] || articleCategories.find((category) => category.id === article.category)?.label[lang];
    if (!groups.has(topic)) groups.set(topic, []);
    groups.get(topic).push(article);
  }
  return <>
    <p>{publications.length} {copy[lang].articles}</p>
    {[...groups].map(([topic, items]) => (
      <Fragment key={topic}>
        <h3>{topic}</h3>
        <ul className="profile-collection">{items.map((article) => (
          <li key={article.slug}>
            <a href={`/yayinlar/${article.slug}`} hrefLang="tr" lang="tr">{article.title.tr}</a>
            <time dateTime={article.publishedAt}>{article.date[lang]}</time>
            <p>{article.desc[lang]}</p>
          </li>
        ))}</ul>
      </Fragment>
    ))}
  </>;
}

function Videos({ lang }) {
  const t = copy[lang];
  return <>
    <ul className="profile-source-links">
      <li><a href={kaan.youtube}>YouTube</a></li>
      <li><a href={kaan.shorts}>{t.shorts}</a></li>
      <li><a href="/medya">{t.media}</a></li>
    </ul>
    <ul className="profile-collection">{youtubeVideos.filter((video) => video.author === kaan.name).map((video) => (
      <li key={video.id}>
        <h3>{video.title[lang]}</h3>
        <time dateTime={video.uploadDate}>{new Intl.DateTimeFormat(lang, { dateStyle: 'long', timeZone: 'Europe/Istanbul' }).format(new Date(video.uploadDate))}</time>
        <p>{video.tag[lang]} · {video.summary[lang]}</p>
        <a href={`https://www.youtube.com/watch?v=${video.id}`} aria-label={`${t.openVideo} · ${video.title[lang]}`}>{t.openVideo}</a>
        {video.relatedSlug && <p><a href={`/yayinlar/${video.relatedSlug}`} hrefLang="tr">{t.relatedArticle}</a></p>}
      </li>
    ))}</ul>
    <h3>{t.shorts}</h3>
    <ul className="profile-collection">{growthShorts.map((short) => (
      <li key={short.id}>
        <a href={`https://www.youtube.com/shorts/${short.id}`} lang="tr">{short.title}</a>
        <time dateTime={short.date}>{new Intl.DateTimeFormat(lang, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(short.date))}</time>
      </li>
    ))}</ul>
  </>;
}

function Books({ lang }) {
  return <div className="profile-books">{profileContent[lang].books.map((book) => (
    <div key={book.id} className="profile-book" id={book.id}>
      <h3 lang="tr">{book.name}</h3>
      {book.description.split('\n\n').map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      <p className="profile-book-status"><strong>{copy[lang].date}</strong> · {book.status}</p>
    </div>
  ))}</div>;
}

function Quotes({ lang }) {
  const t = copy[lang];
  return <div className="profile-quotes">{profileQuotes.map(([quote, source, tr, en]) => (
    <figure key={quote}>
      <blockquote lang="tr">“{quote}”</blockquote>
      <figcaption>
        <p>{lang === 'tr' ? tr : en}</p>
        <p>{kaan.name} · {source ? <a href={source}>{t.source}</a> : t.biography}</p>
      </figcaption>
    </figure>
  ))}</div>;
}

export default function KaanProfile({ route }) {
  const { lang, h1 } = route;
  const t = copy[lang];
  const { summary, sections } = profileContent[lang];
  const other = lang === 'tr' ? kaanProfileRoutes.en : kaanProfileRoutes.tr;
  const schema = buildKaanProfileSchema(route);
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    target?.scrollIntoView();
  }, [route]);

  return (
    <article className="authors-page kaan-profile" lang={lang}>
      <script type="application/ld+json" id="kaan-profile-json-ld">{JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>
      <header className="profile-header authors-container">
        <nav className="authors-breadcrumb" aria-label={t.breadcrumb}>
          <a href="/">{t.home}</a><span aria-hidden="true">/</span>
          <a href="/yazarlar">{t.authors}</a><span aria-hidden="true">/</span>
          <span aria-current="page">{kaan.name}</span>
        </nav>
        <div className="profile-intro">
          <div>
            <h1>{h1}</h1>
            <p className="profile-role">{kaan.role[lang]}</p>
            <div className="profile-actions">
              <a href={kaan.linkedin}>LinkedIn</a>
              <a href={kaan.youtube}>YouTube</a>
              <a href={other.path} lang={other.lang} hrefLang={other.lang}>{lang === 'tr' ? 'English profile' : 'Türkçe profil'}</a>
            </div>
          </div>
          <img className="profile-portrait" src={kaan.portrait.path} alt={kaan.name}
            width={kaan.portrait.width} height={kaan.portrait.height} fetchPriority="high" decoding="async" />
          <p className="profile-summary">{summary}</p>
        </div>
      </header>
      <div className="authors-container profile-layout">
        <nav className="profile-contents" aria-labelledby="profile-contents-heading">
          <h2 id="profile-contents-heading">{t.contents}</h2>
          <ul>
            {sections.map(({ id, title }) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}
            <li><a href="#sss">{t.faq}</a></li>
          </ul>
        </nav>
        <div className="profile-sections">
          {sections.map(({ id, title, lines }) => (
            <section key={id} id={id} aria-labelledby={`${id}-baslik`}>
              <h2 id={`${id}-baslik`}>{title}</h2>
              <BiographyBody lines={lines} lang={lang} />
              <SourceLinks id={id} lang={lang} />
              {id === 'saglik-turizmi' && <p className="profile-source-note">{t.caseNote}</p>}
              {id === 'videolar' && <Videos lang={lang} />}
              {id === 'yazilar' && <Publications lang={lang} />}
              {id === 'kitaplar' && <Books lang={lang} />}
              {id === 'sozler' && <Quotes lang={lang} />}
            </section>
          ))}
          <section id="sss" aria-labelledby="sss-baslik">
            <h2 id="sss-baslik">{t.faq}</h2>
            {profileFaq[lang].map(([question, answer, id]) => (
              <div className="profile-faq" key={question}>
                <h3>{question}</h3>
                <p>{answer} <a href={`#${id}`} aria-label={`${t.details} · ${question}`}>{t.details}</a></p>
              </div>
            ))}
          </section>
        </div>
      </div>
    </article>
  );
}
