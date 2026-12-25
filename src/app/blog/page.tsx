import { ArrowUpRightIcon } from "lucide-react";
import { type Metadata } from "next";
import Link from "next/link";

import { formatDate, getBlogPosts } from "~/app/blog/utils";
import { article } from "~/lib/products";

export const metadata: Metadata = {
    title: "Blog - Edgar Silva",
    description: "Posts and articles by Edgar Silva.",
};

type Entry = { title: string; summary: string; href: string; publishedAt: string; date: string };

/** Published on other sites. These link straight to the original. */
const elsewhere: Entry[] = [
    {
        title: "From Rules to Intent",
        summary: "How Sentinel turns a network problem described in plain words into anomaly detection. Written with Luís Castro for Altice Labs' InnovAction magazine (PDF).",
        href: article,
        publishedAt: "2026-12",
        date: "December 2026",
    },
];

export default function Blog() {
    const posts = getBlogPosts().map(({ slug, metadata: { title, summary, publishedAt } }) => ({
        title,
        summary,
        publishedAt,
        href: `/blog/${slug}`,
        date: formatDate(publishedAt),
    }));
    const entries = [...elsewhere, ...posts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

    return (
        <main>
            <h1 className="pt-10 pb-8 text-4xl leading-none font-semibold tracking-tight sm:text-[2.5rem]">Blog</h1>
            <ul>
                {entries.map(({ title, summary, href, publishedAt, date }) => {
                    const external = href.startsWith("http");
                    return (
                        <li key={href} className="border-t">
                            <Link
                                href={href}
                                className="group grid items-baseline gap-x-4 py-4 sm:grid-cols-[1fr_auto]"
                                {...(external && { target: "_blank", rel: "noreferrer" })}
                            >
                                <strong className="font-semibold decoration-accent decoration-[1.5px] underline-offset-4 group-hover:underline">
                                    {title}
                                    {external && <ArrowUpRightIcon aria-hidden="true" className="ml-1 inline size-4 align-[-0.15em] text-muted-foreground" />}
                                </strong>
                                <time dateTime={publishedAt} className="text-[0.9375rem] text-muted-foreground max-sm:order-last">{date}</time>
                                <span className="max-w-prose text-muted-foreground">{summary}</span>
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </main>
    );
}
