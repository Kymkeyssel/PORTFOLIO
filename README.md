# Portfolio Keyssel YMELE

Portfolio bilingue construit avec React, TypeScript et Vite. L’application inclut un formulaire EmailJS, des scènes 3D Spline et l’assistant Hermes hébergé sur Supabase Edge Functions.

## Prérequis

- Node.js 18 ou plus récent et npm.
- Pour le formulaire : compte et identifiants de service EmailJS.
- Pour Hermes : projet Supabase lié, Supabase CLI et clé API Gemini.

## Démarrage local

```powershell
cd Frontend
npm.cmd install
if (-not (Test-Path .env.local)) { Copy-Item .env.example .env.local }
npm.cmd run dev
```

Vite affiche ensuite l’URL locale, généralement `http://localhost:5173`.

Complétez `Frontend/.env.local` avec les identifiants EmailJS et Supabase. Les variables `VITE_*` sont intégrées au bundle navigateur : n’y placez jamais de clé secrète. `VITE_SUPABASE_ANON_KEY` est la clé publique anon du projet. EmailJS expose également sa clé publique par conception.

Les variables frontend attendues sont :

| Variable | Usage |
| --- | --- |
| `VITE_SITE_URL` | URL publique utilisée dans les métadonnées sociales |
| `VITE_EMAILJS_SERVICE_ID` | Service EmailJS du formulaire |
| `VITE_EMAILJS_TEMPLATE_ID` | Modèle EmailJS |
| `VITE_EMAILJS_PUBLIC_KEY` | Clé publique EmailJS |
| `VITE_SUPABASE_URL` | URL du projet Supabase |
| `VITE_SUPABASE_ANON_KEY` | Clé publique anon Supabase |

Sans identifiants, le portfolio reste consultable ; l’envoi par email et Hermes ne seront pas opérationnels. Le formulaire propose un lien `mailto:` de secours en cas d’échec EmailJS.

## Hermes et Supabase

La fonction Hermes utilise `GEMINI_API_KEY`, `SUPABASE_ANON_KEY` et `SUPABASE_DB_URL` côté serveur. Configurez-les comme secrets Supabase, jamais dans `.env.local` :

```powershell
supabase login
supabase link --project-ref rmscgxdndfeoezythcwt
supabase secrets set GEMINI_API_KEY='YOUR_GEMINI_API_KEY' SUPABASE_ANON_KEY='YOUR_SUPABASE_ANON_KEY' SUPABASE_DB_URL='YOUR_SUPABASE_DATABASE_URL' CORS_ALLOWED_ORIGINS='https://keysselymele.com'
supabase db push
supabase functions deploy hermes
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
