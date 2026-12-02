import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Github, Linkedin, Copy, Check } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useT } from './useT';

export default function ContactBand() {
  const { tData } = useLanguage();
  const tr = useT();
  const [copied, setCopied] = useState(false);
  const email = tData.PROFILE.email;
  const wa = tData.PROFILE.phone.replace(/[^\d]/g, '');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <section className="relative px-5 pb-24 pt-10 sm:px-8 sm:pb-32" aria-labelledby="titre-contact">
      <div className="relative mx-auto max-w-[1400px]">
      {/* Cut-out portrait, no frame, rising out of the panel */}
      <img
        src="/keyssel-cut.webp"
        alt=""
        aria-hidden
        loading="lazy"
        width={459}
        height={803}
        className="pointer-events-none absolute bottom-0 right-[3%] z-10 hidden h-[calc(100%+90px)] w-auto select-none lg:block"
        style={{
          maskImage: 'linear-gradient(to bottom, black 82%, transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent)',
          filter: 'drop-shadow(0 30px 40px rgba(7,6,21,.6))',
        }}
      />
      <div className="shard hairline p-8 [--cut:56px] sm:p-14 lg:pr-[34%]">
        <h2 id="titre-contact" className="display text-6xl text-bone sm:text-[7vw] lg:text-[6vw]">
          {tr('Un projet en tête ?', 'Got a project in mind?')}
        </h2>
        <p className="mt-4 max-w-xl text-lg text-bone/75">
          {tr(
            'Racontez-moi votre besoin. Je réponds sous 24 heures avec une première piste concrète.',
            'Tell me what you need. I reply within 24 hours with a first concrete direction.'
          )}
        </p>

        <div className="mt-10 flex flex-col gap-5">
          <button
            type="button"
            onClick={copy}
            className="group flex min-w-0 items-center gap-3 text-left"
            aria-label={tr(`Copier l’adresse ${email}`, `Copy the address ${email}`)}
          >
            <span className="display-wide truncate text-2xl text-bone underline decoration-lilac decoration-2 underline-offset-8 transition group-hover:text-lilac sm:text-4xl">
              {email}
            </span>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full ring-1 ring-bone/25">
              {copied ? <Check className="h-4 w-4 text-[#5BD68A]" /> : <Copy className="h-4 w-4" />}
            </span>
            <span className="sr-only" aria-live="polite">{copied ? tr('Adresse copiée', 'Address copied') : ''}</span>
          </button>
          <div className="flex flex-wrap gap-3">
            <a href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full bg-[#5BD68A] px-6 font-semibold text-ink transition hover:brightness-110">
              <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
            </a>
            <Link to="/contact" className="inline-flex h-12 items-center rounded-full bg-bone px-6 font-semibold text-ink transition hover:bg-lilac">
              {tr('Écrire un message', 'Write a message')}
            </Link>
            <a href={tData.PROFILE.links.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid h-12 w-12 place-items-center rounded-full ring-1 ring-bone/25 transition hover:ring-bone">
              <Github className="h-5 w-5" />
            </a>
            {tData.PROFILE.links.linkedin && (
              <a href={tData.PROFILE.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid h-12 w-12 place-items-center rounded-full ring-1 ring-bone/25 transition hover:ring-bone">
                <Linkedin className="h-5 w-5" />
              </a>
            )}
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
