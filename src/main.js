import { createApp } from "vue";
import App from "./App.vue";
import "./style.css";
import { greet } from "./hunt.config.js";

document.title = greet("{name}'s birthday hunt", "Birthday treasure hunt");

createApp(App).mount("#app");
