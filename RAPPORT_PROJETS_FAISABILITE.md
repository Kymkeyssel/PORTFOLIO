# Rapport — Projets présentés dans le portfolio et étude de faisabilité

**Date :** 4 novembre 2026  
**Objectif :** inventorier les projets mentionnés dans le portfolio, résumer leur périmètre et évaluer comment les développer réellement, sans présenter comme vérifiés des résultats qui ne le sont pas.

## 1. Synthèse et précautions de crédibilité

Le portfolio présente **24 études de cas** réparties dans six domaines. Les cartes les formulent comme des réalisations et affichent des résultats chiffrés. Toutefois, l’état du dépôt ne permet pas de confirmer que ces projets ont été livrés à des clients : aucun lien de dépôt ni de démonstration n’est renseigné dans ces cartes. Les chiffres indiqués sont donc des **affirmations du portfolio, non vérifiées ici**.

Pour renforcer la crédibilité :

- distinguer explicitement les réalisations livrées, les prototypes et les concepts fictifs ;
- associer chaque réalisation à des preuves appropriées : démo, dépôt, captures, livrables ou témoignage autorisé ;
- ne publier des métriques qu’avec leur période, leur périmètre et leur méthode de mesure ; sinon, les retirer ou les présenter comme objectifs ;
- utiliser des données fictives ou anonymisées pour les démonstrations ; obtenir les autorisations nécessaires avant toute intervention sur un système client.

Les durées ci-dessous sont des estimations indicatives pour un MVP développé seul. Elles varient selon le niveau de finition, les accès, les intégrations et les validations externes.

## 2. Études de cas recensées

### A. Développement web

#### Nova Shop
- **Description dans le portfolio :** boutique en ligne locale avec panier instable et sans paiement intégré ; approche annoncée en React, Supabase et Stripe, avec état temps réel et tests Playwright. Le portfolio affirme +40 % de conversion, un panier sans bug et un déploiement en trois semaines.
- **MVP réaliste :** catalogue, panier persistant, paiement Stripe en mode test, suivi de commande simple et tests automatisés du parcours d’achat.
- **Faisabilité : élevée — 2 à 4 semaines.** Prévoir les webhooks, les erreurs de paiement, la gestion du stock et la sécurité des données.

#### TaskFlow
- **Description dans le portfolio :** outil de suivi des tâches pour équipes dispersées, annoncé avec React, Node, WebSocket, synchronisation en temps réel et rôles utilisateurs. Les résultats affichés sont six équipes, 70 % de tâches perdues en moins et 99,5 % de disponibilité.
- **MVP réaliste :** espaces d’équipe, tâches, statuts, rôles, commentaires et mises à jour en temps réel ; commencer avec une synchronisation plus simple si les WebSockets ne sont pas nécessaires.
- **Faisabilité : élevée — 3 à 5 semaines.** Les permissions, la cohérence des données et la disponibilité demandent des tests sérieux.

#### Portfolio CMS
- **Description dans le portfolio :** éditeur visuel de portfolio avec Vite et Supabase, glisser-déposer et règles d’accès par utilisateur. Le portfolio annonce 15 créatifs actifs et une publication en dix minutes.
- **MVP réaliste :** authentification, création de projets, téléversement d’images, thèmes limités et publication d’une page publique.
- **Faisabilité : élevée — 2 à 4 semaines.** Sécuriser les fichiers, les règles d’accès et les limites de stockage.

#### DevBlog
- **Description dans le portfolio :** blog technique lent, avec recherche full-text, flux RSS et MDX ; les résultats annoncés sont un temps de chargement divisé par trois et +60 % de trafic organique en deux mois.
- **MVP réaliste :** articles MDX/Markdown, catégories, recherche, flux RSS, métadonnées SEO et mesure de performance.
- **Faisabilité : très élevée — 1 à 3 semaines.** C’est un bon projet de départ pour produire rapidement une démo complète. Les gains SEO nécessitent une mesure réelle dans le temps.

### B. Identité visuelle et design graphique

Ces projets peuvent être présentés comme des études de cas de design, même sans développement logiciel. En l’absence de client réel, préciser qu’il s’agit de concepts ou de marques fictives et ne pas leur attribuer de résultats commerciaux observés.

