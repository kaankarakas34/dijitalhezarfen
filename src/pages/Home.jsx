import React from 'react';
import EditorialLeadSection from '../components/EditorialLeadSection';
import NewsMasonrySection from '../components/NewsMasonrySection';
import YoutubeShowcaseSection from '../components/YoutubeShowcaseSection';
import WhatWeDoSection from '../components/WhatWeDoSection';
import AuthorsSection from '../components/AuthorsSection';
import { kaanProfileRoutes } from '../data/kaanIdentity';
import { navigateAuthorLink } from '../data/authors';

export default function Home({ onNavigate, lang }) {
  const profile = kaanProfileRoutes[lang === 'en' ? 'en' : 'tr'];
  return (
    <div className="bg-[#000000]">
      {/* 1. Giriş: Yazarlardan (Kaan Karakaş & Haydar Karakaş) Öne Çıkan Yayınlar */}
      <EditorialLeadSection lang={lang} onNavigate={onNavigate} />

      <section aria-labelledby="home-kaan-profile" className="border-y border-white/10 bg-[#080B12] py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="home-kaan-profile" className="text-xl font-bold text-white">
            <a className="underline-offset-4 hover:text-cyber-cyan hover:underline" href={profile.path}
              onClick={(event) => navigateAuthorLink(event, profile.path, onNavigate)}>{profile.h1}</a>
          </h2>
          <p className="mt-2 max-w-3xl leading-relaxed text-gray-300">{profile.description}</p>
        </div>
      </section>

      <AuthorsSection lang={lang} onNavigate={onNavigate} />

      {/* 2. Haberler, Rehberler ve Diğer Yayınlar (Masonry) */}
      <NewsMasonrySection lang={lang} onNavigate={onNavigate} />

      {/* 3. YouTube Kanalından Videolar (Iframe) */}
      <YoutubeShowcaseSection lang={lang} onNavigate={onNavigate} />

      {/* 4. Biz Ne Yapıyoruz? (Akademi · Uygulama · Büyüme & Yatırım) */}
      <WhatWeDoSection lang={lang} onNavigate={onNavigate} />
    </div>
  );
}
