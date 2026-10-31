import { TESTIMONIALS } from '@/data/portfolio';
import { Quote } from 'lucide-react';

export default function Testimonials() {
  return (
    <section className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
      <div className="mb-10 text-center" style={{ animation: 'fadeUp 0.6s both' }}>
        <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/80">
          <Quote className="h-3.5 w-3.5 text-fuchsia-300" /> Témoignages
        </span>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Ce que disent mes clients
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-white/60">
          La confiance se construit sur les résultats — voici quelques retours.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
        {TESTIMONIALS.map((t, i) => (
          <figure
            key={t.author}
            className="glass-card relative overflow-hidden p-6"
            style={{ animation: `fadeUp 0.6s ${i * 0.1}s both` }}
          >
            <Quote className="absolute right-4 top-4 h-8 w-8 text-white/10" />
            <blockquote className="text-base leading-relaxed text-white/80">
              « {t.quote} »
            </blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <img src={t.avatar} alt={t.author} loading="lazy"
                className="h-11 w-11 rounded-full object-cover" />
              <div>
                <p className="text-sm font-semibold text-white">{t.author}</p>
                <p className="text-xs text-white/50">{t.role}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
