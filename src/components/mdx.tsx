import Link from 'next/link'
import Image, { type ImageProps } from 'next/image'
import { MDXRemote, type MDXRemoteProps } from 'next-mdx-remote/rsc'
import React from 'react'
import { Code } from 'bright'


type TableProps = { data: { headers: React.ReactNode[]; rows: React.ReactNode[][] } }

function Table({ data }: TableProps) {
    const headers = data.headers.map((header, index) => (
        <th key={index}>{header}</th>
    ))
    const rows = data.rows.map((row, index) => (
        <tr key={index}>
            {row.map((cell, cellIndex) => (
                <td key={cellIndex}>{cell}</td>
            ))}
        </tr>
    ))

    return (
        <table>
            <thead>
                <tr>{headers}</tr>
            </thead>
            <tbody>{rows}</tbody>
        </table>
    )
}

function CustomLink(props: React.ComponentPropsWithoutRef<'a'>) {
    const href = props.href ?? ''

    if (href.startsWith('/')) {
        return (
            <Link {...props} href={href}>
                {props.children}
            </Link>
        )
    }

    if (href.startsWith('#')) {
        return <a {...props} />
    }

    return <a target="_blank" rel="noopener noreferrer" {...props} />
}

function RoundedImage({ alt, ...props }: ImageProps) {
    return <Image alt={alt} className="rounded-lg" {...props} />
}

// function Code({ children, ...props }) {
//     let codeHTML = Prism.highlight(children)
//     return <code dangerouslySetInnerHTML={{ __html: codeHTML }} {...props} />
// }

// Headings can contain nested nodes (inline code, links), so collect their text
function textContent(node: React.ReactNode): string {
    if (typeof node === 'string' || typeof node === 'number') return String(node)
    if (Array.isArray(node)) return node.map(textContent).join('')
    if (React.isValidElement<{ children?: React.ReactNode }>(node)) return textContent(node.props.children)
    return ''
}

function slugify(node: React.ReactNode) {
    return textContent(node)
        .toLowerCase()
        .trim() // Remove whitespace from both ends of a string
        .replace(/\s+/g, '-') // Replace spaces with -
        .replace(/&/g, '-and-') // Replace & with 'and'
        .replace(/[^\w\-]+/g, '') // Remove all non-word characters except for -
        .replace(/\-\-+/g, '-') // Replace multiple - with single -
}

function createHeading(level: 1 | 2 | 3 | 4 | 5 | 6) {
    const Heading = ({ children }: { children?: React.ReactNode }) => {
        const slug = slugify(children)
        return React.createElement(
            `h${level}`,
            { id: slug },
            [
                React.createElement('a', {
                    href: `#${slug}`,
                    key: `link-${slug}`,
                    className: 'anchor',
                }),
            ],
            children
        )
    }

    Heading.displayName = `Heading${level}`

    return Heading
}

Code.theme = {
    lightSelector: ".dark",
    dark: "github-light",
    light: "github-dark",
};

//Code.lineNumbers = true;

const components = {
    h1: createHeading(1),
    h2: createHeading(2),
    h3: createHeading(3),
    h4: createHeading(4),
    h5: createHeading(5),
    h6: createHeading(6),
    Image: RoundedImage,
    a: CustomLink,
    pre: Code,
    Table,
}

export function CustomMDX(props: MDXRemoteProps) {
    return (
        <MDXRemote
            {...props}
            components={{ ...components, ...props.components }}
        />
    )
}
