"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "~/lib/utils";

const links = [
    { href: "/", text: "Home" },
    { href: "/projects", text: "Projects" },
    { href: "/blog", text: "Blog" },
];

export function NavLinks() {
    const pathname = usePathname();
    const className = "text-muted-foreground transition-colors hover:text-foreground";

    return (
        <nav aria-label="Main" className="flex gap-3 text-[0.8125rem] font-semibold min-[375px]:text-sm sm:gap-5">
            {links.map(({ href, text }) => {
                const current = pathname === href || (href !== "/" && pathname.startsWith(`${href}/`)) || (href === "/projects" && pathname.startsWith("/work/"));
                return (
                    <Link key={href} href={href} aria-current={current ? "page" : undefined} className={cn(className, current && "text-foreground")}>
                        {text}
                    </Link>
                );
            })}
            <a href="/Resume.pdf" className={className}>Resume</a>
        </nav>
    );
}
