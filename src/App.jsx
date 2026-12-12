import React, { useState, useEffect, Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ApplicationModal from './components/ApplicationModal';
import Home from './pages/Home';
import { getArticleBySlug } from './data/articles';
import { SITE_ORIGIN, DEFAULT_OG_IMAGE, getRouteSeoMeta } from './data/seoRoutes';
import { authors, getAuthorBySlug, authorText } from './data/authors';
import { kaan, getKaanProfileRoute, kaanProfileRoutes } from './data/kaanIdentity';
import { geoGuideRoute } from './data/geoGuide';
import './components/profile.css';

// Lazy-loaded routes for lean initial JS bundle & fast homepage LCP
const About = lazy(() => import('./pages/About'));
const ForStartups = lazy(() => import('./pages/ForStartups'));
const Fikir = lazy(() => import('./pages/Fikir'));
const PreSeed = lazy(() => import('./pages/PreSeed'));
const Seed = lazy(() => import('./pages/Seed'));
const SeriesA = lazy(() => import('./pages/SeriesA'));
const Scaleup = lazy(() => import('./pages/Scaleup'));
const Tunnel = lazy(() => import('./pages/Tunnel'));
const AkademiHome = lazy(() => import('./pages/AkademiHome'));
const Egitimler = lazy(() => import('./pages/Egitimler'));
const AkademiCategory = lazy(() => import('./pages/AkademiCategory'));
const UygulamaHome = lazy(() => import('./pages/UygulamaHome'));
const UygulamaMVP = lazy(() => import('./pages/UygulamaMVP'));
const UygulamaAI = lazy(() => import('./pages/UygulamaAI'));
const UygulamaGrowth = lazy(() => import('./pages/UygulamaGrowth'));
const UygulamaSatis = lazy(() => import('./pages/UygulamaSatis'));
const UygulamaFinans = lazy(() => import('./pages/UygulamaFinans'));
const UygulamaYonetim = lazy(() => import('./pages/UygulamaYonetim'));
const UygulamaMedya = lazy(() => import('./pages/UygulamaMedya'));
const GrowthVenture = lazy(() => import('./pages/GrowthVenture'));
const YatirimHazirlik = lazy(() => import('./pages/YatirimHazirlik'));
const Globallesme = lazy(() => import('./pages/Globallesme'));
const Kurumsal = lazy(() => import('./pages/Kurumsal'));
const Medya = lazy(() => import('./pages/Medya'));
const Yayinlar = lazy(() => import('./pages/Yayinlar'));
const YayinDetay = lazy(() => import('./pages/YayinDetay'));
const Yazarlar = lazy(() => import('./pages/Yazarlar'));
const YazarDetay = lazy(() => import('./pages/YazarDetay'));
const KaanProfile = lazy(() => import('./pages/KaanProfile'));
const GeoGuide = lazy(() => import('./pages/GeoGuide'));
const Basvur = lazy(() => import('./pages/Basvur'));
const Iletisim = lazy(() => import('./pages/Iletisim'));
const Sss = lazy(() => import('./pages/Sss'));
const AcikKaynakKutuphanesi = lazy(() => import('./pages/AcikKaynakKutuphanesi'));

function App() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [modalType, setModalType] = useState('genel');
  const [initialStageId, setInitialStageId] = useState('');
  const getInitialPath = () => {
    if (typeof window === 'undefined') return '/';
    const hash = window.location.hash.slice(1);
    if (hash && hash.startsWith('/')) {
      window.history.replaceState({}, '', hash);
      return hash;
    }
    const path = window.location.pathname;
    if (path && path !== '/') return path;
    return '/';
  };
  const [currentPath, setCurrentPath] = useState(getInitialPath);
  const [lang, setLang] = useState('tr');
  const cleanPath = currentPath.replace(/\/+$/, '') || '/';
  const profileRoute = getKaanProfileRoute(cleanPath === '/ben-kimim' ? kaanProfileRoutes.tr.path : cleanPath);
  const pageLang = profileRoute?.lang || (cleanPath === geoGuideRoute.path ? 'tr' : lang);

  // Sync canonical, title, and description for non-article routes on SPA navigation
  useEffect(() => {
    document.documentElement.lang = profileRoute?.lang || 'tr';
    document.head.querySelectorAll('[data-profile-alternate]').forEach((element) => element.remove());
    const isArticleRoute = cleanPath.startsWith('/yayinlar/') || (cleanPath !== '/' && Boolean(getArticleBySlug(cleanPath.slice(1))));
    if (isArticleRoute) return;

    const meta = profileRoute || getRouteSeoMeta(cleanPath);
    document.title = meta.title;
    const descEl = document.head.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);

    const canonicalHref = `${SITE_ORIGIN}${profileRoute?.path || cleanPath}`;
    let canonicalEl = document.head.querySelector('link[rel="canonical"]');
    if (canonicalEl?.href !== canonicalHref) document.head.querySelector('#page-json-ld')?.remove();
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalHref);

    // Clear article metadata when returning to an author or other landing page.
    document.head.querySelector('#article-json-ld')?.remove();
    document.head.querySelectorAll('meta[property^="article:"], meta[name="author"], meta[name="keywords"]').forEach((element) => element.remove());
    const image = profileRoute ? `${SITE_ORIGIN}${kaan.portrait.path}` : DEFAULT_OG_IMAGE;
    const imageAlt = profileRoute ? kaan.name : meta.title;
    const socialMeta = {
      'og:title': meta.title, 'og:description': meta.description,
      'og:url': canonicalHref, 'og:type': profileRoute ? 'profile' : 'website', 'og:locale': profileRoute?.locale || 'tr_TR',
      'og:image': image, 'og:image:alt': imageAlt, 'og:image:width': profileRoute ? kaan.portrait.width : 1600,
      'og:image:height': profileRoute ? kaan.portrait.height : 900,
      'twitter:title': meta.title, 'twitter:description': meta.description, 'twitter:image': image, 'twitter:image:alt': imageAlt
    };
    Object.entries(socialMeta).forEach(([key, content]) => {
      const attribute = key.startsWith('og:') ? 'property' : 'name';
      let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    });

    if (profileRoute) {
      document.head.querySelector('#page-json-ld')?.remove();
      for (const route of Object.values(kaanProfileRoutes)) {
        const alternate = document.createElement('link');
        alternate.rel = 'alternate';
        alternate.hreflang = route.lang;
        alternate.href = `${SITE_ORIGIN}${route.path}`;
        alternate.dataset.profileAlternate = '';
        document.head.appendChild(alternate);
      }
      return;
    }

    const author = cleanPath.startsWith('/yazarlar/') ? getAuthorBySlug(cleanPath.slice('/yazarlar/'.length)) : undefined;
    const schema = { '@context': 'https://schema.org', '@type': author ? 'ProfilePage' : cleanPath === '/yazarlar' ? 'CollectionPage' : 'WebPage', url: canonicalHref, name: meta.title, description: meta.description };
    if (author) schema.mainEntity = {
      '@type': 'Person', '@id': `${SITE_ORIGIN}/#person-${author.slug}`, name: author.name, url: canonicalHref,
      ...(author.image ? { image: `${SITE_ORIGIN}${author.image}` } : {}),
      ...(authorText(author.biography) ? { description: authorText(author.biography) } : {}),
      ...(author.linkedin ? { sameAs: [author.linkedin] } : {})
    };
    if (cleanPath === '/yazarlar') schema.mainEntity = { '@type': 'ItemList', itemListElement: authors.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, url: `${SITE_ORIGIN}${item.path}` })) };
    if (cleanPath === '/yazarlar' || cleanPath.startsWith('/yazarlar/')) {
      const element = document.head.querySelector('#page-json-ld') || document.createElement('script');
      element.id = 'page-json-ld';
      element.type = 'application/ld+json';
      element.textContent = JSON.stringify(schema);
      if (!element.isConnected) document.head.appendChild(element);
      return () => element.remove();
    }
  }, [cleanPath, profileRoute]);

  useEffect(() => {
    // 1. Check local storage
    const savedLang = localStorage.getItem('lang');
    if (savedLang) {
      setLang(savedLang);
    } else {
      // 2. Browser language check
      const browserLang = navigator.language || navigator.userLanguage;
      const isBrowserTr = browserLang && browserLang.toLowerCase().startsWith('tr');
      const initialLang = isBrowserTr ? 'tr' : 'en';
      setLang(initialLang);
      localStorage.setItem('lang', initialLang);
    }

    // 3. Geolocation IP check (hybrid fallback)
    fetch('https://ipapi.co/json/')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.country_code) {
          if (data.country_code !== 'TR' && !savedLang) {
            setLang('en');
            localStorage.setItem('lang', 'en');
          }
        }
      })
      .catch((err) => console.log('Geolocation detection failed:', err));
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const next = window.location.pathname || '/';
      setCurrentPath(next);
      if (!window.location.hash) window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleHashChange = () => {
      const raw = window.location.hash.slice(1);
      if (!raw) return;

      // Backward support for legacy #/path links
      if (raw.startsWith('/')) {
        window.history.replaceState({}, '', raw);
        setCurrentPath(raw);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      // In-page anchor like #kaynak-1 or #section-id
      const el = document.getElementById(raw);
      if (el?.closest('.kaan-profile')) return;
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const handleNavigate = (path) => {
    const targetPath = path?.startsWith('/') ? path : `/${path || ''}`;
    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.pushState({}, '', targetPath);
    }
    setCurrentPath(targetPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLanguageChange = (newLang) => {
    setLang(newLang);
    localStorage.setItem('lang', newLang);
    if (profileRoute && newLang !== profileRoute.lang) handleNavigate(kaanProfileRoutes[newLang].path);
  };

  const handleOpenApplyModal = (type = 'genel', stageId = '') => {
    setModalType(type);
    setInitialStageId(stageId);
    setIsApplyModalOpen(true);
  };

  const handleFocusSection = (selector) => {
    const element = document.querySelector(selector);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const renderPage = () => {
    if (profileRoute) return <KaanProfile key={profileRoute.path} route={profileRoute} />;
    if (cleanPath === geoGuideRoute.path) return <GeoGuide />;
    if (cleanPath.startsWith('/yazarlar/')) {
      return <YazarDetay slug={cleanPath.slice('/yazarlar/'.length)} lang={lang} onNavigate={handleNavigate} />;
    }
    if (cleanPath.startsWith('/yayinlar/')) {
      return <YayinDetay slug={cleanPath.replace('/yayinlar/', '')} lang={lang} onNavigate={handleNavigate} />;
    }
    const directArticle = cleanPath !== '/' ? getArticleBySlug(cleanPath.slice(1)) : null;
    if (directArticle) {
      return <YayinDetay slug={directArticle.slug} lang={lang} onNavigate={handleNavigate} />;
    }

    switch (cleanPath) {
      case '/':
        return <Home lang={lang} onOpenApplyModal={handleOpenApplyModal} onFocusSection={handleFocusSection} onNavigate={handleNavigate} />;
      case '/dijital-hezarfen':
        return <About lang={lang} onOpenApplyModal={handleOpenApplyModal} onNavigate={handleNavigate} />;
      case '/girisimler':
        return <ForStartups lang={lang} onOpenApplyModal={handleOpenApplyModal} onNavigate={handleNavigate} />;
      case '/girisimler/fikir-asamasi':
        return <Fikir lang={lang} onOpenApplyModal={handleOpenApplyModal} onNavigate={handleNavigate} />;
      case '/girisimler/pre-seed':
        return <PreSeed lang={lang} onOpenApplyModal={handleOpenApplyModal} onNavigate={handleNavigate} />;
      case '/girisimler/seed':
        return <Seed lang={lang} onOpenApplyModal={handleOpenApplyModal} onNavigate={handleNavigate} />;
      case '/girisimler/series-a-ve-sonrasi':
        return <SeriesA lang={lang} onOpenApplyModal={handleOpenApplyModal} onNavigate={handleNavigate} />;
      case '/girisimler/scale-up':
        return <Scaleup lang={lang} onOpenApplyModal={handleOpenApplyModal} onNavigate={handleNavigate} />;
      case '/akademi':
        return <AkademiHome lang={lang} onOpenApplyModal={handleOpenApplyModal} onNavigate={handleNavigate} />;
      case '/akademi/girisimcilik-tuneli':
        return <Tunnel lang={lang} onOpenApplyModal={handleOpenApplyModal} />;
      case '/akademi/egitimler':
        return <Egitimler lang={lang} onOpenApplyModal={handleOpenApplyModal} onNavigate={handleNavigate} />;
      case '/akademi/pazarlama-satis':
        return <AkademiCategory lang={lang} type="pazarlama-satis" onOpenApplyModal={handleOpenApplyModal} onNavigate={handleNavigate} />;
      case '/akademi/teknoloji-yapay-zeka':
        return <AkademiCategory lang={lang} type="teknoloji-yapay-zeka" onOpenApplyModal={handleOpenApplyModal} onNavigate={handleNavigate} />;
      case '/akademi/finans-hukuk-yonetim':
        return <AkademiCategory lang={lang} type="finans-hukuk-yonetim" onOpenApplyModal={handleOpenApplyModal} onNavigate={handleNavigate} />;
      case '/akademi/kurumsal':
        return <AkademiCategory lang={lang} type="kurumsal" onOpenApplyModal={handleOpenApplyModal} onNavigate={handleNavigate} />;
      case '/uygulama':
        return <UygulamaHome lang={lang} onOpenApplyModal={handleOpenApplyModal} onNavigate={handleNavigate} />;
      case '/uygulama/yazilim-mvp':
        return <UygulamaMVP lang={lang} onOpenApplyModal={handleOpenApplyModal} />;
      case '/uygulama/yapay-zeka-otomasyon':
        return <UygulamaAI lang={lang} onOpenApplyModal={handleOpenApplyModal} />;
      case '/uygulama/dijital-pazarlama-growth':
        return <UygulamaGrowth lang={lang} onOpenApplyModal={handleOpenApplyModal} />;
      case '/uygulama/satis-crm':
        return <UygulamaSatis lang={lang} onOpenApplyModal={handleOpenApplyModal} />;
      case '/uygulama/finans-hukuk':
        return <UygulamaFinans lang={lang} onOpenApplyModal={handleOpenApplyModal} />;
      case '/uygulama/yonetim-organizasyon':
        return <UygulamaYonetim lang={lang} onOpenApplyModal={handleOpenApplyModal} />;
      case '/uygulama/medya-tasarim':
        return <UygulamaMedya lang={lang} onOpenApplyModal={handleOpenApplyModal} />;
      case '/buyume-yatirim':
        return <GrowthVenture lang={lang} onOpenApplyModal={handleOpenApplyModal} onNavigate={handleNavigate} />;
      case '/buyume-yatirim/yatirima-hazirlik':
        return <YatirimHazirlik lang={lang} onOpenApplyModal={handleOpenApplyModal} />;
      case '/buyume-yatirim/uluslararasilasma':
        return <Globallesme lang={lang} onOpenApplyModal={handleOpenApplyModal} />;
      case '/kurumsal':
        return <Kurumsal lang={lang} onOpenApplyModal={handleOpenApplyModal} />;
      case '/medya':
        return <Medya lang={lang} onNavigate={handleNavigate} />;
      case '/yayinlar':
        return <Yayinlar lang={lang} onNavigate={handleNavigate} />;
      case '/yazarlar':
        return <Yazarlar lang={lang} onNavigate={handleNavigate} />;
      case '/etkinlikler':
        return <Yayinlar lang={lang} onNavigate={handleNavigate} />;
      case '/icerikler':
        return <Yayinlar lang={lang} onNavigate={handleNavigate} />;
      case '/basvur':
        return <Basvur lang={lang} onOpenApplyModal={handleOpenApplyModal} />;
      case '/iletisim':
        return <Iletisim lang={lang} onNavigate={handleNavigate} onOpenApplyModal={handleOpenApplyModal} />;
      case '/sik-sorulan-sorular':
        return <Sss lang={lang} onNavigate={handleNavigate} onOpenApplyModal={handleOpenApplyModal} />;
      case '/acik-kaynak-kutuphanesi':
      case '/acik-kaynak-araclar':
        return <AcikKaynakKutuphanesi lang={lang} onNavigate={handleNavigate} onOpenApplyModal={handleOpenApplyModal} />;
      default:
        return <Home lang={lang} onOpenApplyModal={handleOpenApplyModal} onFocusSection={handleFocusSection} onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#000000] text-gray-100 flex flex-col justify-between font-sans selection:bg-cyan-500/30 selection:text-white relative">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-md focus:bg-cyan-400 focus:text-[#080A0F] focus:font-semibold focus:text-xs"
      >
        {pageLang === 'tr' ? 'İçeriğe geç' : 'Skip to content'}
      </a>

      {/* Dynamic Navigation Header */}
      <Navbar lang={pageLang} onLanguageChange={handleLanguageChange} onOpenApplyModal={handleOpenApplyModal} onNavigate={handleNavigate} />

      {/* Dynamic Routing Container */}
      <main id="main-content" className="flex-grow">
        <Suspense fallback={<div className="min-h-screen bg-[#000000]" />}>
          {renderPage()}
        </Suspense>
      </main>

      {/* Footer & Final CTA */}
      <Footer lang={pageLang} onOpenApplyModal={handleOpenApplyModal} onNavigate={handleNavigate} />

      {/* Interactive Application Modal Wizard */}
      <ApplicationModal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
        initialType={modalType}
        initialStageId={initialStageId}
      />
      
    </div>
  );
}

export default App;
