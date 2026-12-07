export const SITE_URL = "https://airballcup.com";
export const LIVE_URL = "https://live.airballcup.com";
export const INSTAGRAM_URL = "https://www.instagram.com/airballcup";
export const CONTACT_EMAIL = "feedesevents@gmail.com";

export const SITE_NAME = "Air Ball Cup";
export const SITE_TITLE = "Air Ball Cup - Tournoi mensuel de beer pong à Paris";
export const SITE_DESCRIPTION =
    "Air Ball Cup, le tournoi mensuel de beer pong à Paris au Belushi's Canal (19e) : une activité originale pour un afterwork " +
    "ou une sortie entre amis. 8 tables, équipes de 2, 15 € par personne avec 2 pintes offertes par équipe.";

export const VENUE = {
    name: "Belushi's Canal",
    streetAddress: "159 rue de Crimée",
    postalCode: "75019",
    locality: "Paris",
    country: "FR",
    mapsUrl: "https://maps.app.goo.gl/Xq6KDifHZRUGahjH8",
    access: "Métro Crimée (ligne 7) ou Laumière (ligne 5)",
} as const;

export const TABLES_COUNT = 8;
export const PRICE_PER_PERSON = 15;
export const TOURNAMENT_DURATION_HOURS = 4;

export const FAQ: { question: string; answer: string }[] = [
    {
        question: "Qu'est-ce que l'Air Ball Cup ?",
        answer:
            "L'Air Ball Cup est un tournoi de beer pong organisé chaque mois à Paris depuis septembre 2023, au bar Belushi's Canal. " +
            "Une activité conviviale et originale à faire entre amis, entre collègues pour un afterwork, ou pour rencontrer du monde.",
    },
    {
        question: "Où a lieu le tournoi ?",
        answer:
            `Au ${VENUE.name}, ${VENUE.streetAddress}, ${VENUE.postalCode} ${VENUE.locality} (19e arrondissement), au bord du canal. ` +
            `Accès : ${VENUE.access}. ${TABLES_COUNT} tables de beer pong sont réservées pour le tournoi.`,
    },
    {
        question: "Quand a lieu le prochain tournoi ?",
        answer:
            "Le tournoi a lieu une fois par mois, en général un mercredi soir de 19h30 à 23h30. " +
            "La date du prochain tournoi et le lien d'inscription sont en haut de cette page.",
    },
    {
        question: "Combien ça coûte ?",
        answer:
            `${PRICE_PER_PERSON} € par personne, par équipes de 2. L'inscription comprend 2 pintes offertes par équipe et au moins 3 matchs. ` +
            "L'équipe gagnante remporte une table de beer pong (100 €).",
    },
    {
        question: "Faut-il savoir bien jouer pour participer ?",
        answer:
            "Non, c'est ouvert à tous les niveaux : débutants comme joueurs confirmés. L'ambiance est avant tout festive.",
    },
    {
        question: "Comment s'inscrire ?",
        answer:
            "L'inscription se fait en ligne par équipe de 2, via le bouton « Je m'inscris » de ce site (billetterie Billetweb). " +
            "Les places sont limitées : mieux vaut s'inscrire tôt.",
    },
    {
        question: "Peut-on suivre les matchs en direct ?",
        answer:
            `Oui : le tableau, les scores et le classement du tournoi sont suivis en direct sur ${LIVE_URL.replace("https://", "")}.`,
    },
];
