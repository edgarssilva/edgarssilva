"use client";

import { memo, useEffect, useRef } from "react";

import { type ProductSlug } from "~/lib/products";
import { cn } from "~/lib/utils";

export type DotShape = "line" | ProductSlug;

type DotLineProps = {
    /** One dot per month. The last one is the current month. */
    count: number;
    shape: DotShape;
    /** Months to highlight */
    lit?: ReadonlySet<number> | null;
    /** Pointer position in px from the left edge */
    pointer?: number | null;
    className?: string;
};

type Tone = "dot" | "muted-foreground" | "foreground" | "accent";
type Dot = { el: SVGCircleElement; month: number; age: number; home: number; x: number; y: number; r: number; tone?: Tone };
type Target = Pick<DotLineProps, "shape" | "lit" | "pointer">;

const INSET = 0.4;
const position = (month: number, count: number) => INSET + ((100 - 2 * INSET) * month) / (count - 1);

function aim(dot: Dot, dots: number, width: number, time: number, live: boolean, target: Target): [number, number, number, Tone] {
    const { shape, lit, pointer } = target;
    const now = dot.age === 0;
    const progress = dot.home / width;

    if (shape === "sentinel") {
        const noise = Math.sin(dot.home * 0.07 + time * 3) * 0.6 + Math.sin(dot.home * 0.19 + time * 4.4) * 0.4;
        const spike = 30 * Math.exp(-((dot.age / 2.2) ** 2));
        return [dot.home, noise * 6 - spike, now ? 4.2 : 1.6, now ? "accent" : "muted-foreground"];
    }
    if (shape === "arise") {
        const t = Math.max(0, Math.min(1, (progress - 0.2) / 0.72));
        const lane = now ? 0 : (dot.age % 5) - 2;
        return [dot.home, lane * 13 * (1 - t * t * (3 - 2 * t)), now ? 5 : 1.7, now ? "accent" : "muted-foreground"];
    }
    if (shape === "deepvision") {
        const tiles = Math.floor(dots / 9);
        const tile = tiles - 1 - Math.floor(dot.age / 9);
        if (tile < 0) return [dot.home, 0, 0, "dot"];
        const cell = dot.age % 9;
        const gap = 9 * Math.min(1, width / tiles / 34);
        const checked = !live || tile <= Math.floor(time * 7) % (tiles + 3);
        return [
            (width * (tile + 0.5)) / tiles + (1 - (cell % 3)) * gap,
            (Math.floor(cell / 3) - 1) * gap,
            now ? 3.4 : checked ? 2.4 : 1.5,
            now ? "accent" : checked ? "foreground" : "dot",
        ];
    }

    const isLit = lit?.has(dot.month);
    let radius = now ? 2.8 : isLit ? 1.75 : 1.15;
    let x = dot.home;
    if (pointer != null) {
        const offset = dot.home - pointer;
        radius = Math.min(4.1, radius + 2.9 * Math.exp(-((offset / 20) ** 2)));
        x += 0.8 * offset * Math.exp(-(offset ** 2) / 1352);
    }
    return [x, 0, radius, now ? "accent" : isLit ? "foreground" : "dot"];
}

export function DotLine({ count, shape, lit = null, pointer = null, className }: DotLineProps) {
    const svg = useRef<SVGSVGElement>(null);
    const target = useRef<Target>({ shape: "line" });
    const kick = useRef<() => void>(() => undefined);

    useEffect(() => {
        const el = svg.current;
        if (!el) return;
        const still = window.matchMedia("(prefers-reduced-motion: reduce)");
        let dots: Dot[] = [];
        let width = 0;
        let frame = 0;
        let started = 0;

        const draw = (stamp: number, jump = false) => {
            frame = 0;
            const settle = jump || still.matches;
            const goal = target.current;
            const live = !still.matches;
            started ||= stamp;
            const time = live ? (stamp - started) / 1000 : 0;
            const ease = settle ? 1 : 0.2;
            let moving = live && (goal.shape === "sentinel" || goal.shape === "deepvision");

            for (const dot of dots) {
                const [x, y, r, tone] = aim(dot, dots.length, width, time, live, goal);
                dot.x += (x - dot.x) * ease;
                dot.y += (y - dot.y) * ease;
                dot.r += (r - dot.r) * ease;
                if (Math.abs(x - dot.x) + Math.abs(y - dot.y) > 0.15 || Math.abs(r - dot.r) > 0.03) moving = true;
                dot.el.setAttribute("cx", dot.x.toFixed(1));
                dot.el.setAttribute("transform", `translate(0 ${dot.y.toFixed(1)})`);
                dot.el.setAttribute("r", Math.max(0, dot.r).toFixed(2));
                if (dot.tone !== tone) {
                    dot.tone = tone;
                    dot.el.style.fill = `var(--${tone})`;
                }
            }
            if (moving && !settle) frame = requestAnimationFrame(draw);
            else started = 0;
        };

        const measure = () => {
            // Hidden pages and frames can be zero wide for a moment
            if (!el.clientWidth || el.clientWidth === width) return;
            const first = width === 0;
            width = el.clientWidth;
            dots = [...el.querySelectorAll("circle")]
                .filter((circle) => getComputedStyle(circle).display !== "none")
                .reverse()
                .map((circle, age) => {
                    const month = Number(circle.dataset.month);
                    const home = (position(month, count) / 100) * width;
                    return { el: circle, month, age, home, x: home, y: 0, r: age === 0 ? 2.8 : 1.15 };
                });
            cancelAnimationFrame(frame);
            if (first) frame = requestAnimationFrame(draw);
            else draw(performance.now(), true);
        };

        kick.current = () => {
            frame ||= requestAnimationFrame(draw);
        };
        const observer = new ResizeObserver(measure);
        observer.observe(el);
        return () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
        };
    }, [count]);

    useEffect(() => {
        target.current = { shape, lit, pointer };
        kick.current();
    }, [shape, lit, pointer]);

    return (
        <svg ref={svg} aria-hidden="true" className={cn("block w-full overflow-visible", className)}>
            <Dots count={count} />
        </svg>
    );
}

/** Rendered on the server as a plain dotted line, so it is there before any script runs. */
const Dots = memo(function Dots({ count }: { count: number }) {
    return Array.from({ length: count }, (_, month) => {
        const now = month === count - 1;
        return (
            <circle
                key={month}
                data-month={month}
                cx={`${position(month, count).toFixed(3)}%`}
                cy="50%"
                r={now ? 2.8 : 1.15}
                className={cn(now ? "fill-accent" : "fill-dot", (count - 1 - month) % 2 === 1 && "max-sm:hidden")}
            />
        );
    });
});
