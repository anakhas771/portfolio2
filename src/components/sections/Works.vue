
<template>
  <section id="works" class="common-padding mb-20">
    <div class="flex flex-col">
      <h3 class="text-[clamp(2.35rem,7.4vw,6.5rem)] text-start leading-[0.95] font-bold uppercase">
        Experience & projects /
      </h3>

      <div class="md:column-gap text-flax-smoke-300 mt-8 grid grid-cols-1 gap-3 justify-end sm:gap-5 lg:mt-[5%] lg:grid-cols-12">
        <p class="heading-6 text-flax-smoke-300/85 text-left lg:col-span-4 lg:col-start-2 lg:text-center">
          ( SELECTED WORK )
        </p>

        <p class="heading-4 font-fancy w-full text-balance sm:font-semibold lg:col-span-7 lg:col-start-6">
          Practical reporting and administrative solutions built
          to support business operations and management decisions.
        </p>
      </div>
    </div>

    <!-- Compact featured project card -->
    <article class="border-flax-smoke-500/50 mt-12 overflow-hidden rounded-xl border bg-[#11110F]">

      <div class="grid grid-cols-1 lg:grid-cols-12 lg:items-center">

        <!-- Image preview: contained, never cropped -->
        <div class="bg-[#10283B] p-3 sm:p-5 lg:col-span-5">
          <div class="flex aspect-[16/9] items-center justify-center overflow-hidden">
            <img
              :src="dashboardPreview"
              alt="UAE Office Operations Command Centre Excel dashboard preview"
              class="max-h-full max-w-full object-contain"
              loading="lazy"
            />
          </div>
        </div>

        <!-- Short project introduction -->
        <div class="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7 lg:p-10">

          <div class="flex flex-wrap items-center gap-3">
            <span class="text-xs font-semibold uppercase tracking-widest text-flax-smoke-400">
              Featured project / 01
            </span>

            <span class="rounded-full border border-flax-smoke-500 px-3 py-1 text-xs uppercase">
              Microsoft Excel
            </span>
          </div>

          <h3 class="mt-6 max-w-[22ch] text-[clamp(1.4rem,3.5vw,2.3rem)] leading-tight font-bold uppercase">
            UAE Office Operations Command Centre
          </h3>

          <p class="text-flax-smoke-300 mt-4 max-w-[58ch] text-base leading-relaxed sm:text-lg">
            An interactive business performance dashboard and
            administrative decision-support system developed in
            Microsoft Excel using simulated corporate data.
          </p>

          <div class="mt-6 flex flex-wrap gap-2">
            <span
              v-for="tag in projectTags"
              :key="tag"
              class="border-flax-smoke-500/70 rounded-full border px-3 py-1 text-xs uppercase"
            >
              {{ tag }}
            </span>
          </div>

          <RouterLink
            to="/projects/uae-office-operations-command-centre"
            class="mt-8 inline-flex w-fit items-center gap-3 rounded-full bg-[#D4A900] px-6 py-3 text-sm font-bold uppercase text-black transition hover:bg-[#E8C43A]"
          >
            View case study
            <span aria-hidden="true">↗</span>
          </RouterLink>

        </div>
      </div>
    </article>

    <!-- Education and experience -->
    <h3 class="heading-5 mt-16 mb-6 font-bold uppercase">
      Education & professional background
    </h3>

    <div class="relative grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="(item, index) in careerItems"
        :key="item.title"
        class="border-flax-smoke-500/50 flex min-h-[18rem] flex-col justify-between rounded-lg border bg-[#11110F] p-5 sm:min-h-[22rem] sm:p-7"
      >
        <div>
          <div class="flex items-center justify-between gap-3">
            <span class="heading-5 text-flax-smoke-400 font-title">
              0{{ index + 1 }}
            </span>

            <span class="heading-6 text-flax-smoke-400 text-right uppercase">
              {{ item.category }}
            </span>
          </div>

          <h3 class="mt-8 text-[clamp(1.3rem,3vw,2rem)] leading-tight font-bold uppercase sm:mt-12">
            {{ item.title }}
          </h3>

          <p class="text-flax-smoke-300 mt-5 text-sm leading-relaxed sm:text-base">
            {{ item.description }}
          </p>
        </div>

        <div class="mt-8 flex flex-wrap gap-2">
          <span
            v-for="tag in item.tags"
            :key="tag"
            class="border-flax-smoke-500/70 rounded-full border px-3 py-1 text-xs uppercase"
          >
            {{ tag }}
          </span>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router';
import dashboardPreview from '@/assets/images/office-operations-dashboard.webp';

const projectTags = [
  'PivotTables',
  'Data Analysis',
  'Operations Management',
  'Dashboard Design',
];

const careerItems = [
  {
    category: 'Education',
    title: 'B.Tech — Computer Science & Engineering',
    description:
      'Indira Gandhi Institute of Engineering and Technology, Ernakulam, Kerala. Completed in 2025.',
    tags: ['B.Tech', '2021–2025'],
  },
  {
    category: 'Internship',
    title: 'Python Full Stack Developer Intern',
    description:
      'Techolas Technologies, 2025. Technical internship experience that strengthened digital confidence, structured problem-solving and the ability to work with software tools.',
    tags: ['Techolas Technologies', '2025'],
  },
  {
    category: 'Certifications',
    title: 'Python Programming & Microsoft Excel',
    description:
      'Training and certification topics: Python Programming and Microsoft Excel.',
    tags: ['Python Programming', 'Microsoft Excel'],
  },
];
</script>
