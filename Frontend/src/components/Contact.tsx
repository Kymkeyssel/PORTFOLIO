import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import {
  Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle2, ArrowRight, MessageCircle,
} from 'lucide-react';
import type { TabId } from '@/data/portfolio';

interface Props {
  onNavigate: (id: TabId) => void;
}

export default function Contact({ onNavigate }: Props) {
  const [sent, setSent] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [sendError, setSendError] = useState(false);
  const [contactMethod, setContactMethod] = useState<'email' | 'whatsapp'>('email');
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const { t, tData } = useLanguage();

  const formatPhone = (phone: string) => phone.replace(/\s+/g, '').replace(/[^+\d]/g, '');

  const buildWhatsAppMessage = () => {
    let msg = `Bonjour Keyssel, je m'appelle ${form.name}.`;
    if (form.phone) msg += ` Mon numéro WhatsApp: ${form.phone}.`;
    if (form.email) msg += ` Email: ${form.email}.`;
    msg += ` ${form.message}`;
    return msg;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (contactMethod === 'whatsapp') {
      const recipient = formatPhone(tData.PROFILE.phone);
      const message = encodeURIComponent(buildWhatsAppMessage());
      window.open(`https://wa.me/${recipient}?text=${message}`, '_blank');
      setSent(true);
      setTimeout(() => {
        setSent(false);
        setForm({ name: '', email: '', phone: '', message: '' });
      }, 3000);
    } else {
      setIsSending(true);
      setSendError(false);
      try {
        const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'http://localhost:54321';
        const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
        const response = await fetch(`${supabaseUrl}/functions/v1/contact-email`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(anonKey ? { Authorization: `Bearer ${anonKey}`, apikey: anonKey } : {}),
          },
          body: JSON.stringify({ name: form.name, email: form.email, message: form.message }),
        });

        if (!response.ok) throw new Error('Contact email request failed.');

        setSent(true);
        setTimeout(() => {
          setSent(false);
          setForm({ name: '', email: '', phone: '', message: '' });
        }, 4000);
      } catch {
        setSendError(true);
      } finally {
        setIsSending(false);
      }
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 pt-28 sm:px-6 sm:pt-32">
      <div className="mb-10 text-center" style={{ animation: 'fadeUp 0.6s both' }}>
        <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white/80">
          <Mail className="h-3.5 w-3.5 text-fuchsia-300" /> {t('profiles_project_cta_btn')}
        </span>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          <span className="text-gradient bg-gradient-to-r from-violet-400 via-fuchsia-400 to-sky-400">
            {t('contact_title')}
          </span>
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-base text-white/60">
          {t('contact_subtitle')}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Coordonnées + liens */}
        <div className="order-2 grid grid-cols-2 gap-3 lg:order-1 lg:flex lg:flex-col lg:gap-4" style={{ animation: 'fadeUp 0.6s 0.1s both' }}>
          <a href={`mailto:${tData.PROFILE.email}`}
            className="glass-card bg-white/15 group flex min-w-0 items-center gap-3 p-4 transition hover:-translate-y-1 hover:bg-white/20 sm:gap-4 sm:p-5">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-400/15"
              style={{ border: '1px solid rgba(167,139,250,0.3)' }}>
              <Mail className="h-5 w-5 text-violet-300" />
            </span>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-white/40">{t('contact_email')}</p>
              <p className="break-all text-xs font-semibold text-white">{tData.PROFILE.email}</p>
            </div>
            <ArrowRight className="ml-auto h-4 w-4 text-white/30 transition group-hover:translate-x-1 group-hover:text-white" />
          </a>

          <a href={`tel:${tData.PROFILE.phone}`}
            className="glass-card bg-white/15 group flex min-w-0 items-center gap-3 p-4 transition hover:-translate-y-1 hover:bg-white/20 sm:gap-4 sm:p-5">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sky-400/15"
              style={{ border: '1px solid rgba(56,189,248,0.3)' }}>
              <Phone className="h-5 w-5 text-sky-300" />
            </span>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-white/40">{t('contact_phone')}</p>
              <p className="text-xs font-semibold text-white">{tData.PROFILE.phone}</p>
            </div>
            <ArrowRight className="ml-auto h-4 w-4 text-white/30 transition group-hover:translate-x-1 group-hover:text-white" />
          </a>

          <div className="glass-card col-span-2 flex min-w-0 items-center gap-3 bg-white/15 p-4 sm:gap-4 sm:p-5 lg:col-span-1">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-fuchsia-400/15"
              style={{ border: '1px solid rgba(244,114,182,0.3)' }}>
              <MapPin className="h-5 w-5 text-fuchsia-300" />
            </span>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-white/40">{t('contact_location')}</p>
              <p className="break-words text-xs font-semibold text-white">{tData.PROFILE.location}</p>
            </div>
          </div>

          <div className="col-span-2 grid grid-cols-2 gap-3">
            <a href={tData.PROFILE.links.github} target="_blank" rel="noreferrer"
              className="glass-card bg-white/15 flex flex-col items-center gap-2 p-4 transition hover:-translate-y-1 hover:bg-white/20">
              <Github className="h-5 w-5 text-white" />
              <span className="text-xs text-white/60">GitHub</span>
            </a>
            <a href={tData.PROFILE.links.linkedin} target="_blank" rel="noreferrer"
              className="glass-card bg-white/15 flex flex-col items-center gap-2 p-4 transition hover:-translate-y-1 hover:bg-white/20">
              <Linkedin className="h-5 w-5 text-white" />
              <span className="text-xs text-white/60">LinkedIn</span>
            </a>
          </div>

          {/* Availability Status Badge */}
          <div className="glass-card col-span-2 flex items-center gap-4 bg-white/15 p-5 lg:col-span-1" style={{ animation: 'fadeIn 0.8s 0.3s both' }}>
            <div className="relative flex h-3 w-3 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-white/40">{t('contact_status_title')}</p>
              <p className="text-xs font-semibold text-white">{t('contact_status_desc')}</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="order-1 glass-card bg-white/15 p-6 sm:p-8 lg:order-2" style={{ animation: 'fadeUp 0.6s 0.2s both' }}>
          {sent ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <CheckCircle2 className="h-16 w-16 text-emerald-400" />
              <h3 className="text-xl font-semibold text-white">{t('contact_form_sent_title')}</h3>
              <p className="text-sm text-white/60">{t('contact_form_sent_desc')}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/50">
                  {t('contact_form_name')}
                </label>
                <input id="contact-name" name="name" autoComplete="name" required maxLength={100} value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-2xl bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition focus:bg-white/10 focus:ring-2 focus:ring-violet-400/50"
                  placeholder={t('contact_form_name_placeholder')} />
              </div>

              {/* Contact method toggle + conditional field */}
              <div>
                <div className="flex gap-1 mb-2">
                  <button
                    type="button"
                    onClick={() => setContactMethod('email')}
                    className={`flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium transition-all duration-300 ${
                      contactMethod === 'email'
                        ? 'glass-strong border border-white/20 text-white shadow-lg'
                        : 'glass border border-transparent text-white/50 hover:text-white/70'
                    }`}>
                    <Mail className="h-3 w-3" /> {t('contact_method_email')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setContactMethod('whatsapp')}
                    className={`flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium transition-all duration-300 ${
                      contactMethod === 'whatsapp'
                        ? 'glass-strong border border-white/20 text-white shadow-lg'
                        : 'glass border border-transparent text-white/50 hover:text-white/70'
                    }`}>
                    <MessageCircle className="h-3 w-3" /> {t('contact_method_whatsapp')}
                  </button>
                </div>

                {contactMethod === 'email' ? (
                  <div>
                    <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/50">{t('contact_form_email')}</label>
                    <input id="contact-email" name="email" autoComplete="email" required type="email" maxLength={254} value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full rounded-2xl bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition focus:bg-white/10 focus:ring-2 focus:ring-violet-400/50"
                      placeholder={t('contact_form_email_placeholder')} />
                  </div>
                ) : (
                  <div>
                    <label htmlFor="contact-phone" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/50">{t('contact_form_phone')}</label>
                    <input id="contact-phone" name="phone" autoComplete="tel" required type="tel" maxLength={30} value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full rounded-2xl bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition focus:bg-white/10 focus:ring-2 focus:ring-violet-400/50"
                      placeholder={t('contact_form_phone_placeholder')} />
                  </div>
                )}
              </div>

              {sendError && (
                <p role="alert" className="text-sm text-rose-300">
                  {t('contact_form_send_error')} <a className="underline underline-offset-2" href={`mailto:${tData.PROFILE.email}`}>{tData.PROFILE.email}</a>
                </p>
              )}

              {/* Message */}
              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/50">
                  {t('contact_form_message')}
                </label>
                <textarea id="contact-message" name="message" required maxLength={4000} rows={5} value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full resize-none rounded-2xl bg-white/5 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition focus:bg-white/10 focus:ring-2 focus:ring-violet-400/50"
                  placeholder={t('contact_form_message_placeholder')} />
              </div>

              {/* Submit */}
              <button type="submit" disabled={isSending} className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-400 to-sky-400 px-5 py-3 text-sm font-semibold text-ink-950 shadow-glow transition hover:scale-[1.02] disabled:cursor-wait disabled:opacity-70">
                {contactMethod === 'whatsapp' ? (
                  <>
                    <MessageCircle className="h-4 w-4" /> {t('contact_form_submit_whatsapp')}
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" /> {isSending ? t('contact_form_sending') : t('contact_form_submit')}
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* CTA back */}
      <div className="mt-12 text-center">
        <button onClick={() => onNavigate('profiles')}
          className="text-sm text-white/50 transition hover:text-white">
          {t('back_to_profiles')}
        </button>
      </div>
    </div>
  );
}
