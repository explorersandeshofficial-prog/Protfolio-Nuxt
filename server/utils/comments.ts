// Shared helpers for blog comments: the database table, secrets and checks.
import type { H3Event } from 'h3'

export type CommentStatus = 'waiting' | 'approved'

let tableReady: Promise<unknown> | undefined

// Opens the comments database and makes sure the table exists.
// Throws a 503 when the database isn't connected yet (e.g. before setup in Cloudflare).
export async function commentsDb() {
  const db = useDatabase('comments')
  try {
    // One statement per call: D1 runs each exec() line by line.
    tableReady ??= db
      .exec(
        'CREATE TABLE IF NOT EXISTS comments (id INTEGER PRIMARY KEY AUTOINCREMENT, slug TEXT NOT NULL, name TEXT NOT NULL, body TEXT NOT NULL, status TEXT NOT NULL DEFAULT \'waiting\', sender TEXT NOT NULL, created_at TEXT NOT NULL)',
      )
      .then(() => db.exec('CREATE INDEX IF NOT EXISTS comments_by_post ON comments (slug, status)'))
    await tableReady
  } catch (error) {
    tableReady = undefined
    console.error('[comments] database not available', error)
    throw createError({ statusCode: 503, statusMessage: 'Comments are switched off for now.' })
  }
  return db
}

// Reads a secret: from Cloudflare's settings on the live site, from .env on your computer.
export function secret(event: H3Event, name: string): string | undefined {
  const env = (event.context.cloudflare?.env ?? {}) as Record<string, unknown>
  const value = env[name] ?? process.env[name]
  return typeof value === 'string' && value ? value : undefined
}

async function sha256(text: string) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

// A scrambled form of the sender's IP address, so we can limit how often one
// person posts without storing the real address.
export async function senderId(event: H3Event) {
  const ip = getRequestHeader(event, 'cf-connecting-ip') || getRequestIP(event, { xForwardedFor: true }) || 'unknown'
  return (await sha256(`blog-comments:${ip}`)).slice(0, 32)
}

// Stops the request unless it carries the admin password.
export async function requireAdmin(event: H3Event) {
  const password = secret(event, 'ADMIN_PASSWORD')
  if (!password) {
    throw createError({ statusCode: 503, statusMessage: 'The admin password has not been set up yet.' })
  }
  const given = (getRequestHeader(event, 'authorization') || '').replace(/^Bearer\s+/i, '')
  // Compare hashes so the check takes the same time whatever was typed.
  if ((await sha256(given)) !== (await sha256(password))) {
    throw createError({ statusCode: 401, statusMessage: 'Wrong password.' })
  }
}

// Asks Cloudflare Turnstile whether the visitor is a real person.
// Skipped when no Turnstile secret is set.
export async function passesBotCheck(event: H3Event, token: unknown) {
  const key = secret(event, 'TURNSTILE_SECRET_KEY')
  if (!key) return true
  if (typeof token !== 'string' || !token) return false
  const result = await $fetch<{ success: boolean }>('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: { secret: key, response: token },
  }).catch(() => ({ success: false }))
  return result.success
}
