/* Hunt state: how many pieces the player has, what the clue card says, and the envelope moment.
   Real progress is saved on their phone; test mode keeps everything in memory. */
import { ref, computed } from "vue";
import { STEPS, TEASES, STORAGE_KEY, TEST_CODE, PRINT_CODE } from "./hunt.config.js";

const N = STEPS.length;
const TOK = Object.fromEntries(STEPS.map((s, i) => [s.token, i]));

const reached = ref(0);          // pieces collected
const view = ref("home");        // home | fresh | again | bad
const envelope = ref(0);         // piece number shown in the envelope overlay, 0 = closed
const finaleRun = ref(0);        // bumps each time the finale should animate
const testing = ref(false);
const printing = ref(false);

function load() {
  try { return Math.min(N, parseInt(localStorage.getItem(STORAGE_KEY) || "0", 10) || 0); } catch { return 0; }
}
function save() {
  if (testing.value) return;
  try { localStorage.setItem(STORAGE_KEY, String(reached.value)); } catch { /* private mode: progress still follows the codes */ }
}

function teaseFor(k) {
  const left = N - k, s = STEPS[k - 1];
  const t = s.tease || (left === 1 ? "One more piece and the puzzle solves itself." : TEASES[(k - 2 + TEASES.length) % TEASES.length]);
  return t.replaceAll("{n}", k).replaceAll("{left}", left).replaceAll("{total}", N);
}

/* idx = position in STEPS, or -1 for a code that isn't part of the hunt */
function scan(idx) {
  if (idx < 0) { view.value = "bad"; return; }
  const k = idx + 1;
  if (k <= reached.value) { view.value = reached.value === N ? "home" : "again"; return; }
  reached.value = k;
  save();
  envelope.value = k;
}
function closeEnvelope() {
  const k = envelope.value;
  envelope.value = 0;
  view.value = "fresh";
  if (k === N) finaleRun.value++;
}
function readHash() {
  const h = decodeURIComponent(location.hash.slice(1));
  if (h === PRINT_CODE) { printing.value = true; return; }
  printing.value = false;
  if (h === TEST_CODE) { testing.value = true; reached.value = 0; view.value = "home"; return; }
  if (testing.value) return;
  if (!h) { view.value = "home"; return; }
  scan(h in TOK ? TOK[h] : -1);
}

/* test-mode controls */
const test = {
  next() { if (reached.value < N) scan(reached.value); },
  undo() { reached.value = Math.max(0, reached.value - 1); view.value = "home"; },
  old() { if (reached.value) scan(Math.floor(Math.random() * reached.value)); },
  bad() { scan(-1); },
  finale() { reached.value = N - 1; scan(N - 1); },
  jump(n) { reached.value = n; view.value = "home"; },
};

function resetProgress() { reached.value = 0; save(); view.value = "home"; }

const card = computed(() => {
  const r = reached.value, next = STEPS[r - 1];
  const tag = `Clue ${r} of ${N}`;
  if (view.value === "fresh") return { tag, title: r === 1 ? "Let the hunt begin!" : `Piece ${r} of ${N}!`, tease: teaseFor(r), lab: "Next clue", clue: next.clue };
  if (view.value === "again") return { tag, title: "You already scanned this one", tease: "Nice try, detective. Your newest clue is still waiting:", lab: "Next clue", clue: next.clue };
  if (view.value === "bad") return r
    ? { tag, title: "That code is a mystery", tease: "It isn't one of the hunt codes. Here's where you left off:", lab: "Next clue", clue: next.clue }
    : { tag: "Hmm", title: "That code is a mystery", tease: "It isn't one of the hunt codes.", lab: "How it works", clue: "Find your starting card and scan it." };
  if (r) return { tag, title: "Welcome back, detective", tease: `${N - r} piece${N - r === 1 ? "" : "s"} still hiding.`, lab: "Next clue", clue: next.clue };
  return { tag: `0 of ${N}`, title: "A surprise is hiding in this house", tease: `${N} codes. ${N} puzzle pieces. One very big surprise.`, lab: "How it works", clue: "Scan a code, open the envelope, collect a piece, follow the next clue." };
});

export function useHunt() {
  return { N, STEPS, reached, view, envelope, finaleRun, testing, printing, card, scan, closeEnvelope, readHash, test, resetProgress, load };
}
export function initHunt() {
  reached.value = load();
  readHash();
  addEventListener("hashchange", readHash);
}
