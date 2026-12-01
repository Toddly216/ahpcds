const SCHOOL_INFO_ID = 5299;
const TODDLY_API_BASE = 'https://www.toddly.app';

/** @type {import('./$types').PageServerLoad} */
export async function load({ fetch }) {
    try {
        const res = await fetch(
            `${TODDLY_API_BASE}/api/public/schools/${SCHOOL_INFO_ID}/enrollment-docs`
        );

        if (!res.ok) {
            console.error(`Toddly API returned ${res.status}`);
            return { documents: [] };
        }

        const json = await res.json();

        if (!json.success || !Array.isArray(json.documents)) {
            return { documents: [] };
        }

        return {
            documents: json.documents.map((doc) => ({
                id: doc.id,
                filename: doc.filename,
                displayName: doc.display_name ?? doc.displayName ?? null,
                downloadUrl: doc.download_url ?? doc.downloadUrl,
            })),
        };
    } catch (err) {
        console.error('Failed to fetch documents from Toddly:', err);
        return { documents: [] };
    }
}
