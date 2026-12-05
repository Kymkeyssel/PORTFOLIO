import { serve } from "https://deno.land/std@0.224.0/http/server.ts"
import postgres from "npm:postgres@3.4.5"

// Contact form → Resend (https://resend.com).
// Secrets (Supabase dashboard > Edge Functions > Secrets, or `supabase secrets set`):
//   RESEND_API_KEY        required, the "re_..." key from resend.com/api-keys
//   CONTACT_TO_EMAIL      inbox that receives the messages
//   RESEND_FROM_EMAIL     sender; without a verified domain keep "Portfolio <onboarding@resend.dev>"
//   CORS_ALLOWED_ORIGINS  comma-separated site URLs allowed to call this function
const allowedOrigins = new Set(
  (Deno.env.get('CORS_ALLOWED_ORIGINS') || 'http://localhost:5174,http://localhost:5173')
    .split(',').map((origin) => origin.trim()).filter(Boolean),
)
const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')
// onboarding@resend.dev works without a domain, but Resend then only delivers
// to the address of the Resend account itself: sign up with the CONTACT_TO_EMAIL inbox.
const RESEND_FROM_EMAIL = Deno.env.get('RESEND_FROM_EMAIL') || 'Portfolio <onboarding@resend.dev>'
const CONTACT_TO_EMAIL = Deno.env.get('CONTACT_TO_EMAIL')
const MAX_BODY_BYTES = 16_000
const RATE_LIMIT = { windowMs: 10 * 60_000, max: 5 }
const DB_URL = Deno.env.get('SUPABASE_DB_URL')
const db = DB_URL ? postgres(DB_URL, { max: 1, connect_timeout: 10 }) : null

// IP fiable : jamais la premiere valeur de x-forwarded-for (falsifiable par le client).
function clientIp(req: Request): string {
  const cf = req.headers.get('cf-connecting-ip')?.trim()
  if (cf) return cf
  const parts = (req.headers.get('x-forwarded-for') || '').split(',').map((s) => s.trim()).filter(Boolean)
  return parts[parts.length - 1] || 'unknown'
}

// Limite persistante (survit aux redemarrages) : par IP (5 / 10 min) et globale (30 / heure).
async function persistentLimited(key: string, windowSec: number, max: number): Promise<boolean> {
  if (!db) return false
  try {
    const rows = await db`
      insert into public.rate_limits (key, window_started_at, request_count)
      values (${key}, now(), 1)
      on conflict (key) do update set
        window_started_at = case when public.rate_limits.window_started_at <= now() - make_interval(secs => ${windowSec}) then now() else public.rate_limits.window_started_at end,
        request_count = case when public.rate_limits.window_started_at <= now() - make_interval(secs => ${windowSec}) then 1 else public.rate_limits.request_count + 1 end
      returning request_count`
    return Number(rows[0]?.request_count ?? 0) > max
  } catch {
    return false
  }
}

const rateMap = new Map<string, { count: number; resetAt: number }>()

setInterval(() => {
  const now = Date.now()
  for (const [ip, entry] of rateMap) {
    if (now >= entry.resetAt) rateMap.delete(ip)
  }
}, RATE_LIMIT.windowMs)

function corsHeaders(origin: string): Record<string, string> {
  return {
    'Access-Control-Allow-Origin': origin,
    'Vary': 'Origin',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  }
}

function jsonResponse(
  body: Record<string, string>,
  status: number,
  headers: Record<string, string>,
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...headers, 'Content-Type': 'application/json' },
  })
}

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const entry = rateMap.get(ip)
  if (!entry || now >= entry.resetAt) {
    rateMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT.windowMs })
    return false
  }
  entry.count += 1
  return entry.count > RATE_LIMIT.max
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[char] ?? char)
}

serve(async (req: Request) => {
  const origin = req.headers.get('Origin')
  if (!origin || !allowedOrigins.has(origin)) {
    return jsonResponse({ error: 'Origin not allowed.' }, 403, { 'Vary': 'Origin' })
  }
  const headers = corsHeaders(origin)

  if (req.method === 'OPTIONS') return new Response('ok', { headers })
  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed.' }, 405, headers)
  }

  // No key check here: the browser sends the public (publishable) key, which is not a secret.
  // Abuse is limited by the origin allow-list, field validation and the per-IP rate limit.

  if (!RESEND_API_KEY || !RESEND_FROM_EMAIL || !CONTACT_TO_EMAIL) {
    console.error('Contact email function is missing Resend configuration.')
    return jsonResponse({ error: 'Email service is not configured.' }, 503, headers)
  }

  const contentLength = Number(req.headers.get('content-length') || 0)
  if (contentLength > MAX_BODY_BYTES) {
    return jsonResponse({ error: 'Request too large.' }, 413, headers)
  }

  let payload: { name?: unknown; email?: unknown; message?: unknown; website?: unknown }
  try {
    const raw = await req.text()
    if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) {
      return jsonResponse({ error: 'Request too large.' }, 413, headers)
    }
    payload = JSON.parse(raw)
  } catch {
    return jsonResponse({ error: 'Invalid request.' }, 400, headers)
  }

  // Champ piege (honeypot) : invisible pour un humain, rempli par les robots.
  // On repond "ok" sans rien envoyer pour ne pas leur donner d'indice.
  if (typeof payload.website === 'string' && payload.website.trim() !== '') {
    return jsonResponse({ ok: 'Message sent.' }, 200, headers)
  }

  const name = typeof payload.name === 'string' ? payload.name.trim() : ''
  const email = typeof payload.email === 'string' ? payload.email.trim() : ''
  const message = typeof payload.message === 'string' ? payload.message.trim() : ''
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  if (!name || name.length > 100 || !validEmail || email.length > 254 || !message || message.length > 4000) {
    return jsonResponse({ error: 'Please check the form fields and try again.' }, 400, headers)
  }

  const ip = clientIp(req)
  if (
    isRateLimited(ip) ||
    await persistentLimited(`contact:${ip}`, 600, 5) ||
    await persistentLimited('contact:global', 3600, 30)
  ) {
    return jsonResponse({ error: 'Too many requests. Please try again later.' }, 429, headers)
  }

  const safeName = escapeHtml(name)
  const safeEmail = escapeHtml(email)
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, '<br>')
  let resendResponse: Response
  try {
    resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: RESEND_FROM_EMAIL,
        to: [CONTACT_TO_EMAIL],
        reply_to: email,
        tags: [{ name: 'source', value: 'portfolio' }],
        subject: `Portfolio contact — ${name.replace(/[\r\n]/g, ' ').slice(0, 100)}`,
        html: `<h2>Nouveau message depuis le portfolio</h2><p><strong>Nom :</strong> ${safeName}</p><p><strong>Email :</strong> ${safeEmail}</p><p><strong>Message :</strong><br>${safeMessage}</p>`,
        text: `Nouveau message depuis le portfolio\n\nNom : ${name}\nEmail : ${email}\n\nMessage :\n${message}`,
      }),
    })
  } catch (error) {
    console.error('Resend request failed:', error)
    return jsonResponse({ error: 'Unable to send your message right now.' }, 502, headers)
  }

  if (!resendResponse.ok) {
    console.error('Resend rejected contact email:', resendResponse.status, await resendResponse.text())
    return jsonResponse({ error: 'Unable to send your message right now.' }, 502, headers)
  }

  return jsonResponse({ ok: 'Message sent.' }, 200, headers)
})
