// The live address of the site. Search engines and social apps need full
// addresses (with https://...), not just "/blogs", so pages use these helpers.
export const siteUrl = 'https://sandeshsedai.com.np'

export function absoluteUrl(path = '/') {
  if (!path || path.startsWith('http')) return path
  return siteUrl + (path.startsWith('/') ? path : `/${path}`)
}
