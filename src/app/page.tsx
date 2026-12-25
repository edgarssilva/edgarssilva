import Image from "next/image";

import face from "~/assets/face.webp";
import { Career } from "~/components/career";
import { monthCount } from "~/lib/timeline";

// Rebuilt daily so "now" on the timeline keeps up with the calendar
export const revalidate = 86400;

export default function HomePage() {
    return (
        <main>
            <header className="grid items-center gap-x-7 gap-y-4.5 pt-7 pb-5 sm:grid-cols-[6.5rem_1fr] sm:pt-10 sm:pb-7">
                <Image
                    src={face}
                    alt="Edgar Silva"
                    sizes="104px"
                    preload
                    className="h-27 w-22 rounded-md object-cover sm:h-32 sm:w-26"
                />
                <div>
                    <h1 className="text-4xl leading-none font-semibold tracking-tight sm:text-[2.5rem]">Hi, I&apos;m Edgar</h1>
                    <p className="mt-2.5 max-w-[32em] text-[1.0625rem] text-muted-foreground sm:text-lg">
                        I&apos;m a software engineer focused on production AI and distributed systems.
                    </p>
                </div>
            </header>
            <Career count={monthCount()} />
        </main>
    );
}
