import * as universal from '../entries/pages/_page.js';

export const index = 2;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_page.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/+page.js";
export const imports = ["_app/immutable/nodes/2.DlP7wpYP.js","_app/immutable/chunks/scheduler.DSJF02gu.js","_app/immutable/chunks/index.C31Vb-Cw.js","_app/immutable/chunks/each.D6YF6ztN.js","_app/immutable/chunks/child7.TeLprjyr.js","_app/immutable/chunks/links.DtKAdMNz.js"];
export const stylesheets = ["_app/immutable/assets/2.CJGYyivX.css"];
export const fonts = [];
