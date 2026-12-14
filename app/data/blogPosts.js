// All blog posts live in app/data/posts, one file per post.
// The folder a post sits in is its section on the blog page:
//
//   posts/cycling   bike rides and riding tips
//   posts/fitness   gym, futsal, hikes and how I stay fit
//   posts/travel    trips and treks
//   posts/guides    how-to pages for places and planning
//   posts/stories   short stories
//   posts/tech      web and code
//
// To add a post, copy a file in the right folder, give it a new name and slug,
// and change the text. To move a post to another section, move its file.
// Each post needs: slug (used in the address), title, date, readTime,
// excerpt (one or two lines), image, imageAlt and body (a list of blocks).

export { photo } from './photo'

// The sections, in the order they show on the blog page.
export const topics = ['Cycling', 'Fitness', 'Travel', 'Guides', 'Stories', 'Tech']

const files = import.meta.glob('./posts/*/*.js', { eager: true, import: 'default' })

export const posts = Object.entries(files).map(([file, post]) => {
  const folder = file.split('/')[2]
  const topic = topics.find((name) => name.toLowerCase() === folder)
  if (!topic) throw new Error(`Unknown blog section folder: ${folder}`)
  return { ...post, topic }
})

export function formatDate(value) {
  return new Date(value).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export function findPost(slug) {
  return posts.find((post) => post.slug === slug)
}
