import { type Metadata } from "next";
import Link from "next/link";
import { type ReactNode } from "react";

import relentlessRevenge from "~/assets/relentless-revenge.webp";
import { Clip } from "~/components/clip";
import { Thumb } from "~/components/thumb";
import { yearLabel } from "~/lib/career";
import { products } from "~/lib/products";

export const metadata: Metadata = {
    title: "Projects - Edgar Silva",
    description: "The AI products Edgar Silva works on at Altice Labs, plus a game and a mod made for fun.",
};

export default function Projects() {
    return (
        <main>
            <header className="pt-10">
                <h1 className="text-4xl leading-none font-semibold tracking-tight sm:text-[2.5rem]">Projects</h1>
            </header>

            <Group title="At Altice Labs">
                {products.map((product) => (
                    <Project
                        key={product.slug}
                        name={product.name}
                        years={yearLabel(product.from, product.to)}
                        detail={product.summary}
                        aside={product.topics.join(", ")}
                        href={`/work/${product.slug}`}
                        thumb={<Thumb shot={product.shot} />}
                    />
                ))}
            </Group>

            <Group title="For fun">
                <Project
                    name="Relentless Revenge"
                    years="2021 – Present"
                    detail="An isometric roguelike where you grow stronger with every boss you beat."
                    aside="Rust, Bevy"
                    href="https://github.com/edgarssilva/relentless-revenge"
                >
                    <Clip src="/relentless-revenge.mp4" still={relentlessRevenge} label="Play gameplay of Relentless Revenge" />
                </Project>
                <Project
                    name="Cobblemon Riding"
                    years="2023"
                    detail="A Minecraft Forge mod for riding and flying the Pokémon from the Cobblemon mod."
                    aside="Java"
                    href="https://github.com/edgarssilva/cobblemon_riding"
                />
            </Group>
        </main>
    );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
    return (
        <section className="pt-9">
            <h2 className="pb-3 text-[1.0625rem] text-muted-foreground sm:text-lg">{title}</h2>
            <ul>{children}</ul>
        </section>
    );
}

type ProjectProps = {
    name: string;
    years: string;
    detail: string;
    aside: string;
    href: string;
    /** A picture that is part of the link */
    thumb?: ReactNode;
    /** Something with its own controls, next to the link */
    children?: ReactNode;
};

function Project({ name, years, detail, aside, href, thumb, children }: ProjectProps) {
    const external = href.startsWith("http");
    return (
        <li className="flex items-center gap-4 border-t py-4 sm:gap-6">
            <Link
                href={href}
                className="group flex min-w-0 flex-1 items-center gap-4 sm:gap-6"
                {...(external && { target: "_blank", rel: "noreferrer" })}
            >
                <span className="min-w-0 flex-1">
                    <strong className="font-semibold decoration-accent decoration-[1.5px] underline-offset-4 group-hover:underline">{name}</strong>
                    <span className="ml-2 text-sm whitespace-nowrap text-muted-foreground">{years}</span>
                    <span className="block text-muted-foreground">{detail}</span>
                    <span className="block text-sm text-muted-foreground">{aside}</span>
                </span>
                {thumb}
            </Link>
            {children}
        </li>
    );
}
