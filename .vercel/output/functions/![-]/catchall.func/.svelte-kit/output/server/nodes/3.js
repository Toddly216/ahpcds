import * as universal from '../entries/pages/contact/_page.js';
import * as server from '../entries/pages/contact/_page.server.js';

export const index = 3;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/contact/_page.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/contact/+page.js";
export { server };
export const server_id = "src/routes/contact/+page.server.js";
export const imports = ["_app/immutable/nodes/3.DK4a6Zn0.js","_app/immutable/chunks/scheduler.DSJF02gu.js","_app/immutable/chunks/index.C31Vb-Cw.js","_app/immutable/chunks/entry.1zEOhY8F.js"];
export const stylesheets = ["_app/immutable/assets/3.CXgdLqJN.css"];
export const fonts = [];
