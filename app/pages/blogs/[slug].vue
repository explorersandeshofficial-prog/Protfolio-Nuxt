<script setup>
import { Icon } from '@iconify/vue'
import { ArrowLeft, ArrowRight, Clock, Link2, Check, MapPin } from '@lucide/vue'
import { posts, findPost, formatDate } from '~/data/blogPosts'

// Build a fresh page for each story, so links between stories always update.
definePageMeta({ key: (route) => route.fullPath })

const route = useRoute()
const post = findPost(route.params.slug)

if (!post) {
  throw createError({ statusCode: 404, statusMessage: 'Story not found', fatal: true })
}

// Same-topic stories first, then the newest of the rest.
const newestFirst = [...posts].sort((a, b) => b.date.localeCompare(a.date))
const moreStories = [
  ...newestFirst.filter((other) => other.slug !== post.slug && other.topic === post.topic),
  ...newestFirst.filter((other) => other.slug !== post.slug && other.topic !== post.topic),
].slice(0, 3)

// "In this story" list, for longer posts with several section headings.
const headingId = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
const sections = post.body
  .filter((block) => block?.type === 'heading')
  .map((block) => ({ id: headingId(block.text), text: block.text }))

// Route maps: an "Open in Google Maps" link built from the stops of a route block.
// Stops marked road: false (walking parts of a trek) are left out of the directions.
function mapsLink(block) {
  const places = block.stops
    .filter((stop) => stop.road !== false)
    .map((stop) => encodeURIComponent(stop.place || `${stop.name}, Nepal`))
  return `https://www.google.com/maps/dir/${places.join('/')}`
}

// Share buttons
const pageUrl = useRequestURL().href
const shareText = encodeURIComponent(`${post.title} — ${pageUrl}`)
const shareLinks = [
  { name: 'WhatsApp', icon: 'fa6-brands:whatsapp', href: `https://wa.me/?text=${shareText}` },
  { name: 'Facebook', icon: 'fa6-brands:facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}` },
  { name: 'X (Twitter)', icon: 'fa6-brands:x-twitter', href: `https://twitter.com/intent/tweet?text=${shareText}` },
]
const copied = ref(false)
async function copyLink() {
  await navigator.clipboard.writeText(window.location.href)
  copied.value = true
  setTimeout(() => (copied.value = false), 2000)
}

useSeoMeta({
  title: `${post.title} — Explorer Sandesh`,
  ogTitle: post.title,
  description: post.excerpt,
  ogDescription: post.excerpt,
  ogImage: absoluteUrl(post.image),
  ogType: 'article',
  articlePublishedTime: post.date,
  articleSection: post.topic,
})

// Tells search engines this page is a blog post, who wrote it and when.
useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt,
        datePublished: post.date,
        articleSection: post.topic,
        author: { '@type': 'Person', name: 'Sandesh Sedai' },
        image: absoluteUrl(post.image),
        mainEntityOfPage: absoluteUrl(route.path),
      }),
    },
  ],
})
</script>

