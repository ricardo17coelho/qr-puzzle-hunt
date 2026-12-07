<script setup>
import { ref, computed, watch, onMounted } from "vue";
import ArtDefs from "./components/ArtDefs.vue";
import ProgressRing from "./components/ProgressRing.vue";
import PuzzleBoard from "./components/PuzzleBoard.vue";
import ClueNote from "./components/ClueNote.vue";
import EnvelopeOverlay from "./components/EnvelopeOverlay.vue";
import TestPanel from "./components/TestPanel.vue";
import PrintCards from "./components/PrintCards.vue";
import { useHunt, initHunt } from "./useHunt.js";
import { burst } from "./confetti.js";
import { greet } from "./hunt.config.js";

const { N, STEPS, reached, view, envelope, finaleRun, testing, printing, card, closeEnvelope, test, resetProgress } = useHunt();

const fx = ref(null);
const note = ref(null);
const stage = ref("hunt");          // hunt | assembling | won
const assembled = ref(false);
const confirming = ref(false);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* while the envelope is open, its piece isn't on the table yet */
const onTable = computed(() => (envelope.value ? reached.value - 1 : reached.value));
const fresh = computed(() => (view.value === "fresh" ? reached.value : 0));

let timers = [];
function playFinale(animate) {
  timers.forEach(clearTimeout); timers = [];
  const win = () => { assembled.value = true; stage.value = "won"; if (animate) burst(fx.value); };
  if (!animate || calm) { win(); return; }
  assembled.value = false; stage.value = "assembling";
  timers.push(setTimeout(() => (assembled.value = true), 700), setTimeout(win, 1900));
}
watch(finaleRun, () => playFinale(true));
watch(reached, (r) => { if (r < N) { timers.forEach(clearTimeout); stage.value = "hunt"; assembled.value = false; } else if (stage.value === "hunt" && !envelope.value) playFinale(false); });
watch(view, (v) => {
  if (v === "fresh" && reached.value < N && innerWidth < 780 && !calm)
    setTimeout(() => note.value?.el?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 1100);
});

function erase() { resetProgress(); confirming.value = false; }

onMounted(() => {
  initHunt();
  if (reached.value === N && !envelope.value) playFinale(false);
});
</script>

<template>
  <ArtDefs />
  <PrintCards v-if="printing" />
  <div v-else :class="{ testing }" class="app">
    <canvas ref="fx" id="fx"></canvas>
    <div class="wrap">
      <header class="top">
        <div class="brand"><p>Happy birthday</p><h1>{{ greet("{name}'s", "Your") }} <span>treasure hunt</span></h1></div>
        <ProgressRing :value="reached" :total="N" />
      </header>
      <div class="grid" :class="{ won: stage === 'won' }">
        <div class="stage">
          <div class="rays"></div>
          <PuzzleBoard :count="onTable" :fresh="fresh" :assembled="assembled" />
        </div>
        <div class="cardcol">
          <ClueNote ref="note" :card="card" :steps="STEPS" :reached="reached" :total="N" :stage="stage" @replay="playFinale(true)" />
          <div class="foot">
            <span>Keep this page. Every code adds a piece.</span>
            <span>
              <button v-if="!confirming" type="button" @click="confirming = true">Start over</button>
              <span v-else class="confirm on"><span>Erase progress on this phone?</span>
                <button type="button" @click="erase">Yes, erase</button>
                <button type="button" @click="confirming = false">Keep it</button>
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
    <EnvelopeOverlay :k="envelope" :total="N" @close="closeEnvelope" />
    <TestPanel v-if="testing" :reached="reached" :total="N" :steps="STEPS" :test="test" />
  </div>
</template>
