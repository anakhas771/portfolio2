<template>
  <section id="services" class="padding-x mb-20">
    <div class="flex w-full flex-col">
      <h3
        id="what-i-do"
        v-html="whatIDo"
        class="text-[clamp(2.5rem,8vw,6.5rem)] leading-[0.95] font-extrabold uppercase"
      ></h3>

      <div
        id="services-text"
        class="grid-gap text-flax-smoke-300 mt-8 grid grid-cols-1 gap-3 justify-end opacity-0 sm:mt-10 lg:mt-[5%] lg:grid-cols-12"
      >
        <p
          class="heading-6 text-flax-smoke-300/85 text-left lg:col-span-4 lg:col-start-2 lg:text-center"
        >
          ( ROLE-READY SKILLS )
        </p>
        <p
          class="heading-4 font-fancy w-full text-balance sm:font-semibold lg:col-span-7 lg:col-start-6"
        >
          Practical digital, administrative and communication skills for office
          support and operations roles.
        </p>
      </div>
    </div>

    <div class="relative mt-12 w-full lg:mt-[10%]">
      <div class="mt-8 flex flex-col justify-between gap-y-10 sm:mt-12 md:gap-y-16">
        <ServicesCard
          v-for="(card, index) in servicesCardProps"
          :key="index"
          :number="index + 1"
          :title="card.title"
          :headings="card.headings"
          :shape="card.shape"
          class="border-flax-smoke-500/50 sticky border-t bg-[#0B0B0A] max-md:static max-md:top-auto max-md:mb-0"
          :class="getStyle(index)"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  import { animateSplitText } from '@/animations';
  import { textSplitterIntoChar } from '@/functions';
  import { onBeforeMount, onMounted, ref } from 'vue';
  import { ServicesCard } from '..';

  const whatIDo = ref('Skills & tools /');

  const servicesCardProps = [
    {
      title: 'Microsoft Excel & Office',
      headings: [
        'Excel formulas: SUM, AVERAGE, COUNT & IF',
        'Conditional formulas: SUMIF, SUMIFS, COUNTIF & COUNTIFS',
        'Lookups: VLOOKUP, XLOOKUP, INDEX & MATCH',
        'Text and date functions',
        'Conditional formatting, data validation & drop-downs',
        'Sorting, filtering, tables & duplicate removal',
        'PivotTables, charts & reports',
        'Word document formatting & PowerPoint presentations',
      ],
      shape: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <path d="M100 0C103.395 53.7596 146.24 96.6052 200 100C146.24 103.395 103.395 146.24 100 200C96.6052 146.24 53.7596 103.395 0 100C53.7596 96.6052 96.6052 53.7596 100 0Z"/>
  </svg>`,
    },
    {
      title: 'SQL & Database Fundamentals',
      headings: [
        'SQL queries: SELECT, INSERT, UPDATE & DELETE',
        'Filtering and sorting: WHERE, ORDER BY & DISTINCT',
        'Grouping: GROUP BY & HAVING',
        'Joins: INNER JOIN & LEFT JOIN',
        'Aggregate functions: COUNT, SUM, AVG, MIN & MAX',
        'Relational tables, primary keys & foreign keys',
        'Data retrieval, accuracy & basic database management',
      ],
      shape: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <path d="M127.14 200C99.9942 200 99.9943 167.423 72.8487 167.423C41.6048 167.423 0 158.386 0 127.133C0 99.9885 32.5678 99.9885 32.5678 72.8445C32.5678 41.6139 41.6048 0 72.8602 0C100.006 0 100.006 32.5774 127.151 32.5774C158.384 32.5774 200 41.6139 200 72.8675C200 100.012 167.421 100.012 167.421 127.156C167.409 158.444 158.384 200 127.14 200Z"/>
  </svg>`,
    },
    {
      title: 'Administration & Communication',
      headings: [
        'Data entry & digital record management',
        'Digital filing & document formatting',
        'Email and telephone correspondence',
        'Calendar, appointment & meeting support',
        'Customer service & team coordination',
        'Task prioritization, accuracy & follow-up',
        'Languages: English, Hindi, Malayalam & Tamil',
      ],
      shape: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <path d="M100 0L170.711 29.2893L200 100L170.711 170.711L100 200L29.2893 170.711L0 100L29.2893 29.2893L100 0Z"/>
  </svg>`,
    },
  ];

  onBeforeMount(() => {
    whatIDo.value = textSplitterIntoChar('Skills & tools /', true);
  });

  onMounted(() => {
    animateSplitText('#what-i-do .letters', '#services-text', 0.7, 0.01, 0);
  });

  const getStyle = (index: number) => {
    if (index === 0) return 'top-[calc(20vh_+_0em)] mb-[17.25em]';
    if (index === 1) return 'top-[calc(20vh_+_5.75em)] mb-[11.5em]';
    if (index === 2) return 'top-[calc(20vh_+_11.5em)] mb-[5.75em]';
  };
</script>
