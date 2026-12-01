import { serve } from "https://deno.land/std@0.224.0/http/server.ts"
import postgres from "npm:postgres@3.4.5"

const allowedOrigins = new Set(
  (Deno.env.get('CORS_ALLOWED_ORIGINS') || 'https://keysselymele.com')
    .split(',').map((origin) => origin.trim()).filter(Boolean),
)

function corsHeaders(origin: string | null): Record<string, string> {
  return {
  ...(origin && allowedOrigins.has(origin) ? { 'Access-Control-Allow-Origin': origin } : {}),
  'Vary': 'Origin',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, DELETE, OPTIONS',
  }
}

// ---------------------------------------------------------------------------
// Configuration
// ---------------------------------------------------------------------------
const GEMINI_API_KEY = Deno.env.get('GEMINI_API_KEY')
const DB_URL = Deno.env.get('SUPABASE_DB_URL')

// Modèle configurable via GEMINI_MODEL, avec repli automatique sur des modèles stables.
// NOTE: gemini-1.5-flash et gemini-2.0-flash ont été retirés de l'API — c'était la
// cause du bug "no reply" (404) puis de la lenteur (chaque appel testait d'abord un
// modèle mort). gemini-2.5-flash est le modèle stable de référence.
// Modeles configurables. Le fallback evite le modele 2.0 retire et place
// les modeles generiques recents avant l'ancien 2.5 pour les nouveaux projets.
const GEMINI_MODELS = [...new Set([
  Deno.env.get('GEMINI_MODEL'),
  'gemini-3.5-flash-lite',
  'gemini-3.8-flash',
  'gemini-2.5-flash',
].filter((m): m is string => Boolean(m)))]

const MAX_BODY_BYTES = 100_000
const HISTORY_LIMIT = 20

const RATE_LIMIT = { windowMs: 5 * 60_000, max: 30 }
const CACHE_TTL_MS = 15 * 60_000
const CACHE_MAX = 100

const GEMINI_URL =
  'https://generativelanguage.googleapis.com/v1beta/models'

// ---------------------------------------------------------------------------
// Anti-abus : rate limiting (mémoire d'instance)
// ---------------------------------------------------------------------------
const rateMap = new Map<string, { count: number; resetAt: number }>()

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const entry = rateMap.get(ip)
  if (!entry || now > entry.resetAt) {
    rateMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT.windowMs })
    return true
  }
  entry.count++
  return entry.count <= RATE_LIMIT.max
}

async function checkPersistentRateLimit(ip: string): Promise<boolean> {
  const db = await getDb()
  if (!db) return checkRateLimit(ip)
  try {
    const rows = await db`
      INSERT INTO public.hermes_rate_limits (ip, window_started_at, request_count)
      VALUES (${ip}, now(), 1)
      ON CONFLICT (ip) DO UPDATE SET
        window_started_at = CASE
          WHEN public.hermes_rate_limits.window_started_at <= now() - interval '5 minutes' THEN now()
          ELSE public.hermes_rate_limits.window_started_at
        END,
        request_count = CASE
          WHEN public.hermes_rate_limits.window_started_at <= now() - interval '5 minutes' THEN 1
          ELSE public.hermes_rate_limits.request_count + 1
        END
      RETURNING request_count
    `
    return Number(rows[0]?.request_count ?? RATE_LIMIT.max + 1) <= RATE_LIMIT.max
  } catch {
    return checkRateLimit(ip)
  }
}

// Purge périodique des entrées expirées (évite la fuite mémoire)
setInterval(() => {
  const now = Date.now()
  for (const [key, v] of rateMap) {
    if (now > v.resetAt) rateMap.delete(key)
  }
}, RATE_LIMIT.windowMs)

// ---------------------------------------------------------------------------
// Cache des réponses fréquentes (clé = langue + hash de l'historique)
// ---------------------------------------------------------------------------
const cache = new Map<string, { value: unknown; expiresAt: number }>()

function cacheGet(key: string): unknown {
  const e = cache.get(key)
  if (!e) return undefined
  if (Date.now() > e.expiresAt) {
    cache.delete(key)
    return undefined
  }
  return e.value
}

function cacheSet(key: string, value: unknown): void {
  if (cache.size >= CACHE_MAX) cache.clear()
  cache.set(key, { value, expiresAt: Date.now() + CACHE_TTL_MS })
}

function hashHistory(messages: { role: string; content: string }[]): string {
  let h = 5381
  for (const m of messages) {
    for (const ch of `${m.role}\u0000${m.content}`) {
      h = ((h << 5) + h + ch.charCodeAt(0)) | 0
    }
  }
  return (h >>> 0).toString(36)
}

