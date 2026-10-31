import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Background from '@/components/Background';
import Footer from '@/components/Footer';
import Home from '@/components/Home';
import About from '@/components/About';
import Profiles from '@/components/Profiles';
import Contact from '@/components/Contact';
import type { TabId, DomainId } from '@/data/portfolio';
import { useLanguage } from '@/context/LanguageContext';
import { HermesWidget } from '@/components/hermes';

const HOME_THEME = {
  glow: 'rgba(167,139,250,0.45)',
  accent: 'from-violet-400 via-fuchsia-400 to-sky-400',
  splineUrl: 'https://prod.spline.design/fxAyUTjHYf1387zg/scene.splinecode', // Modifié ici
};

export default function App() {
  const [tab, setTab] = useState<TabId>('home');
  const [domain, setDomain] = useState<DomainId | null>(null);
  const { tData } = useLanguage();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [tab, domain]);

  const goTab = (id: TabId) => {
    setDomain(null);
    setTab(id);
  };

  const goDomain = (id: DomainId) => {
    setDomain(id);
    setTab('profiles');
  };

  // Determine active theme & spline scene for the background
  const activeMeta = domain ? tData.DOMAINS_META.find((d) => d.id === domain) : null;
  const activeDomainData = domain ? tData.DOMAINS[domain] : null;

  const glow = activeMeta?.glow ?? HOME_THEME.glow;
  const accent = activeMeta?.accent ?? HOME_THEME.accent;
  const splineUrl = activeDomainData?.splineUrl ?? HOME_THEME.splineUrl;

  return (
    <div className="relative min-h-screen">
      <Background glow={glow} accent={accent} splineUrl={splineUrl} />
      <Navbar
        active={tab}
        onChange={goTab}
        activeDomain={domain}
        onSelectDomain={goDomain}
      />

      <main key={`${tab}-${domain ?? ''}`} className="animate-fadeIn">
        {tab === 'home' && <Home onNavigate={goTab} onSelectDomain={goDomain} />}
        {tab === 'about' && <About onNavigate={goTab} />}
        {tab === 'profiles' && (
          <Profiles
            onNavigate={goTab}
            activeDomain={domain}
            onSelectDomain={goDomain}
          />
        )}
        {tab === 'contact' && <Contact onNavigate={goTab} />}
      </main>

      <Footer onNavigate={goTab} />
      <HermesWidget onNavigateTab={goTab} onNavigateDomain={goDomain} />
    </div>
  );
}
