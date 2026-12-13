<script setup>
import { Icon } from '@iconify/vue'
import { Sparkles, ArrowRight, Clock, Search, X } from '@lucide/vue'
import avatar from '~/assests/images/web/blog/avatar.jpg'
import { posts, topics, formatDate } from '~/data/blogPosts'

const newestFirst = [...posts].sort((a, b) => b.date.localeCompare(a.date))
const featured = newestFirst.find((post) => post.featured) ?? newestFirst[0]
const others = newestFirst.filter((post) => post !== featured)

// Guides get their own strip near the top, so readers planning a trip find them fast.
const guides = newestFirst.filter((post) => post.topic === 'Guides').slice(0, 3)

// The topic can come from the address, e.g. /blogs?topic=Guides (used by the footer links).
const route = useRoute()
const topicFromRoute = () => (topics.includes(route.query.topic) ? route.query.topic : 'All')
const activeTopic = ref(topicFromRoute())
watch(() => route.query.topic, () => { activeTopic.value = topicFromRoute() })

function chooseTopic(topic) {
  activeTopic.value = topic
  navigateTo({ query: topic === 'All' ? {} : { topic } }, { replace: true })
}

function showAllGuides() {
  chooseTopic('Guides')
  nextTick(() => document.getElementById('stories')?.scrollIntoView({ behavior: 'smooth' }))
}

const search = ref('')
const searching = computed(() => search.value.trim().length > 0)
const shownPosts = computed(() => {
  // While searching, look through every story, the featured one too.
  const words = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean)
  let list = searching.value ? newestFirst : others
  if (activeTopic.value !== 'All') list = list.filter((post) => post.topic === activeTopic.value)
  if (words.length) {
    list = list.filter((post) => {
      const text = `${post.title} ${post.excerpt} ${post.topic}`.toLowerCase()
      return words.every((word) => text.includes(word))
    })
  }
  return list
})
const countFor = (topic) => (topic === 'All' ? posts.length : posts.filter((post) => post.topic === topic).length)

const socials = [
  { name: 'Instagram', icon: 'fa6-brands:instagram', href: 'https://instagram.com/sedaisandesh' },
  { name: 'Facebook', icon: 'fa6-brands:facebook', href: 'https://facebook.com' },
  { name: 'X (Twitter)', icon: 'fa6-brands:x-twitter', href: 'https://twitter.com' },
  { name: 'LinkedIn', icon: 'fa6-brands:linkedin', href: 'https://linkedin.com' },
]

useSeoMeta({
  title: "Blog — Explorer Sandesh's special page",
  ogTitle: "Blog — Explorer Sandesh's special page",
  description:
    'Stories from the trail, notes on culture and things Sandesh Sedai learns while building for the web.',
  ogDescription:
    'Stories from the trail, notes on culture and things Sandesh Sedai learns while building for the web.',
  ogImage: featured.image,
})
</script>

