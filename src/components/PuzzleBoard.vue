<script setup>
/* The marigold table: collected pieces lie scattered and turned until `assembled`. */
import { computed } from "vue";
import PuzzlePiece from "./PuzzlePiece.vue";
import { PIECES, W, H } from "../puzzle.js";

const props = defineProps({
  count: { type: Number, default: 0 },
  fresh: { type: Number, default: 0 },
  assembled: { type: Boolean, default: false },
});
const pct = (v, t) => `${((v / t) * 100).toFixed(3)}%`;
const shown = computed(() => PIECES.slice(0, props.count));
function styleFor(p) {
  const [x, y, t] = props.assembled ? [...p.home, 0] : p.away;
  return {
    width: pct(p.w, W), height: pct(p.h, H), left: pct(x, W), top: pct(y, H),
    transform: props.assembled ? "none" : `rotate(${t}deg) scale(.86)`,
  };
}
</script>

<template>
  <section class="table" aria-label="Your puzzle pieces">
    <div class="board" :class="{ done: assembled }">
      <div v-if="!count" class="empty"><b>?</b>No pieces yet.<br />Scan your first code!</div>
      <div v-for="p in shown" :key="p.k" class="pc" :class="{ new: p.k === fresh }" :style="styleFor(p)">
        <PuzzlePiece :piece="p" />
      </div>
      <!-- once assembled, lay the uncut picture on top so no seams remain -->
      <svg v-if="assembled" class="whole" viewBox="0 0 300 400" aria-hidden="true"><use href="#art" width="300" height="400" /></svg>
    </div>
  </section>
</template>
