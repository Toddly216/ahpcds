const SCHOOL_INFO_ID = 5299;
const API_URL = `https://www.toddly.app/api/public/schools/${SCHOOL_INFO_ID}/enrollment-docs`;

/** @type {import('./$types').PageServerLoad} */
export async function load() {
    try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 8000);

        const res = await fetch(API_URL, {
            signal: controller.signal,
            headers: { 'Accept': 'application/json' },
        });
        clearTimeout(timeout);

        if (!res.ok) {
            console.error(`[AHPCDS] Toddly API ${res.status}: ${res.statusText}`);
            return { documents: [] };
        }

        const json = await res.json();

        if (!json.success || !Array.isArray(json.documents)) {
            console.error('[AHPCDS] Unexpected API response shape:', JSON.stringify(json).slice(0, 300));
            return { documents: [] };
        }

        return {
            documents: json.documents.map((doc) => ({
                id: doc.id,
                filename: doc.filename,
                displayName: doc.displayName ?? null,
                downloadUrl: (doc.downloadUrl ?? '').replace(/^http:\/\//, 'https://'),
            })),
        };
    } catch (err) {
        console.error('[AHPCDS] Document fetch failed:', err?.message ?? err);
        return { documents: [] };
    }
}
