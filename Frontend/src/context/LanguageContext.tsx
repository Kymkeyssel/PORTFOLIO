import React, { createContext, useContext, useState, ReactNode } from 'react';
import * as frData from '../data/portfolio';
import * as enData from '../data/portfolio_en';

export type Language = 'fr' | 'en';

interface LanguageContextProps {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: keyof typeof UI_TRANSLATIONS['fr']) => string;
  tData: typeof frData;
}

const UI_TRANSLATIONS = {
  fr: {
    navbar_brand: "Keyssel YMELE",
    all_profiles: "Tous les profils",
    back_to_profiles: "← Retour aux profils",
    contact_title: "Travaillons ensemble",
    contact_subtitle: "Un projet, une idée, une collaboration ? Écrivez-moi, je réponds sous 24 h.",
    contact_email: "Email",
    contact_phone: "Téléphone",
    contact_location: "Localisation",
    contact_status_title: "Statut actuel",
    contact_status_desc: "Disponible pour de nouvelles opportunités & projets",
    contact_form_name: "Nom complet",
    contact_form_name_placeholder: "Votre nom",
    contact_form_email: "Email",
    contact_form_email_placeholder: "vous@exemple.com",
    contact_form_message: "Message",
    contact_form_message_placeholder: "Parlez-moi de votre projet…",
    contact_form_submit: "Envoyer le message",
    contact_form_sending: "Envoi en cours…",
    contact_form_send_error: "L’envoi a échoué. Écrivez-moi directement :",
    contact_form_sent_title: "Message envoyé !",
    contact_form_sent_desc: "Merci, je vous réponds dès que possible.",
    about_title: "À propos",
    about_download_cv: "Télécharger le CV",
    about_view_profiles: "Voir mes profils",
    about_cv_title: "Mon CV en bref",
    about_cv_subtitle: "Formation en génie logiciel, stages en entreprise et projets clients.",
    about_certifications: "Diplômes & certifications",
    about_certifications_subtitle: "Diplômes obtenus et certifications en préparation.",
    about_soft_skills: "Soft Skills",
    about_soft_skills_subtitle: "Mes qualités interpersonnelles au service du projet.",
    about_timeline: "Parcours",
    about_timeline_subtitle: "Expériences passées et évolutions professionnelles.",
    about_expertise_title: "Mes domaines d'expertise",
    about_expertise_subtitle: "Cinq univers, un seul profil.",
    home_explore: "Explorer mon travail",
    home_contact: "Me contacter",
    home_featured_projects: "Quelques études de cas",
    home_featured_projects_subtitle: "Découvrez des projets réels et mes approches pour les réaliser.",
    home_testimonials: "Ce qu'ils disent de moi",
    home_testimonials_subtitle: "Retours d'expérience de mes clients et collaborateurs.",
    home_view_all_projects: "Voir tous les profils",
    services_title: "Ce que je propose",
    services_subtitle: "Des prestations concrètes, adaptées à votre besoin.",
    skills_title: "Ma stack & savoir-faire",
    skills_subtitle: "Niveaux auto-évalués, mis à jour au fil des projets.",
    contact_method_email: "Email",
    contact_method_whatsapp: "WhatsApp",
    contact_form_phone: "WhatsApp",
    contact_form_phone_placeholder: "+237 XXXXXXXXX",
    contact_form_submit_whatsapp: "Envoyer via WhatsApp",
    projects_title: "Quelques réalisations",
    projects_subtitle: "Contexte, approche, résultats — pour chaque projet.",
    project_card_context: "Contexte",
    project_card_approach: "Approche",
    project_card_results: "Résultats",
    testimonials_title: "Recommandations",
    testimonials_subtitle: "Ils m'ont fait confiance pour leurs projets.",
    profiles_title: "Profils",
    profiles_hero_subtitle: "Cinq univers, un seul profil.",
    profiles_hero_desc: "Chaque domaine a sa propre expertise, son design et ses réalisations. Choisissez un profil à explorer.",
    profiles_explore: "Explorer le profil",
    profiles_subnav_all: "Tous les profils",
    profiles_hero_title: "Univers 3D : ",
    profiles_project_cta_title: "Un projet dans ce domaine ?",
    profiles_project_cta_desc: "Parlons-en — la première consultation est offerte.",
    profiles_project_cta_btn: "Me contacter",
    footer_nav: "Navigation",
    footer_profiles: "Profils",
    footer_designed_with: "Conçu avec",
    footer_rights: "Tous droits réservés.",
    search_placeholder: "Rechercher...",
    search_no_results: "Aucun résultat trouvé pour",
    search_results_title: "Résultats de recherche",
    search_type_project: "Projet",
    search_type_skill: "Compétence",
    search_type_service: "Service",
    lang_btn: "EN",
  },
  en: {
    navbar_brand: "Keyssel YMELE",
    all_profiles: "All Profiles",
    back_to_profiles: "← Back to Profiles",
    contact_title: "Let's work together",
    contact_subtitle: "A project, an idea, a collaboration? Write to me, I reply within 24 hours.",
    contact_email: "Email",
    contact_phone: "Phone",
    contact_location: "Location",
    contact_status_title: "Current Status",
    contact_status_desc: "Available for new opportunities & projects",
    contact_form_name: "Full Name",
    contact_form_name_placeholder: "Your name",
    contact_form_email: "Email",
    contact_form_email_placeholder: "you@example.com",
    contact_form_message: "Message",
    contact_form_message_placeholder: "Tell me about your project…",
    contact_form_submit: "Send Message",
    contact_form_sending: "Sending…",
    contact_form_send_error: "Sending failed. Please email me directly:",
    contact_form_sent_title: "Message sent!",
    contact_form_sent_desc: "Thank you, I will reply as soon as possible.",
    about_title: "About",
    about_download_cv: "Download CV",
    about_view_profiles: "View Profiles",
    about_cv_title: "My Resume in Brief",
    about_cv_subtitle: "Software engineering studies, company internships and client projects.",
    about_certifications: "Degrees & Certifications",
    about_certifications_subtitle: "Degrees earned and certifications in progress.",
    about_soft_skills: "Soft Skills",
    about_soft_skills_subtitle: "My interpersonal qualities at the service of the project.",
    about_timeline: "Path",
    about_timeline_subtitle: "Past experiences and professional evolutions.",
    about_expertise_title: "My Areas of Expertise",
    about_expertise_subtitle: "Five universes, one single profile.",
    home_explore: "Explore My Work",
    home_contact: "Contact Me",
    home_featured_projects: "A Few Case Studies",
    home_featured_projects_subtitle: "Discover real projects and my approaches to complete them.",
    home_testimonials: "What They Say About Me",
    home_testimonials_subtitle: "Feedback from my clients and collaborators.",
    home_view_all_projects: "View All Profiles",
    services_title: "What I Offer",
    services_subtitle: "Concrete services tailored to your needs.",
    skills_title: "My Stack & Know-how",
    skills_subtitle: "Self-assessed levels, updated throughout projects.",
    contact_method_email: "Email",
    contact_method_whatsapp: "WhatsApp",
    contact_form_phone: "WhatsApp",
    contact_form_phone_placeholder: "+237 XXXXXXXXX",
    contact_form_submit_whatsapp: "Send via WhatsApp",
    projects_title: "A Few Accomplishments",
    projects_subtitle: "Context, approach, results — for each project.",
    project_card_context: "Context",
    project_card_approach: "Approach",
    project_card_results: "Results",
    testimonials_title: "Recommendations",
    testimonials_subtitle: "They trusted me with their projects.",
    profiles_title: "Profiles",
    profiles_hero_subtitle: "Five universes, one single profile.",
    profiles_hero_desc: "Each domain has its own expertise, design and achievements. Choose a profile to explore.",
    profiles_explore: "Explore Profile",
    profiles_subnav_all: "All Profiles",
    profiles_hero_title: "3D Universe: ",
    profiles_project_cta_title: "A project in this area?",
    profiles_project_cta_desc: "Let's talk about it — the first consultation is free.",
    profiles_project_cta_btn: "Contact Me",
    footer_nav: "Navigation",
    footer_profiles: "Profiles",
    footer_designed_with: "Designed with",
    footer_rights: "All rights reserved.",
    search_placeholder: "Search...",
    search_no_results: "No results found for",
    search_results_title: "Search Results",
    search_type_project: "Project",
    search_type_skill: "Skill",
    search_type_service: "Service",
    lang_btn: "FR",
  }
};

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>('fr');

  const t = (key: keyof typeof UI_TRANSLATIONS['fr']): string => {
    return UI_TRANSLATIONS[lang][key] || UI_TRANSLATIONS['fr'][key] || String(key);
  };

  const tData = lang === 'fr' ? frData : (enData as unknown as typeof frData);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, tData }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
}
