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
        <main className='mt-6'>
            <h1 className='text-5xl sm:text-6xl font-bold leading-none text-pretty'>{post.metadata.title}</h1>
            <p className='my-4'>{formatDate(post.metadata.publishedAt, false)}</p>
            {/*<p>{post.metadata.summary}</p>*/}
            <article className="prose max-w-none! wrap-break-word dark:prose-invert prose-neutral prose-headings:mt-8 prose-headings:mb-2 prose-headings:font-semibold prose-headings:text-black prose-h1:text-5xl prose-h2:text-4xl prose-h3:text-3xl prose-h4:text-2xl prose-h5:text-xl prose-h6:text-lg dark:prose-headings:text-white">
                <CustomMDX source={post.content} />
            </article>
        </main >
    );
}

