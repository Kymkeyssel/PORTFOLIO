import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { useT } from './useT';

export default function SiteNav() {
  const { lang, setLang } = useLanguage();
  const tr = useT();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname, location.hash]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  const links = [
    { to: '/#projets', label: tr('Projets', 'Work') },
    { to: '/expertises', label: tr('Expertises', 'Expertise') },
    { to: '/a-propos', label: tr('À propos', 'About') },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`mx-auto flex max-w-[1400px] items-center justify-between px-5 transition-all duration-500 sm:px-8 ${
          scrolled ? 'py-3' : 'py-5 sm:py-7'
        }`}
      >
        <Link to="/" className="group flex items-center gap-3" aria-label={tr('Accueil', 'Home')}>
          <span className="relative grid h-10 w-10 place-items-center overflow-hidden bg-bone text-ink [clip-path:polygon(0_0,100%_0,100%_70%,70%_100%,0_100%)]">
            <span className="display text-xl transition-transform duration-500 group-hover:-translate-y-10">KY</span>
            <span className="display absolute translate-y-10 text-xl transition-transform duration-500 group-hover:translate-y-0">KY</span>
          </span>
          <span className="hidden text-sm leading-tight text-bone/80 sm:block">
            Keyssel Ymele
            <span className="block text-smoke">{tr('Ingénieur logiciel', 'Software engineer')}</span>
          </span>
        </Link>

        <nav
          aria-label={tr('Navigation principale', 'Main navigation')}
          className={`hidden items-center gap-1 rounded-full px-2 py-1.5 transition-colors duration-500 md:flex ${
            scrolled ? 'glass' : ''
          }`}
        >
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `relative rounded-full px-4 py-2 text-[15px] transition-colors hover:text-bone ${
                  isActive && !l.to.includes('#') ? 'text-bone' : 'text-bone/65'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
            className="h-10 rounded-full px-3 text-sm text-bone/70 transition hover:bg-white/10 hover:text-bone"
            aria-label={tr('Passer le site en anglais', 'Switch site to French')}
          >
            {lang === 'fr' ? 'EN' : 'FR'}
          </button>
          <Link
            to="/contact"
            className="hidden h-10 items-center rounded-full bg-bone px-5 text-sm font-semibold text-ink transition hover:bg-lilac sm:inline-flex"
          >
            {tr('Me contacter', 'Get in touch')}
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full glass md:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? tr('Fermer le menu', 'Close menu') : tr('Ouvrir le menu', 'Open menu')}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative block h-3 w-4">
              <span className={`absolute left-0 h-[2px] w-4 bg-bone transition ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 h-[2px] w-4 bg-bone transition ${open ? 'top-1.5 -rotate-45' : 'top-2.5'}`} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            className="fixed inset-0 -z-10 flex flex-col justify-end bg-ink/95 px-6 pb-16 backdrop-blur-xl md:hidden"
            initial={{ clipPath: 'circle(0% at 92% 4%)' }}
            animate={{ clipPath: 'circle(150% at 92% 4%)' }}
            exit={{ clipPath: 'circle(0% at 92% 4%)' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {[...links, { to: '/contact', label: tr('Contact', 'Contact') }].map((l, i) => (
              <motion.div
                key={l.to}
                initial={{ y: 60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.15 + i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                style={{ marginLeft: `${(i % 2) * 18}%` }}
              >
                <Link to={l.to} className="display block py-1 text-[17vw] text-bone">
                  {l.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
