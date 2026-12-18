// Every comment, newest first, for the admin page. Needs the admin password.
export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const db = await commentsDb()
  return db
    .prepare('SELECT id, slug, name, body, status, created_at AS createdAt FROM comments ORDER BY created_at DESC LIMIT 500')
    .all()
})
