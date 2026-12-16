<script setup>
import { Icon } from '@iconify/vue';
</script>

<template>
  <!-- Main Card Container -->
  <div class="max-w-7xl mx-auto p-8 bg-[#E5E0D8] border border-stone-800 my-8">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center w-full">
      <!-- Left Column -->
      <div class="flex flex-col justify-center space-y-25">
        <div class="flex flex-col">
          <h1 class="text-4xl md:text-7xl font-bold mt-0 mb-6">
            Sandesh Sedai
          </h1>
          <p class="text-stone-800 text-xl leading-relaxed max-w-md">
            I'm a dedicated culture critic, blogger, and full-stack web developer located in Jhapa, Nepal leveraging my background in technology to analyze the digital landscape, modern trends, and the intersection of art and software engineering.
          </p>
        </div>

        <!-- Social Links -->
        <div class="flex flex-col space-y-5 pt-25">
          <span class="text-lg font-bold text-stone-900">@sedaisandesh</span>
          <div class="flex space-x-4">
            <a href="https://www.instagram.com/sedaisandesh/" target="_blank" rel="noopener" aria-label="Instagram" class="text-stone-900 hover:text-stone-600">
              <Icon icon="fa6-brands:instagram" class="w-8 h-8" />
            </a>
            <a href="https://www.facebook.com/sandesh.hero.94/" target="_blank" rel="noopener" aria-label="Facebook" class="text-stone-900 hover:text-stone-600">
              <Icon icon="fa6-brands:facebook" class="w-8 h-8" />
            </a>
            <a href="https://www.linkedin.com/in/sandesh-sedai-68a415413/" target="_blank" rel="noopener" aria-label="LinkedIn" class="text-stone-900 hover:text-stone-600">
              <Icon icon="fa6-brands:linkedin" class="w-8 h-8" />
            </a>
            <a href="mailto:explorersandeshofficial@gmail.com" aria-label="Email" class="text-stone-900 hover:text-stone-600">
              <Icon icon="fa6-solid:envelope" class="w-8 h-8" />
            </a>
          </div>
        </div>
      </div>

      <!-- Right Column: Image Frame -->
      <div class="w-full aspect-[4/4] overflow-hidden">
        <img src="@/assests/images/web/20260429_181909.jpg" width="1600" height="1200" fetchpriority="high" class="w-full h-full object-cover" alt="Sandesh Sedai" />
      </div>
    </div>

    
  </div>

  
</template>
