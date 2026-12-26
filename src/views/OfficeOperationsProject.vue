<template>
  <main class="text-flax-smoke-200 min-h-screen bg-[#0B0B0A]">
    <!-- Navigation -->
    <header class="padding-x flex items-center justify-between py-6">
      <RouterLink
        to="/#works"
        class="text-flax-smoke-300 text-sm font-semibold tracking-wide uppercase transition hover:text-white"
      >
        ← Back to portfolio
      </RouterLink>

      <span class="text-flax-smoke-400 text-xs tracking-widest uppercase">
        Project / 01
      </span>
    </header>

    <div class="common-padding mx-auto max-w-7xl pb-24">
      <!-- Project introduction -->
      <section class="pt-8 sm:pt-14">
        <p
          class="text-xs font-semibold tracking-[0.18em] text-[#D4A900] uppercase"
        >
          Independent portfolio project · Microsoft Excel
        </p>

        <h1
          class="mt-5 max-w-4xl text-3xl leading-tight font-bold uppercase sm:text-4xl lg:text-5xl"
        >
          UAE Office Operations Command Centre
        </h1>

        <p
          class="text-flax-smoke-300 mt-5 max-w-3xl text-lg leading-relaxed sm:text-xl"
        >
          Interactive Business Performance Dashboard & Administrative Decision
          Support System
        </p>

        <div class="mt-7 flex flex-wrap gap-2">
          <span
            v-for="skill in projectSkills"
            :key="skill"
            class="border-flax-smoke-500/70 rounded-full border px-3 py-2 text-xs tracking-wide uppercase"
          >
            {{ skill }}
          </span>
        </div>

        <div class="mt-8 flex flex-wrap gap-3">
          <a
            href="/projects/office-operations-dashboard.xlsx"
            download
            class="rounded-full bg-[#D4A900] px-6 py-3 text-sm font-bold text-black uppercase transition hover:bg-[#E8C43A]"
          >
            Download Excel workbook ↓
          </a>

          <RouterLink
            to="/#works"
            class="border-flax-smoke-500 rounded-full border px-6 py-3 text-sm font-semibold uppercase transition hover:bg-white hover:text-black"
          >
            Portfolio homepage
          </RouterLink>
        </div>
      </section>

      <!-- Dashboard preview -->
      <section
        class="border-flax-smoke-500/40 mt-12 overflow-hidden rounded-xl border bg-[#10283B] p-3 sm:mt-16 sm:p-5"
      >
        <img
          :src="dashboardPreview"
          alt="UAE Office Operations Command Centre Excel dashboard"
          class="mx-auto max-h-[580px] w-full object-contain"
          loading="lazy"
        />

        <p
          class="text-flax-smoke-400 mt-4 text-center text-xs tracking-wide uppercase"
        >
          Executive dashboard · Microsoft Excel
        </p>
      </section>

      <!-- Video demonstration -->
      <section id="project-demo" class="mt-16 sm:mt-20">
        <div class="max-w-3xl">
          <p class="text-xs tracking-[0.18em] text-[#D4A900] uppercase">
            Project walkthrough
          </p>

          <h2 class="mt-3 text-2xl font-bold uppercase sm:text-3xl">
            Dashboard demonstration
          </h2>

          <p class="text-flax-smoke-300 mt-3 text-base leading-7">
            Watch the dashboard in action, including its reporting filters,
            performance indicators, business analysis and Daily Action Centre.
          </p>
        </div>

        <div
          class="border-flax-smoke-500/40 mt-7 overflow-hidden rounded-xl border bg-black"
        >
          <video
            controls
            playsinline
            preload="metadata"
            class="aspect-video w-full bg-black object-contain"
          >
            <source :src="demoVideo" type="video/mp4" />
            Your browser does not support video playback.
          </video>
        </div>

        <p class="text-flax-smoke-400 mt-3 text-right text-xs">
          Microsoft Excel · Project demonstration
        </p>
      </section>

      <div class="border-flax-smoke-500/30 my-16 border-t"></div>

      <!-- Overview -->
      <section class="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
        <div class="lg:col-span-4">
          <p class="text-xs tracking-widest text-[#D4A900] uppercase">
            01 / Project overview
          </p>

          <h2 class="mt-3 text-2xl font-bold uppercase sm:text-3xl">
            Project overview
          </h2>
        </div>

        <div class="space-y-4 lg:col-span-8">
          <p
            v-for="paragraph in overview"
            :key="paragraph"
            class="text-flax-smoke-300 text-base leading-8 sm:text-lg"
          >
            {{ paragraph }}
          </p>
        </div>
      </section>

      <div class="border-flax-smoke-500/30 my-16 border-t"></div>

      <!-- Business problem -->
      <section class="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
        <div class="lg:col-span-4">
          <p class="text-xs tracking-widest text-[#D4A900] uppercase">
            02 / Business problem
          </p>

          <h2 class="mt-3 text-2xl font-bold uppercase sm:text-3xl">
            The challenge
          </h2>
        </div>

        <div class="lg:col-span-8">
          <p class="text-flax-smoke-300 text-base leading-8 sm:text-lg">
            Organizations often maintain administrative records across separate
            spreadsheets, making it difficult to monitor performance, identify
            overdue activities and track operational issues efficiently.
          </p>

          <p class="mt-6 text-base font-semibold text-white">
            Common reporting challenges include:
          </p>

          <ul class="text-flax-smoke-300 mt-4 space-y-3 text-base leading-7">
            <li v-for="problem in businessProblems" :key="problem">
              <span class="mr-3 text-[#D4A900]">—</span>{{ problem }}
            </li>
          </ul>

          <p class="text-flax-smoke-300 mt-6 text-base leading-8 sm:text-lg">
            This project addresses these challenges by creating a centralized,
            interactive operations dashboard with automated reporting and
            priority-based action tracking.
          </p>
        </div>
      </section>

      <div class="border-flax-smoke-500/30 my-16 border-t"></div>

      <!-- Modules -->
      <section>
        <p class="text-xs tracking-widest text-[#D4A900] uppercase">
          03 / System features
        </p>

        <h2 class="mt-3 text-2xl font-bold uppercase sm:text-3xl">
          Project modules & features
        </h2>

        <p class="text-flax-smoke-300 mt-4 max-w-2xl text-base leading-7">
          The system combines multiple business functions into one coordinated
          management reporting environment.
        </p>

        <div class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article
            v-for="(module, index) in modules"
            :key="module.name"
            class="border-flax-smoke-500/40 rounded-lg border bg-[#11110F] p-5 sm:p-6"
          >
            <p class="text-sm font-semibold text-[#D4A900]">0{{ index + 1 }}</p>

            <h3 class="mt-4 text-base font-bold uppercase">
              {{ module.name }}
            </h3>

            <p class="text-flax-smoke-300 mt-3 text-sm leading-6">
              {{ module.description }}
            </p>
          </article>
        </div>
      </section>

      <div class="border-flax-smoke-500/30 my-16 border-t"></div>

      <!-- Daily Action Centre -->
      <section
        class="rounded-xl border border-[#D4A900]/35 bg-[#141410] p-6 sm:p-9 lg:p-11"
      >
        <p class="text-xs tracking-widest text-[#D4A900] uppercase">
          04 / Highlighted capability
        </p>

        <h2 class="mt-3 text-2xl font-bold uppercase sm:text-3xl">
          Daily Action Centre
        </h2>

        <div
          class="text-flax-smoke-300 mt-5 max-w-3xl space-y-4 text-base leading-8"
        >
          <p>
            The Daily Action Centre is a priority-based operational tracking
            module that consolidates issues from multiple business functions
            into a centralized action queue.
          </p>

          <p>
            Each identified issue is categorized according to its source,
            department, priority level, responsible owner and recommended
            action.
          </p>

          <p>
            Automated alert flags and priority scores help administrators
            identify which issues require immediate attention, reducing the need
            to manually inspect individual worksheets.
          </p>
        </div>

        <p class="mt-6 max-w-3xl text-lg leading-8 font-semibold text-white">
          This transforms the dashboard from a passive reporting tool into an
          operational decision-support system.
        </p>
      </section>

      <!-- Technical skills -->
      <section class="mt-16">
        <p class="text-xs tracking-widest text-[#D4A900] uppercase">
          05 / Skills demonstrated
        </p>

        <h2 class="mt-3 text-2xl font-bold uppercase sm:text-3xl">
          Technical skills
        </h2>

        <div class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <article
            v-for="group in technicalGroups"
            :key="group.title"
            class="border-flax-smoke-500/40 rounded-lg border bg-[#11110F] p-6"
          >
            <h3 class="text-lg font-bold uppercase">
              {{ group.title }}
            </h3>

            <ul class="text-flax-smoke-300 mt-4 space-y-3 text-sm leading-6">
              <li v-for="item in group.items" :key="item">
                <span class="mr-2 text-[#D4A900]">•</span>{{ item }}
              </li>
            </ul>
          </article>
        </div>
      </section>

      <div class="border-flax-smoke-500/30 my-16 border-t"></div>

      <!-- Workflow -->
      <section>
        <p class="text-xs tracking-widest text-[#D4A900] uppercase">
          06 / Process
        </p>

        <h2 class="mt-3 text-2xl font-bold uppercase sm:text-3xl">
          How the system works
        </h2>

        <div class="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <article
            v-for="(step, index) in workflowSteps"
            :key="step.title"
            class="border-flax-smoke-500/40 rounded-lg border bg-[#11110F] p-5"
          >
            <p class="text-xs font-bold tracking-wider text-[#D4A900]">
              STEP 0{{ index + 1 }}
            </p>

            <h3 class="mt-4 text-sm font-bold uppercase">
              {{ step.title }}
            </h3>

            <p class="text-flax-smoke-300 mt-3 text-sm leading-6">
              {{ step.description }}
            </p>
          </article>
        </div>
      </section>

      <!-- Outcome -->
      <section class="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
        <div class="lg:col-span-4">
          <p class="text-xs tracking-widest text-[#D4A900] uppercase">
            07 / Project outcome
          </p>

          <h2 class="mt-3 text-2xl font-bold uppercase sm:text-3xl">
            Business value
          </h2>
        </div>

        <div class="space-y-4 lg:col-span-8">
          <p
            v-for="paragraph in outcomes"
            :key="paragraph"
            class="text-flax-smoke-300 text-base leading-8 sm:text-lg"
          >
            {{ paragraph }}
          </p>
        </div>
      </section>

      <!-- Final actions -->
      <section
        class="border-flax-smoke-500/40 mt-16 rounded-xl border bg-[#11110F] p-7 text-center sm:p-10"
      >
        <p class="text-xs tracking-widest text-[#D4A900] uppercase">
          Explore the project
        </p>

        <h2 class="mt-3 text-2xl font-bold uppercase sm:text-3xl">
          See the workbook in action
        </h2>

        <p
          class="text-flax-smoke-300 mx-auto mt-4 max-w-xl text-base leading-7"
        >
          Explore the Excel workbook to review the dashboard, reporting modules,
          analysis and operational action tracking.
        </p>

        <a
          href="/projects/office-operations-dashboard.xlsx"
          download
          class="mt-7 inline-flex rounded-full bg-[#D4A900] px-6 py-3 text-sm font-bold text-black uppercase transition hover:bg-[#E8C43A]"
        >
          Download project workbook ↓
        </a>
      </section>

      <div class="mt-10 text-center">
        <RouterLink
          to="/#works"
          class="text-flax-smoke-300 text-sm tracking-wide uppercase transition hover:text-white"
        >
          ← Return to portfolio
        </RouterLink>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
  import { RouterLink } from 'vue-router';
  import dashboardPreview from '@/assets/images/office-operations-dashboard.webp';
  import demoVideo from '@/assets/videos/Demo_uncut.mp4';

  const projectSkills = [
    'Microsoft Excel',
    'PivotTables',
    'Data Analysis',
    'Operations Management',
    'Dashboard Design',
  ];

  const overview = [
    'The UAE Office Operations Command Centre is an interactive Microsoft Excel-based business management dashboard designed to centralize administrative and operational reporting for a simulated corporate organization.',
    'The project consolidates multiple business datasets into a unified reporting system, enabling management to monitor key performance indicators (KPIs), analyze departmental performance, track operational activities and identify priority issues.',
    'It combines advanced Excel formulas, structured tables, PivotTables, interactive filters, conditional formatting and automated action tracking to transform raw business data into meaningful management insights.',
    'The dashboard is designed to support efficient daily administration, performance monitoring and data-driven decision-making.',
  ];

  const businessProblems = [
    'Delayed management reporting.',
    'Difficulty tracking departmental performance.',
    'Poor visibility of urgent administrative tasks.',
    'Inconsistent data analysis.',
    'Increased effort in consolidating multiple records.',
  ];

  const modules = [
    {
      name: 'Executive Dashboard',
      description:
        'Centralized overview of business performance and key indicators.',
    },
    {
      name: 'Expense Management',
      description:
        'Monitor spending, committed expenditure and expense patterns.',
    },
    {
      name: 'Vendor Management',
      description:
        'Evaluate supplier performance and identify vendors requiring review.',
    },
    {
      name: 'Department Analysis',
      description:
        'Compare operational performance and spending across departments.',
    },
    {
      name: 'Action Centre',
      description:
        'Consolidate issues requiring administrative attention and follow-up.',
    },
    {
      name: 'KPI Monitoring',
      description: 'Track important business performance indicators.',
    },
    {
      name: 'Interactive Filters',
      description:
        'Analyze results by selected reporting period and department.',
    },
    {
      name: 'Quick Insights',
      description:
        'Present important operational findings for management review.',
    },
  ];

  const technicalGroups = [
    {
      title: 'Advanced Excel',
      items: [
        'XLOOKUP',
        'IF and nested logic',
        'SUMIFS and COUNTIFS',
        'Structured table references',
        'Conditional formatting',
      ],
    },
    {
      title: 'Data Analytics',
      items: [
        'PivotTables',
        'PivotCharts',
        'KPI calculations',
        'Performance analysis',
        'Trend visualization',
      ],
    },
    {
      title: 'Dashboard Development',
      items: [
        'Interactive slicers',
        'Dynamic KPI cards',
        'Reporting controls',
        'Visual hierarchy',
        'Management reporting',
      ],
    },
    {
      title: 'Administrative Operations',
      items: [
        'Expense tracking',
        'Vendor evaluation',
        'Priority management',
        'Operational monitoring',
        'Action tracking',
      ],
    },
  ];

  const workflowSteps = [
    {
      title: 'Business datasets',
      description: 'Expenses, vendors and operational records.',
    },
    {
      title: 'Data processing',
      description: 'Excel formulas, validation and calculated fields.',
    },
    {
      title: 'Analysis layer',
      description: 'PivotTables, KPI calculations and summaries.',
    },
    {
      title: 'Interactive dashboard',
      description: 'Filters, charts, KPI cards and quick insights.',
    },
    {
      title: 'Management action',
      description: 'Priority-based issues and recommended actions.',
    },
  ];

  const outcomes = [
    'The completed solution provides a centralized view of administrative and operational performance, allowing users to explore business data through interactive reporting controls.',
    'The project demonstrates how Microsoft Excel can be used beyond basic data entry to support management reporting, performance evaluation, operational prioritization and administrative decision-making.',
    'The solution was developed as an independent portfolio project using simulated business data.',
  ];
</script>
