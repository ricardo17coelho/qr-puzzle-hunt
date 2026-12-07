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
        <stop offset="0" stop-color="#4f3e66" /><stop offset=".04" stop-color="#c9b8e6" /><stop offset=".1" stop-color="#7a659a" />
        <stop offset=".5" stop-color="#8f7bb0" /><stop offset=".9" stop-color="#6c5889" /><stop offset=".96" stop-color="#d6c8ee" /><stop offset="1" stop-color="#4a3a60" />
      </linearGradient>
      <linearGradient id="ti-v" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3e3052" /><stop offset=".5" stop-color="#c3b2de" /><stop offset="1" stop-color="#4a3a60" /></linearGradient>
      <linearGradient id="glass" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#a587d2" /><stop offset=".55" stop-color="#8462b8" /><stop offset="1" stop-color="#6c4c9e" /></linearGradient>
      <radialGradient id="frost" cx=".3" cy=".22" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".22" /><stop offset=".6" stop-color="#fff" stop-opacity=".04" /><stop offset="1" stop-color="#fff" stop-opacity="0" /></radialGradient>
      <linearGradient id="sheen" x1="0" y1="0" x2="1" y2="1"><stop offset=".42" stop-color="#fff" stop-opacity="0" /><stop offset=".5" stop-color="#fff" stop-opacity=".09" /><stop offset=".6" stop-color="#fff" stop-opacity="0" /></linearGradient>
      <linearGradient id="plateau" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b79ce0" /><stop offset=".5" stop-color="#9474c6" /><stop offset="1" stop-color="#7a59ad" /></linearGradient>
      <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#efe6ff" /><stop offset=".45" stop-color="#9d8bbb" /><stop offset=".55" stop-color="#6d5d86" /><stop offset="1" stop-color="#d9ccef" /></linearGradient>
      <radialGradient id="lensglass" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#2e2d55" /><stop offset=".55" stop-color="#14122a" /><stop offset="1" stop-color="#050409" /></radialGradient>
      <radialGradient id="iris" cx=".45" cy=".4" r=".6"><stop offset="0" stop-color="#4b3f8a" /><stop offset=".7" stop-color="#1d1838" /><stop offset="1" stop-color="#0a0814" /></radialGradient>
      <radialGradient id="flash" cx=".45" cy=".4" r=".6"><stop offset="0" stop-color="#fffbe8" /><stop offset=".6" stop-color="#f4e3b0" /><stop offset="1" stop-color="#cbb57c" /></radialGradient>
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
      <!-- soft contact shadow, built from stacked translucent shapes (no blur filters: cheap on phones) -->
      <g fill="#2a1145">
        <rect x="79" y="38" width="152" height="314" rx="29" opacity=".05" />
        <rect x="78" y="35" width="150" height="313" rx="28" opacity=".07" />
        <rect x="77" y="33" width="149" height="313" rx="27" opacity=".09" />
      </g>
      <!-- side buttons (on the frame edge) -->
      <rect x="72.6" y="86" width="3" height="16" rx="1.4" fill="url(#ti-v)" />
      <rect x="72.6" y="112" width="3" height="28" rx="1.4" fill="url(#ti-v)" />
      <rect x="72.6" y="146" width="3" height="28" rx="1.4" fill="url(#ti-v)" />
      <rect x="224.4" y="122" width="3" height="42" rx="1.4" fill="url(#ti-v)" />
      <rect x="224.6" y="208" width="2.6" height="24" rx="1.2" fill="#3f2f55" />
      <!-- titanium frame -->
      <rect x="75" y="30" width="150" height="315" rx="27" fill="url(#ti)" />
      <rect x="75.6" y="30.6" width="148.8" height="313.8" rx="26.5" fill="none" stroke="#f1e9ff" stroke-opacity=".55" stroke-width=".8" />
      <!-- antenna lines -->
      <g fill="#cfc2e3" opacity=".9">
        <rect x="75" y="64" width="1.4" height="3" /><rect x="223.6" y="64" width="1.4" height="3" />
        <rect x="75" y="306" width="1.4" height="3" /><rect x="223.6" y="306" width="1.4" height="3" />
        <rect x="104" y="343.6" width="3" height="1.4" /><rect x="193" y="30" width="3" height="1.4" />
      </g>
      <!-- frosted glass back -->
      <rect x="78.2" y="33.2" width="143.6" height="308.6" rx="24" fill="url(#glass)" />
      <rect x="78.2" y="33.2" width="143.6" height="308.6" rx="24" fill="url(#frost)" />
      <rect x="78.2" y="33.2" width="143.6" height="308.6" rx="24" fill="url(#sheen)" />
      <rect x="78.7" y="33.7" width="142.6" height="307.6" rx="23.5" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width=".7" />
      <!-- camera plateau -->
      <rect x="86" y="42" width="74" height="74" rx="17" fill="#2a1a40" opacity=".22" transform="translate(1 1.6)" />
      <rect x="86" y="42" width="74" height="74" rx="17" fill="url(#plateau)" />
      <rect x="86.5" y="42.5" width="73" height="73" rx="16.5" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width=".8" />
      <g v-for="([x, y], i) in LENSES" :key="'l' + i">
        <circle :cx="x" :cy="y + 1.2" r="15.4" fill="#24133a" opacity=".35" />
        <circle :cx="x" :cy="y" r="15.2" fill="url(#ring)" />
        <circle :cx="x" :cy="y" r="13.6" fill="#17111f" />
        <circle :cx="x" :cy="y" r="12.2" fill="none" stroke="#4a4160" stroke-width=".6" />
        <circle :cx="x" :cy="y" r="11" fill="url(#lensglass)" />
        <circle :cx="x" :cy="y" r="7.2" fill="none" stroke="#3d3a66" stroke-width="1" />
        <circle :cx="x" :cy="y" r="5" fill="url(#iris)" />
        <circle :cx="x" :cy="y" r="2.2" fill="#05040a" />
        <path :d="`M${x - 8} ${y - 3} A9 9 0 0 1 ${x + 2} ${y - 8.6}`" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.4" stroke-linecap="round" />
        <circle :cx="x - 4" :cy="y - 4.2" r="1.6" fill="#fff" opacity=".85" />
        <circle :cx="x + 4.6" :cy="y + 4.4" r="1.1" fill="#8fb6ff" opacity=".55" />
      </g>
      <!-- flash, LiDAR, microphone -->
      <circle cx="141" cy="57" r="5.4" fill="url(#ring)" />
      <circle cx="141" cy="57" r="4.2" fill="url(#flash)" />
      <circle cx="141" cy="101" r="5" fill="url(#ring)" />
      <circle cx="141" cy="101" r="3.8" fill="#121018" />
      <circle cx="140" cy="100" r="1.2" fill="#fff" opacity=".35" />
      <circle cx="124" cy="79" r="1.1" fill="#2b2238" />
      <text x="150" y="384" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="24" fill="#24113a">{{ greet("Happy birthday, {name}!", "Happy birthday!") }}</text>
    </symbol>
    </defs>
  </svg>
</template>
