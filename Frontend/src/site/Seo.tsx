import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';
import { SHOWCASE } from '@/data/projects';

const NAME = 'Keyssel Ymele';

function setMeta(selector: string, attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

/** Per-page title, description, canonical and social tags for the single-page app. */
export default function Seo() {
  const { pathname } = useLocation();
  const { lang, tData } = useLanguage();
  const fr = lang === 'fr';

  useEffect(() => {
    let title = fr
      ? `${NAME} — Ingénieur logiciel, développeur web full-stack`
      : `${NAME} — Software engineer, full-stack web developer`;
    let description = fr
      ? 'Ingénieur logiciel à Yaoundé : applications web full-stack, design, UI/UX, DevOps et IA. Projets, études de cas et contact.'
      : 'Software engineer in Yaoundé: full-stack web apps, design, UI/UX, DevOps and AI. Projects, case studies and contact.';

    const project = pathname.match(/^\/projets\/([^/]+)/);
    const domain = pathname.match(/^\/expertises\/([^/]+)/);
    if (project) {
      const p = SHOWCASE.find((x) => x.slug === project[1]);
      if (p) {
        title = `${p.name} — ${fr ? 'Étude de cas' : 'Case study'} · ${NAME}`;
        description = p[lang].pitch;
      }
    } else if (domain) {
      const m = tData.DOMAINS_META.find((d) => d.id === domain[1]);
      if (m) {
        title = `${m.label} · ${NAME}`;
        description = `${m.tagline}. ${tData.DOMAINS[m.id]?.intro ?? ''}`.trim().slice(0, 160);
      }
    } else if (pathname.startsWith('/expertises')) {
      title = `${fr ? 'Expertises' : 'Expertise'} · ${NAME}`;
    } else if (pathname.startsWith('/a-propos')) {
      title = `${fr ? 'À propos' : 'About'} · ${NAME}`;
    } else if (pathname.startsWith('/contact')) {
      title = `Contact · ${NAME}`;
      description = fr
        ? 'Un projet web, une identité visuelle ou un poste ? Écrivez-moi, je réponds sous 24 heures.'
        : 'A web project, a visual identity or a job offer? Write to me, I reply within 24 hours.';
    }

    const url = `${window.location.origin}${pathname === '/' ? '/' : pathname}`;
    document.title = title;
    document.documentElement.lang = lang;
    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', url);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = url;
  }, [pathname, lang, fr, tData]);

  return null;
}
