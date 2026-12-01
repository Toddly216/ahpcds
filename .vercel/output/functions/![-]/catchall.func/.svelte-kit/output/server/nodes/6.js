import * as universal from '../entries/pages/robinson-house/_page.js';
import * as server from '../entries/pages/robinson-house/_page.server.js';

export const index = 6;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/robinson-house/_page.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/robinson-house/+page.js";
export { server };
export const server_id = "src/routes/robinson-house/+page.server.js";
export const imports = ["_app/immutable/nodes/6.Dm6hKM1C.js","_app/immutable/chunks/scheduler.DSJF02gu.js","_app/immutable/chunks/index.C31Vb-Cw.js","_app/immutable/chunks/entry.1zEOhY8F.js","_app/immutable/chunks/links.DtKAdMNz.js"];
export const stylesheets = [];
export const fonts = [];
