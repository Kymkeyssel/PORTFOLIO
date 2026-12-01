import { useEffect, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Github, Linkedin, Mail, Phone, MapPin, X } from 'lucide-react';
import type { TabId } from '@/data/portfolio';

type LegalDocument = 'legal' | 'privacy' | null;

interface Props {
  onNavigate: (id: TabId) => void;
}

export default function Footer({ onNavigate }: Props) {
  const { t, tData, lang } = useLanguage();
  const [activeDocument, setActiveDocument] = useState<LegalDocument>(null);
  const isFrench = lang === 'fr';

  useEffect(() => {
    if (!activeDocument) return;

    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveDocument(null);
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [activeDocument]);

  const legalSections = isFrench
    ? [
        { title: 'Éditeur du site', body: `Le présent portfolio est édité par Keyssel Ymélé, développeur web et designer, établi à Yaoundé, Cameroun. Contact : ${tData.PROFILE.email} · ${tData.PROFILE.phone}.` },
        { title: 'Publication et hébergement', body: 'Directeur de la publication : Keyssel Ymélé. Le projet est configuré pour un déploiement sur Vercel ; l’hébergeur et le lieu effectifs doivent être confirmés auprès du fournisseur utilisé pour la mise en production.' },
        { title: 'Propriété intellectuelle', body: 'Sauf mention contraire, les textes, visuels, éléments graphiques et réalisations présentés sur ce site sont la propriété de Keyssel Ymélé ou sont utilisés avec autorisation. Toute reproduction ou réutilisation substantielle nécessite une autorisation préalable. Les marques et services tiers cités restent la propriété de leurs titulaires.' },
        { title: 'Responsabilité', body: 'Les informations sont fournies à titre indicatif et peuvent être mises à jour ou corrigées. L’éditeur ne garantit pas une disponibilité continue du site ni l’absence d’erreurs. Les liens externes renvoient vers des services dont l’éditeur ne contrôle pas le contenu ni les pratiques.' },
        { title: 'Contact', body: 'Pour toute question relative au site ou à son contenu, écrivez à ' + tData.PROFILE.email + '.' },
      ]
    : [
        { title: 'Website publisher', body: `This portfolio is published by Keyssel Ymélé, web developer and designer, based in Yaoundé, Cameroon. Contact: ${tData.PROFILE.email} · ${tData.PROFILE.phone}.` },
        { title: 'Publication and hosting', body: 'Publication director: Keyssel Ymélé. The project is configured for deployment on Vercel; the actual hosting provider and location should be confirmed with the provider used for production.' },
        { title: 'Intellectual property', body: 'Unless stated otherwise, the text, visuals, graphics and work shown on this site belong to Keyssel Ymélé or are used with permission. Prior permission is required for substantial reproduction or reuse. Third-party trademarks and services remain the property of their respective owners.' },
        { title: 'Disclaimer', body: 'Information is provided for general purposes and may be updated or corrected. The publisher does not guarantee uninterrupted availability or error-free content. External links lead to services whose content and practices are outside the publisher’s control.' },
        { title: 'Contact', body: `For questions about this website or its content, email ${tData.PROFILE.email}.` },
      ];

  const privacySections = isFrench
    ? [
        { title: 'Responsable et contact', body: `Le responsable du traitement est Keyssel Ymélé, joignable à ${tData.PROFILE.email}.` },
        { title: 'Données collectées et usages', body: 'Le formulaire de contact traite le nom, l’adresse email ou le numéro WhatsApp ainsi que le message, uniquement pour répondre à la demande. Si vous choisissez l’email, ces données sont transmises à Resend par une fonction Supabase Edge Function pour acheminer le message ; le choix WhatsApp ouvre le service WhatsApp avec le message prérempli, que vous envoyez vous-même. L’assistant Hermes reçoit les messages que vous saisissez, la langue choisie et des données techniques de requête ; l’adresse IP peut être utilisée pour limiter les abus. Les messages Hermes peuvent être transmis à Google Gemini pour générer une réponse et enregistrés dans Supabase si la base de données du service est activée.' },
        { title: 'Stockage sur votre appareil', body: 'Hermes conserve l’historique de conversation dans le stockage local du navigateur (localStorage) afin de le retrouver lors d’une visite ultérieure. Le site utilise aussi sessionStorage pour mémoriser l’affichage de son invitation pendant la session. Ces stockages fonctionnels ne sont pas des cookies publicitaires. Vous pouvez effacer l’historique Hermes depuis le widget ou supprimer les données du site dans les paramètres de votre navigateur.' },
        { title: 'Destinataires et services tiers', body: 'Les données nécessaires sont communiquées aux prestataires utilisés par les fonctions choisies : Supabase et Resend pour l’envoi du formulaire, WhatsApp si vous choisissez ce canal, et Supabase ainsi que Google Gemini pour Hermes. Ces prestataires peuvent traiter des données depuis différents pays selon leur infrastructure et leurs propres politiques. Consultez leurs politiques avant d’utiliser ces services.' },
        { title: 'Durée de conservation', body: 'L’historique conservé dans votre navigateur reste présent jusqu’à sa suppression par vous ou par le navigateur. Lorsque la base Hermes est activée, les échanges et l’adresse IP associée sont enregistrés côté serveur ; aucune suppression automatique à échéance fixe n’est définie dans le projet. Effacer l’historique depuis le widget demande la suppression des échanges associés à votre adresse IP, sous réserve de la disponibilité du service. Les prestataires appliquent également leurs propres règles de conservation. Les demandes de contact sont conservées le temps nécessaire à leur traitement et au suivi de l’échange.' },
        { title: 'Vos choix et vos droits', body: 'Vous pouvez choisir de ne pas utiliser le formulaire, WhatsApp ou Hermes. Selon la législation applicable, vous pouvez demander l’accès, la rectification ou la suppression des données personnelles vous concernant, et vous opposer à certains traitements. Pour exercer une demande, contactez ' + tData.PROFILE.email + '. Vous pouvez aussi effacer les données locales du navigateur ; cela ne supprime pas nécessairement les copies déjà transmises à un prestataire.' },
        { title: 'Cookies, mesure d’audience et sécurité', body: 'Le code du site inspecté n’intègre pas de publicité ni d’outil de mesure d’audience. Il utilise les stockages locaux décrits ci-dessus pour des fonctions du site. Des prestataires externes peuvent appliquer leurs propres technologies lorsque vous utilisez leurs services. Des mesures raisonnables sont mises en œuvre, mais aucun échange ou stockage en ligne ne peut être garanti totalement sûr.' },
      ]
    : [
        { title: 'Controller and contact', body: `The data controller is Keyssel Ymélé, reachable at ${tData.PROFILE.email}.` },
        { title: 'Data collected and purposes', body: 'The contact form processes your name, email address or WhatsApp number, and message solely to respond to your enquiry. If you choose email, this data is sent to Resend through a Supabase Edge Function for delivery. Choosing WhatsApp opens WhatsApp with a pre-filled message which you send yourself. Hermes receives the messages you enter, the selected language and technical request data; the IP address may be used for abuse prevention. Hermes messages may be sent to Google Gemini to generate a reply and stored in Supabase if the service database is enabled.' },
        { title: 'Storage on your device', body: 'Hermes saves chat history in your browser localStorage so it can be restored on a later visit. The site also uses sessionStorage to remember whether its invitation was shown during the session. These functional storage items are not advertising cookies. Clear the Hermes chat in its widget or remove this site’s data in your browser settings.' },
        { title: 'Recipients and third-party services', body: 'Necessary data is shared with providers for the features you choose: Supabase and Resend for contact email, WhatsApp if selected, and Supabase and Google Gemini for Hermes. Depending on their infrastructure, these providers may process data in different countries under their own policies. Review their privacy information before using those services.' },
        { title: 'Retention', body: 'Chat history in your browser remains until you or the browser deletes it. If the Hermes database is enabled, conversations and the associated IP address are stored server-side; the project does not define automatic deletion after a fixed period. Clearing chat in the widget requests deletion of conversations associated with your IP address, subject to service availability. Providers also apply their own retention policies. Contact enquiries are kept for as long as needed to handle and follow up on the exchange.' },
        { title: 'Your choices and rights', body: `You can choose not to use the contact form, WhatsApp or Hermes. Depending on applicable law, you may request access to, correction or deletion of your personal data, or object to certain processing. Contact ${tData.PROFILE.email} to make a request. Clearing browser data does not necessarily remove copies already sent to a provider.` },
        { title: 'Cookies, analytics and security', body: 'The reviewed site code does not include advertising or analytics tools. It uses the local storage described above for site functionality. External providers may use their own technologies when you use their services. Reasonable safeguards are used, but no online transmission or storage can be guaranteed completely secure.' },
      ];

  return (
    <footer className="relative border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4 md:gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-violet-400 to-sky-400 text-sm font-bold text-ink-950">
                K
              </span>
              <span className="text-lg font-semibold text-white">{tData.PROFILE.name}</span>
            </div>
            <p className="mt-3 max-w-sm text-sm text-white/60">{tData.PROFILE.bio}</p>
            <div className="mt-4 flex gap-3">
              <a href={tData.PROFILE.links.github} target="_blank" rel="noreferrer" aria-label="GitHub"
                className="grid h-9 w-9 place-items-center rounded-full glass transition hover:bg-white/15">
                <Github className="h-4 w-4 text-white" />
              </a>
              <a href={tData.PROFILE.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"
                className="grid h-9 w-9 place-items-center rounded-full glass transition hover:bg-white/15">
                <Linkedin className="h-4 w-4 text-white" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/40">{t('footer_nav')}</h4>
            <ul className="mt-4 space-y-2 text-sm">
              {tData.TABS.map((tTab) => (
                <li key={tTab.id}>
                  <button onClick={() => onNavigate(tTab.id)}
                    className="text-white/70 transition hover:text-white">
                    {tTab.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Profils */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/40">{t('footer_profiles')}</h4>
            <ul className="mt-4 space-y-2 text-sm">
              {tData.DOMAINS_META.map((d) => (
                <li key={d.id}>
                  <button onClick={() => onNavigate('profiles')}
                    className="text-white/70 transition hover:text-white">
                    {d.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact line */}
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-sm text-white/50">
          <a href={`mailto:${tData.PROFILE.email}`} className="inline-flex min-w-0 items-center gap-2 break-all transition hover:text-white">
            <Mail className="h-4 w-4" /> {tData.PROFILE.email}
          </a>
          <a href={`tel:${tData.PROFILE.phone}`} className="inline-flex items-center gap-2 transition hover:text-white">
            <Phone className="h-4 w-4" /> {tData.PROFILE.phone}
          </a>
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4" /> {tData.PROFILE.location}
          </span>
        </div>

        {/* Copyright */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} {tData.PROFILE.name}. {t('footer_rights')}</p>
          <nav aria-label={isFrench ? 'Informations légales' : 'Legal information'} className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <button type="button" onClick={() => setActiveDocument('legal')} className="transition hover:text-white">
              {isFrench ? 'Mentions légales' : 'Legal notice'}
            </button>
            <button type="button" onClick={() => setActiveDocument('privacy')} className="transition hover:text-white">
              {isFrench ? 'Politique de confidentialité' : 'Privacy policy'}
            </button>
          </nav>
        </div>
      </div>

      {activeDocument && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveDocument(null);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-dialog-title"
            className="glass-strong relative flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-white/15 shadow-glass"
          >
            <header className="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-7">
              <h2 id="legal-dialog-title" className="text-lg font-bold text-white sm:text-xl">
                {activeDocument === 'legal'
                  ? (isFrench ? 'Mentions légales' : 'Legal notice')
                  : (isFrench ? 'Politique de confidentialité' : 'Privacy policy')}
              </h2>
              <button
                type="button"
                autoFocus
                onClick={() => setActiveDocument(null)}
                aria-label={isFrench ? 'Fermer' : 'Close'}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/5 text-white/70 transition hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </header>
            <div className="overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
              <div className="space-y-5 text-sm leading-7 text-white/65">
                {(activeDocument === 'legal' ? legalSections : privacySections).map((section) => (
                  <section key={section.title}>
                    <h3 className="mb-1 text-sm font-semibold text-white">{section.title}</h3>
                    <p>{section.body}</p>
                  </section>
                ))}
                {activeDocument === 'legal' && (
                  <p className="rounded-2xl border border-amber-300/20 bg-amber-300/5 p-4 text-xs leading-6 text-amber-100/80">
                    {isFrench
                      ? 'À compléter avant publication : statut juridique exact de l’éditeur, adresse postale professionnelle complète et coordonnées définitives de l’hébergeur. Ces informations ne figurent pas dans le projet fourni.'
                      : 'To complete before publication: the publisher’s exact legal status, full professional postal address, and confirmed hosting provider details. These details were not present in the supplied project.'}
                  </p>
                )}
              </div>
            </div>
          </section>
        </div>
      )}
    </footer>
  );
}
