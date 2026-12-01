import { Link } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';
import { useT } from './useT';

export default function SiteFooter() {
  const { tData } = useLanguage();
  const tr = useT();
  return (
    <footer className="relative border-t border-bone/10 px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 text-sm text-bone/60 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Keyssel Ymele</p>
        <nav aria-label={tr('Liens du pied de page', 'Footer links')} className="flex flex-wrap gap-x-6 gap-y-2">
          <Link to="/#projets" className="hover:text-bone">{tr('Réalisations', 'Work')}</Link>
          <Link to="/expertises" className="hover:text-bone">{tr('Expertises', 'Expertise')}</Link>
          <Link to="/a-propos" className="hover:text-bone">{tr('À propos', 'About')}</Link>
          <Link to="/contact" className="hover:text-bone">Contact</Link>
          <a href={tData.PROFILE.links.github} target="_blank" rel="noreferrer" className="hover:text-bone">GitHub</a>
        </nav>
      </div>
    </footer>
  );
}
