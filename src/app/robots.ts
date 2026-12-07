import type {MetadataRoute} from "next";
import {SITE_URL} from "@/lib/site.ts";

const AI_CRAWLERS = [
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-SearchBot",
    "Claude-User",
    "PerplexityBot",
    "Perplexity-User",
    "Google-Extended",
    "Applebot-Extended",
];

const DISALLOWED = ["/admin", "/api/", "/rankings/upload"];

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {userAgent: "*", allow: "/", disallow: DISALLOWED},
            {userAgent: AI_CRAWLERS, allow: "/", disallow: DISALLOWED},
        ],
        sitemap: `${SITE_URL}/sitemap.xml`,
        host: SITE_URL,
    };
}
