<script setup>
/* The finished picture: an original purple phone illustration (no logos or brand marks) on a party background.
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
      <!-- an original drawing of a deep-purple pro phone, back view, no logos -->
      <!-- soft contact shadow, stacked translucent shapes (no blur filters: cheap on phones) -->
      <g fill="#2a1145">
        <rect x="79" y="37" width="152" height="312" rx="33" opacity=".05" />
        <rect x="78" y="35" width="150" height="310" rx="32" opacity=".08" />
        <rect x="77" y="33" width="149" height="309" rx="31" opacity=".1" />
      </g>
      <!-- side buttons -->
      <rect x="72.4" y="92" width="3" height="14" rx="1.4" fill="url(#ti-v)" />
      <rect x="72.4" y="116" width="3" height="26" rx="1.4" fill="url(#ti-v)" />
      <rect x="72.4" y="148" width="3" height="26" rx="1.4" fill="url(#ti-v)" />
      <rect x="224.6" y="128" width="3" height="40" rx="1.4" fill="url(#ti-v)" />
      <rect x="224.8" y="214" width="2.6" height="26" rx="1.2" fill="#2c1c3c" />
      <!-- metal frame -->
      <rect x="75" y="30" width="150" height="310" rx="31" fill="url(#ti)" />
      <rect x="75.5" y="30.5" width="149" height="309" rx="30.5" fill="none" stroke="#c7b0e6" stroke-opacity=".5" stroke-width=".7" />
      <g fill="#9a83b8" opacity=".8">
        <rect x="75" y="70" width="1.3" height="3" /><rect x="223.7" y="70" width="1.3" height="3" />
        <rect x="75" y="300" width="1.3" height="3" /><rect x="223.7" y="300" width="1.3" height="3" />
      </g>
      <!-- matte lower back -->
      <path d="M78.3 140 H221.7 V310 a26.8 26.8 0 0 1 -26.8 26.8 H105.1 a26.8 26.8 0 0 1 -26.8 -26.8 Z" fill="url(#matte)" />
      <path d="M78.3 140 H221.7 V310 a26.8 26.8 0 0 1 -26.8 26.8 H105.1 a26.8 26.8 0 0 1 -26.8 -26.8 Z" fill="url(#frost)" />
      <!-- raised camera bar across the top -->
      <path d="M78.3 151 V60 a26.8 26.8 0 0 1 26.8 -26.8 H194.9 a26.8 26.8 0 0 1 26.8 26.8 V151 Z" fill="#1d1028" opacity=".45" transform="translate(0 2.6)" />
      <path d="M78.3 151 V60 a26.8 26.8 0 0 1 26.8 -26.8 H194.9 a26.8 26.8 0 0 1 26.8 26.8 V151 Z" fill="url(#bar)" />
      <path d="M78.3 151 V60 a26.8 26.8 0 0 1 26.8 -26.8 H194.9 a26.8 26.8 0 0 1 26.8 26.8 V151 Z" fill="url(#sheen)" />
      <path d="M78.8 150.4 H221.2" stroke="#b896df" stroke-opacity=".7" stroke-width=".9" />
      <path d="M78.8 152.6 H221.2" stroke="#170b22" stroke-opacity=".45" stroke-width="1.2" />
      <path d="M79 60 a26 26 0 0 1 26 -26 H195 a26 26 0 0 1 26 26" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width=".8" />
      <!-- lenses -->
      <g v-for="([x, y], i) in LENSES" :key="'l' + i">
        <circle :cx="x" :cy="y + 1.6" r="20.2" fill="#12091b" opacity=".45" />
        <circle :cx="x" :cy="y" r="20" fill="url(#ring)" />
        <circle :cx="x" :cy="y" r="18.4" fill="#2a1a38" />
        <circle :cx="x" :cy="y" r="16.6" fill="#0d0912" />
        <circle :cx="x" :cy="y" r="15.4" fill="none" stroke="#3a3150" stroke-width=".6" />
        <circle :cx="x" :cy="y" r="13.2" fill="url(#lensglass)" />
        <circle :cx="x" :cy="y" r="8.4" fill="none" stroke="#38345e" stroke-width="1.1" />
        <circle :cx="x" :cy="y" r="5.8" fill="url(#iris)" />
        <circle :cx="x" :cy="y" r="2.4" fill="#040308" />
        <path :d="`M${x - 10} ${y - 3.5} A11 11 0 0 1 ${x + 2.5} ${y - 10.6}`" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="1.6" stroke-linecap="round" />
        <circle :cx="x - 4.8" :cy="y - 5" r="1.9" fill="#fff" opacity=".85" />
        <circle :cx="x + 5.4" :cy="y + 5.2" r="1.3" fill="#8fb6ff" opacity=".5" />
      </g>
      <!-- flash, LiDAR, microphone -->
      <circle cx="195" cy="78" r="9" fill="url(#ring)" />
      <circle cx="195" cy="78" r="7.6" fill="#efe9e0" />
      <circle cx="195" cy="78" r="6" fill="url(#flash)" />
      <rect x="187.5" y="113.5" width="15" height="15" rx="5" fill="#140c1c" />
      <rect x="188.3" y="114.3" width="13.4" height="13.4" rx="4.4" fill="none" stroke="#4a3a5e" stroke-width=".7" />
      <circle cx="193" cy="119" r="1.4" fill="#fff" opacity=".25" />
      <circle cx="195" cy="99.5" r="1.2" fill="#1b1226" />
      <text x="150" y="384" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="24" fill="#24113a">{{ greet("Happy birthday, {name}!", "Happy birthday!") }}</text>
    </symbol>
    </defs>
  </svg>
</template>
