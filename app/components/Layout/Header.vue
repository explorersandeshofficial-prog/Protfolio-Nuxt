<template>
  <!-- Top Navigation -->
  <div class="flex justify-between pt-12 px-12 md:px-40 pb-6 font-bold text-stone-900">
    <NuxtLink to="/" class="hover:underline">
      <img src="@/assests/images/web/20261027_140234.jpg" width="32" height="52" class="w-8 h-13 object-cover" alt="Sandesh Sedai — home" />
    </NuxtLink>
    <NuxtLink to="/qualifications" class="hover:underline">Qualifications</NuxtLink>
    <div>
      <NuxtLink to="/myprojects" class="hover:underline">My Projects</NuxtLink>
    </div>
    <NuxtLink to="/blogs" class="hover:underline cursor-pointer">BLOG</NuxtLink>
  </div>
</template>
