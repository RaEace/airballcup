import type {MetadataRoute} from "next";
import {SITE_URL} from "@/lib/site.ts";
import {getSeasons} from "@/services/rankings-queries.ts";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const entries: MetadataRoute.Sitemap = [
        {url: SITE_URL, changeFrequency: "weekly", priority: 1},
        {url: `${SITE_URL}/llms.txt`, changeFrequency: "weekly", priority: 0.3},
    ];

    try {
        const seasons = await getSeasons();
        for (const season of seasons) {
            entries.push({
                url: `${SITE_URL}/rankings/${season.id}`,
                lastModified: season.updatedAt,
                changeFrequency: "weekly",
                priority: 0.6,
            });
        }
    } catch (error) {
        console.error("sitemap: unable to load seasons", error);
    }

    return entries;
}