<template>
  <div>
  <main class="max-w-3xl mx-auto px-6 md:px-8 pb-20 text-stone-900">
    <NuxtLink to="/blogs" class="inline-flex items-center gap-2 text-sm font-semibold hover:underline mt-2">
      <ArrowLeft :size="16" /> All stories
    </NuxtLink>

    <article class="mt-8">
      <p class="text-sm text-stone-600">
        <span class="font-semibold text-stone-900">{{ post.topic }}</span>
        · {{ formatDate(post.date) }}
        · <span class="inline-flex items-center gap-1 align-middle"><Clock :size="14" /> {{ post.readTime }}</span>
      </p>

      <h1 class="font-serif text-4xl md:text-5xl font-bold leading-tight mt-4">
        {{ post.title }}
      </h1>

      <p class="text-xl text-stone-700 leading-relaxed mt-5">
        {{ post.excerpt }}
      </p>

      <img
        v-if="post.image"
        :src="post.image"
        :alt="post.imageAlt"
        fetchpriority="high"
        class="w-full aspect-[4/3] object-cover border border-stone-800 mt-10"
      />
      <p v-if="post.imageCredit" class="text-xs text-stone-500 mt-2">
        Photo:
        <a v-if="post.imageCreditLink" :href="post.imageCreditLink" target="_blank" rel="noopener" class="underline underline-offset-2 hover:no-underline">{{ post.imageCredit }}</a>
        <template v-else>{{ post.imageCredit }}</template>
      </p>

      <nav v-if="sections.length >= 3" aria-labelledby="toc-heading" class="mt-10 border border-stone-800 bg-[#E5E0D8] p-5">
        <h2 id="toc-heading" class="text-sm font-semibold uppercase tracking-widest text-stone-600">In this story</h2>
        <ol class="mt-3 space-y-1.5 list-decimal pl-5 marker:text-stone-500">
          <li v-for="section in sections" :key="section.id">
            <a :href="`#${section.id}`" class="hover:underline underline-offset-4">{{ section.text.replace(/^\d+\.\s*/, '') }}</a>
          </li>
        </ol>
      </nav>

      <div class="mt-10 space-y-6 text-lg leading-relaxed text-stone-800">
        <template v-for="(block, index) in post.body" :key="index">
          <!-- Plain paragraph -->
          <p v-if="typeof block === 'string'">{{ block }}</p>

          <!-- Section heading -->
          <h2 v-else-if="block.type === 'heading'" :id="headingId(block.text)" class="scroll-mt-24 font-serif text-2xl md:text-3xl font-bold text-stone-900 pt-6">
            {{ block.text }}
          </h2>

          <!-- Highlighted note -->
          <p v-else-if="block.type === 'note'" class="border border-stone-800 bg-[#E5E0D8] p-5 text-base">
            <span class="font-bold">{{ block.label || 'Good to know' }}:</span> {{ block.text }}
          </p>

          <!-- Link to another story -->
          <p v-else-if="block.type === 'link'">
            <NuxtLink :to="block.to" :target="block.to.startsWith('http') ? '_blank' : undefined" class="inline-flex items-center gap-2 font-semibold underline underline-offset-4 hover:no-underline">
              {{ block.text }} <ArrowRight :size="16" />
            </NuxtLink>
          </p>

          <!-- Short list, e.g. tips or a checklist -->
          <ul v-else-if="block.type === 'list'" class="list-disc pl-6 space-y-2">
            <li v-for="item in block.items" :key="item">{{ item }}</li>
          </ul>

          <!-- Short facts, e.g. drive time, difficulty -->
          <dl v-else-if="block.type === 'facts'" class="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-base border-y border-stone-800/30 py-4">
            <div v-for="fact in block.items" :key="fact.label" class="flex gap-2">
              <dt class="font-semibold text-stone-900 shrink-0">{{ fact.label }}:</dt>
              <dd class="text-stone-700">{{ fact.value }}</dd>
            </div>
          </dl>

          <!-- Photo with caption -->
          <figure v-else-if="block.type === 'image'" class="py-2">
            <img
              :src="block.src"
              :alt="block.alt"
              loading="lazy"
              class="w-full aspect-[4/5] sm:aspect-[4/3] object-cover border border-stone-800"
              :class="{ 'object-bottom': block.focus === 'bottom' }"
            />
            <figcaption v-if="block.caption || block.credit" class="text-sm text-stone-600 mt-2">
              {{ block.caption }}
              <!-- Credit for photos that are not mine, e.g. free photos from Wikimedia Commons -->
              <span v-if="block.credit" class="block text-xs text-stone-500 mt-1">
                Photo:
                <a v-if="block.creditLink" :href="block.creditLink" target="_blank" rel="noopener" class="underline underline-offset-2 hover:no-underline">{{ block.credit }}</a>
                <template v-else>{{ block.credit }}</template>
              </span>
            </figcaption>
          </figure>

          <!-- Two-column photo grid -->
          <div v-else-if="block.type === 'gallery'" class="grid grid-cols-2 gap-3 py-2">
            <figure v-for="photo in block.images" :key="photo.alt" :class="{ 'col-span-2': photo.wide }">
              <img
                :src="photo.src"
                :alt="photo.alt"
                loading="lazy"
                class="w-full object-cover border border-stone-800"
                :class="photo.wide ? 'aspect-[16/10]' : 'aspect-[3/4]'"
              />
              <figcaption v-if="photo.caption || photo.credit" class="text-sm leading-snug text-stone-600 mt-2">
                {{ photo.caption }}
                <span v-if="photo.credit" class="block text-xs text-stone-500 mt-1">
                  Photo:
                  <a v-if="photo.creditLink" :href="photo.creditLink" target="_blank" rel="noopener" class="underline underline-offset-2 hover:no-underline">{{ photo.credit }}</a>
                  <template v-else>{{ photo.credit }}</template>
                </span>
              </figcaption>
            </figure>
          </div>

          <!-- One day of an itinerary -->
          <section v-else-if="block.type === 'day'" class="pt-4">
            <p class="text-sm font-semibold uppercase tracking-widest text-stone-600">{{ block.day }}</p>
            <h3 class="font-serif text-2xl font-bold text-stone-900 mt-1">{{ block.title }}</h3>
            <p v-if="block.intro" class="mt-3">{{ block.intro }}</p>
            <ol v-if="block.stops?.length" class="mt-4 ml-1 border-l border-stone-800/40">
              <li v-for="stop in block.stops" :key="stop.text" class="relative pl-6 pb-4 last:pb-0">
                <span class="absolute -left-[5px] top-2.5 w-2.5 h-2.5 rounded-full bg-stone-900" />
                <span v-if="stop.time" class="font-semibold text-stone-900 tabular-nums">{{ stop.time }} — </span>{{ stop.text }}
              </li>
            </ol>
            <p v-for="line in block.after" :key="line" class="mt-4">{{ line }}</p>
          </section>

          <!-- Route map: the stops of a trip, with a link to the same route on Google Maps -->
          <section v-else-if="block.type === 'route'" class="border border-stone-800 bg-[#E5E0D8] p-5" aria-label="Route">
            <p class="text-sm font-semibold uppercase tracking-widest text-stone-600">{{ block.title || 'The route' }}</p>
            <ol class="mt-4 flex flex-wrap items-start gap-y-4 text-base">
              <li v-for="(stop, i) in block.stops" :key="`${stop.name}-${i}`" class="flex items-start">
                <span class="flex flex-col items-center text-center min-w-16 max-w-28">
                  <span
                    class="w-3 h-3 rounded-full border-2 border-stone-900"
                    :class="i === 0 || i === block.stops.length - 1 ? 'bg-stone-900' : 'bg-[#E5E0D8]'"
                  />
                  <span class="mt-1.5 font-semibold text-stone-900 leading-tight">{{ stop.name }}</span>
                  <span v-if="stop.note" class="text-xs text-stone-600 leading-tight mt-0.5">{{ stop.note }}</span>
                </span>
                <span
                  v-if="i < block.stops.length - 1"
                  class="w-6 sm:w-8 mt-1.5"
                  :class="block.stops[i + 1].road === false ? 'border-t-2 border-dotted border-stone-800' : 'h-px bg-stone-800/60'"
                />
              </li>
            </ol>
            <p v-if="block.summary" class="mt-4 text-base text-stone-700">{{ block.summary }}</p>
            <img
              v-if="block.image"
              :src="block.image"
              :alt="block.imageAlt"
              loading="lazy"
              class="mt-4 w-full border border-stone-800"
            />
            <p v-if="block.imageCredit" class="text-xs text-stone-600 mt-1">{{ block.imageCredit }}</p>
            <a
              :href="mapsLink(block)"
              target="_blank"
              rel="noopener"
              class="mt-4 inline-flex items-center gap-2 h-10 px-4 border border-stone-800 rounded-full text-sm font-semibold hover:bg-stone-900 hover:text-[#E8DFD8] transition-colors"
            >
              <MapPin :size="16" /> Open this route in Google Maps
            </a>
          </section>
        </template>
      </div>

      <p class="mt-12 font-serif text-lg italic text-stone-600">— Sandesh</p>

      <!-- Share -->
      <div class="mt-10 flex flex-wrap items-center gap-3 border-y border-stone-800/30 py-5">
        <p class="font-semibold mr-2">Liked this? Share it</p>
        <a
          v-for="link in shareLinks"
          :key="link.name"
          :href="link.href"
          :aria-label="`Share on ${link.name}`"
          target="_blank"
          rel="noopener"
          class="w-10 h-10 inline-flex items-center justify-center border border-stone-800 rounded-full hover:bg-stone-900 hover:text-[#E8DFD8] transition-colors"
        >
          <Icon :icon="link.icon" class="w-5 h-5" />
        </a>
        <button
          type="button"
          class="h-10 inline-flex items-center gap-2 px-4 border border-stone-800 rounded-full text-sm font-semibold hover:bg-stone-900 hover:text-[#E8DFD8] transition-colors cursor-pointer"
          @click="copyLink"
        >
          <Check v-if="copied" :size="16" /><Link2 v-else :size="16" />
          {{ copied ? 'Link copied' : 'Copy link' }}
        </button>
      </div>
    </article>

    <BlogComments :slug="post.slug" />

    <section class="mt-16 border-t border-stone-800 pt-8" aria-labelledby="more-heading">
      <h2 id="more-heading" class="text-sm font-semibold uppercase tracking-widest text-stone-600">
        Keep reading
      </h2>
      <ul class="mt-4">
        <li v-for="other in moreStories" :key="other.slug" class="border-b border-stone-800/30">
          <NuxtLink :to="`/blogs/${other.slug}`" class="group flex items-center justify-between gap-4 py-5">
            <span class="font-serif text-xl font-bold group-hover:underline underline-offset-4">{{ other.title }}</span>
            <ArrowRight :size="18" class="shrink-0 transition-transform group-hover:translate-x-1" />
          </NuxtLink>
        </li>
      </ul>
    </section>
  </main>
  <BlogFooter />
  </div>
</template>
