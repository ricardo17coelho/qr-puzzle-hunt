<script setup>
/* Organizer-only print page (#print-...): one QR card per code, for this app's own address. */
import { ref, watchEffect } from "vue";
import QRCode from "qrcode";
import { STEPS, greet } from "../hunt.config.js";

const base = ref(location.origin + location.pathname);
const images = ref([]);
const print = () => window.print();
watchEffect(async () => {
  const b = base.value.trim();
  images.value = await Promise.all(STEPS.map((s) => QRCode.toDataURL(`${b}#${s.token}`, { margin: 1, width: 340, errorCorrectionLevel: "M" })));
});
</script>

<template>
  <main class="print">
    <h1>Treasure hunt: QR cards</h1>
    <p class="hint">Print, cut along the dashed lines, and cut off the organizer strip under each code before hiding it. Card 1 is the one you hand to the player.</p>
    <div class="bar">
      <label>App address the codes open
        <input v-model="base" type="url" inputmode="url" />
      </label>
      <button class="main" type="button" @click="print">Print cards</button>
    </div>
    <div class="cards">
      <article v-for="(s, i) in STEPS" :key="s.token" class="qcard">
        <h2>{{ i === 0 ? greet("Start here, {name}!", "Start here!") : greet("Scan me, {name}!", "Scan me!") }}</h2>
        <p class="sub">Piece {{ i + 1 }} of {{ STEPS.length }}</p>
        <img v-if="images[i]" :src="images[i]" :alt="`QR code ${i + 1}`" />
        <p class="org">{{ i === 0 ? "Organizer: give this card to the player" : `Organizer: hide card ${i + 1} here` }}<b>{{ s.spot }}</b></p>
      </article>
    </div>
  </main>
</template>
