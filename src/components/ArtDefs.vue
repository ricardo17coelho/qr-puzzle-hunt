<script setup>
/* The finished picture: an original purple phone (no brand marks) on a party background.
   Defined once as an SVG <symbol>; every puzzle piece shows a clipped window of it. */
import { confetti, LENSES } from "../puzzle.js";
import { greet } from "../hunt.config.js";
</script>

<template>
  <svg width="0" height="0" style="position: absolute" aria-hidden="true">
    <defs>
      <linearGradient id="pg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9a6ad8" /><stop offset="1" stop-color="#6a3aa8" /></linearGradient>
      <linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a77be0" /><stop offset="1" stop-color="#7444b5" /></linearGradient>
      <linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffc93f" /><stop offset="1" stop-color="#ff5d73" /></linearGradient>
      <symbol id="art" viewBox="0 0 300 400">
      <rect width="300" height="400" fill="#ecdcff" />
      <circle cx="40" cy="330" r="90" fill="#ffb3c0" />
      <circle cx="280" cy="40" r="80" fill="#ffe08a" />
      <circle cx="270" cy="300" r="55" fill="#b9f0e0" />
      <path d="M0 160 C60 120 40 230 110 200 S160 120 300 170" fill="none" stroke="#ff5d73" stroke-width="7" stroke-linecap="round" />
      <path d="M-10 60 C40 20 70 110 120 60" fill="none" stroke="#2bb39a" stroke-width="6" stroke-linecap="round" />
      <g>
        <template v-for="(c, i) in confetti" :key="i">
          <circle v-if="c.dot" :cx="c.x" :cy="c.y" r="2.6" :fill="c.color" />
          <rect v-else :x="c.x" :y="c.y" width="7" height="3.5" rx="1" :fill="c.color" :transform="`rotate(${c.r} ${c.x} ${c.y})`" />
        </template>
      </g>
      <rect x="88" y="58" width="144" height="300" rx="28" fill="#24113a" opacity=".28" />
      <rect x="225" y="112" width="5" height="40" rx="2" fill="#5a2d91" />
      <rect x="70" y="100" width="5" height="22" rx="2" fill="#5a2d91" />
      <rect x="70" y="130" width="5" height="34" rx="2" fill="#5a2d91" />
      <rect x="70" y="170" width="5" height="34" rx="2" fill="#5a2d91" />
      <rect x="74" y="44" width="152" height="304" rx="28" fill="url(#pg)" stroke="#4b2380" stroke-width="2.5" />
      <rect x="78" y="48" width="144" height="296" rx="25" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.5" />
      <path d="M150 48 L222 48 L222 140 Z" fill="#fff" opacity=".07" />
      <rect x="88" y="58" width="76" height="76" rx="20" fill="url(#cg)" stroke="#5a2d91" stroke-width="2" />
      <rect x="90" y="60" width="72" height="72" rx="18" fill="none" stroke="#fff" stroke-opacity=".4" />
      <g v-for="([x, y], i) in LENSES" :key="'l' + i">
        <circle :cx="x" :cy="y" r="15" fill="#3a1d5c" stroke="#8d62c9" stroke-width="2" />
        <circle :cx="x" :cy="y" r="9.5" fill="#120a1c" />
        <circle :cx="x" :cy="y" r="5" fill="#2b2050" />
        <circle :cx="x - 3.5" :cy="y - 3.5" r="2.4" fill="#fff" opacity=".8" />
      </g>
      <circle cx="148" cy="76" r="5" fill="#fff3c4" stroke="#5a2d91" stroke-width="1.5" />
      <circle cx="148" cy="116" r="3.5" fill="#2a1640" />
      <text x="150" y="384" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="24" fill="#24113a">{{ greet("Happy birthday, {name}!", "Happy birthday!") }}</text>
    </symbol>
    </defs>
  </svg>
</template>
