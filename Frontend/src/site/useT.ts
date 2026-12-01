import { useLanguage } from '@/context/LanguageContext';

/** Inline bilingual copy: tr('Bonjour', 'Hello'). */
export function useT() {
  const { lang } = useLanguage();
  return (fr: string, en: string) => (lang === 'fr' ? fr : en);
}
