import React, { useEffect, useState } from 'react';
import { useRouter } from './lib/router.js';
import Layout from './components/Layout.jsx';
import HomePage from './pages/HomePage.jsx';
import DecorationsPage from './pages/DecorationsPage.jsx';
import CakesPage from './pages/CakesPage.jsx';
import ItemDetailPage from './pages/ItemDetailPage.jsx';
import GalleryPage from './pages/GalleryPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import AdminPage from './pages/AdminPage.jsx';
import { SITE_CONFIG, applySiteContent } from './data/siteData.js';

const STORAGE_KEY = 'atelier_fete_shortlist_v1';

function readSaved() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const { pathname, params } = useRouter();
  const [savedIds, setSavedIds] = useState(readSaved);
  const [, setContentVersion] = useState(0);

  useEffect(() => {
    let active = true;
    fetch('/api/content')
      .then((response) => response.ok ? response.json() : Promise.reject(new Error('Content unavailable')))
      .then((data) => {
        if (!active) return;
        applySiteContent(data.content || {});
        window.dispatchEvent(new Event('site-content-updated'));
        setContentVersion((version) => version + 1);
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // ignore storage quota errors
    }
  }, [savedIds]);

  useEffect(() => {
    const titles = {
      '/': `${SITE_CONFIG.brandName} — Bespoke Balloon Decor & Custom Cakes`,
      '/decorations': `Decorations — ${SITE_CONFIG.brandName}`,
      '/cakes': `Celebration Cakes — ${SITE_CONFIG.brandName}`,
      '/gallery': `Gallery — ${SITE_CONFIG.brandName}`,
      '/about': `About Us — ${SITE_CONFIG.brandName}`,
      '/contact': `Contact & Enquiry — ${SITE_CONFIG.brandName}`,
    };
    document.title = titles[pathname] || `${SITE_CONFIG.brandName}`;
  }, [pathname]);

  const toggleSave = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const clearSaved = () => setSavedIds([]);

  const renderPage = () => {
    if (pathname === '/admin') return <AdminPage />;
    if (pathname === '/') {
      return <HomePage savedIds={savedIds} onToggleSave={toggleSave} />;
    }
    if (pathname === '/decorations') {
      return (
        <DecorationsPage
          params={params}
          savedIds={savedIds}
          onToggleSave={toggleSave}
        />
      );
    }
    if (pathname === '/cakes') {
      return <CakesPage savedIds={savedIds} onToggleSave={toggleSave} />;
    }
    if (pathname === '/gallery') {
      return <GalleryPage params={params} />;
    }
    if (pathname === '/about') {
      return <AboutPage />;
    }
    if (pathname === '/contact') {
      return <ContactPage params={params} />;
    }
    if (pathname.startsWith('/item/')) {
      const parts = pathname.split('/').filter(Boolean);
      const kind = parts[1];
      const slug = parts[2];
      return (
        <ItemDetailPage
          kind={kind}
          slug={slug}
          savedIds={savedIds}
          onToggleSave={toggleSave}
        />
      );
    }
    return <HomePage savedIds={savedIds} onToggleSave={toggleSave} />;
  };

  return (
    <Layout
      pathname={pathname}
      savedIds={savedIds}
      onToggleSave={toggleSave}
      onClearSaved={clearSaved}
    >
      {renderPage()}
    </Layout>
  );
}
