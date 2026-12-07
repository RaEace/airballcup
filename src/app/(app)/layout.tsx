import {ReactNode} from "react";
import {Metadata} from "next";
import "./index.css";
import {GoogleTagManager} from "@next/third-parties/google";
import {SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL} from "@/lib/site.ts";

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: SITE_TITLE,
        template: `%s | ${SITE_NAME}`,
    },
    description: SITE_DESCRIPTION,
    applicationName: SITE_NAME,
    keywords: [
        "beer pong Paris",
        "tournoi beer pong",
        "activité Paris",
        "afterwork Paris",
        "sortie entre amis Paris",
        "que faire à Paris le soir",
        "bar Paris 19e",
        "Belushi's Canal",
        "Air Ball Cup",
    ],
    openGraph: {
        type: "website",
        locale: "fr_FR",
        siteName: SITE_NAME,
        url: "/",
        title: SITE_TITLE,
        description: SITE_DESCRIPTION,
    },
    twitter: {
        card: "summary_large_image",
        title: SITE_TITLE,
        description: SITE_DESCRIPTION,
    },
    robots: {index: true, follow: true},
};

export default function RootLayout({children}: { children: ReactNode }) {
    return (
        <html lang="fr">
        <head>
            <link href="/logo.svg" rel="icon" type="image/svg+xml"/>
        </head>
        <GoogleTagManager gtmId={String(process.env.GTM_ID)} />
        <body>
            <div id="root">{children}</div>
        </body>
        </html>
    );
}