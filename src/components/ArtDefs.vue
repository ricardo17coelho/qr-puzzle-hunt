<script setup>
/* The finished picture: the gift phone (src/assets/phone.webp) on a party background.
   To use another photo, replace that file: a cut-out PNG/WebP with a transparent background, portrait, about 1:2.
   Defined once as an SVG <symbol>; every puzzle piece shows a clipped window of it. */
import { confetti } from "../puzzle.js";
import phoneUrl from "../assets/phone.webp";
import { greet } from "../hunt.config.js";
</script>

<template>
  <svg width="0" height="0" style="position: absolute" aria-hidden="true">
    <defs>
      <linearGradient id="pg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9a6ad8" /><stop offset="1" stop-color="#6a3aa8" /></linearGradient>
      <linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a77be0" /><stop offset="1" stop-color="#7444b5" /></linearGradient>
      <linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffc93f" /><stop offset="1" stop-color="#ff5d73" /></linearGradient>
      <linearGradient id="ti" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#22142f" /><stop offset=".03" stop-color="#8a6fae" /><stop offset=".08" stop-color="#3d2752" />
        <stop offset=".5" stop-color="#4a3163" /><stop offset=".92" stop-color="#36224a" /><stop offset=".97" stop-color="#9478b8" /><stop offset="1" stop-color="#22142f" />
      </linearGradient>
      <linearGradient id="ti-v" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#22142f" /><stop offset=".5" stop-color="#8a6fae" /><stop offset="1" stop-color="#2a1a3a" /></linearGradient>
      <linearGradient id="matte" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="#55377a" /><stop offset=".6" stop-color="#4a2f6b" /><stop offset="1" stop-color="#3e2659" /></linearGradient>
      <linearGradient id="bar" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#55377a" /><stop offset=".55" stop-color="#462c66" /><stop offset="1" stop-color="#3a2356" /></linearGradient>
      <radialGradient id="frost" cx=".35" cy=".1" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".1" /><stop offset=".7" stop-color="#fff" stop-opacity=".02" /><stop offset="1" stop-color="#fff" stop-opacity="0" /></radialGradient>
      <linearGradient id="sheen" x1="0" y1="0" x2="1" y2="1"><stop offset=".42" stop-color="#fff" stop-opacity="0" /><stop offset=".5" stop-color="#fff" stop-opacity=".09" /><stop offset=".6" stop-color="#fff" stop-opacity="0" /></linearGradient>
      
      <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b597dc" /><stop offset=".45" stop-color="#5c4280" /><stop offset=".6" stop-color="#2e1d42" /><stop offset="1" stop-color="#8d70b6" /></linearGradient>
      <radialGradient id="lensglass" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#2e2d55" /><stop offset=".55" stop-color="#14122a" /><stop offset="1" stop-color="#050409" /></radialGradient>
      <radialGradient id="iris" cx=".45" cy=".4" r=".6"><stop offset="0" stop-color="#4b3f8a" /><stop offset=".7" stop-color="#1d1838" /><stop offset="1" stop-color="#0a0814" /></radialGradient>
      <radialGradient id="flash" cx=".45" cy=".4" r=".6"><stop offset="0" stop-color="#ffffff" /><stop offset=".7" stop-color="#f3eee6" /><stop offset="1" stop-color="#d8cfc2" /></radialGradient>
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
      <!-- the phone: the gift photo, cut out of its white background -->
      <g fill="#2a1145">
        <rect x="80" y="36" width="152" height="318" rx="34" opacity=".05" />
        <rect x="78" y="33" width="150" height="317" rx="33" opacity=".08" />
        <rect x="76" y="31" width="149" height="316" rx="32" opacity=".1" />
      </g>
      <image :href="phoneUrl" x="72.5" y="28" width="155" height="320" preserveAspectRatio="xMidYMid meet" />
      <text x="150" y="384" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="24" fill="#24113a">{{ greet("Happy birthday, {name}!", "Happy birthday!") }}</text>
    </symbol>
    </defs>
  </svg>
</template>
