import { type StaticImageData } from "next/image";

import aeaav from "~/assets/aeaav-min.png";
import dei from "~/assets/dei-min.png";
import estgoh from "~/assets/estgoh-min.png";
import fishFolk from "~/assets/fishfolk-punchy-min.png";
import nexusAgenda from "~/assets/nexus-agenda-min.png";
import openquest from "~/assets/openquest-min.jpg";
import reage from "~/assets/reage-min.png";
import upwork from "~/assets/upwork-min.png";

const START_YEAR = 2016;
const START_MONTH = 9;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Months since the timeline starts (September 2016) */
export function monthIndex(year: number, month: number) {
    return (year - START_YEAR) * 12 + month - START_MONTH;
}

export function monthLabel(index: number) {
    const months = index + START_MONTH - 1;
    return `${MONTHS[months % 12]} ${START_YEAR + Math.floor(months / 12)}`;
}

export function yearLabel(from: number, to: number | null) {
    const year = (index: number) => String(START_YEAR + Math.floor((index + START_MONTH - 1) / 12));
    if (to === null) return `${year(from)} – Present`;
    return year(from) === year(to) ? year(from) : `${year(from)} – ${year(to)}`;
}

export type Role = {
    id: string;
    kind: "now" | "work" | "education";
    title: string;
    place: string;
    dates: string;
    from: number;
    /** null while the role is ongoing */
    to: number | null;
    detail?: string;
    skills: string[];
    href?: string;
    logo?: { src: StaticImageData; solid?: boolean };
};

export const roles: Role[] = [
    {
        id: "altice-labs",
        kind: "now",
        title: "Software Engineer",
        place: "Altice Labs",
        dates: "Oct 2024 – Present",
        from: monthIndex(2024, 10),
        to: null,
        skills: ["Python", "Java", "Kafka", "Kubernetes", "Amazon Web Services", "React.js", "AI Ops", "Full Stack"],
        href: "https://www.alticelabs.com/",
    },
    {
        id: "nexus",
        kind: "work",
        title: "Backend Developer (AWS)",
        place: "NEXUS Agenda, CISUC",
        dates: "Sep 2023 – Jul 2024",
        from: monthIndex(2023, 9),
        to: monthIndex(2024, 7),
        detail: "A serverless backend that matches cargo with hauliers at the Port of Sines, built with TypeScript and Terraform and connected to a Python AI model on SageMaker.",
        skills: ["Amazon Web Services", "TypeScript", "Python", "Docker"],
        logo: { src: nexusAgenda },
    },
    {
        id: "upwork",
        kind: "work",
        title: "Freelance Developer",
        place: "Upwork",
        dates: "Mar 2020 – Jul 2024",
        from: monthIndex(2020, 3),
        to: monthIndex(2024, 7),
        detail: "Minecraft mods and related game projects in Java, working directly with clients during my college years.",
        skills: ["Java"],
        href: "https://www.upwork.com/freelancers/~01e90c92bb5295859e",
        logo: { src: upwork, solid: true },
    },
    {
        id: "fish-folk",
        kind: "work",
        title: "Proof of Concept and Contributor",
        place: "Fish Folk: Punchy",
        dates: "Apr 2022 – Aug 2022",
        from: monthIndex(2022, 4),
        to: monthIndex(2022, 8),
        detail: "Built the proof of concept, then kept developing the open-source game with the team.",
        skills: [],
        href: "https://fishfolk.org/",
        logo: { src: fishFolk, solid: true },
    },
    {
        id: "reage-web",
        kind: "work",
        title: "Web Development Intern",
        place: "Reage Lda",
        dates: "Mar 2019 – Jun 2019",
        from: monthIndex(2019, 3),
        to: monthIndex(2019, 6),
        detail: "A Symfony site for an elderly care home to manage medicine and patients, moving its data from Excel to MySQL.",
        skills: ["SQL"],
        href: "https://reage.pt/",
        logo: { src: reage },
    },
    {
        id: "openquest",
        kind: "work",
        title: "Drupal Developer Intern",
        place: "Openquest",
        dates: "May 2018 – Jun 2018",
        from: monthIndex(2018, 5),
        to: monthIndex(2018, 6),
        skills: [],
        href: "https://www.openquest.eu/",
        logo: { src: openquest },
    },
    {
        id: "reage-arduino",
        kind: "work",
        title: "Arduino Intern",
        place: "Reage Lda",
        dates: "May 2017 – Jun 2017",
        from: monthIndex(2017, 5),
        to: monthIndex(2017, 6),
        detail: "A remote door lock with a fingerprint reader, plus a web server for users and logs.",
        skills: [],
        href: "https://reage.pt/",
        logo: { src: reage },
    },
    {
        id: "masters",
        kind: "education",
        title: "Master's in Informatics Engineering",
        place: "DEI at FCTUC, University of Coimbra",
        dates: "2022 – 2024",
        from: monthIndex(2022, 9),
        to: monthIndex(2024, 7),
        skills: [],
        href: "https://www.uc.pt/en/fctuc/dei/",
        logo: { src: dei, solid: true },
    },
    {
        id: "bachelors",
        kind: "education",
        title: "Bachelor's in Informatics Engineering",
        place: "IPC, ESTGOH",
        dates: "2019 – 2022",
        from: monthIndex(2019, 9),
        to: monthIndex(2022, 7),
        detail: "Graduated top of the class. The final project was a project management platform on microservices, in React and Node.",
        skills: ["React.js", "Node.js"],
        href: "https://www.estgoh.ipc.pt/",
        logo: { src: estgoh, solid: true },
    },
    {
        id: "school",
        kind: "education",
        title: "IT Management and Programming",
        place: "Secondary School of Albergaria-a-Velha",
        dates: "2016 – 2019",
        from: monthIndex(2016, 9),
        to: monthIndex(2019, 7),
        skills: [],
        href: "https://aeaav.pt/en",
        logo: { src: aeaav },
    },
];

export const skills = [
    "Python", "Java", "TypeScript", "JavaScript", "Kafka", "Kubernetes", "Amazon Web Services", "Docker", "AI Ops",
    "Full Stack", "React.js", "Next.js", "Node.js", "HTML", "SQL", "NoSQL", "Git", "Linux",
];