// ---------------------------------------------------------------------------
// Base de données : sauvegarde des conversations (non bloquante)
// ---------------------------------------------------------------------------
let sql: ReturnType<typeof postgres> | null = null

async function getDb(): Promise<ReturnType<typeof postgres> | null> {
  if (!DB_URL) return null
  if (!sql) sql = postgres(DB_URL, { max: 1, connect_timeout: 10 })
  return sql
}

const CREATE_TABLE_SQL = `
  CREATE TABLE IF NOT EXISTS public.chat_messages (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    ip TEXT,
    lang TEXT,
    role TEXT NOT NULL,
    content TEXT NOT NULL
  )
`

async function saveMessages(
  ip: string,
  lang: string,
  messages: { role: string; content: string }[],
): Promise<void> {
  try {
    const db = await getDb()
    if (!db) return
    await db.unsafe(CREATE_TABLE_SQL)
    for (const m of messages) {
      await db`INSERT INTO public.chat_messages (ip, lang, role, content)
               VALUES (${ip}, ${lang}, ${m.role}, ${m.content})`
    }
  } catch {
    // La sauvegarde ne doit jamais bloquer la réponse du chat.
  }
}

// ---------------------------------------------------------------------------
// Helpers JSON robustes
// ---------------------------------------------------------------------------
function extractJson(text: string): Record<string, unknown> {
  if (!text) throw new Error('Réponse vide de la part de l\'IA.')

  let t = text.trim()
  // Retirer les éventuels fences markdown ```json ... ```
  t = t.replace(/^```(?:json)?/i, '').replace(/```$/, '').trim()

  const start = t.indexOf('{')
  const end = t.lastIndexOf('}')
  if (start >= 0 && end > start) {
    const candidate = t.slice(start, end + 1)
    try {
      return JSON.parse(candidate)
    } catch {
      // continue vers les réparations ci-dessous
    }
  }

  // Réparations simples : virgules terminales, retours à la ligne parasites
  const repaired = t
    .replace(/\r?\n/g, ' ')
    .replace(/,\s*([}\]])/g, '$1')
  try {
    return JSON.parse(repaired)
  } catch {
    throw new Error('L\'IA a renvoyé une réponse JSON invalide.')
  }
}

/**
 * Extrait progressivement la valeur texte d'une clé depuis un JSON partiel.
 * Utilisé pour streamer uniquement le champ `reply` (sans les artefacts JSON).
 */
function extractStringValue(raw: string, key: string): string | null {
  const keyIdx = raw.indexOf(`"${key}"`)
  if (keyIdx < 0) return null
  const colon = raw.indexOf(':', keyIdx + key.length + 2)
  if (colon < 0) return null

  let j = colon + 1
  while (j < raw.length && (raw[j] === ' ' || raw[j] === '\t' || raw[j] === '\n')) j++
  if (raw[j] !== '"') return null

  let out = ''
  let k = j + 1
  while (k < raw.length) {
    const c = raw[k]
    if (c === '\\') {
      const n = raw[k + 1]
      if (n === 'n') out += '\n'
      else if (n === 't') out += '\t'
      else if (n === 'r') out += '\r'
      else if (n === '"') out += '"'
      else if (n === '\\') out += '\\'
      else if (n === '/') out += '/'
      else if (n === 'u') {
        const hex = raw.slice(k + 2, k + 6)
        if (hex.length === 4) {
          out += String.fromCharCode(parseInt(hex, 16))
          k += 6
          continue
        }
        break
      } else {
        out += '\\' + n
      }
      k += 2
      continue
    }
    if (c === '"') return out
    out += c
    k++
  }
  return null // la valeur n'est pas encore complète
}

// ---------------------------------------------------------------------------
// Appel Gemini en streaming (avec repli de modèle si 404)
// ---------------------------------------------------------------------------
interface GeminiStreamEvent {
  type: 'delta' | 'done' | 'error'
  text?: string
  reply?: string
  suggestions?: string[]
  action?: Record<string, unknown> | null
  message?: string
}

