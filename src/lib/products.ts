import { type StaticImageData } from "next/image";

import nossisGenius from "~/assets/work/nossis-genius.webp";
import sentinelAnomaly from "~/assets/work/sentinel-anomaly.webp";
import sentinelArise from "~/assets/work/sentinel-arise.webp";
import { monthIndex } from "~/lib/career";

export type ProductSlug = "sentinel" | "arise" | "deepvision";

export type Award = {
    title: string;
    event: string;
    year: number;
    result: "Winner" | "Finalist";
    note?: string;
    source: { label: string; href?: string };
};

/** Only pictures Altice Labs or an award organiser has already published */
export type Shot = {
    image: StaticImageData;
    alt: string;
    /** Opens this instead of the full picture */
    video?: string;
};

export type Product = {
    slug: ProductSlug;
    name: string;
    summary: string;
    status: string;
    /** Shown under the dots while they act out the product */
    caption: string;
    shot: Shot;
    from: number;
    /** null while the work is ongoing */
    to: number | null;
    topics: string[];
    /** Names that match the skills list in career.ts light up together on the homepage */
    tech: string[];
    what: string[];
    role: string[];
    figures?: { value: string; label: string }[];
    figuresNote?: string;
    awards: Award[];
    links: { label: string; href: string }[];
};

const leadingLights = {
    title: "Most Innovative Agentic AI Product or Solution",
    event: "Leading Lights Awards",
    year: 2026,
    result: "Winner",
    source: {
        label: "Light Reading",
        href: "https://www.lightreading.com/optical-networking/light-reading-s-leading-lights-awards-2026-the-winners",
    },
} satisfies Award;

export const article = "https://www.alticelabs.com/content/InnovAction_2026.pdf#page=107";
const geniusVideo = "https://www.youtube.com/watch?v=H1SfsJlFksY";
const genius = { label: "Altice Labs' video about NOSSIS Genius", href: geniusVideo };

const futureNet2026 = "https://futurenetworld.net/events/futurenet-world-2026/event-awards/";

