<script setup>
// Footer shown only on the blog pages (/blogs and each story).
import { Icon } from '@iconify/vue'
import { ArrowUp } from '@lucide/vue'
import avatar from '~/assests/images/web/blog/avatar.jpg'
import { posts, topics } from '~/data/blogPosts'

const latest = [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4)
const topicCounts = topics.map((topic) => ({
  name: topic,
  count: posts.filter((post) => post.topic === topic).length,
}))

const socials = [
  { name: 'Instagram', icon: 'fa6-brands:instagram', href: 'https://instagram.com/sedaisandesh' },
  { name: 'Facebook', icon: 'fa6-brands:facebook', href: 'https://facebook.com' },
  { name: 'X (Twitter)', icon: 'fa6-brands:x-twitter', href: 'https://twitter.com' },
  { name: 'LinkedIn', icon: 'fa6-brands:linkedin', href: 'https://linkedin.com' },
]

const year = new Date().getFullYear()

function backToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <footer class="border-t border-stone-800 bg-[#E5E0D8] text-stone-900 mt-8">
    <div class="max-w-5xl mx-auto px-6 md:px-8 py-14 grid gap-12 md:grid-cols-[1.4fr_1fr_1.4fr_0.8fr]">
      <!-- About -->
      <section aria-labelledby="footer-about">
        <div class="flex items-center gap-3">
          <img :src="avatar" alt="" width="44" height="44" class="w-11 h-11 rounded-full object-cover border border-stone-800" />
          <h2 id="footer-about" class="font-serif text-xl font-bold">Explorer Sandesh</h2>
        </div>
        <p class="text-stone-700 leading-relaxed mt-4">
          I’m Sandesh Sedai from Birtamod, Jhapa. I write about treks, long rides and the
          places in between, plus a few things I learn while building for the web.
        </p>
        <div class="flex gap-4 mt-5">
          <a
            v-for="social in socials"
            :key="social.name"
            :href="social.href"
            :aria-label="social.name"
            target="_blank"
            rel="noopener"
            class="hover:text-stone-600"
          >
            <Icon :icon="social.icon" class="w-6 h-6" />
          </a>
        </div>
      </section>

      <!-- Topics -->
      <nav aria-labelledby="footer-topics">
        <h2 id="footer-topics" class="text-sm font-semibold uppercase tracking-widest text-stone-600">Topics</h2>
        <ul class="mt-4 space-y-2">
          <li v-for="topic in topicCounts" :key="topic.name">
            <NuxtLink :to="{ path: '/blogs', query: { topic: topic.name }, hash: '#stories' }" class="hover:underline underline-offset-4">
              {{ topic.name }} <span class="text-stone-500">({{ topic.count }})</span>
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <!-- Latest -->
      <nav aria-labelledby="footer-latest">
        <h2 id="footer-latest" class="text-sm font-semibold uppercase tracking-widest text-stone-600">Latest stories</h2>
        <ul class="mt-4 space-y-3">
          <li v-for="post in latest" :key="post.slug">
            <NuxtLink :to="`/blogs/${post.slug}`" class="leading-snug hover:underline underline-offset-4">
              {{ post.title }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <!-- Site -->
      <nav aria-labelledby="footer-site">
        <h2 id="footer-site" class="text-sm font-semibold uppercase tracking-widest text-stone-600">Site</h2>
        <ul class="mt-4 space-y-2">
          <li><NuxtLink to="/" class="hover:underline underline-offset-4">Home</NuxtLink></li>
          <li><NuxtLink to="/qualifications" class="hover:underline underline-offset-4">Qualifications</NuxtLink></li>
          <li><NuxtLink to="/myprojects" class="hover:underline underline-offset-4">My Projects</NuxtLink></li>
          <li><NuxtLink to="/blogs" class="hover:underline underline-offset-4">Blog</NuxtLink></li>
        </ul>
      </nav>
    </div>

    <div class="border-t border-stone-800/30">
      <div class="max-w-5xl mx-auto px-6 md:px-8 py-5 flex flex-wrap items-center justify-between gap-4 text-sm text-stone-600">
        <p>© {{ year }} Sandesh Sedai · Written in Jhapa, Nepal</p>
        <button type="button" class="inline-flex items-center gap-1.5 font-semibold text-stone-900 hover:underline cursor-pointer" @click="backToTop">
          Back to top <ArrowUp :size="16" />
        </button>
      </div>
    </div>
  </footer>
</template>
