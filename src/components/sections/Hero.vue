<template>
  <section class="padding-x mb-[-100svh] py-0">
    <div
      id="hero"
      class="sticky top-0 flex min-h-svh w-full items-end pb-[clamp(2.25rem,2.1786rem_+_0.3571vi,2.5rem)]"
    >
      <div class="relative flex w-full flex-col items-center">
        <div class="w-full items-end overflow-clip">
          <div class="flex w-full items-start gap-10">
            <MyName />
            <Star id="star" class="hide-on-mobile translate-x-full" />
          </div>
        </div>

        <div class="lg:column-gap spacing-t grid w-full grid-cols-12">
          <div class="col-span-full flex flex-col items-start gap-14 sm:col-span-4">
            <div class="overflow-hidden">
              <svg
                id="down-arrow"
                stroke="currentColor"
                fill="none"
                stroke-width="1.25"
                viewBox="6 6 12 12"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="hide-on-mobile m-0 size-4 -translate-x-full p-0 md:size-6"
                color="#8C8C73"
                style="color: #8c8c73"
                height="1em"
                width="1em"
                xmlns="http://www.w3.org/2000/svg"
              >
                <line x1="7" y1="7" x2="17" y2="17"></line>
                <polyline points="17 7 17 17 7 17"></polyline>
              </svg>
            </div>

            <p class="sr-only">
              B.Tech Computer Science graduate seeking administration, office
              support and operations opportunities in the UAE.
            </p>
            <p
              v-html="whoAmI"
              id="whoAmI"
              class="who-am-i heading-5 w-full max-w-[30ch] overflow-clip leading-snug font-medium text-balance sm:max-w-[37ch] lg:text-start"
            ></p>

            <div class="relative origin-left overflow-hidden sm:scale-150">
              <div id="contact-btn" class="flex -translate-y-full">
                <Button label="Explore my profile" url="#about-me-section" />
              </div>
            </div>
          </div>

          <div
            id="profile-container"
            class="relative col-span-4 mt-10 flex h-[20vh] max-w-lg flex-col justify-center rounded-lg bg-[#171714] p-3 text-center select-none sm:mt-0 sm:h-full md:h-[50vh]"
          >
            <div class="absolute inset-0 rounded-lg border border-white/10"></div>
            <div class="relative z-10 flex flex-col items-center justify-center">
              <span class="font-fancy text-[clamp(3rem,7vw,6rem)] leading-none font-extrabold tracking-tight">AS</span>
              <span class="heading-6 mt-3 tracking-[0.25em] uppercase">Anakha S</span>
              <span class="mt-2 text-[10px] tracking-[0.2em] text-flax-smoke-400 uppercase sm:text-xs">
                Administration • Operations
              </span>
            </div>
          </div>

          <div class="relative col-span-8 size-full overflow-clip text-end sm:col-span-4">
            <div
              id="available-for-work"
              class="absolute right-0 bottom-0 flex translate-y-full flex-col items-end"
            >
              <p class="3xl:text-base block leading-snug font-medium -tracking-tight uppercase">
                Open to UAE opportunities
              </p>
              <h3 class="3xl:heading-1 heading-1-alt font-fancy block leading-none font-bold -tracking-tight">
                UAE
              </h3>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="h-svh"></div>
  </section>
</template>

<script setup lang="ts">
  import { onBeforeMount, ref } from 'vue';
  import { MyName, Star } from '../design';
  import { Button } from '@/components/common';
  import { textSplitterIntoChar } from '@/functions';

  const whoAmI = ref(
    'A B.Tech Computer Science graduate from Kerala, building a career in administration, office support and operations. Comfortable with digital tools, structured information and learning new systems.',
  );

  onBeforeMount(() => {
    whoAmI.value = textSplitterIntoChar(whoAmI.value);
  });
</script>
