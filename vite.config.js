import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

// base "./" lets the built app run from any folder, e.g. GitHub Pages at /qr-puzzle-hunt/
export default defineConfig({
  plugins: [vue()],
  base: "./",
});
