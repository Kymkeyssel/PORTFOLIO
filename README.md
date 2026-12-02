# Portfolio Keyssel YMELE

Portfolio bilingue (React, TypeScript, Vite, Tailwind) avec formulaire de contact via Resend et assistant IA Hermes, tous deux servis par des Supabase Edge Functions.

## Structure

```
PORTFOLIO/
├── .github/workflows/supabase-keepalive.yml   # ping Supabase tous les 3 jours (évite la mise en pause du projet gratuit)
├── README.md
└── Frontend/                                  # tout le projet
    ├── src/                                   # site React (pages dans src/site, Hermes dans src/components/hermes)
    ├── public/                                # images, captures des projets, CV
    ├── supabase/
    │   ├── config.toml
    │   ├── functions/hermes/                  # assistant IA (Gemini)
    │   ├── functions/contact-email/           # formulaire de contact (Resend)
    │   └── migrations/                        # tables d'historique, limitation de débit, keepalive
    ├── index.html, vite.config.ts, vercel.json
    └── package.json
```

## Développement local

Prérequis : Node.js 18+.

```powershell
cd Frontend
npm install
if (-not (Test-Path .env.local)) { Copy-Item .env.example .env.local }
npm run dev
```

Le site est servi sur http://localhost:5173.

`Frontend/.env.local` contient les variables publiques du navigateur : `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` et éventuellement `VITE_SITE_URL`. N'y placez jamais de clé secrète.

## Commandes (depuis `Frontend/`)

```powershell
npm run dev        # serveur de développement (port 5173)
npm run build      # build de production dans dist/ (génère aussi sitemap.xml et robots.txt)
npm run preview    # prévisualisation du build
npm run lint       # ESLint
npm test -- --run  # tests Vitest
```

## Déploiement

**Site — Vercel** : importer le dépôt avec **Root Directory = `Frontend`**. Vercel lance `npm run build` et publie `dist/`. Renseigner `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY` (et `VITE_SITE_URL` si domaine personnalisé) dans les variables d'environnement Vercel.

**Edge Functions — Supabase** : les secrets se configurent dans Supabase, jamais dans le frontend.

| Secret | Fonction | Rôle |
| --- | --- | --- |
| `RESEND_API_KEY` | contact-email | clé API Resend |
| `CONTACT_TO_EMAIL` | contact-email | adresse qui reçoit les messages |
| `RESEND_FROM_EMAIL` | contact-email | expéditeur sur un domaine vérifié dans Resend |
| `GEMINI_API_KEY` | hermes | clé API Gemini |
| `GEMINI_MODEL` | hermes | optionnel, modèle Gemini à utiliser |
| `CORS_ALLOWED_ORIGINS` | les deux | origines autorisées, séparées par des virgules (ex. `https://mon-site.vercel.app,http://localhost:5173`) |

`SUPABASE_DB_URL` est fourni automatiquement par Supabase.

Depuis `Frontend/` :

```powershell
npx supabase login
npx supabase link --project-ref rmscgxdndfeoezythcwt
npx supabase secrets set RESEND_API_KEY=... CONTACT_TO_EMAIL=... RESEND_FROM_EMAIL=... GEMINI_API_KEY=... CORS_ALLOWED_ORIGINS=...
npx supabase db push
npx supabase functions deploy hermes
npx supabase functions deploy contact-email
```

Le workflow GitHub `supabase-keepalive.yml` a besoin des secrets de dépôt `SUPABASE_URL` et `SUPABASE_ANON_KEY`.