<template>
  <div>
  <main class="max-w-5xl mx-auto px-6 md:px-8 pb-20 text-stone-900">
    <!-- Welcome -->
    <section class="bg-[#E5E0D8] border border-stone-800 p-8 md:p-14 mt-4">
      <p class="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-stone-600">
        <Sparkles :size="16" />
        The blog · Jhapa, Nepal
      </p>

      <h1 class="font-serif text-4xl md:text-6xl font-bold leading-tight mt-5 max-w-3xl">
        Welcome to Explorer Sandesh's special page
      </h1>

      <p class="text-lg md:text-xl text-stone-700 leading-relaxed mt-6 max-w-2xl">
        This is my little corner of the internet. Stories from the trail, notes on
        culture, and the things I learn while building for the web. Pour a cup of
        tea and stay a while.
      </p>

      <div class="flex items-center gap-4 mt-10">
        <img :src="avatar" alt="" width="48" height="48" class="w-12 h-12 rounded-full object-cover border border-stone-800" />
        <div class="leading-snug">
          <p class="font-bold">Written by Sandesh Sedai</p>
          <p class="text-sm text-stone-600">@sedaisandesh · {{ posts.length }} stories so far</p>
        </div>
      </div>
    </section>

    <!-- Featured story -->
    <section class="mt-16" aria-labelledby="featured-heading">
      <h2 id="featured-heading" class="text-sm font-semibold uppercase tracking-widest text-stone-600 mb-5">
        Featured story
      </h2>

      <NuxtLink
        :to="`/blogs/${featured.slug}`"
        class="group grid md:grid-cols-2 border border-stone-800 bg-[#E5E0D8] overflow-hidden"
      >
        <div class="aspect-[4/3] md:aspect-auto md:min-h-[26rem] overflow-hidden">
          <img
            :src="featured.image"
            :alt="featured.imageAlt"
            class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div class="flex flex-col justify-center p-8 md:p-10">
          <p class="text-sm text-stone-600">
            <span class="font-semibold text-stone-900">{{ featured.topic }}</span>
            · {{ formatDate(featured.date) }}
          </p>
          <h3 class="font-serif text-3xl md:text-4xl font-bold leading-tight mt-3 group-hover:underline decoration-2 underline-offset-4">
            {{ featured.title }}
          </h3>
          <p class="text-stone-700 leading-relaxed mt-4">
            {{ featured.excerpt }}
          </p>
          <div class="flex items-center justify-between mt-8">
            <span class="inline-flex items-center gap-1.5 text-sm text-stone-600">
              <Clock :size="14" /> {{ featured.readTime }}
            </span>
            <span class="inline-flex items-center gap-2 font-bold">
              Read the story
              <ArrowRight :size="18" class="transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </NuxtLink>
    </section>

    <!-- Guides for planning a trip -->
    <section v-if="guides.length" class="mt-16" aria-labelledby="guides-heading">
      <div class="flex items-end justify-between gap-4 mb-5">
        <h2 id="guides-heading" class="text-sm font-semibold uppercase tracking-widest text-stone-600">
          Plan your own trip
        </h2>
        <button type="button" class="text-sm font-semibold hover:underline underline-offset-4 cursor-pointer" @click="showAllGuides">
          All guides →
        </button>
      </div>
      <ul class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <li v-for="guide in guides" :key="guide.slug">
          <NuxtLink :to="`/blogs/${guide.slug}`" class="group block h-full border border-stone-800 bg-[#E5E0D8]">
            <div class="aspect-[16/10] overflow-hidden border-b border-stone-800">
              <img :src="guide.image" :alt="guide.imageAlt" loading="lazy" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div class="p-5">
              <p class="text-xs font-semibold uppercase tracking-widest text-stone-600">Guide · {{ guide.readTime }}</p>
              <h3 class="font-serif text-xl font-bold leading-snug mt-2 group-hover:underline decoration-2 underline-offset-4">
                {{ guide.title }}
              </h3>
            </div>
          </NuxtLink>
        </li>
      </ul>
    </section>

    <!-- All stories -->
    <section id="stories" class="mt-16 scroll-mt-6" aria-labelledby="stories-heading">
      <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-4">
        <h2 id="stories-heading" class="text-sm font-semibold uppercase tracking-widest text-stone-600">
          {{ searching ? 'Search results' : 'More stories' }}
        </h2>

        <div class="flex flex-wrap gap-2" role="group" aria-label="Filter stories by topic">
          <button
            v-for="topic in ['All', ...topics]"
            :key="topic"
            type="button"
            :aria-pressed="activeTopic === topic"
            class="px-4 py-1.5 text-sm font-semibold border border-stone-800 rounded-full transition-colors cursor-pointer"
            :class="activeTopic === topic ? 'bg-stone-900 text-[#E8DFD8]' : 'hover:bg-stone-900/10'"
            @click="chooseTopic(topic)"
          >
            {{ topic }} <span class="opacity-60 font-normal">{{ countFor(topic) }}</span>
          </button>
        </div>
      </div>

      <label class="relative block mb-6">
        <span class="sr-only">Search stories</span>
        <Search :size="18" class="absolute left-4 top-1/2 -translate-y-1/2 text-stone-600 pointer-events-none" />
        <input
          v-model="search"
          type="search"
          placeholder="Search stories — try “Lumbini”, “bike” or “trek”"
          class="w-full appearance-none [&::-webkit-search-cancel-button]:hidden bg-[#E5E0D8] border border-stone-800 py-3 pl-11 pr-11 text-base placeholder:text-stone-500 focus:outline-none focus:ring-2 focus:ring-stone-800"
        />
        <button
          v-if="searching"
          type="button"
          aria-label="Clear search"
          class="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-stone-600 hover:text-stone-900 cursor-pointer"
          @click="search = ''"
        >
          <X :size="18" />
        </button>
      </label>

      <ul class="border-t border-stone-800">
        <li v-for="post in shownPosts" :key="post.slug" class="border-b border-stone-800/30">
          <NuxtLink :to="`/blogs/${post.slug}`" class="group flex items-center gap-6 py-7">
            <div class="flex-1 min-w-0">
              <p class="text-sm text-stone-600">
                <span class="font-semibold text-stone-900">{{ post.topic }}</span>
                · {{ formatDate(post.date) }} · {{ post.readTime }}
              </p>
              <h3 class="font-serif text-xl md:text-2xl font-bold leading-snug mt-2 group-hover:underline decoration-2 underline-offset-4">
                {{ post.title }}
              </h3>
              <p class="text-stone-700 leading-relaxed mt-2 hidden sm:block">
                {{ post.excerpt }}
              </p>
            </div>
            <img
              v-if="post.image"
              :src="post.image"
              :alt="post.imageAlt"
              loading="lazy"
              class="w-24 h-24 md:w-40 md:h-32 shrink-0 object-cover border border-stone-800"
            />
          </NuxtLink>
        </li>
      </ul>

      <p v-if="shownPosts.length === 0" class="py-10 text-center text-stone-600">
        <template v-if="searching">No stories match “{{ search.trim() }}” yet.</template>
        <template v-else>No {{ activeTopic.toLowerCase() }} stories here yet — soon!</template>
      </p>
    </section>

    <!-- Say hello -->
    <section class="mt-20 bg-[#E5E0D8] border border-stone-800 p-8 md:p-12 text-center">
      <h2 class="font-serif text-2xl md:text-3xl font-bold">
        Got a trail, a book or an idea I should write about?
      </h2>
      <p class="text-stone-700 mt-3">
        Send me a message — I read every one.
      </p>
      <div class="flex justify-center gap-5 mt-6">
        <a
          v-for="social in socials"
          :key="social.name"
          :href="social.href"
          :aria-label="social.name"
          target="_blank"
          rel="noopener"
          class="text-stone-900 hover:text-stone-600"
        >
          <Icon :icon="social.icon" class="w-7 h-7" />
        </a>
      </div>
    </section>
  </main>
  <BlogFooter />
  </div>
</template>
