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
        class="section-heading col-span-full text-[clamp(2.5rem,8vw,6.5rem)] leading-[0.95] font-extrabold uppercase md:col-span-8 md:col-start-6"
      ></h3>
    </div>

    <div class="padding-y md:column-gap mt-6 grid grid-cols-12">
      <div class="col-span-11 mt-10 md:col-span-8 md:col-start-6">
        <p class="relative w-full max-w-[40ch] text-[clamp(1.1rem,2.5vw,1.8rem)] leading-snug font-medium text-balance">
          I’m Anakha S, a B.Tech Computer Science and Engineering graduate from
          Kerala, India, preparing for an entry-level career in administration,
          office support and operations in the UAE.
        </p>

        <div class="text-flax-smoke-300 mt-8 flex flex-col justify-start gap-4 sm:mt-[5%] sm:flex-row sm:gap-12 lg:gap-20">
          <p class="heading-6 text-flax-smoke-300/85 text-left sm:text-center">
            ( ABOUT ME )
          </p>
          <div class="heading-6 font-fancy w-full text-balance sm:max-w-[40ch]">
            <p>
              My education and technical internship have strengthened my
              digital confidence, structured problem-solving and ability to
              learn new systems. I am developing practical office skills in
              Microsoft Excel, Word, PowerPoint and SQL, with an interest in
              accurate records, organized documentation and reliable
              administrative support.
            </p>
            <p class="mt-6">
              I’m interested in entry-level opportunities such as
              Administrative Assistant, Office Assistant, Receptionist, Data
              Entry Clerk and Operations Coordinator. I’m based in Kerala and
              open to relocating to the UAE.
            </p>
            <p class="mt-6">
              <strong>Language proficiency:</strong> English · Hindi · Tamil · Malayalam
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
