<script setup>
import { PencilRuler, Briefcase, Calendar } from '@lucide/vue'

const columns = [
  {
    heading: 'Education',
    icon: PencilRuler,
    items: [
      { title: 'Bachelor in Information Technology', place: 'Lincoln University', years: '2022 - 2026' },
      { title: '+2 / Intermediate in Management', place: 'Kankai Secondary School', years: '2019 - 2022' },
      { title: 'SEE / SLC', place: 'Devkota Education Foundation', years: '2018' },
    ],
  },
  {
    heading: 'Work',
    icon: Briefcase,
    items: [
      { title: 'UI / UX Designer', place: 'RodiLabs', years: '2026 - Present' },
      { title: 'Front-End Developer', place: 'RodiLabs', years: '2026 - Present' },
      { title: 'Blog Writer', place: 'Self', placeLink: '/blogs', years: 'Since 2026' },
    ],
  },
]

useSeoMeta({
  title: 'Qualifications — Sandesh Sedai',
  description: 'Experience and education of Sandesh Sedai.',
  ogTitle: 'Qualifications — Sandesh Sedai',
  ogDescription: 'Experience and education of Sandesh Sedai.',
})
</script>

<template>
  <main class="max-w-5xl mx-auto px-6 md:px-8 pt-6 pb-24 text-stone-900">
    <header class="text-center">
      <h1 class="text-4xl md:text-5xl font-bold">Qualifications</h1>
      <p class="text-stone-600 mt-2">Experience &amp; Education</p>
    </header>

    <div class="grid md:grid-cols-2 gap-14 md:gap-20 mt-16">
      <section v-for="column in columns" :key="column.heading" :aria-labelledby="`${column.heading}-heading`">
        <h2
          :id="`${column.heading}-heading`"
          class="flex items-center justify-center md:justify-start gap-3 text-lg font-bold"
        >
          <span class="w-10 h-10 flex items-center justify-center rounded-full border border-stone-800 bg-[#E5E0D8]">
            <component :is="column.icon" :size="18" />
          </span>
          {{ column.heading }}
        </h2>

        <!-- Timeline -->
        <ol class="relative mt-8 ml-5 border-l border-stone-800/40">
          <li v-for="item in column.items" :key="item.title" class="relative pl-8 pb-10 last:pb-0">
            <span class="absolute -left-[7px] top-2 w-3.5 h-3.5 rounded-full bg-stone-900 ring-4 ring-[#E8DFD8]" />
            <h3 class="text-xl font-semibold">{{ item.title }}</h3>
            <NuxtLink v-if="item.placeLink" :to="item.placeLink" class="block text-stone-700 mt-2 underline underline-offset-4 hover:text-stone-900">
              {{ item.place }}
            </NuxtLink>
            <p v-else class="text-stone-700 mt-2">{{ item.place }}</p>
            <p class="inline-flex items-center gap-2 text-sm text-stone-600 mt-2">
              <Calendar :size="14" /> {{ item.years }}
            </p>
          </li>
        </ol>
      </section>
    </div>
  </main>
</template>
