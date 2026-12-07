<script setup>
import { computed } from "vue";
const props = defineProps({ value: Number, total: Number });
const LEN = 270.2;
const offset = computed(() => (LEN * (1 - props.value / props.total)).toFixed(1));
</script>

<template>
  <div class="ring" :aria-label="`${value} of ${total} pieces found`">
    <svg viewBox="0 0 100 100">
      <circle class="bg" cx="50" cy="50" r="43" />
      <circle class="fg" cx="50" cy="50" r="43" :stroke-dasharray="LEN" :style="{ strokeDashoffset: offset }" />
    </svg>
    <div class="lab"><span class="num">{{ value }}</span><small>of {{ total }}</small></div>
  </div>
</template>
