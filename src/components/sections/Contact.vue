<template>
  <section
    id="contact-section"
    class="relative min-h-[75svh] w-full overflow-y-clip p-3 select-none sm:p-[4vh]"
  >
    <div class="flex-center relative min-h-[60svh] w-full flex-col rounded-lg bg-[#11110F] px-4 py-14 text-center sm:px-6 sm:py-16">
      <p class="heading-6 text-flax-smoke-400 max-w-[50ch] uppercase">
        Kerala, India · Open to UAE relocation
      </p>
      <h3
        id="make-it-happen"
        class="text-flax-smoke-200 mt-8 max-w-[10ch] text-[clamp(3rem,11vw,7rem)] leading-none"
        v-html="makeItHappen"
      ></h3>
      <p class="text-flax-smoke-300 mt-8 max-w-[42ch] text-base leading-relaxed sm:text-lg">
        Interested in entry-level administration, office support or operations
        opportunities. I welcome the opportunity to connect with teams in the UAE.
      </p>
      <p class="text-flax-smoke-200 mt-8 break-words text-base sm:text-lg">
        anakhas771@gmail.com
      </p>
      <div class="mt-12 flex flex-wrap items-center justify-center gap-4">
        <Button label="Email me" url="mailto:anakhas771@gmail.com" />
        <Button label="LinkedIn" url="https://www.linkedin.com/in/anakhas07" />
        <Button label="Instagram" url="https://www.instagram.com/_an_akha__/" />
      </div>
      <div class="mt-10 flex items-center justify-center px-2">
        <p class="heading-6 text-flax-smoke-500 text-center">
          For professional enquiries · Email or connect on LinkedIn
        </p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  import { Button } from '../common';
  import { onBeforeMount, onMounted, ref } from 'vue';
  import { textSplitterIntoChar } from '@/functions';
  import { animateSplitText } from '@/animations';

  const makeItHappen = ref("Let's connect");
  onBeforeMount(() => {
    makeItHappen.value = textSplitterIntoChar(makeItHappen.value);
  });
  onMounted(() => {
    animateSplitText(
      '#make-it-happen .letters',
      '#make-it-happen',
      1.5,
      0.01,
      0,
    );
  });
</script>
