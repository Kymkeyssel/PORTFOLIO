import { Link } from 'react-router-dom';
import { useT } from './useT';

export default function NotFound() {
  const tr = useT();
  return (
    <section className="flex min-h-[80svh] flex-col items-start justify-center px-5 pt-32 sm:px-8">
      <p className="display text-[30vw] leading-none text-bone/15">404</p>
      <p className="display-wide -mt-[6vw] text-4xl text-bone">{tr('Cette page n’existe pas.', 'This page does not exist.')}</p>
      <Link to="/" className="mt-8 inline-flex h-12 items-center rounded-full bg-bone px-6 font-semibold text-ink">
        {tr('Revenir à l’accueil', 'Back to home')}
      </Link>
    </section>
  );
}
