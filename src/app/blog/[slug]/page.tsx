import { notFound } from 'next/navigation';

import { CustomMDX } from '~/components/mdx';
import { formatDate, getBlogPosts } from '../utils';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
    const posts = getBlogPosts();

    return posts.map((post) => {
        return {
            slug: post.slug,
        };
    });
}

export async function generateMetadata({ params }: Props) {
    const { slug } = await params;
    const post = getBlogPosts().find((post) => post.slug === slug);
    if (!post) return;

    return {
        title: post.metadata.title,
        description: post.metadata.summary,

        openGraph: {
            title: post.metadata.title,
            description: post.metadata.summary,
            type: 'article',
            publishedTime: post.metadata.publishedAt,
            url: '',
            images: [],
        },

        //TODO: Add twitter metadata and fix prior
        twitter: {
        }
    };
}

export default async function Blog({ params }: Props) {
    const { slug } = await params;
    const post = getBlogPosts().find((post) => post.slug === slug);
    if (!post) return notFound();

    return (
        <main className="pt-10">
            <h1 className="text-4xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-[2.5rem]">{post.metadata.title}</h1>
            <p className="mt-3 mb-8 text-muted-foreground">
                <time dateTime={post.metadata.publishedAt}>{formatDate(post.metadata.publishedAt)}</time>
            </p>
            <article className="prose max-w-[65ch] wrap-break-word prose-neutral dark:prose-invert prose-headings:mt-10 prose-headings:mb-2 prose-headings:font-semibold prose-headings:tracking-tight prose-h1:text-[1.625rem] prose-h2:text-xl prose-h3:text-lg">
                <CustomMDX source={post.content} />
            </article>
        </main>
    );
}