export const products: Product[] = [
    {
        slug: "sentinel",
        name: "Sentinel",
        summary: "Spots network faults early",
        status: "Built from scratch",
        caption: "One reading breaks from the pattern",
        shot: { image: sentinelAnomaly, alt: "Sentinel showing a week of network metrics, with the days that went wrong marked in red" },
        from: monthIndex(2024, 10), // CHECK: this is the start of the job
        to: null,
        topics: ["Machine Learning", "Autoencoders", "LLMs", "AI Agents"],
        tech: ["Python", "Kafka", "React.js"], // CHECK: a guess
        what: [
            "Sentinel learns how each part of a telecom network normally behaves, then watches the live metrics for anything that doesn't fit.",
            "You describe the problem in plain words, and it works out which signals to watch and how.",
            "It looks for the subtle signs of degradation that come before an outage, so a problem can be handled before customers notice it. MEO uses it in its network operations.",
        ],
        role: [
            "I built it from scratch as a real-time system that processes millions of events from network devices.",
            "I also evaluated and implemented the machine learning models that catch early signs of failure.",
        ],
        awards: [
            { ...leadingLights, note: "Shared with Arise" },
            {
                title: "Technology Award",
                event: "Open Awards",
                year: 2026,
                result: "Winner",
                source: { label: "Announced by Altice Labs' head of product" },
            },
            {
                title: "AIOps Award",
                event: "FutureNet World",
                year: 2026,
                result: "Finalist",
                note: "Entered with Arise",
                source: { label: "FutureNet World", href: futureNet2026 },
            },
        ],
        links: [{ label: "From Rules to Intent, the article I co-wrote about Sentinel (InnovAction 2026, PDF)", href: article }],
    },
    {
        slug: "arise",
        name: "Arise",
        summary: "Traces faults to their root cause",
        status: "Rewritten",
        caption: "Many alarms, one cause",
        shot: { image: sentinelArise, alt: "Altice Labs' video on how Sentinel and Arise work together", video: `${geniusVideo}&t=48s` },
        from: monthIndex(2024, 10), // CHECK: this is the start of the job
        to: null,
        topics: ["AIOps", "Root Cause Analysis", "Causal Graph"],
        tech: ["Kubernetes", "Amazon Web Services"], // CHECK: probably incomplete
        what: [
            "One fault in a network can set off alarms in many places at once. Arise groups the alarms that belong together and works back to what caused them.",
            "It reasons over its own graph of causes and effects. When the evidence is thin, it says so instead of naming a cause it can't support.",
        ],
        role: [
            "I rewrote the application to make it faster and easier to maintain.",
            "I adapted it for the cloud, with containers that scale up and down on AWS Fargate, and connected it to more data sources across the NOSSIS products.",
        ],
        figures: [
            { value: "26%", label: "fewer alarms on average" },
            { value: "33%", label: "fewer trouble tickets" },
        ],
        figuresNote: "Reported by Altice Labs.",
        awards: [
            { ...leadingLights, note: "Shared with Sentinel" },
            {
                title: "AIOps Solution of the Year",
                event: "AI Breakthrough Awards",
                year: 2025,
                result: "Winner",
                source: { label: "AI Breakthrough", href: "https://aibreakthroughawards.com/2025-winners/" },
            },
            {
                title: "AIOps Award",
                event: "FutureNet World",
                year: 2026,
                result: "Finalist",
                note: "Entered with Sentinel",
                source: { label: "FutureNet World", href: futureNet2026 },
            },
            {
                title: "Network AI",
                event: "FutureNet MENA",
                year: 2025,
                result: "Finalist",
                source: {
                    label: "FutureNet MENA",
                    href: "https://futurenetworld.net/events/futurenet-middle-east-north-africa-2025/event-awards/",
                },
            },
        ],
        links: [genius],
    },
    {
        slug: "deepvision",
        name: "DeepVision",
        summary: "Checks installations from photos",
        status: "In progress",
        caption: "Photo by photo",
        shot: { image: nossisGenius, alt: "Altice Labs' video about NOSSIS Genius", video: geniusVideo },
        from: monthIndex(2024, 10), // CHECK: this is the start of the job
        to: null,
        topics: ["AI Agents", "Computer Vision"],
        tech: ["Python"], // CHECK: a guess
        what: [
            "Technicians photograph their work as they build, install and maintain a network. DeepVision checks those photos against the technical requirements in real time.",
            "If something is wrong, it can be flagged while the work is still being done, instead of turning up in a later inspection.",
        ],
        role: [
            "I'm building the platform where several AI agents analyse installation photos, to verify fibre-optic and other telecom installations.",
        ],
        awards: [
            {
                title: "Excellence in Emerging Technology & Solutions",
                event: "Broadband Excellence Awards",
                year: 2026,
                result: "Winner",
                note: "Shared with China Telecom and Zain Jordan",
                source: {
                    label: "World Broadband Association",
                    href: "https://worldbroadbandassociation.com/news/the-wbba-broadband-decelebrating-all-winners-of-the-wbba-broadband-excellence-awards-2026velopment-conference-2026-wrapped-up-last-week-in-vienna-2/",
                },
            },
            {
                title: "AI-driven Orchestration Award",
                event: "FutureNet World",
                year: 2026,
                result: "Finalist",
                source: { label: "FutureNet World", href: futureNet2026 },
            },
        ],
        links: [
            genius,
            {
                label: "APDC on the Broadband Excellence award (in Portuguese)",
                href: "https://www.apdc.pt/noticias/breves-do-sector/altice-labs-premiada-por-solucao-de-ia-aplicada-as-operacoes-de-telecomunicacoes-2",
            },
            {
                label: "Rádio Terra Nova on the same award (in Portuguese)",
                href: "https://terranova.pt/noticias/praca/altice-labs-distinguida-nos-broadband-excellence-awards-2026",
            },
        ],
    },
];
