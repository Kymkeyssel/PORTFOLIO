# Portfolio Keyssel YMELE

Portfolio bilingue construit avec React, TypeScript et Vite. L’application inclut un formulaire email via Resend et Supabase Edge Functions, des scènes 3D Spline et l’assistant Hermes.

## Prérequis

- Node.js 18 ou plus récent et npm.
- Pour le formulaire email : compte Resend, domaine expéditeur vérifié et projet Supabase.
- Pour Hermes : projet Supabase lié, Supabase CLI et clé API Gemini.

## Démarrage local

```powershell
cd Frontend
npm.cmd install
if (-not (Test-Path .env.local)) { Copy-Item .env.example .env.local }
npm.cmd run dev
```

Vite affiche ensuite l’URL locale, généralement `http://localhost:5173`.

Complétez `Frontend/.env.local` avec l’URL et la clé publique Supabase. Les variables `VITE_*` sont intégrées au bundle navigateur : n’y placez jamais de clé secrète. La clé Resend doit rester dans les secrets de la fonction Supabase.

Les variables frontend attendues sont :

| Variable | Usage |
| --- | --- |
| `VITE_SITE_URL` | URL publique utilisée dans les métadonnées sociales |
| `VITE_SUPABASE_URL` | URL du projet Supabase |
| `VITE_SUPABASE_ANON_KEY` | Clé publique anon Supabase |

Sans configuration Resend/Supabase, le portfolio reste consultable, mais le formulaire email et Hermes ne seront pas opérationnels. En cas d’échec d’envoi, le formulaire propose un lien `mailto:` de secours.

## Formulaire de contact et Resend

La fonction `contact-email` valide les données, limite les envois par IP et appelle l’API Resend côté serveur. Configurez les secrets suivants dans Supabase (ne les ajoutez jamais au frontend) : `RESEND_API_KEY`, `RESEND_FROM_EMAIL` (adresse/domaine vérifié dans Resend), `CONTACT_TO_EMAIL` (adresse qui reçoit les messages), `SUPABASE_ANON_KEY` et `CORS_ALLOWED_ORIGINS` (origines exactes, séparées par des virgules).

Déployez la fonction avec `supabase functions deploy contact-email`. Ajoutez l’URL de production Netlify, par exemple `https://nom-du-site.netlify.app`, à `CORS_ALLOWED_ORIGINS`. En local, autorisez `http://localhost:5173`. Le nom de domaine d’expédition doit être validé dans Resend avant que les messages puissent être remis.

## Hermes et Supabase

La fonction Hermes utilise `GEMINI_API_KEY`, `SUPABASE_ANON_KEY` et `SUPABASE_DB_URL` côté serveur. Configurez-les comme secrets Supabase, jamais dans `.env.local` :

```powershell
supabase login
supabase link --project-ref rmscgxdndfeoezythcwt
supabase secrets set GEMINI_API_KEY='YOUR_GEMINI_API_KEY' RESEND_API_KEY='YOUR_RESEND_API_KEY' RESEND_FROM_EMAIL='Portfolio <contact@your-verified-domain.com>' CONTACT_TO_EMAIL='your-inbox@example.com' SUPABASE_ANON_KEY='YOUR_SUPABASE_ANON_KEY' SUPABASE_DB_URL='YOUR_SUPABASE_DATABASE_URL' CORS_ALLOWED_ORIGINS='https://keysselymele.com,https://your-netlify-site.netlify.app'
supabase db push
supabase functions deploy hermes
supabase functions deploy contact-email
```

Ajoutez au paramètre `CORS_ALLOWED_ORIGINS` chaque origine autorisée, séparée par une virgule, sans chemin final. Pour le développement local, ajoutez `http://localhost:5173` à cette liste. Les migrations créent les tables d’historique et de limitation partagée des requêtes. La limite de débit persiste entre instances lorsque la base est disponible ; en cas de panne de base, la fonction utilise un compteur local temporaire.

Pour le développement avec Supabase local, démarrez le stack avec `supabase start`, gardez l’origine `http://localhost:5173` autorisée et ajoutez les variables locales à `.env.local`.

## Commandes

À exécuter depuis `Frontend/` :

```powershell
npm.cmd run dev       # serveur Vite
npm.cmd run build     # build de production dans dist/
npm.cmd run preview   # prévisualisation du build
npm.cmd run lint      # ESLint
npm.cmd run typecheck # vérification TypeScript
npm.cmd run test      # tests Vitest existants
```

Vercel est configuré pour construire `Frontend` avec `npm run build` et publier `dist/`. Renseignez les variables `VITE_*` dans les paramètres de l’environnement Vercel avant le build.
