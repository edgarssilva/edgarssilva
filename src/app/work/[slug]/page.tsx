import { type Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Thumb } from "~/components/thumb";
import { monthLabel } from "~/lib/career";
import { products, type Award } from "~/lib/products";
import { cn } from "~/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const product = products.find((p) => p.slug === slug);
    if (!product) return {};
    const title = `${product.name} – Edgar Silva`;
    const description = product.what[0];
    return { title, description, openGraph: { title, description, type: "article" } };
}

export default async function ProductPage({ params }: Props) {
    const { slug } = await params;
    const index = products.findIndex((p) => p.slug === slug);
    const product = products[index];
    if (!product) notFound();
    const { shot } = product;
    const next = products[(index + 1) % products.length];

    return (
        <main>
            <header className="flex items-start justify-between gap-3 pt-10 sm:gap-6">
                <div>
                    <h1 className="text-4xl leading-none font-semibold tracking-tight sm:text-[2.5rem]">{product.name}</h1>
                    <p className="mt-2.5 text-[1.0625rem] text-muted-foreground sm:text-lg">{product.summary}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                        NOSSIS Genius at <a className="link" href="https://www.alticelabs.com/" target="_blank" rel="noreferrer">Altice Labs</a>,{" "}
                        <span className="whitespace-nowrap">
                            {monthLabel(product.from)} – {product.to === null ? "Present" : monthLabel(product.to)}
                        </span>
                    </p>
                </div>
                <a
                    href={shot.video ?? shot.image.src}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={shot.alt}
                    className="shrink-0 transition-opacity hover:opacity-80"
                >
                    <Thumb shot={shot} play={!!shot.video} className="w-20 sm:w-40" />
                </a>
            </header>

            <Block title="What it does" className="mt-7">
                {product.what.map((text) => (
                    <p key={text}>{text}</p>
                ))}
                <p className="text-sm text-muted-foreground">{product.topics.join(", ")}</p>
                {product.figures && (
                    <>
                        <dl className="flex flex-wrap gap-x-12 gap-y-4 pt-2">
                            {product.figures.map((figure) => (
                                <div key={figure.label} className="flex flex-col-reverse">
                                    <dt className="text-[0.9375rem] text-muted-foreground">{figure.label}</dt>
                                    <dd className="text-4xl font-semibold tracking-tight">{figure.value}</dd>
                                </div>
                            ))}
                        </dl>
                        <p className="text-sm text-muted-foreground">{product.figuresNote}</p>
                    </>
                )}
            </Block>

            <Block title="My part">
                {product.role.map((text) => (
                    <p key={text}>{text}</p>
                ))}
                <p className="text-sm text-muted-foreground">{product.tech.join(", ")}</p>
            </Block>

            <Block title="Awards">
                <ul>
                    {product.awards.map((award) => (
                        <AwardRow key={award.event + award.title} award={award} />
                    ))}
                </ul>
                <p className="text-sm text-muted-foreground">These go to the product and the whole team behind it.</p>
            </Block>

            <Block title="Links">
                <ul className="space-y-1.5">
                    {product.links.map((item) => (
                        <li key={item.href}>
                            <a className="link" href={item.href} target="_blank" rel="noreferrer">{item.label}</a>
                        </li>
                    ))}
                </ul>
            </Block>

            {next && (
                <nav aria-label="More products" className="flex justify-between gap-4 border-t py-5">
                    <Link href="/projects" className="text-muted-foreground hover:text-foreground">All projects</Link>
                    <Link href={`/work/${next.slug}`} className="group text-right">
                        <span className="text-muted-foreground">Next: </span>
                        <span className="font-semibold decoration-accent decoration-[1.5px] underline-offset-4 group-hover:underline">{next.name}</span>
                    </Link>
                </nav>
            )}
        </main>
    );
}

function Block({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
    return (
        <section className={cn("grid gap-x-7 gap-y-1.5 border-t py-6 sm:grid-cols-[6.5rem_1fr]", className)}>
            <h2 className="font-semibold">{title}</h2>
            <div className="max-w-prose min-w-0 space-y-3">{children}</div>
        </section>
    );
}

function AwardRow({ award }: { award: Award }) {
    const { source } = award;
    return (
        <li className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 border-t py-3 first:border-t-0 first:pt-0">
            <strong className="font-semibold">{award.title}</strong>
            <span className={cn("text-[0.9375rem]", award.result === "Winner" ? "font-semibold" : "text-muted-foreground")}>{award.result}</span>
            <span className="col-span-2 text-[0.9375rem] text-muted-foreground">
                {award.event} {award.year}
                {award.note && `. ${award.note}`}
            </span>
            <span className="col-span-2 text-sm text-muted-foreground">
                {source.href ? <a className="link" href={source.href} target="_blank" rel="noreferrer">{source.label}</a> : source.label}
            </span>
        </li>
    );
}