#### Maison Baobab
- **Description dans le portfolio :** identité d’une marque de mode africaine : recherche, naming, logo vectoriel, charte graphique et supports imprimés. Le portfolio annonce six supports et +35 % d’engagement Instagram.
- **Livrable réaliste :** logo et variantes, palette, typographies, règles d’usage et maquettes d’application.
- **Faisabilité : très élevée — 3 à 6 jours.** Les chiffres d’engagement exigent une campagne réelle et des données comparables.

#### Café Lumen
- **Description dans le portfolio :** identité et emballages pour un torréfacteur bio, avec logo, palette, illustrations et fichiers d’impression. Le portfolio annonce trois références, une marge supérieure de 20 % et une visibilité locale doublée.
- **Livrable réaliste :** identité de gamme, maquettes de packaging et fichiers prêts pour BAT/impression.
- **Faisabilité : très élevée — 3 à 6 jours.** Pour une commercialisation réelle, vérifier les obligations d’étiquetage et les contraintes d’impression.

#### Festival Téranga
- **Description dans le portfolio :** direction artistique, affiche, identité événementielle et signalétique. Le portfolio mentionne 5 000 visiteurs et une identité reconduite pendant deux ans.
- **Livrable réaliste :** affiche, déclinaisons numériques, système graphique et maquettes de signalétique.
- **Faisabilité : très élevée — 3 à 5 jours.** Ne pas présenter la fréquentation comme réelle si le festival n’a pas eu lieu.

#### Studio Ndaax
- **Description dans le portfolio :** naming et identité pour une agence créative : plateforme de marque, logo, charte et modèles de communication. Le portfolio annonce quatre clients au premier trimestre.
- **Livrable réaliste :** pistes de nom, positionnement, identité et modèles éditoriaux.
- **Faisabilité : très élevée — 3 à 7 jours.** Vérifier la disponibilité du nom et des marques avant tout usage commercial.

### C. UI/UX

#### BankApp
- **Description dans le portfolio :** refonte d’un parcours bancaire jugé confus, via recherche utilisateur, wireframes, prototype Figma et tests. Résultats annoncés : +40 % de rétention, 25 % de tickets support en moins et NPS +18.
- **MVP réaliste :** prototype cliquable avec connexion fictive, consultation de solde et virement simulé ; tests d’utilisabilité documentés.
- **Faisabilité : élevée comme prototype — 4 à 8 jours.** Une vraie application bancaire nécessite sécurité, conformité et intégrations spécialisées.

#### MediCare
- **Description dans le portfolio :** simplification d’un parcours de téléconsultation avec UI, prototype et accessibilité ; résultats annoncés : onboarding en trois étapes, satisfaction 4,7/5 et adoption +55 %.
- **MVP réaliste :** prototype accessible de recherche de praticien et prise de rendez-vous, avec états d’erreur et parcours testable.
- **Faisabilité : élevée comme prototype — 4 à 8 jours.** La production implique des exigences strictes de confidentialité et une analyse réglementaire des données de santé.

#### Orbit DS
- **Description dans le portfolio :** design system Figma avec tokens, plus de 60 composants et documentation ; le portfolio annonce une vélocité de design doublée et trois équipes alignées.
- **MVP réaliste :** tokens, documentation et une dizaine de composants cohérents, accessibles et démontrés dans quelques écrans.
- **Faisabilité : très élevée — 5 à 10 jours.** Prioriser la qualité et les règles d’usage plutôt qu’un grand nombre de composants.

#### FreshFood
- **Description dans le portfolio :** refonte UX d’une application de livraison avec onboarding, micro-interactions et tests A/B ; les résultats affichés sont 60 % de temps d’onboarding en moins et +30 % de complétion.
- **MVP réaliste :** prototype de commande avec parcours d’inscription simplifié et variantes d’écran à tester.
- **Faisabilité : élevée comme prototype — 4 à 7 jours.** Un véritable test A/B exige du trafic, une durée suffisante et une méthode de comparaison définie.

### D. Maintenance informatique

Ces cas supposent un environnement matériel réel et une autorisation d’intervention. Sans client, un laboratoire permet de montrer la méthode, mais pas de prouver des résultats opérationnels.

#### Clinique Nord
- **Description dans le portfolio :** maintenance de 25 postes vieillissants, plan de maintenance, serveur de sauvegarde et antivirus ; résultats annoncés : 80 % de pannes en moins, aucune perte de données et SLA tenu sur 12 mois.
- **MVP réaliste :** étude de cas de laboratoire comprenant inventaire fictif, plan de maintenance, stratégie de sauvegarde et restauration testée.
- **Faisabilité : moyenne — 1 à 3 semaines.** Tout environnement de santé réel demande une autorisation explicite et une protection renforcée des données.

