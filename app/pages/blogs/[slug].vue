<script setup>
import { ArrowLeft, ArrowRight, Clock } from '@lucide/vue'
import { posts, findPost, formatDate } from '~/data/blogPosts'

const route = useRoute()
const post = findPost(route.params.slug)

if (!post) {
  throw createError({ statusCode: 404, statusMessage: 'Story not found', fatal: true })
}

const moreStories = posts.filter((other) => other.slug !== post.slug).slice(0, 2)

useSeoMeta({
  title: `${post.title} — Explorer Sandesh`,
  ogTitle: post.title,
  description: post.excerpt,
  ogDescription: post.excerpt,
  ogImage: post.image,
  ogType: 'article',
})
</script>

<template>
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
        :src="post.image"
        :alt="post.imageAlt"
        fetchpriority="high"
        class="w-full aspect-[4/3] object-cover border border-stone-800 mt-10"
      />

      <div class="mt-10 space-y-6 text-lg leading-relaxed text-stone-800">
        <p v-for="(paragraph, index) in post.body" :key="index">{{ paragraph }}</p>
      </div>

      <p class="mt-12 font-serif text-lg italic text-stone-600">— Sandesh</p>
    </article>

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
</template>
