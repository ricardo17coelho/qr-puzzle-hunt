<script setup>
/* The paper note with the current clue, earlier clues, and the finale message. */
import { ref, computed } from "vue";
import { GIFT, greet } from "../hunt.config.js";

const props = defineProps({
  card: Object, steps: Array, reached: Number, total: Number,
  stage: { type: String, default: "hunt" }, // hunt | assembling | won
});
const emit = defineEmits(["replay"]);
const el = ref(null);
defineExpose({ el });
const earlier = computed(() => props.steps.slice(0, Math.max(0, props.reached - 1)).map((s) => s.clue));
</script>

<template>
  <section ref="el" class="note" aria-live="polite">
    <template v-if="stage === 'won'">
      <span class="tag">You did it!</span>
      <h2>{{ greet("Happy birthday, {name}!", "Happy birthday!") }}</h2>
      <p class="big">It's {{ GIFT }}!</p>
      <p class="tease">Every purple piece you collected was part of it.</p>
      <div class="cluebox"><p class="lab">Now find the real one</p><p class="clue">{{ steps[total - 1].clue }}</p></div>
      <div class="btns"><button class="main" type="button" @click="emit('replay')">Play the reveal again</button></div>
    </template>
    <template v-else-if="stage === 'assembling'">
      <span class="tag">{{ total }} of {{ total }}</span>
      <h2>All {{ total }} pieces found!</h2>
      <p class="tease">Hold on, they are moving...</p>
    </template>
    <template v-else>
      <span class="tag">{{ card.tag }}</span>
      <h2>{{ card.title }}</h2>
      <p v-if="card.tease" class="tease">{{ card.tease }}</p>
      <div class="cluebox"><p class="lab">{{ card.lab }}</p><p class="clue">{{ card.clue }}</p></div>
      <details v-if="earlier.length">
        <summary>Earlier clues</summary>
        <ol><li v-for="(c, i) in earlier" :key="i">{{ c }}</li></ol>
      </details>
    </template>
  </section>
</template>
