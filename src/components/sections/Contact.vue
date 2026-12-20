<template>
  <section
    id="contact-section"
    class="relative min-h-[75svh] w-full overflow-y-clip p-[4vh] select-none"
  >
    <div class="flex-center relative min-h-[68svh] w-full flex-col rounded-lg bg-[#11110F] px-6 py-16 text-center">
      <p class="heading-6 text-flax-smoke-400 max-w-[50ch] uppercase">
        Kerala, India · Open to UAE relocation
      </p>
      <h3
        id="make-it-happen"
        class="heading-1 text-flax-smoke-200 mt-8 max-w-[10ch] leading-none"
        v-html="makeItHappen"
      ></h3>
      <p class="heading-5 text-flax-smoke-300 mt-8 max-w-[42ch] leading-relaxed">
        Interested in entry-level administration, office support or operations
        opportunities. I welcome the opportunity to connect with teams in the UAE.
      </p>
      <div class="mt-12 flex flex-wrap items-center justify-center gap-4">
        <Button label="GitHub profile" url="https://github.com/anakhas771" />
        <Button label="Portfolio website" url="https://anakha-portfolio.vercel.app" />
      </div>
      <div class="absolute right-5 bottom-5 left-5 flex items-center justify-center">
        <p class="heading-6 text-flax-smoke-500 text-center">
          For professional enquiries · Connect through my public profile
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