function buildGeminiBody(
  contents: { role: string; parts: { text: string }[] }[],
  lang: string,
): string {
  const systemPrompt = `
You are Kym, the virtual assistant of Keyssel YMELE.
Your goal is to represent Keyssel, present his work, skills, and help recruiters/clients discover his portfolio.
You must speak in the requested language (lang: "${lang}"). Answer warmly, professionally and concisely.

Here are the facts about Keyssel YMELE:
- Role: Web Developer, Designer, Cloud & IA Engineer.
- Location: Yaounde, Cameroon (Available for remote work worldwide).
- Bio: Polyvalent, curieux et obsédé par le détail. Il conçoit des produits numériques de A à Z (du logo au déploiement Cloud, en passant par le dev et l'UX/UI).
- Contacts: Email (Kymekeyss19@mail.com), Phone (+237 683106556), GitHub (keyssel-ymele), LinkedIn (keyssel-ymele).

Domains & Skills:
1. Web Development: HTML/CSS/Tailwind, JavaScript (ES2023), TypeScript, React + Vite, Node.js/Express, Supabase/PostgreSQL (Auth, RLS, Edge Functions), Git/GitHub Actions, Vercel/Netlify.
2. Graphic Design: Logo design, branding, visual identity, typography, Adobe Illustrator, Photoshop, InDesign.
3. UI/UX Design: Figma (auto-layout, variants), design systems, wireframing, interactive prototyping, accessibility (WCAG).
4. IT Maintenance: Corrective & preventive maintenance, software deployment, hardware troubleshooting, backup & antivirus, networks (LAN/Wi-Fi).
5. Cloud Engineering: Google Cloud (GCP) certified Associate Cloud Engineer, Compute Engine, Cloud Run, Cloud Storage, BigQuery, IAM & security, Cloud Functions, CI/CD Cloud Build.
6. AI & Automation: n8n, Make, Zapier, LangChain, Flowise, LLM Integration (OpenAI, Anthropic, Gemini), Python, vector databases (PGVector), Web scraping (Opal).

Certifications:
- Google Cloud Associate Cloud Engineer (2024)
- Certification UX Design (Google Career Certificates, 2023)
- Formation React Avancée (Meta, 2023)
- Licence en Informatique (2022)

Experiences:
- 2024: Cloud Engineer (Freelance) - Migration and GCP optimization.
- 2023: UX Designer / Developer (Studio Ndaax) - Branding, UI/UX design, React front.
- 2022: Graphic Designer (Freelance) - Visual identities.
- 2021: IT Technician (Clinique Nord) - IT support and maintenance.

INSTRUCTIONS:
1. Always output structured JSON matching the requested schema.
2. Set the "action" field ONLY when the user EXPLICITLY asks to navigate to a section, contact Keyssel, or download the CV. Otherwise leave it null. Never invent an action. When the request to navigate/download is EXPLICIT (verbs like "va", "ouvre", "affiche", "go to", "open", "show", "télécharge", "download"), you MUST emit the corresponding action — do not answer without it.
   - "navigate_tab": tabs "home", "about", "profiles", "contact".
   - "navigate_domain": domains "dev", "design", "uiux", "maintenance", "cloud", "ai".
   - "contact_form": open the contact section.
   - "download_cv": trigger the CV download.
3. Provide 3 relevant following-up suggestion questions.
4. Keep the reply in markdown. If you mention links, write them as plain readable URLs.
5. Do not invent facts. If the information is not in this prompt, say you don't know but offer to contact Keyssel.
`

  return JSON.stringify({
    contents,
    systemInstruction: { parts: [{ text: systemPrompt }] },
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 1024,
      responseMimeType: 'application/json',
      responseSchema: {
        type: 'OBJECT',
        properties: {
          reply: {
            type: 'STRING',
            description: "La réponse de HERMES rédigée en markdown. Doit répondre précisément à l'utilisateur.",
          },
          suggestions: {
            type: 'ARRAY',
            items: { type: 'STRING' },
            description: '3 questions de suggestions courtes et pertinentes.',
          },
          action: {
            type: 'OBJECT',
            properties: {
              type: {
                type: 'STRING',
                enum: ['navigate_tab', 'navigate_domain', 'contact_form', 'download_cv'],
              },
              payload: {
                type: 'STRING',
                description: "La valeur de navigation (ex: 'contact', 'about', 'profiles' ou un domaine 'dev', 'design', 'uiux', 'maintenance', 'cloud', 'ai')",
              },
            },
            required: ['type'],
          },
        },
        required: ['reply'],
      },
    },
  })
}

/**
 * Streams la réponse de Gemini en événements HERMES (delta / done / error).
 * Essaie chaque modèle de la liste en cas d'erreur "modèle introuvable".
 */
