"use client";

import { type StaticImageData } from "next/image";
import { type PointerEvent, useRef, useState } from "react";

import { PlayBadge, thumbSize } from "~/components/thumb";
import { cn } from "~/lib/utils";

type ClipProps = { src: string; still: StaticImageData; label: string };

/** A still picture that starts moving when someone hovers, taps or presses it. Nothing downloads before that. */
export function Clip({ src, still, label }: ClipProps) {
    const video = useRef<HTMLVideoElement>(null);
    const [playing, setPlaying] = useState(false);

    // The browser rejects play() when a pause interrupts the loading, which is fine here.
    const play = () => void video.current?.play().catch(() => undefined);
    const pause = () => video.current?.pause();
    const onHover = (e: PointerEvent, action: () => void) => {
        if (e.pointerType === "mouse" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) action();
    };

    return (
        <button
            type="button"
            aria-label={label}
            aria-pressed={playing}
            className={cn("relative block cursor-pointer", thumbSize)}
            onPointerEnter={(e) => onHover(e, play)}
            onPointerLeave={(e) => onHover(e, pause)}
            onClick={() => (video.current?.paused ? play() : pause())}
        >
            <video
                ref={video}
                src={src}
                poster={still.src}
                width={still.width}
                height={still.height}
                muted
                loop
                playsInline
                preload="none"
                className="block size-full object-cover"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
            />
            <PlayBadge className={cn("transition-opacity", playing && "opacity-0")} />
        </button>
    );
}
