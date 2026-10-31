import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Search, X, Globe } from 'lucide-react';
import type { TabId, DomainId } from '@/data/portfolio';

interface Props {
  active: TabId;
  onChange: (id: TabId) => void;
  activeDomain: DomainId | null;
  onSelectDomain: (id: DomainId) => void;
}

interface SearchResult {
  type: 'project' | 'skill' | 'service';
  title: string;
  subtitle?: string;
  domainId: DomainId;
  domainName: string;
}

export default function Navbar({ active, onChange, onSelectDomain }: Props) {
  const { lang, setLang, t, tData } = useLanguage();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Show navbar glass background only when scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close search when clicking outside
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false);
        setSearchQuery('');
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const toggleSearch = () => {
    if (isSearchOpen) {
      setIsSearchOpen(false);
      setSearchQuery('');
    } else {
      setIsSearchOpen(true);
      setTimeout(() => searchInputRef.current?.focus(), 100);
    }
  };

  // Build search results based on active language data
  const searchResults: SearchResult[] = [];
  const normalizedQuery = searchQuery.trim().toLowerCase();

  if (normalizedQuery.length >= 2) {
    tData.DOMAINS_META.forEach((meta) => {
      const domainData = tData.DOMAINS[meta.id];
      if (!domainData) return;

      // Projects
      domainData.projects.forEach((proj) => {
        if (
          proj.title.toLowerCase().includes(normalizedQuery) ||
          proj.context.toLowerCase().includes(normalizedQuery) ||
          proj.approach.toLowerCase().includes(normalizedQuery) ||
          proj.results.toLowerCase().includes(normalizedQuery) ||
          proj.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
        ) {
          searchResults.push({
            type: 'project',
            title: proj.title,
            subtitle: proj.context,
            domainId: meta.id,
            domainName: meta.label,
          });
        }
      });

      // Skills
      domainData.skills.forEach((skill) => {
        if (
          skill.name.toLowerCase().includes(normalizedQuery) ||
          (skill.blurb && skill.blurb.toLowerCase().includes(normalizedQuery))
        ) {
          searchResults.push({
            type: 'skill',
            title: skill.name,
            subtitle: skill.blurb,
            domainId: meta.id,
            domainName: meta.label,
          });
        }
      });

      // Services
      domainData.services.forEach((service) => {
        if (
          service.title.toLowerCase().includes(normalizedQuery) ||
          service.desc.toLowerCase().includes(normalizedQuery)
        ) {
          searchResults.push({
            type: 'service',
            title: service.title,
            subtitle: service.desc,
            domainId: meta.id,
            domainName: meta.label,
          });
        }
      });
    });
  }

  const handleResultClick = (domainId: DomainId) => {
    onSelectDomain(domainId);
    setSearchQuery('');
    setIsSearchOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-4 sm:px-6 sm:pt-6">
      <nav aria-label={lang === 'fr' ? 'Navigation principale' : 'Main navigation'} className={`relative flex w-full max-w-5xl items-center gap-1 rounded-[1.25rem] p-1.5 transition-all duration-500 sm:gap-6 sm:rounded-[1.5rem] sm:p-2.5 ${
        scrolled
          ? 'glass-strong shadow-glass'
          : 'bg-transparent border border-white/0'
      }`}>
        {/* Brand */}
        <button
          onClick={() => onChange('home')}
          className="group flex shrink-0 items-center gap-2 rounded-full px-1 py-1.5 sm:px-4"
          aria-label="Accueil"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-violet-400 to-sky-400 text-sm font-bold text-ink-950 shadow-glow">
            K
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-white md:block">
            {tData.PROFILE.firstName} <span className="text-white/60">YMELE</span>
          </span>
        </button>

        {/* Tabs */}
        <div className="flex min-w-0 flex-1 items-center justify-center gap-2 overflow-visible rounded-full px-0 sm:gap-2.5 sm:px-1">
          {tData.TABS.map((tTab) => {
            const Icon = tTab.icon;
            // Now clicking on "profiles" just sends the user to "Tous les profils" and resets activeDomain
            const isActive = active === tTab.id;

            return (
              <button
                key={tTab.id}
                onClick={() => onChange(tTab.id)}
                aria-label={tTab.label}
                title={tTab.label}
                className={`relative flex shrink-0 items-center gap-1.5 whitespace-nowrap px-1.5 py-2 text-xs font-medium transition-all duration-300 sm:px-4 sm:text-sm ${
                  isActive
                    ? 'text-gradient bg-gradient-to-r from-violet-400 via-fuchsia-400 to-sky-400'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" style={isActive ? { color: '#c084fc' } : {}} />
                <span className="hidden lg:inline">{tTab.short}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-gradient-to-r from-violet-400 via-fuchsia-400 to-sky-400" />
                )}
              </button>
            );
          })}
        </div>

        {/* Interactive Search & Language Selector Container */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2" ref={searchContainerRef}>
          {/* Expandable Search Input */}
          <div
            className={`flex items-center rounded-full bg-white/5 border border-white/10 transition-all duration-300 relative ${
              isSearchOpen
                ? 'absolute left-11 right-12 z-20 h-10 px-3 py-1.5 sm:static sm:left-auto sm:right-auto sm:w-44 lg:w-56'
                : 'h-10 w-10 justify-center'
            }`}
          >
            <button
              onClick={toggleSearch}
              className="text-white/70 hover:text-white transition-colors focus:outline-none"
              aria-label={t('search_placeholder')}
            >
              <Search className="h-4.5 w-4.5" />
            </button>

            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('search_placeholder')}
              className={`bg-transparent text-xs text-white outline-none border-none placeholder-white/30 transition-all duration-300 ${
                isSearchOpen ? 'w-full ml-2 opacity-100' : 'w-0 opacity-0 pointer-events-none'
              }`}
            />

            {isSearchOpen && searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="text-white/30 hover:text-white/70 transition-colors ml-1 focus:outline-none"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}

            {/* Floating Search Results */}
            {isSearchOpen && normalizedQuery.length >= 2 && (
              <div className="absolute left-0 right-0 top-full mt-2 w-full max-w-[calc(100vw_-_2rem)] rounded-3xl glass-strong p-3 shadow-glass z-50 max-h-80 overflow-y-auto border border-white/10 sm:left-auto sm:right-0 sm:w-80">
                <p className="px-2 pb-2 text-[10px] font-semibold uppercase tracking-wider text-white/40 border-b border-white/5">
                  {t('search_results_title')} ({searchResults.length})
                </p>
                {searchResults.length === 0 ? (
                  <p className="px-2 py-3 text-xs text-white/50">
                    {t('search_no_results')} "{searchQuery}"
                  </p>
                ) : (
                  <div className="mt-1 space-y-1.5">
                    {searchResults.map((res, index) => {
                      const badgeBg =
                        res.type === 'project'
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                          : res.type === 'skill'
                          ? 'bg-violet-500/20 text-violet-300 border-violet-500/30'
                          : 'bg-sky-500/20 text-sky-300 border-sky-500/30';

                      const typeLabel =
                        res.type === 'project'
                          ? t('search_type_project')
                          : res.type === 'skill'
                          ? t('search_type_skill')
                          : t('search_type_service');

                      return (
                        <button
                          key={`${res.type}-${res.title}-${index}`}
                          onClick={() => handleResultClick(res.domainId)}
                          className="group flex w-full flex-col gap-1 rounded-2xl px-3 py-2 text-left hover:bg-white/10 transition-colors"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="block text-xs font-semibold text-white truncate group-hover:text-violet-300 transition-colors">
                              {res.title}
                            </span>
                            <span className={`text-[9px] font-medium px-2 py-0.5 rounded-full border ${badgeBg}`}>
                              {typeLabel}
                            </span>
                          </div>
                          {res.subtitle && (
                            <span className="block text-[10px] text-white/50 truncate">
                              {res.subtitle}
                            </span>
                          )}
                          <span className="block text-[9px] font-semibold text-white/30 uppercase tracking-widest mt-0.5">
                            {res.domainName}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Language Toggle Button */}
          <button
            onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/5 border border-white/10 text-[11px] font-bold text-white transition hover:bg-white/15 hover:scale-105"
            aria-label="Change language"
          >
            <Globe className="h-3.5 w-3.5 mr-0.5 text-white/70" />
            {lang === 'fr' ? 'EN' : 'FR'}
          </button>
        </div>
      </nav>
    </header>
  );
}
