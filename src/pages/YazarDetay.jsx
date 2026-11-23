import { ExternalLink } from 'lucide-react';
import { getAuthorBySlug, authorText, getAuthorArticles, navigateAuthorLink } from '../data/authors';
import { articles, localizedArticle } from '../data/articles';
import { AuthorAvatar } from '../components/AuthorCard';

export default function YazarDetay({ slug, lang = 'tr', onNavigate }) {
  const isTr = lang !== 'en';
  const author = getAuthorBySlug(slug);
  const authorArticles = author ? getAuthorArticles(author, articles).map((article) => localizedArticle(article, lang)) : [];
  const link = (event, path) => navigateAuthorLink(event, path, onNavigate);

  if (!author) return (
    <div className="authors-page"><div className="authors-container authors-page-header">
      <h1>{isTr ? 'Yazar bulunamadı' : 'Author not found'}</h1>
      <p>{isTr ? 'Aradığınız yazar profiline ulaşılamıyor.' : 'This author profile could not be found.'}</p>
      <a className="authors-text-link" href="/yazarlar" onClick={(event) => link(event, '/yazarlar')}>{isTr ? 'Tüm yazarlara dön' : 'Back to all authors'}</a>
    </div></div>
  );

  const biography = authorText(author.biography, lang);
  return (
    <div className="authors-page" key={author.slug}>
      <div className="authors-container">
        <nav className="authors-breadcrumb" aria-label={isTr ? 'Sayfa yolu' : 'Breadcrumb'}>
          <a href="/" onClick={(event) => link(event, '/')}>{isTr ? 'Ana sayfa' : 'Home'}</a><span aria-hidden="true">/</span>
          <a href="/yazarlar" onClick={(event) => link(event, '/yazarlar')}>{isTr ? 'Yazarlar' : 'Authors'}</a><span aria-hidden="true">/</span><span aria-current="page">{author.name}</span>
        </nav>
        <header className="author-detail-header">
          <AuthorAvatar author={author} large />
          <div>
            <h1>{author.name}</h1>
            <p className="author-detail-role">{authorText(author.role, lang) || (isTr ? 'Dijital Hezarfen yazarı' : 'Dijital Hezarfen author')}</p>
            {author.linkedin && <a className="author-linkedin" href={author.linkedin} target="_blank" rel="noopener noreferrer"><ExternalLink size={18} aria-hidden="true" />{isTr ? 'LinkedIn profili' : 'LinkedIn profile'}<span className="sr-only">{isTr ? ' (yeni sekmede açılır)' : ' (opens in a new tab)'}</span></a>}
          </div>
        </header>
        <div className="author-detail-body">
          <section className="author-biography" aria-labelledby="author-about-heading">
            <h2 id="author-about-heading">{isTr ? 'Hakkında' : 'About'}</h2>
            {biography ? biography.split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph}</p>) : <p>{isTr ? 'Yazarın biyografisi yakında burada yer alacak.' : 'The author’s biography will be available here soon.'}</p>}
          </section>
          <section className="author-publications" aria-labelledby="author-publications-heading">
            <h2 id="author-publications-heading">{isTr ? 'Yazıları' : 'Articles'}{authorArticles.length > 0 && <span className="author-article-count">{authorArticles.length}</span>}</h2>
            {authorArticles.length > 0 ? <div className="author-article-list">{authorArticles.map((article) => (
              <a className="author-article" href={article.path} key={article.slug} onClick={(event) => link(event, article.path)}>
                {article.image && <img src={article.image} alt="" width="160" height="112" loading="lazy" />}
                <div><p className="author-article-meta">{article.date} · {article.readTime}</p><h3>{article.title}</h3><p className="author-article-description">{article.desc}</p></div>
              </a>
            ))}</div> : <div className="author-empty"><p>{isTr ? 'Yeni yazıları burada bulacaksınız.' : 'New articles will appear here.'}</p><a className="authors-text-link" href="/yayinlar" onClick={(event) => link(event, '/yayinlar')}>{isTr ? 'Diğer yayınları keşfedin' : 'Explore our publications'}</a></div>}
          </section>
        </div>
      </div>
    </div>
  );
}