#### École Tech
- **Description dans le portfolio :** déploiement de 40 postes, image système, réseau Wi-Fi mesh et configuration centralisée ; le portfolio annonce trois jours de déploiement et aucune panne critique.
- **MVP réaliste :** démonstration de déploiement d’image et documentation d’une configuration Wi-Fi sur du matériel de test.
- **Faisabilité : moyenne — 1 à 2 semaines.** Dépend du matériel, du réseau et des accès disponibles.

#### Boutique SaaS
- **Description dans le portfolio :** structuration de la revente de licences avec catalogue, onboarding, hotline et suivi des incidents. Résultats annoncés : plus de 100 clients, satisfaction 4,8/5 et churn réduit de 15 %.
- **MVP réaliste :** portail de support avec catalogue de démonstration, demandes d’assistance et suivi des incidents.
- **Faisabilité : élevée pour le portail — 2 à 4 semaines.** La revente réelle nécessite des accords fournisseurs et des conditions de support claires.

#### Plan de prévention
- **Description dans le portfolio :** audit IT, cartographie des risques, calendrier annuel et indicateurs ; résultats annoncés : risques critiques réduits de 60 % et aucun incident majeur en un an.
- **MVP réaliste :** modèle d’audit pour PME avec inventaire, registre de risques, recommandations priorisées et plan de suivi.
- **Faisabilité : élevée — 3 à 7 jours.** Présenter les résultats comme une méthode ou une simulation tant qu’un audit réel n’a pas été effectué.

### E. Cloud

#### API Scale
- **Description dans le portfolio :** transformation d’une API monolithique en microservices sur Cloud Run avec autoscaling et CI/CD Cloud Build. Résultats annoncés : montée à 1 000 requêtes/s, coût réduit de 45 % et aucune interruption pendant six mois.
- **MVP réaliste :** API conteneurisée, déploiement Cloud Run, pipeline CI/CD, tests de charge contrôlés et tableau des coûts.
- **Faisabilité : moyenne — 2 à 4 semaines.** Définir le profil de charge et publier les conditions de test avant d’annoncer un débit. Les coûts dépendent du trafic et de l’architecture.

#### Data Lake
- **Description dans le portfolio :** pipeline Cloud Storage vers BigQuery et tableaux de bord Looker Studio pour remplacer des analyses manuelles ; résultats annoncés : reporting en temps réel et 80 % de temps d’analyse en moins.
- **MVP réaliste :** jeu de données public ou fictif, ingestion planifiée vers BigQuery et tableau de bord documenté.
- **Faisabilité : élevée — 1 à 3 semaines.** Définir la fréquence d’ingestion : un traitement périodique n’est pas nécessairement du temps réel.

#### Secure IAM
- **Description dans le portfolio :** audit IAM GCP, refonte des rôles selon le moindre privilège et audits automatisés ; le portfolio annonce 60 % de permissions excessives en moins et zéro incident pendant un an.
- **MVP réaliste :** environnement GCP de laboratoire, rôles de test, rapport d’audit et démonstration de politiques de moindre privilège.
- **Faisabilité : moyenne — 1 à 2 semaines.** Ne jamais exposer de secrets ni d’informations d’accès client. Une absence d’incident ne prouve pas à elle seule la sécurité.

#### Zero-Downtime
- **Description dans le portfolio :** migration de VM vers GCP avec stratégie blue-green, réplication, tests de bascule et retour arrière. Résultats annoncés : zéro interruption, performances +30 % et coûts réduits de 20 %.
- **MVP réaliste :** application de test avec deux environnements, bascule contrôlée, vérifications et procédure de rollback documentées.
- **Faisabilité : moyenne — 2 à 4 semaines.** « Zéro interruption » doit être défini par un périmètre et étayé par des mesures reproductibles.

### F. IA et automatisation

#### Support Client RAG
- **Description dans le portfolio :** workflow n8n connecté à OpenAI GPT-4o et à une FAQ avec recherche sémantique ; le portfolio annonce 65 % de tickets nécessitant une intervention humaine en moins et des réponses instantanées 24/7.
- **MVP réaliste :** assistant répondant à partir d’une FAQ limitée, citant ses sources, sachant s’abstenir et proposant une escalade vers un humain.
- **Faisabilité : très élevée — 1 à 3 semaines.** Évaluer les réponses sur un jeu de questions et signaler les erreurs avant de prétendre réduire les tickets.

