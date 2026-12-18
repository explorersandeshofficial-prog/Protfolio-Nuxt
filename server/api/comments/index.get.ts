// Approved comments for one blog post, oldest first: GET /api/comments?slug=...
export default defineEventHandler(async (event) => {
  const slug = String(getQuery(event).slug || '')
  const db = await commentsDb()
  const rows = await db
    .prepare(
      "SELECT id, name, body, created_at AS createdAt FROM comments WHERE slug = ? AND status = 'approved' ORDER BY created_at ASC",
    )
    .all(slug)
  return rows
})
