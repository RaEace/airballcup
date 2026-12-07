import getTournamentInfo from "@/contents/sections/tournamentInfo/actions.ts";
import {
    CONTACT_EMAIL,
    FAQ,
    INSTAGRAM_URL,
    LIVE_URL,
    SITE_DESCRIPTION,
    SITE_NAME,
    SITE_URL,
    VENUE,
} from "@/lib/site.ts";

export const revalidate = 3600;

async function nextTournamentLines(): Promise<string[]> {
    try {
        const tournament = await getTournamentInfo();
        if (!tournament) return [];
        const date = new Intl.DateTimeFormat("fr-FR", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            timeZone: "Europe/Paris",
        }).format(new Date(tournament.date));
        return [
            "## Prochain tournoi",
            "",
            `- Date : ${date}`,
            `- Inscription : ${tournament.registrationLink}`,
            "",
        ];
    } catch (error) {
        console.error("llms.txt: unable to load tournament", error);
        return [];
    }
}

export async function GET() {
    const lines = [
        `# ${SITE_NAME}`,
        "",
        `> ${SITE_DESCRIPTION}`,
        "",
        "Tournoi mensuel de beer pong à Paris : une activité, un afterwork ou une sortie entre amis originale dans le 19e arrondissement.",
        "",
        "## Infos pratiques",
        "",
        `- Lieu : ${VENUE.name}, ${VENUE.streetAddress}, ${VENUE.postalCode} ${VENUE.locality} (19e)`,
        `- Accès : ${VENUE.access}`,
        "- Quand : une fois par mois, en général un mercredi soir, de 19h30 à 23h30",
        "- Format : équipes de 2, 8 tables, 3 matchs minimum, tous niveaux",
        "- Tarif : 15 € par personne, 2 pintes offertes par équipe",
        "- Récompense : une table de beer pong (100 €) pour l'équipe gagnante",
        "",
        ...(await nextTournamentLines()),
        "## Liens",
        "",
        `- [Site officiel](${SITE_URL})`,
        `- [Suivi du tournoi en direct (tableau, scores, classement)](${LIVE_URL})`,
        `- [Instagram](${INSTAGRAM_URL})`,
        `- Contact : ${CONTACT_EMAIL}`,
        "",
        "## Questions fréquentes",
        "",
        ...FAQ.flatMap(({question, answer}) => [`### ${question}`, "", answer, ""]),
    ];

    return new Response(lines.join("\n"), {
        headers: {"Content-Type": "text/plain; charset=utf-8"},
    });
}
