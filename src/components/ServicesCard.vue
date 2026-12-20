<template>
  <div :class="$attrs.class">
    <div
      class="heading-2 max-sm:heading-3 flex grid-cols-12 items-center justify-start gap-5 py-6 text-left font-semibold sm:py-5 md:grid md:justify-between"
    >
      <span class="col-span-2 self-center text-nowrap">
        ( {{ `0${number}` }} )
      </span>
      <h3 class="col-span-6 col-start-5 text-nowrap">{{ title }}</h3>
      <div
        v-html="shape"
        class="heading-size-3 hidden animate-[spin_10s_linear_infinite] fill-flax-smoke-400/50 lg:block"
      />
    </div>

    <div
      class="relative flex min-h-[35vh] flex-col place-items-start pb-8 md:grid md:min-h-[40vh] md:grid-cols-12"
    >
      <div
        class="heading-5 col-span-7 col-start-5 flex w-full flex-col gap-y-2 sm:gap-y-3"
      >
        <template v-for="(heading, index) in headings" :key="index">
          <p
            class="flex gap-x-3 py-2 font-semibold leading-snug"
            :class="{
              'border-y border-flax-smoke-500/50 py-3!': index === 1,
            }"
          >
            <span
              class="self-start pt-0.5 font-mono text-sm font-medium text-flax-smoke-500/70"
            >
              {{ (index + 1).toString().padStart(2, '0') }}
            </span>
            <span>{{ heading }}</span>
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
