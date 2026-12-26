<template>
  <div :class="$attrs.class">
    <div
      class="flex min-w-0 items-center gap-3 py-5 text-left text-[clamp(1.15rem,4vw,2rem)] font-semibold sm:gap-5 sm:py-6 md:grid md:grid-cols-12 md:justify-between"
    >
      <span class="shrink-0 self-center text-sm sm:text-base md:col-span-2">
        ( {{ `0${number}` }} )
      </span>
      <h3 class="min-w-0 break-words leading-tight md:col-span-6 md:col-start-5">{{ title }}</h3>
      <div
        v-html="shape"
        class="heading-size-3 hidden animate-[spin_10s_linear_infinite] fill-flax-smoke-400/50 lg:block"
      />
    </div>

    <div
      class="relative flex min-h-0 flex-col place-items-start pb-8 md:grid md:min-h-[40vh] md:grid-cols-12"
    >
      <div
        class="col-span-7 col-start-5 flex w-full min-w-0 flex-col gap-y-2 text-base sm:gap-y-3 sm:text-lg"
      >
        <template v-for="(heading, index) in headings" :key="index">
          <p
            class="flex min-w-0 gap-x-3 py-2 font-semibold leading-snug"
            :class="{
              'border-y border-flax-smoke-500/50 py-3!': index === 1,
            }"
          >
            <span
              class="self-start pt-0.5 font-mono text-sm font-medium text-flax-smoke-500/70"
            >
              {{ (index + 1).toString().padStart(2, '0') }}
            </span>
            <span class="min-w-0 break-words">{{ heading }}</span>
          </p>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  defineProps({
    number: {
      type: Number,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    headings: {
      type: Array as () => string[],
      required: true,
    },
    shape: {
      type: String,
      required: true,
    },
  });
</script>
