import React from 'react'
import { ModeToggle } from '../theme-switcher'
import { GithubIcon, LinkedinIcon } from '../icons'
import { Button } from '~/components/ui/button'
import { Links } from './Links'

export const Navbar = () => {
    const nav = [{ href: "/", text: "Home" }, { href: "/projects", text: "Projects" }, { href: "/blog", text: "Blog" }, { href: "/Resume.pdf", text: "Resume" }];

    return (
        <div className='relative py-4 w-full flex justify-between items-center gap-4'>
            <Links urls={nav} />
            <div className='shrink-0 right-0 flex flex-row gap-2'>
                <Button asChild variant="ghost" size="icon">
                    <a href="https://linkedin.com/in/edgarssilva" target='_blank' aria-label="LinkedIn">
                        <LinkedinIcon className='w-4 h-4 sm:h-5 sm:w-5' />
                    </a>
                </Button>
                <Button asChild variant="ghost" size="icon">
                    <a href="https://github.com/edgarssilva" target='_blank' aria-label="GitHub">
                        <GithubIcon className='w-4 h-4 sm:h-5 sm:w-5' />
                    </a>
                </Button>
                <ModeToggle />
            </div>
        </div>
    )
}
