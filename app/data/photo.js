// Any photo in app/assests/images/web/blog can be used in a post with photo('file-name').
const blogPhotos = import.meta.glob('../assests/images/web/blog/*.jpg', { eager: true, import: 'default' })

export function photo(name) {
  const src = blogPhotos[`../assests/images/web/blog/${name}.jpg`]
  if (!src) throw new Error(`Blog photo not found: ${name}.jpg`)
  return src
}
