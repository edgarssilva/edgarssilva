import { MailIcon } from "lucide-react";

import { GithubIcon, LinkedinIcon } from "~/components/icons";
import { NavLinks } from "~/components/nav-links";
import { ThemeToggle } from "~/components/theme-toggle";

const social = [
    { label: "GitHub", href: "https://github.com/edgarssilva", Icon: GithubIcon },
    { label: "LinkedIn", href: "https://linkedin.com/in/edgarssilva", Icon: LinkedinIcon },
    { label: "Email", href: "mailto:edgarasdaa10@gmail.com", Icon: MailIcon },
];

export function Header() {
    return (
        <div className="flex flex-wrap items-center justify-between gap-x-2 pt-5">
            <NavLinks />
            <div className="-mr-1.25 flex sm:-mr-2.25">
                {social.map(({ label, href, Icon }) => (
                    <a key={label} href={href} aria-label={label} title={label} className="icon-button" {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}>
                        <Icon className="size-4.5" />
                    </a>
                ))}
                <ThemeToggle />
            </div>
        </div>
    );
}
