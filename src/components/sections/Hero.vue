<template>
  <section class="padding-x mb-[-100svh] py-0">
    <div
      id="hero"
      class="sticky top-0 flex min-h-svh w-full items-end pb-[clamp(2.25rem,2.1786rem_+_0.3571vi,2.5rem)]"
    >
      <div class="relative flex w-full flex-col items-center">
        <div class="w-full items-end overflow-clip">
          <div class="flex w-full items-start gap-3 sm:gap-10">
            <MyName />
            <Star id="star" class="hide-on-mobile translate-x-full" />
          </div>
        </div>

        <div class="lg:column-gap spacing-t grid w-full grid-cols-12 gap-x-3 gap-y-5 sm:gap-0">
          <div class="col-span-7 flex min-w-0 flex-col items-start gap-7 sm:col-span-4 sm:gap-14">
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
              class="who-am-i w-full max-w-[30ch] overflow-clip text-[clamp(0.95rem,2.7vw,1.25rem)] leading-snug font-medium text-balance sm:max-w-[37ch] lg:text-start"
            ></p>

            <div class="relative origin-left overflow-hidden sm:scale-125 lg:scale-150">
              <div id="contact-btn" class="flex -translate-y-full">
                <Button label="Email me" url="mailto:anakhas771@gmail.com" />
              </div>
            </div>
          </div>

          <div
            id="profile-container"
            class="relative col-span-5 mt-0 h-[clamp(12.5rem,28svh,21rem)] w-full max-w-lg overflow-hidden rounded-lg bg-[#171714] select-none sm:col-span-4 sm:mt-0 sm:h-full md:h-[50vh]"
          >
            <img
              :src="profile"
              alt="Professional portrait of Anakha S"
              class="size-full rounded-lg object-cover object-center"
            />
            <div class="pointer-events-none absolute inset-0 rounded-lg border border-white/10"></div>
          </div>

          <div class="relative col-span-full min-h-20 w-full overflow-clip text-end sm:col-span-4 sm:min-h-0">
            <div
              id="available-for-work"
              class="absolute right-0 bottom-0 flex translate-y-full flex-col items-end"
            >
              <p class="3xl:text-base block leading-snug font-medium -tracking-tight uppercase">
                Open to UAE opportunities
              </p>
              <h3 class="font-fancy block text-[clamp(2.75rem,10vw,5.625rem)] leading-none font-bold -tracking-tight">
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
  import profile from '@/assets/images/anakha-profile.webp';

  const whoAmI = ref(
    'A B.Tech Computer Science graduate from Kerala, building a career in administration, office support and operations. Comfortable with digital tools, structured information and learning new systems.',
  );

  onBeforeMount(() => {
    whoAmI.value = textSplitterIntoChar(whoAmI.value);
  });
</script>