#### Générateur de Contenu
- **Description dans le portfolio :** agent n8n/Opal chargé de surveiller le web, synthétiser et planifier du contenu ; résultats annoncés : présence en ligne doublée et dix heures économisées par semaine.
- **MVP réaliste :** collecte de sources autorisées, génération de brouillons avec références et validation humaine avant publication.
- **Faisabilité : élevée — 1 à 2 semaines.** Respecter les droits sur les contenus, vérifier les faits et éviter une publication entièrement autonome au départ.

#### CRM Automation
- **Description dans le portfolio :** synchronisation Stripe, Airtable et HubSpot avec Make et webhooks pour automatiser la gestion des clients et factures ; le portfolio annonce aucune erreur de saisie et cinq heures administratives économisées par semaine.
- **MVP réaliste :** environnement de test, événements de paiement simulés, synchronisation, journalisation, déduplication et reprise sur erreur.
- **Faisabilité : élevée — 1 à 3 semaines.** Commencer avec des comptes de test et ne traiter de données réelles qu’après validation des reprises et permissions.

#### Scraper de Leads
- **Description dans le portfolio :** script Python et scraper Opal avec enrichissement par Claude API ; le portfolio annonce 500 prospects qualifiés par jour avec emails vérifiés.
- **MVP réaliste :** démonstration limitée à des sources autorisées et à des données nécessaires, avec déduplication et traçabilité de la provenance.
- **Faisabilité technique : possible, risque juridique et réputationnel élevé.** Avant tout développement ou usage commercial, vérifier la réglementation applicable, les conditions d’utilisation des sites, les droits de collecte et la légitimité du traitement d’adresses. Ne pas contourner des protections d’accès.

## 3. Projets effectivement présents dans le dépôt

Le dépôt contient le portfolio bilingue construit avec React, TypeScript et Vite, ainsi que l’assistant **Hermes**, un formulaire de contact via Supabase Edge Functions et Resend, et des scènes Spline. Le README documente les prérequis, variables et commandes de déploiement ([README.md](README.md#L1-L18), [README.md](README.md#L34-L50)).

Ces éléments sont plus faciles à étayer par des preuves réelles : code, captures, démo publique et description des limites. Le fonctionnement en production dépend cependant de la configuration des services et secrets décrits dans le README. Hermes est une réalisation intégrée au portfolio, mais ne doit pas être confondu avec les 24 études de cas.

## 4. Priorités de développement conseillées

1. **Documenter Hermes comme réalisation réelle :** publier une démo, un schéma d’architecture, quelques exemples représentatifs et les limites connues.
2. **Construire DevBlog ou Portfolio CMS :** ce sont des projets web de périmètre raisonnable, faciles à présenter avec code, tests et captures.
3. **Réaliser Support Client RAG :** mesurer la qualité des réponses sur un jeu de questions, montrer les sources et documenter les cas d’escalade.
4. **Présenter Maison Baobab, Café Lumen, Festival Téranga, Studio Ndaax et les cas UI/UX comme concepts/prototypes** s’ils n’ont pas été commandés ou livrés.
5. **Pour les cas de maintenance et cloud, créer un laboratoire reproductible** et préciser qu’il s’agit d’une simulation, sauf preuve d’intervention réelle.
6. **Revoir toutes les métriques du portfolio :** ajouter une méthode et des éléments justificatifs, ou les remplacer par des objectifs clairement identifiés.

## 5. Sources dans le dépôt

- Projets web : [Frontend/src/data/portfolio.ts](Frontend/src/data/portfolio.ts#L310-L349)
- Projets de design graphique : [Frontend/src/data/portfolio.ts](Frontend/src/data/portfolio.ts#L423-L461)
- Projets UI/UX : [Frontend/src/data/portfolio.ts](Frontend/src/data/portfolio.ts#L535-L571)
- Projets de maintenance : [Frontend/src/data/portfolio.ts](Frontend/src/data/portfolio.ts#L645-L682)
- Projets cloud : [Frontend/src/data/portfolio.ts](Frontend/src/data/portfolio.ts#L756-L793)
- Projets IA et automatisation : [Frontend/src/data/portfolio.ts](Frontend/src/data/portfolio.ts#L862-L901)
- Configuration et déploiement du portfolio : [README.md](README.md)
