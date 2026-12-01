import { Quote } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Testimonials() {
  const { t, tData } = useLanguage();
  // Hidden until real, consented recommendations are added to the data files.
  if (tData.TESTIMONIALS.length === 0) return null;

  return (
    <section className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
      <div className="mb-10 text-center" style={{ animation: 'fadeUp 0.6s both' }}>
        <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/80">
          <Quote className="h-3.5 w-3.5 text-fuchsia-300" /> {t('testimonials_title')}
        </span>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {t('home_testimonials')}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-white/60">
          {t('home_testimonials_subtitle')}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
        {tData.TESTIMONIALS.map((item, i) => (
          <figure
            key={item.author}
            className="glass-card relative overflow-hidden p-6"
            style={{ animation: `fadeUp 0.6s ${i * 0.1}s both` }}
          >
            <Quote className="absolute right-4 top-4 h-8 w-8 text-white/10" />
            <blockquote className="text-base leading-relaxed text-white/80">
              « {item.quote} »
            </blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <img src={item.avatar} alt={item.author} loading="lazy"
                className="h-11 w-11 rounded-full object-cover" />
              <div>
                <p className="text-sm font-semibold text-white">{item.author}</p>
                <p className="text-xs text-white/50">{item.role}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
