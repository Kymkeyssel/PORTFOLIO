import { useEffect } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Background from '@/components/Background';
import About from '@/components/About';
import Contact from '@/components/Contact';
import { KodaWidget } from '@/components/koda';
import { useLanguage } from '@/context/LanguageContext';
import type { DomainId, TabId } from '@/data/portfolio';
import SiteNav from '@/site/SiteNav';
import Seo from '@/site/Seo';
import SiteFooter from '@/site/SiteFooter';
import HomePage from '@/site/HomePage';
import ProjectPage from '@/site/ProjectPage';
import ExpertisePage from '@/site/ExpertisePage';
import NotFound from '@/site/NotFound';

const SPLINE_HOME = 'https://prod.spline.design/fxAyUTjHYf1387zg/scene.splinecode';

const TAB_ROUTES: Record<TabId, string> = {
  home: '/',
  about: '/a-propos',
  profiles: '/expertises',
  contact: '/contact',
};

function useTabNavigation() {
  const navigate = useNavigate();
  return {
    goTab: (id: TabId) => navigate(TAB_ROUTES[id]),
    goDomain: (id: DomainId) => navigate(`/expertises/${id}`),
  };
}

function Page({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.main
      id="contenu"
      initial={reduce ? { opacity: 0 } : { opacity: 0, clipPath: 'inset(10% 0% 0% 0%)', y: 40 }}
      animate={reduce ? { opacity: 1 } : { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', y: 0 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, y: -24, transition: { duration: 0.25 } }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      onAnimationComplete={(def) => {
        // Drop the clip once revealed so sticky/overflowing children are not cut.
        if (typeof def === 'object') (document.getElementById('contenu') as HTMLElement | null)?.style.removeProperty('clip-path');
      }}
    >
      {children}
    </motion.main>
  );
}

export default function App() {
  const location = useLocation();
  const { tData, lang } = useLanguage();
  const { goTab, goDomain } = useTabNavigation();

  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 400);
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const domainMatch = location.pathname.match(/^\/expertises\/(\w+)/);
  const activeMeta = domainMatch ? tData.DOMAINS_META.find((d) => d.id === domainMatch[1]) : null;
  const glow = activeMeta?.glow ?? 'rgba(167,139,250,0.40)';
  const accent = activeMeta?.accent ?? 'from-violet-400 via-fuchsia-400 to-sky-400';

  return (
    <div className="relative min-h-screen">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-bone focus:px-4 focus:py-2 focus:text-ink"
      >
        {lang === 'fr' ? 'Aller au contenu' : 'Skip to content'}
      </a>
      <Background glow={glow} accent={accent} splineUrl={SPLINE_HOME} />
      <Seo />
      <SiteNav />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Page><HomePage /></Page>} />
          <Route path="/projets/:slug" element={<Page><ProjectPage /></Page>} />
          <Route path="/expertises" element={<Page><ExpertisePage /></Page>} />
          <Route path="/expertises/:domain" element={<Page><ExpertisePage /></Page>} />
          <Route path="/a-propos" element={<Page><About onNavigate={goTab} /></Page>} />
          <Route path="/contact" element={<Page><Contact onNavigate={goTab} /></Page>} />
          <Route path="*" element={<Page><NotFound /></Page>} />
        </Routes>
      </AnimatePresence>

      <SiteFooter />
      <KodaWidget onNavigateTab={goTab} onNavigateDomain={goDomain} />
    </div>
  );
}
