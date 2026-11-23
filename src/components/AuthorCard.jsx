import { authorText, navigateAuthorLink } from '../data/authors';
import './authors.css';

export function AuthorAvatar({ author, large = false, className = '' }) {
  return (
    <div className={`author-avatar${large ? ' author-avatar-large' : ''} ${className}`} aria-hidden="true">
      {author.image ? <img src={author.image} alt="" width="160" height="160" loading={large ? 'eager' : 'lazy'} style={{ objectPosition: author.imagePosition || 'center' }} /> : <span>{author.initials}</span>}
    </div>
  );
}

export default function AuthorCard({ author, lang = 'tr', onNavigate }) {
  const isTr = lang !== 'en';
  return (
    <a className="author-card" href={author.path} onClick={(event) => navigateAuthorLink(event, author.path, onNavigate)}>
      <AuthorAvatar author={author} />
      <div className="author-card-copy">
        <h3>{author.name}</h3>
        <p className="author-role">{authorText(author.role, lang) || (isTr ? 'Dijital Hezarfen yazarı' : 'Dijital Hezarfen author')}</p>
        {authorText(author.summary, lang) && <p className="author-summary">{authorText(author.summary, lang)}</p>}
        <span className="author-profile-link">{isTr ? 'Yazarı tanıyın' : 'View author profile'}</span>
      </div>
    </a>
  );
}
