<script setup>
import { ArrowRight, ChevronLeft, ChevronRight, Plus } from '@lucide/vue'
import pasalManager from '~/assests/images/web/pasalmanager.png'

// Add a new project by copying one of these blocks.
// Leave `image` out to show the "coming soon" card style.
const projects = [
  {
    title: 'PasalManager',
    category: 'UI / UX Design',
    description: 'A simple dashboard for shops in Nepal to track stock, sales and expenses in one place.',
    image: pasalManager,
    imageAlt: 'PasalManager website home page with an inventory overview',
    link: 'https://pasalmanager.com/',
  },
  {
    title: 'Coming soon…',
    category: 'Next project',
    description: 'Something new is on the way. Check back soon.',
  },
]

const track = ref(null)
const canPrev = ref(false)
const canNext = ref(false)

function updateArrows() {
  const el = track.value
  if (!el) return
  canPrev.value = el.scrollLeft > 4
  canNext.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 4
}

function slide(direction) {
  const el = track.value
  if (!el) return
  el.scrollBy({ left: direction * el.clientWidth, behavior: 'smooth' })
}

onMounted(() => {
  updateArrows()
  window.addEventListener('resize', updateArrows)
})
onBeforeUnmount(() => window.removeEventListener('resize', updateArrows))

useSeoMeta({
  title: 'My Projects — Sandesh Sedai',
  description: 'Most recent work by Sandesh Sedai.',
  ogTitle: 'My Projects — Sandesh Sedai',
  ogDescription: 'Most recent work by Sandesh Sedai.',
  ogImage: absoluteUrl(pasalManager),
})
</script>

<template>
  <main class="max-w-5xl mx-auto px-6 md:px-8 pt-6 pb-24 text-stone-900">
    <header class="text-center">
      <h1 class="text-4xl md:text-5xl font-bold">Projects</h1>
      <p class="text-stone-600 mt-2">Most recent work</p>
    </header>

    <div class="relative mt-14">
      <!-- Arrows (only when there is more to see) -->
      <button
        v-show="canPrev || canNext"
        type="button"
        aria-label="Previous project"
        :disabled="!canPrev"
        class="hidden md:flex absolute -left-14 top-[30%] w-10 h-10 items-center justify-center rounded-full border border-stone-800 bg-[#E5E0D8] hover:bg-stone-900 hover:text-[#E8DFD8] transition-colors cursor-pointer disabled:opacity-30 disabled:pointer-events-none"
        @click="slide(-1)"
      >
        <ChevronLeft :size="20" />
      </button>
      <button
        v-show="canPrev || canNext"
        type="button"
        aria-label="Next project"
        :disabled="!canNext"
        class="hidden md:flex absolute -right-14 top-[30%] w-10 h-10 items-center justify-center rounded-full border border-stone-800 bg-[#E5E0D8] hover:bg-stone-900 hover:text-[#E8DFD8] transition-colors cursor-pointer disabled:opacity-30 disabled:pointer-events-none"
        @click="slide(1)"
      >
        <ChevronRight :size="20" />
      </button>

      <!-- Slider -->
      <ul
        ref="track"
        class="flex gap-8 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        @scroll.passive="updateArrows"
      >
        <li
          v-for="project in projects"
          :key="project.title"
          class="snap-start shrink-0 w-[85%] md:w-[calc(50%-1rem)]"
        >
          <article class="group">
            <div
              v-if="project.image"
              class="aspect-[16/10] overflow-hidden border border-stone-800 bg-[#E5E0D8]"
            >
              <img
                :src="project.image"
                :alt="project.imageAlt"
                width="1200"
                height="678"
                loading="lazy"
                class="w-full h-full object-cover object-left-top transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div
              v-else
              class="aspect-[16/10] flex items-center justify-center border border-dashed border-stone-800 bg-[#E5E0D8]/60"
            >
              <Plus :size="40" class="text-stone-500" />
            </div>

            <p class="text-sm text-stone-600 mt-6">{{ project.category }}</p>
            <h2 class="text-2xl font-bold mt-1">{{ project.title }}</h2>
            <p class="text-stone-700 leading-relaxed mt-2">{{ project.description }}</p>

            <a
              v-if="project.link"
              :href="project.link"
              target="_blank"
              rel="noopener"
              class="inline-flex items-center gap-2 text-sm font-semibold mt-5 hover:text-stone-600"
            >
              View Demo
              <ArrowRight :size="16" class="transition-transform group-hover:translate-x-1" />
            </a>
          </article>
        </li>
      </ul>

      <!-- Phone arrows -->
      <div v-show="canPrev || canNext" class="flex md:hidden justify-center gap-4 mt-6">
        <button
          type="button"
          aria-label="Previous project"
          :disabled="!canPrev"
          class="w-10 h-10 flex items-center justify-center rounded-full border border-stone-800 disabled:opacity-30"
          @click="slide(-1)"
        >
          <ChevronLeft :size="20" />
        </button>
        <button
          type="button"
          aria-label="Next project"
          :disabled="!canNext"
          class="w-10 h-10 flex items-center justify-center rounded-full border border-stone-800 disabled:opacity-30"
          @click="slide(1)"
        >
          <ChevronRight :size="20" />
        </button>
      </div>
    </div>
  </main>
</template>
