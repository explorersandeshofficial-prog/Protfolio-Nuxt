<script setup>
import { Icon } from '@iconify/vue';

// The word after "I'm a" changes every couple of seconds.
const roles = ['blogger', 'trekker', 'cyclist', 'web developer']
const roleIndex = ref(0)
let timer

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  timer = setInterval(() => {
    roleIndex.value = (roleIndex.value + 1) % roles.length
  }, 2200)
})

onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <!-- Main Card Container -->
  <div class="max-w-7xl mx-4 sm:mx-8 min-[1344px]:mx-auto p-6 sm:p-8 bg-[#E5E0D8] border border-stone-800 my-6 md:my-8">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center w-full">
      <!-- Photo with an orange frame set behind it. First on phones, right side on bigger screens. -->
      <div class="md:order-last pr-3 pb-3 md:pr-4 md:pb-4">
        <div class="relative">
          <div class="absolute inset-0 translate-x-3 translate-y-3 md:translate-x-4 md:translate-y-4 border-2 border-amber-500" aria-hidden="true"></div>
          <div class="relative aspect-square overflow-hidden border border-stone-900 bg-stone-300">
            <img src="@/assests/images/web/20260429_181909.jpg" width="1600" height="1200" fetchpriority="high" class="w-full h-full object-cover" alt="Sandesh Sedai" />
          </div>
        </div>
      </div>

      <!-- Words -->
      <div class="flex flex-col">
        <h1 class="font-bold tracking-tight leading-[0.95] text-[3.25rem] sm:text-6xl md:text-7xl lg:text-8xl">
          <span class="block">Sandesh</span>
          <span class="block text-orange-600">Sedai</span>
        </h1>

        <!-- Cycling role line -->
        <p class="mt-5 text-xl md:text-2xl font-semibold text-stone-900" aria-live="polite">
          I'm a
          <span>
            <Transition name="role" mode="out-in">
              <span :key="roleIndex" class="inline-block text-orange-600 underline decoration-amber-500 decoration-2 underline-offset-4">{{ roles[roleIndex] }}</span>
            </Transition>
          </span>
        </p>

        <p class="mt-4 text-stone-800 text-base md:text-lg leading-relaxed max-w-md">
          I'm a dedicated culture critic, blogger, and full-stack web developer located in Jhapa, Nepal leveraging my background in technology to analyze the digital landscape, modern trends, and the intersection of art and software engineering.
        </p>

        <!-- Buttons -->
        <div class="mt-7 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
          <NuxtLink
            to="/blogs"
            class="inline-flex items-center justify-center gap-2 bg-stone-900 text-[#E8DFD8] font-semibold whitespace-nowrap px-3 sm:px-5 py-3 border border-stone-900 hover:bg-stone-700 transition-colors"
          >
            Read my blog
            <Icon icon="lucide:arrow-right" class="w-4 h-4" />
          </NuxtLink>
          <a
            href="mailto:explorersandeshofficial@gmail.com"
            class="inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap px-3 sm:px-5 py-3 border border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-[#E8DFD8] transition-colors"
          >
            Say hello
            <Icon icon="lucide:hand" class="w-4 h-4" />
          </a>
        </div>

        <!-- Social Links -->
        <div class="mt-8 flex flex-col space-y-3">
          <span class="text-base font-bold text-stone-900">@sedaisandesh</span>
          <div class="flex gap-5 md:gap-4">
            <a href="https://www.instagram.com/sedaisandesh/" target="_blank" rel="noopener" aria-label="Instagram" class="text-stone-900 hover:text-stone-600">
              <Icon icon="fa6-brands:instagram" class="w-7 h-7" />
            </a>
            <a href="https://www.facebook.com/sandesh.hero.94/" target="_blank" rel="noopener" aria-label="Facebook" class="text-stone-900 hover:text-stone-600">
              <Icon icon="fa6-brands:facebook" class="w-7 h-7" />
            </a>
            <a href="https://www.linkedin.com/in/sandesh-sedai-68a415413/" target="_blank" rel="noopener" aria-label="LinkedIn" class="text-stone-900 hover:text-stone-600">
              <Icon icon="fa6-brands:linkedin" class="w-7 h-7" />
            </a>
            <a href="mailto:explorersandeshofficial@gmail.com" aria-label="Email" class="text-stone-900 hover:text-stone-600">
              <Icon icon="fa6-solid:envelope" class="w-7 h-7" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.role-enter-active,
.role-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.role-enter-from {
  opacity: 0;
  transform: translateY(0.5em);
}

.role-leave-to {
  opacity: 0;
  transform: translateY(-0.5em);
}
</style>
