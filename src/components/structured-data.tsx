import {FunctionComponent} from "react";
import {Tournament} from "@/payload-types.ts";
import {
    CONTACT_EMAIL,
    FAQ,
    INSTAGRAM_URL,
    LIVE_URL,
    PRICE_PER_PERSON,
    SITE_DESCRIPTION,
    SITE_NAME,
    SITE_URL,
    TOURNAMENT_DURATION_HOURS,
    VENUE,
} from "@/lib/site.ts";

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

const place = {
    "@type": "BarOrPub",
    name: VENUE.name,
    hasMap: VENUE.mapsUrl,
    address: {
        "@type": "PostalAddress",
        streetAddress: VENUE.streetAddress,
        postalCode: VENUE.postalCode,
        addressLocality: VENUE.locality,
        addressCountry: VENUE.country,
    },
};

function buildEvent(tournament: Tournament) {
    const start = new Date(tournament.date);
    const end = new Date(start.getTime() + TOURNAMENT_DURATION_HOURS * 60 * 60 * 1000);
    const name = `${SITE_NAME} - Tournoi de beer pong à Paris`;

    return {
        "@context": "https://schema.org",
        "@type": "SocialEvent",
        name,
        description: SITE_DESCRIPTION,
        startDate: start.toISOString(),
        endDate: end.toISOString(),
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        location: place,
        image: [`${SITE_URL}/opengraph-image.jpg`],
        url: SITE_URL,
        organizer: {"@id": ORGANIZATION_ID},
        offers: {
            "@type": "Offer",
            url: tournament.registrationLink,
            price: PRICE_PER_PERSON,
            priceCurrency: "EUR",
            availability: "https://schema.org/InStock",
        },
    };
}

const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    alternateName: ["Airball Cup", "AirballCup"],
    url: SITE_URL,
    logo: `${SITE_URL}/logo.svg`,
    description: SITE_DESCRIPTION,
    email: CONTACT_EMAIL,
    sameAs: [INSTAGRAM_URL, LIVE_URL],
};

const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map(({question, answer}) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: {"@type": "Answer", text: answer},
    })),
};

const toJsonLd = (data: object) => ({__html: JSON.stringify(data).replace(/</g, "\\u003c")});

const StructuredData: FunctionComponent<{tournament?: Tournament}> = ({tournament}) => {
    const items: object[] = [organization, faqPage];
    if (tournament?.date) items.push(buildEvent(tournament));

    return (
        <>
            {items.map((item, index) => (
                <script key={index} type="application/ld+json" dangerouslySetInnerHTML={toJsonLd(item)}/>
            ))}
        </>
    );
};

export default StructuredData;
