interface HermesFooterProps {
  lang: 'fr' | 'en';
}

export function HermesFooter({ lang }: HermesFooterProps) {
  return (
    <div className="py-2 px-6 text-center border-t border-white/[0.08] bg-slate-950/35 backdrop-blur-xl select-none">
      <p className="text-[9px] text-white/40 font-sans tracking-wide">
        Powered by <span className="font-semibold text-purple-400/50">Kym AI</span> •{' '}
        {lang === 'fr'
          ? 'Les réponses peuvent contenir des erreurs.'
          : 'Responses may contain errors.'}
      </p>
    </div>
  );
}
