// A reader sends a comment. It's saved as "waiting" until Sandesh approves it.
import slugs from '#blog-slugs'

const MAX_NAME = 60
const MAX_BODY = 2000
const MAX_PER_HOUR = 5

export default defineEventHandler(async (event) => {
  const input = (await readBody(event).catch(() => null)) || {}

  // "website" is a hidden field people never see. Bots fill it in; pretend it worked.
  if (input.website) return { ok: true }

  const slug = String(input.slug || '')
  if (!slugs.includes(slug)) {
    throw createError({ statusCode: 400, statusMessage: 'That story was not found.' })
  }

  const name = String(input.name || '').replace(/\s+/g, ' ').trim().slice(0, MAX_NAME) || 'Anonymous'
  const body = String(input.body || '').replace(/\r\n/g, '\n').trim()
  if (body.length < 2) {
    throw createError({ statusCode: 400, statusMessage: 'Please write a comment first.' })
  }
  if (body.length > MAX_BODY) {
    throw createError({ statusCode: 400, statusMessage: `Please keep it under ${MAX_BODY} letters.` })
  }

  if (!(await passesBotCheck(event, input.turnstileToken))) {
    throw createError({ statusCode: 400, statusMessage: 'The robot check failed. Please try again.' })
  }

  const db = await commentsDb()
  const sender = await senderId(event)
  const hourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString()
  const recent = await db
    .prepare('SELECT COUNT(*) AS count FROM comments WHERE sender = ? AND created_at > ?')
    .get(sender, hourAgo) as { count: number } | undefined
  if ((recent?.count ?? 0) >= MAX_PER_HOUR) {
    throw createError({ statusCode: 429, statusMessage: 'You have sent a lot of comments. Please try again in an hour.' })
  }

  await db
    .prepare("INSERT INTO comments (slug, name, body, status, sender, created_at) VALUES (?, ?, ?, 'waiting', ?, ?)")
    .run(slug, name, body, sender, new Date().toISOString())

  return { ok: true }
})
