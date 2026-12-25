import { PlayIcon } from "lucide-react";
import Image from "next/image";

import { type Shot } from "~/lib/products";
import { cn } from "~/lib/utils";

export const thumbSize = "aspect-video w-24 shrink-0 overflow-hidden rounded sm:w-28";

/** A small real picture of the work. Decorative on its own, so put it in something that has a name. */
export function Thumb({ shot, play, className }: { shot: Shot; play?: boolean; className?: string }) {
    return (
        <span className={cn("relative block border", thumbSize, className)}>
            <Image src={shot.image} alt="" sizes="240px" className="size-full object-cover" />
            {play && <PlayBadge />}
        </span>
    );
}

export function PlayBadge({ className }: { className?: string }) {
    return (
        <span aria-hidden="true" className={cn("absolute right-1 bottom-1 grid size-5 place-items-center rounded-full bg-black/60 text-white", className)}>
            <PlayIcon className="size-2.5 translate-x-px fill-current" />
        </span>
    );
}
