// Approve a comment (or hide it again). Needs the admin password.
export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = Number(getRouterParam(event, 'id'))
  const { status } = (await readBody(event).catch(() => null)) || {}
  if (!Number.isInteger(id) || !['waiting', 'approved'].includes(status)) {
    throw createError({ statusCode: 400, statusMessage: 'Bad request.' })
  }
  const db = await commentsDb()
  await db.prepare('UPDATE comments SET status = ? WHERE id = ?').run(status, id)
  return { ok: true }
})
