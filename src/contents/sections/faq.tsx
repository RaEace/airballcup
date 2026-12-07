import {FunctionComponent} from "react";
import {Badge} from "@/components/ui/badge.tsx";
import {ChevronDownIcon} from "@radix-ui/react-icons";
import {FAQ} from "@/lib/site.ts";

// Native <details> keeps every answer in the server-rendered HTML, so search engines and AI crawlers can read them.
const Faq: FunctionComponent = () => {
    return (
        <article id={"faq"} className={"w-full min-h-full bg-gray-950 flex flex-col items-center px-4 py-20 gap-6"}>
            <div className={"flex flex-col items-center gap-4"}>
                <Badge className={"uppercase font-text lg:text-tag-l text-tag-m font-bold"}>
                    <p>💬 Questions fréquentes</p>
                </Badge>
                <h2 className={"smooth font-display font-bold uppercase text-center lg:text-title-l md:text-title-m text-title-s"}>
                    Une activité beer pong <span className={"text-secondary-500"}>à Paris</span>
                </h2>
                <p className={"text-center font-text text-text-m text-gray-300 max-w-2xl"}>
                    Afterwork entre collègues, sortie entre amis ou soirée originale à Paris : tout ce qu'il faut savoir avant de venir jouer.
                </p>
            </div>
            <div className={"w-full md:w-2/3 flex flex-col gap-4"}>
                {FAQ.map(({question, answer}) => (
                    <details
                        key={question}
                        className={"group bg-gray-800 p-4 text-white border border-[#414147] rounded"}
                    >
                        <summary className={"flex cursor-pointer list-none items-center justify-between gap-4 py-2 [&::-webkit-details-marker]:hidden"}>
                            <h3 className={"font-display lg:text-subtitle-l text-subtitle-m font-extrabold uppercase"}>
                                {question}
                            </h3>
                            <ChevronDownIcon className={"size-4 shrink-0 transition-transform duration-200 group-open:rotate-180"}/>
                        </summary>
                        <p className={"pt-2 pb-2 font-text text-text-m text-gray-300"}>{answer}</p>
                    </details>
                ))}
            </div>
        </article>
    );
};

export default Faq;
