import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { authors, navigateAuthorLink } from '../data/authors';
import AuthorCard from './AuthorCard';

export default function AuthorsSection({ lang = 'tr', onNavigate }) {
  const isTr = lang !== 'en';
  const railRef = useRef(null);
  const [position, setPosition] = useState({ start: true, end: false });

  useEffect(() => {
    const rail = railRef.current;
    const update = () => {
      const start = rail.scrollLeft < 2;
      const end = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
      setPosition((previous) => previous.start === start && previous.end === end ? previous : { start, end });
    };
    const observer = new ResizeObserver(update);
    observer.observe(rail);
    rail.addEventListener('scroll', update, { passive: true });
    update();
    return () => { observer.disconnect(); rail.removeEventListener('scroll', update); };
  }, []);

  const move = (direction) => {
    const rail = railRef.current;
    const card = rail.firstElementChild;
    const step = card.getBoundingClientRect().width + parseFloat(getComputedStyle(rail).columnGap);
    rail.scrollBy({ left: direction * step, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };

  return (
    <section id="yazarlar" className="authors-section" aria-labelledby="authors-heading" aria-roledescription={isTr ? 'Yazar kaydırıcısı' : 'Author carousel'}>
      <div className="authors-container">
        <div className="authors-section-header">
          <div>
            <h2 id="authors-heading">{isTr ? 'Yazarlarımız' : 'Our authors'}</h2>
            <p>{isTr ? 'Yazıların arkasındaki isimlerle tanışın.' : 'Meet the people behind the stories.'}</p>
          </div>
          <div className="authors-section-actions">
            <a className="authors-text-link" href="/yazarlar" onClick={(event) => navigateAuthorLink(event, '/yazarlar', onNavigate)}>{isTr ? 'Tüm yazarlar' : 'All authors'}</a>
            <div className="authors-slider-controls">
              <button type="button" aria-label={isTr ? 'Önceki yazarlar' : 'Previous authors'} aria-controls="authors-slider" disabled={position.start} onClick={() => move(-1)}><ChevronLeft size={20} aria-hidden="true" /></button>
              <button type="button" aria-label={isTr ? 'Sonraki yazarlar' : 'Next authors'} aria-controls="authors-slider" disabled={position.end} onClick={() => move(1)}><ChevronRight size={20} aria-hidden="true" /></button>
            </div>
          </div>
        </div>
        <div ref={railRef} id="authors-slider" className="authors-slider" role="list" tabIndex={0} aria-label={isTr ? 'Yazar kartları; kaydırarak gezinin' : 'Author cards; scroll to explore'}>
          {authors.map((author) => <div role="listitem" key={author.slug}><AuthorCard author={author} lang={lang} onNavigate={onNavigate} /></div>)}
        </div>
      </div>
    </section>
  );
}
