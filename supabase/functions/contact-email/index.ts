import { serve } from "https://deno.land/std@0.224.0/http/server.ts"

const allowedOrigins = new Set(
  (Deno.env.get('CORS_ALLOWED_ORIGINS') || 'https://keysselymele.com')
    .split(',').map((origin) => origin.trim()).filter(Boolean),
)
const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')
const RESEND_FROM_EMAIL = Deno.env.get('RESEND_FROM_EMAIL')
const CONTACT_TO_EMAIL = Deno.env.get('CONTACT_TO_EMAIL')
const ANON_KEY = Deno.env.get('SUPABASE_ANON_KEY')
const MAX_BODY_BYTES = 16_000
const RATE_LIMIT = { windowMs: 10 * 60_000, max: 5 }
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

  const token = req.headers.get('Authorization')?.replace(/^Bearer\s+/i, '') ?? ''
  if (!ANON_KEY || token !== ANON_KEY) {
    return jsonResponse({ error: 'Unauthorized.' }, 401, headers)
  }

  if (!RESEND_API_KEY || !RESEND_FROM_EMAIL || !CONTACT_TO_EMAIL) {
    console.error('Contact email function is missing Resend configuration.')
    return jsonResponse({ error: 'Email service is not configured.' }, 503, headers)
  }

  const contentLength = Number(req.headers.get('content-length') || 0)
  if (contentLength > MAX_BODY_BYTES) {
    return jsonResponse({ error: 'Request too large.' }, 413, headers)
  }

  let payload: { name?: unknown; email?: unknown; message?: unknown }
  try {
    const raw = await req.text()
    if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) {
      return jsonResponse({ error: 'Request too large.' }, 413, headers)
    }
    payload = JSON.parse(raw)
  } catch {
    return jsonResponse({ error: 'Invalid request.' }, 400, headers)
  }

  const name = typeof payload.name === 'string' ? payload.name.trim() : ''
  const email = typeof payload.email === 'string' ? payload.email.trim() : ''
  const message = typeof payload.message === 'string' ? payload.message.trim() : ''
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  if (!name || name.length > 100 || !validEmail || email.length > 254 || !message || message.length > 4000) {
    return jsonResponse({ error: 'Please check the form fields and try again.' }, 400, headers)
  }

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
    || req.headers.get('cf-connecting-ip')
    || 'unknown'
  if (isRateLimited(ip)) {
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
    console.error('Resend rejected contact email with status:', resendResponse.status)
    return jsonResponse({ error: 'Unable to send your message right now.' }, 502, headers)
  }

  return jsonResponse({ ok: 'Message sent.' }, 200, headers)
})
