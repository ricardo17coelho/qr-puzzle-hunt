<script setup>
/* The moment after a scan: an envelope tears open and the new piece rises out. */
import { ref, watch, nextTick } from "vue";
import PuzzlePiece from "./PuzzlePiece.vue";
import { PIECES } from "../puzzle.js";

const props = defineProps({ k: Number, total: Number });
const emit = defineEmits(["close"]);
const btn = ref(null);
watch(() => props.k, async (k) => { if (k) { await nextTick(); btn.value?.focus({ preventScroll: true }); } });
</script>

<template>
  <div v-if="k" class="ovl on" role="dialog" aria-modal="true" aria-labelledby="ovlT">
    <div class="box">
      <div :key="k" class="env">
        <div class="back"></div>
        <div class="card"><PuzzlePiece :piece="PIECES[k - 1]" /></div>
        <div class="front"></div>
        <div class="flap"></div>
        <div class="seal">{{ k }}</div>
      </div>
      <h3 id="ovlT">{{ k === 1 ? "Your first piece!" : k === total ? "The very last piece!" : `Piece ${k} found!` }}</h3>
      <p>{{ k === total ? "Something is about to happen..." : `${total - k} more hiding around the house.` }}</p>
      <button ref="btn" class="hot" type="button" @click="emit('close')">{{ k === total ? "Finish the puzzle" : "Add it to my puzzle" }}</button>
    </div>
  </div>
</template>
