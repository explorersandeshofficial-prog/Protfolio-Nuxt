<script setup>
import { PencilRuler, Briefcase } from '@lucide/vue';

useSeoMeta({
  title: 'Qualifications — Sandesh Sedai',
  description: 'Experience and education of Sandesh Sedai.',
  ogTitle: 'Qualifications — Sandesh Sedai',
  ogDescription: 'Experience and education of Sandesh Sedai.',
})
</script>
<template>
    <div class="pt-10">
        <div class="flex justify-center text-3xl font-bold text-stone-900">
            Qualifications
        </div>
        <div class="flex justify-center p-1.3">
            Experience & Education
        </div>
    </div>



    <div class="flex justify-center gap-110 pt-20">


        <div>

            <div class="flex gap-3 text-lg font-bold text-stone-900">
               <div>
              <PencilRuler :size="24" />
              </div>
              
              <div>
                
                <h3>Education</h3>
                </div>
            </div>

            <div class="pt-8">
                <h2 class="text-lg font-semibold text-stone-800">Bachelor in Information Technology</h2>

                <p class="text-stone-600 pt-4">Lincoln University</p>
                <p class="text-stone-600 pt-4">2022 - 2026</p>
            </div>

            <div class="pt-8">
                <h2 class="text-lg font-semibold text-stone-800">+2 / Intermediate in Management</h2>
                <p class="text-stone-600 pt-4">Kankai Secondary School</p>
                <p class="text-stone-600 pt-4">2019 - 2022</p>

            </div>

            <div class="pt-8">
                <h2 class="text-lg font-semibold text-stone-800">SEE / SLC</h2>
                <p class="text-stone-600 pt-4">Devkota Education Foundation</p>
                <p class="text-stone-600 pt-4">2018</p>
            </div>



        </div>



        <div>
             <div class="flex gap-3 text-lg font-bold text-stone-900">
                <div>
                    
                    <Briefcase :size="24" />
                </div>
                <div>
                <h3>Work</h3>
                </div>
            </div>
                <div class="pt-8">
                <h2 class="text-lg font-semibold text-stone-800">UI / UX Designer</h2>
                <p class="text-stone-600 pt-4">RodiLabs</p>
                <p class="text-stone-600 pt-4">2026 - Present</p>
            </div>

            <div class="pt-8">
                <h2 class="text-lg font-semibold text-stone-800">Front-End Developer</h2>
                <p class="text-stone-600 pt-4">RodiLabs</p>
                <p class="text-stone-600 pt-4">2026 - Present</p>
                
            </div>

            <div class="pt-8">
                <h2 class="text-lg font-semibold text-stone-800">Blog Writer</h2>
                <p class="text-stone-600 pt-4">Self</p>
                <p class="text-stone-600 pt-4">Since 2026</p>
            </div>



        </div>



    </div>



</template>