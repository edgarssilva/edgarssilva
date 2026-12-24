import React from 'react';
import { Button } from './ui/button';
import { MailIcon } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './icons';

export function Footer() {
    return (
        <footer className="py-8 mt-auto h-28">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm text-muted-foreground">
                        © {new Date().getFullYear()} Edgar Silva. All rights reserved.
                    </p>
                </div>
                <div className='shrink-0 text-muted-foreground'>
                    <Button asChild variant="ghost" size="icon">
                        <a href="https://linkedin.com/in/edgarssilva" target='_blank' aria-label="LinkedIn">
                            <LinkedinIcon className='h-5 w-5' />
                        </a>
                    </Button>
                    <Button asChild variant="ghost" size="icon">
                        <a href="mailto:edgarasdaa10@gmail.com" aria-label="Email">
                            <MailIcon className='h-5 w-5' />
                        </a>
                    </Button>
                    <Button asChild variant="ghost" size="icon">
                        <a href="https://github.com/edgarssilva" target='_blank' aria-label="GitHub">
                            <GithubIcon className='h-5 w-5' />
                        </a>
                    </Button>
                </div>
            </div>
        </footer>
    );
}