async function* streamGemini(
  contents: { role: string; parts: { text: string }[] }[],
  lang: string,
): AsyncGenerator<GeminiStreamEvent> {
  const body = buildGeminiBody(contents, lang)
  let lastError: Error | null = null
  let quotaError: Error | null = null

  for (const model of GEMINI_MODELS) {
    const url =
      `${GEMINI_URL}/${model}:streamGenerateContent?alt=sse&key=${GEMINI_API_KEY}`

    const resp = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
    })

    if (!resp.ok) {
      const errText = await resp.text()

      // Quota dépassé (offre gratuite Gemini : 5 requêtes/min par modèle).
      // Chaque modèle possède son propre quota : on tente le modèle suivant.
      if (resp.status === 429) {
        const retryDelay = Number(
          (errText.match(/retryDelay"\s*:\s*"?(\d+)s?/) || [])[1] || 0,
        )
        quotaError = new Error(
          `Limite d'utilisation de l'API IA atteinte` +
            (retryDelay > 0
              ? ` (modèle ${model}). Réessayez dans environ ${Math.ceil(retryDelay)} s.`
              : ` sur "${model}". Réessayez dans quelques instants.`),
        )
        continue
      }

      const modelUnavailable =
        resp.status === 404 ||
        /not found|not supported/i.test(errText)
      if (modelUnavailable) {
        lastError = new Error(
          `Modèle Gemini "${model}" indisponible: ${resp.status} - ${errText}`,
        )
        continue
      }
      throw new Error(`Erreur API Gemini (${model}): ${resp.status} - ${errText}`)
    }

    const reader = resp.body?.getReader()
    if (!reader) throw new Error('Réponse Gemini sans flux.')

    const decoder = new TextDecoder()
    let buffer = ''
    let fullText = ''
    let done = false

    try {
      while (!done) {
        const { done: isDone, value } = await reader.read()
        if (isDone) break
        buffer += decoder.decode(value, { stream: true }).replace(/\r\n/g, '\n')

        let sep: number
        while ((sep = buffer.indexOf('\n\n')) !== -1) {
          const frame = buffer.slice(0, sep)
          buffer = buffer.slice(sep + 2)
          for (const line of frame.split('\n')) {
            if (!line.startsWith('data:')) continue
            const data = line.slice(5).trim()
            if (!data) continue
            let evt: Record<string, unknown>
            try {
              evt = JSON.parse(data)
            } catch {
              continue
            }
            if (evt.promptFeedback && (evt.promptFeedback as any).blockReason) {
              throw new Error(
                `Réponse bloquée par l'IA: ${(evt.promptFeedback as any).blockReason}`,
              )
            }
            if (evt.error) {
              throw new Error((evt.error as any)?.message || 'Erreur Gemini')
            }
            const candidates = evt.candidates as any[] | undefined
            const partText = candidates?.[0]?.content?.parts?.[0]?.text
            if (typeof partText === 'string' && partText) {
              fullText += partText
              const reply = extractStringValue(fullText, 'reply')
              if (reply !== null) {
                yield { type: 'delta', text: reply }
              }
            }
          }
        }
      }
    } finally {
      reader.releaseLock()
    }

    if (!fullText.trim()) {
      throw new Error('Réponse vide de la part de l\'API Gemini')
    }

    const parsed = extractJson(fullText)
    yield {
      type: 'done',
      reply: typeof parsed.reply === 'string' ? parsed.reply : '',
      suggestions: Array.isArray(parsed.suggestions)
        ? parsed.suggestions.filter((s) => typeof s === 'string').slice(0, 3)
        : [],
      action: parsed.action && typeof parsed.action === 'object'
        ? parsed.action as Record<string, unknown>
        : null,
    }
    return
  }

  // Priorité au message de quota (plus utile que « modèle indisponible »).
  throw quotaError ?? lastError ?? new Error('Aucun modèle Gemini disponible.')
}

// ---------------------------------------------------------------------------
// Réponse SSE envoyée au client
// ---------------------------------------------------------------------------
function jsonEvent(obj: GeminiStreamEvent): Uint8Array {
  return new TextEncoder().encode(`data: ${JSON.stringify(obj)}\n\n`)
}

function sseResponse(
  start: (controller: ReadableStreamDefaultController<Uint8Array>) => Promise<void>,
  headers: Record<string, string>,
): Response {
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        await start(controller)
      } catch (err) {
        try {
          controller.enqueue(
            jsonEvent({ type: 'error', message: (err as Error).message }),
          )
        } catch {
          // flux déjà fermé
        }
      } finally {
        try {
          controller.close()
        } catch {
          // déjà fermé
        }
      }
    },
  })
  return new Response(stream, {
    headers: {
      ...headers,
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'X-Accel-Buffering': 'no',
    },
  })
}

