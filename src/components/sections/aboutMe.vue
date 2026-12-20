<template>
  <section
    id="about-me-section"
    class="common-padding text-flax-smoke-200 relative z-10 overflow-y-clip rounded-b-3xl bg-[#0B0B0A] shadow-2xl will-change-auto sm:mt-0"
  >
    <div class="md:column-gap grid grid-cols-12">
      <div class="hide-on-mobile overflow-hidden md:col-span-4">
        <svg
          id="down-arrow-2"
          stroke="currentColor"
          fill="none"
          stroke-width="1.25"
          viewBox="6 6 12 12"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="hide-on-mobile m-0 size-20 -translate-x-full p-0"
          height="1em"
          width="1em"
          xmlns="http://www.w3.org/2000/svg"
        >
          <line x1="7" y1="7" x2="17" y2="17"></line>
          <polyline points="17 7 17 17 7 17"></polyline>
        </svg>
      </div>

      <h3
        id="little-bit-about-me"
        v-html="aboutMe"
        class="heading-1-alt lg:heading-1 section-heading col-span-full leading-none font-extrabold uppercase md:col-span-8 md:col-start-6"
      ></h3>
    </div>

    <div class="padding-y md:column-gap mt-6 grid grid-cols-12">
      <div class="pointer-events-none col-span-full flex min-h-[18rem] items-center justify-center rounded-lg bg-[#171714] p-8 select-none md:col-span-4">
        <div class="text-center">
          <p class="font-fancy text-[clamp(5rem,10vw,9rem)] leading-none font-extrabold tracking-tight">AS</p>
          <p class="heading-6 mt-4 tracking-[0.25em] uppercase">Anakha S</p>
          <p class="mt-2 text-xs tracking-widest text-flax-smoke-400 uppercase">Kerala, India</p>
        </div>
      </div>
      <div class="col-span-11 mt-10 md:col-span-8 md:col-start-6">
        <p class="heading-4 relative w-full max-w-[40ch] leading-snug font-medium text-balance">
          I’m Anakha S, a B.Tech Computer Science and Engineering graduate from
          Kerala, India, building a career in administration, office support
          and operations in the UAE.
        </p>

        <div class="text-flax-smoke-300 mt-[5%] flex justify-start gap-10 sm:gap-20">
          <p class="heading-6 text-flax-smoke-300/85 text-center text-nowrap">
            ( ABOUT ME )
          </p>
          <div class="heading-6 font-fancy w-full text-balance sm:max-w-[40ch]">
            <p>
              My education and technical internship have strengthened my
              digital confidence, structured problem-solving and ability to
              learn new systems. I’m building practical office skills in
              Microsoft Excel, Word and PowerPoint, and I value accurate
              information, organized records, clear communication and reliable
              follow-through.
            </p>
            <p class="mt-6">
              I’m interested in entry-level opportunities such as
              Administrative Assistant, Office Assistant, Receptionist, Data
              Entry Clerk and Operations Coordinator. I’m based in Kerala and
              open to relocating to the UAE.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  import {
    animateSplitText,
    xToZero,
    animateAboutMeSectionLeave,
  } from '@/animations';
  import { textSplitterIntoChar } from '@/functions';
  import { onBeforeMount, onMounted, ref } from 'vue';

  const aboutMe = ref('A little about me /');

  onBeforeMount(() => {
    aboutMe.value = textSplitterIntoChar('A little about me /', true, true);
  });

  onMounted(() => {
    animateSplitText(
      '#little-bit-about-me .letters',
      '#little-bit-about-me',
      1,
      0.01,
      0,
      () => {
        xToZero('#down-arrow-2');
      },
    );

    animateAboutMeSectionLeave('#about-me-section');
  });
</script>
