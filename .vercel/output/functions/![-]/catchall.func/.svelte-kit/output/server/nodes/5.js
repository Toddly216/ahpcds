import * as universal from '../entries/pages/our-school/_page.js';
import * as server from '../entries/pages/our-school/_page.server.js';

export const index = 5;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/our-school/_page.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/our-school/+page.js";
export { server };
export const server_id = "src/routes/our-school/+page.server.js";
export const imports = ["_app/immutable/nodes/5.BfGpPaSN.js","_app/immutable/chunks/scheduler.DSJF02gu.js","_app/immutable/chunks/index.C31Vb-Cw.js","_app/immutable/chunks/child7.TeLprjyr.js","_app/immutable/chunks/stores.CjMOWg2l.js","_app/immutable/chunks/entry.1zEOhY8F.js","_app/immutable/chunks/links.DtKAdMNz.js"];
export const stylesheets = ["_app/immutable/assets/5.BGaLj8Go.css"];
export const fonts = [];
