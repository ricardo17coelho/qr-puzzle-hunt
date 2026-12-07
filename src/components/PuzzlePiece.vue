<script setup>
/* One jigsaw piece: a clipped window onto the shared picture. */
import { computed } from "vue";
import { W, H } from "../puzzle.js";

const props = defineProps({ piece: { type: Object, required: true } });
let n = 0;
const clipId = `cp-${props.piece.k}-${Math.random().toString(36).slice(2, 7)}-${n++}`;
const clip = computed(() => `url(#${clipId})`);
</script>

<template>
  <svg :viewBox="piece.viewBox" aria-hidden="true">
    <defs><clipPath :id="clipId"><path :d="piece.d" /></clipPath></defs>
    <path class="edge" :d="piece.d" fill="#24113a" opacity=".3" transform="translate(2 3)" />
    <g :clip-path="clip"><use href="#art" :width="W" :height="H" /></g>
    <path class="edge" :d="piece.d" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="1.4" />
  </svg>
</template>
