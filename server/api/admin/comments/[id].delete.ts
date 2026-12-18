// Delete a comment for good. Needs the admin password.
export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = Number(getRouterParam(event, 'id'))
  if (!Number.isInteger(id)) {
    throw createError({ statusCode: 400, statusMessage: 'Bad request.' })
  }
  const db = await commentsDb()
  await db.prepare('DELETE FROM comments WHERE id = ?').run(id)
  return { ok: true }
})
