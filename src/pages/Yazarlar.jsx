import { authors, navigateAuthorLink } from '../data/authors';
import AuthorCard from '../components/AuthorCard';

export default function Yazarlar({ lang = 'tr', onNavigate }) {
  const isTr = lang !== 'en';
  return (
    <div className="authors-page">
      <div className="authors-container">
        <nav className="authors-breadcrumb" aria-label={isTr ? 'Sayfa yolu' : 'Breadcrumb'}>
          <a href="/" onClick={(event) => navigateAuthorLink(event, '/', onNavigate)}>{isTr ? 'Ana sayfa' : 'Home'}</a><span aria-hidden="true">/</span><span aria-current="page">{isTr ? 'Yazarlar' : 'Authors'}</span>
        </nav>
        <header className="authors-page-header">
          <h1>{isTr ? 'Yazarlar' : 'Authors'}</h1>
          <p>{isTr ? 'Dijital Hezarfen’de yazan isimleri tanıyın, yazılarını keşfedin.' : 'Meet the authors of Dijital Hezarfen and explore their writing.'}</p>
        </header>
        <div className="authors-grid">
          {authors.map((author) => <AuthorCard key={author.slug} author={author} lang={lang} onNavigate={onNavigate} />)}
        </div>
      </div>
    </div>
  );
}
