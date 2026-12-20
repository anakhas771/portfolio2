<template>
  <section id="works" class="common-padding mb-20">
    <div class="flex flex-col">
      <h3 class="heading-1 text-start leading-none font-bold uppercase">
        Experience & projects /
      </h3>
      <div class="md:column-gap text-flax-smoke-300 mt-[5%] grid grid-cols-12 justify-end lg:grid">
        <p class="heading-6 text-flax-smoke-300/85 col-span-4 text-center text-nowrap lg:col-start-2">
          ( BACKGROUND )
        </p>
        <p class="heading-4 font-fancy col-span-8 w-full text-balance sm:font-semibold lg:col-span-7">
          Education, internship and certifications form the foundation.
          Role-related Excel, reporting and office projects can be added here later.
        </p>
      </div>
    </div>

    <div class="relative mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-[8%] lg:grid-cols-3">
      <article
        v-for="(item, index) in careerItems"
        :key="item.title"
        class="border-flax-smoke-500/50 flex min-h-[22rem] flex-col justify-between rounded-lg border bg-[#11110F] p-6 sm:p-7"
      >
        <div>
          <div class="flex items-center justify-between gap-3">
            <span class="heading-5 text-flax-smoke-400 font-title">0{{ index + 1 }}</span>
            <span class="heading-6 text-flax-smoke-400 text-right uppercase">{{ item.category }}</span>
          </div>
          <h3 class="heading-3 mt-12 leading-tight font-bold uppercase">{{ item.title }}</h3>
          <p class="heading-6 text-flax-smoke-300 mt-5 leading-relaxed">{{ item.description }}</p>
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

    <div class="border-flax-smoke-500/50 mt-8 rounded-lg border border-dashed p-6 sm:p-8">
      <p class="heading-5 font-bold uppercase">Practical projects — coming soon</p>
      <p class="heading-6 text-flax-smoke-300 mt-3 max-w-[60ch]">
        This space is reserved for role-related work samples such as an Excel
        reporting dashboard, an employee or inventory tracker, and SQL data
        exercises once those projects are completed.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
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