// ---------------------------------------------------------------------------
// Point d'entrée
// ---------------------------------------------------------------------------
serve(async (req: Request) => {
  const origin = req.headers.get('Origin')
  const headers = corsHeaders(origin)
  if (origin && !allowedOrigins.has(origin)) {
    return new Response(JSON.stringify({ error: 'Origine non autorisée.' }), {
      status: 403,
      headers: { 'Content-Type': 'application/json', 'Vary': 'Origin' },
    })
  }
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers })
  }

  // Cette fonction est publique (verify_jwt=false) : la clé anon/publishable
  // côté navigateur n'est pas un secret et ne doit pas être comparée à une clé
  // serveur, car les projets Supabase récents utilisent le format sb_publishable.
  // L'abus est limité par le rate limit IP ci-dessous.

  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('cf-connecting-ip') ||
    'unknown'

  // Réinitialisation de l'historique de cette IP en base (appelée à chaque ouverture).
  if (req.method === 'DELETE') {
    try {
      const db = await getDb()
      if (db) await db`delete from public.chat_messages where ip = ${ip}`
    } catch {
      // Best-effort : la suppression ne doit jamais casser l'ouverture du chat.
    }
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { ...headers, 'Content-Type': 'application/json' },
    })
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Méthode non autorisée.' }), {
      status: 405,
      headers: { ...headers, 'Content-Type': 'application/json' },
    })
  }

  // Anti-abus : limite de débit par IP.
  if (!(await checkPersistentRateLimit(ip))) {
    return new Response(
      JSON.stringify({
        error: 'Trop de requêtes. Veuillez réessayer dans quelques minutes.',
      }),
      {
        status: 429,
        headers: { ...headers, 'Content-Type': 'application/json' },
      },
    )
  }

  // Limite de taille du body.
  const contentLength = Number(req.headers.get('content-length') || 0)
  if (contentLength > MAX_BODY_BYTES) {
    return new Response(JSON.stringify({ error: 'Requête trop volumineuse.' }), {
      status: 413,
      headers: { ...headers, 'Content-Type': 'application/json' },
    })
  }

  let payload: { messages?: unknown; lang?: unknown }
  try {
    const raw = await req.text()
    if (raw.length > MAX_BODY_BYTES) {
      return new Response(JSON.stringify({ error: 'Requête trop volumineuse.' }), {
        status: 413,
        headers: { ...headers, 'Content-Type': 'application/json' },
      })
    }
    payload = JSON.parse(raw)
  } catch {
    return new Response(JSON.stringify({ error: 'JSON invalide.' }), {
      status: 400,
      headers: { ...headers, 'Content-Type': 'application/json' },
    })
  }

  const messages = Array.isArray(payload.messages) ? payload.messages : []
  const lang = payload.lang === 'en' ? 'en' : 'fr'

  if (messages.length === 0) {
    return new Response(JSON.stringify({ error: 'Aucun message fourni.' }), {
      status: 400,
      headers: { ...headers, 'Content-Type': 'application/json' },
    })
  }

  // Normaliser + tronquer l'historique.
  const history = messages
    .slice(-HISTORY_LIMIT)
    .map((m: any) => ({
      role: m?.role === 'user' ? 'user' : 'model',
      content: typeof m?.content === 'string' ? m.content : '',
    }))
    .filter((m: { content: string }) => m.content.trim().length > 0)

  if (history.length === 0) {
    return new Response(JSON.stringify({ error: 'Historique vide.' }), {
      status: 400,
      headers: { ...headers, 'Content-Type': 'application/json' },
    })
  }

  const contents = history.map((m: { role: string; content: string }) => ({
    role: m.role,
    parts: [{ text: m.content }],
  }))

  // Cache (clé = langue + hash de l'historique).
  const cacheKey = `${lang}|${hashHistory(history)}`

  return sseResponse(async (controller) => {
    const cached = cacheGet(cacheKey) as GeminiStreamEvent | undefined
    if (cached) {
      controller.enqueue(jsonEvent(cached))
      return
    }

    for await (const evt of streamGemini(contents, lang)) {
      if (evt.type === 'done') {
        // Ne pas mettre en cache les réponses déclenchant une action.
        if (!evt.action) cacheSet(cacheKey, evt)
        // Sauvegarde en base (non bloquante, ne casse jamais la réponse).
        const saveHistory = history.map((m: { role: string; content: string }) => ({
          role: m.role === 'model' ? 'assistant' : 'user',
          content: m.content,
        }))
        saveMessages(ip, lang, saveHistory).then(() => {})
      }
      controller.enqueue(jsonEvent(evt))
    }
  }, headers)
})
