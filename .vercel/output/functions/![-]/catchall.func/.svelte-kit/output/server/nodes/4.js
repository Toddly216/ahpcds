import * as universal from '../entries/pages/forms/_page.js';
import * as server from '../entries/pages/forms/_page.server.js';

export const index = 4;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/forms/_page.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/forms/+page.js";
export { server };
export const server_id = "src/routes/forms/+page.server.js";
export const imports = ["_app/immutable/nodes/4.C9TFi5q4.js","_app/immutable/chunks/scheduler.DSJF02gu.js","_app/immutable/chunks/index.C31Vb-Cw.js","_app/immutable/chunks/each.D6YF6ztN.js"];
export const stylesheets = ["_app/immutable/assets/4.DhanYAGH.css"];
export const fonts = [];
