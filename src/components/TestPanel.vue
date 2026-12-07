<script setup>
/* Organizer-only test mode (#lab-...): simulate scans without touching the player's saved progress. */
import { ref } from "vue";
defineProps({ reached: Number, total: Number, steps: Array, test: Object });
const folded = ref(false);
</script>

<template>
  <div class="lab-panel" :class="{ mini: folded }">
    <div class="row">
      <b>Test mode</b>
      <span class="info">
        <template v-if="reached < total">Next code is #{{ reached + 1 }}, hidden at: {{ steps[reached].spot }}.</template>
        <template v-else>Hunt finished.</template>
        The player's real progress is not touched.
      </span>
      <button type="button" @click="folded = !folded">{{ folded ? "Show test buttons" : "Hide" }}</button>
    </div>
    <div class="row">
      <button type="button" @click="test.next()">Scan next code</button>
      <button type="button" @click="test.undo()">Undo last scan</button>
      <button type="button" @click="test.old()">Scan an old code again</button>
      <button type="button" @click="test.bad()">Scan a wrong code</button>
      <button type="button" @click="test.finale()">Jump to the finale</button>
      <button type="button" @click="test.jump(0)">Reset test</button>
    </div>
    <div class="row">
      <label for="tPick">Jump to</label>
      <select id="tPick" :value="reached" @change="test.jump(+$event.target.value)">
        <option :value="0">Before any scan</option>
        <option v-for="(s, i) in steps" :key="s.token" :value="i + 1">After code {{ i + 1 }}: {{ s.spot }}</option>
      </select>
    </div>
  </div>
</template>
