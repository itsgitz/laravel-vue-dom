/**
 * vue-tsc extends the official TypeScript compiler (tsc)
 * It doesn't replace or override TypeScript — it uses the same compiler engine,
 * but adds .vue single-file component support (via Volar under the hood).
 *
 * So we still get all TypeScript rules, just with full Vue awareness.
 */

import "./bootstrap.js";
import { createApp } from "vue";
import ExampleComponent from "./components/ExampleComponent.vue";

document.querySelectorAll<HTMLDivElement>("[data-vue]").forEach((el) => {
    const app = createApp(ExampleComponent, {
        name: el.dataset.name,
    });
    app.mount(el);
});
