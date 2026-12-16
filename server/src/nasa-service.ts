import type { ImageReference } from "./planets.js";

export async function fetchNasaMetadata(
    nasaId: string
): Promise<unknown> {
    const url = new URL("https://images-api.nasa.gov/search");
    url.searchParams.set("nasa_id", nasaId);
    url.searchParams.set("media_type", "image");

    try {
        const response = await fetch(url, {
            signal: AbortSignal.timeout(5000)
        });

        if (!response.ok) {
            return null;
        }

        const payload: unknown = await response.json();
        return payload;
    } catch {
        return null;
    }
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object"
        && value !== null
        && !Array.isArray(value);
}

export function normalizeNasaImage(
    payload: unknown,
    nasaId: string,
    details: {
        alt: string;
        credit: string;
        sourceUrl: string;
    }
): ImageReference | null {
    if (
        !isRecord(payload)
        || !isRecord(payload.collection)
        || !Array.isArray(payload.collection.items)
    ) {
        return null;
    }

    for (const item of payload.collection.items) {
        if (
            !isRecord(item)
            || !Array.isArray(item.data)
            || !Array.isArray(item.links)
        ) {
            continue;
        }

        const matchesAsset = item.data.some((entry: unknown) =>
            isRecord(entry)
            && entry.nasa_id === nasaId
            && entry.media_type === "image"
            && entry.secondary_creator === details.credit
        );

        if (!matchesAsset) {
            continue;
        }

        for (const link of item.links) {
            if (
                !isRecord(link)
                || link.render !== "image"
                || link.width !== 1280
                || typeof link.href !== "string"
            ) {
                continue;
            }

            try {
                const url = new URL(link.href);

                if (
                    url.origin !== "https://images-assets.nasa.gov"
                    || !url.pathname.startsWith(`/image/${nasaId}/`)
                    || !url.pathname.endsWith(".jpg")
                ) {
                    continue;
                }

                return {
                    url: url.href,
                    alt: details.alt,
                    credit: details.credit,
                    sourceUrl: details.sourceUrl
                };
            } catch {
                continue;
            }
        }
    }

    return null;
}