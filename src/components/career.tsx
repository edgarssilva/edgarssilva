"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, type FocusEvent, type KeyboardEvent, type PointerEvent } from "react";

import { DotLine } from "~/components/dot-line";
import { monthLabel, roles, skills, type Role } from "~/lib/career";
import { products, type Product } from "~/lib/products";
import { cn } from "~/lib/utils";

type Focus =
    | { kind: "month"; month: number; pointer: number | null }
    | { kind: "roles"; roles: Role[]; skill?: string }
    | { kind: "product"; product: Product }
    | null;

const EXPLORE = "data-explore";

export function Career({ count }: { count: number }) {
    const last = count - 1;
    const [focus, setFocus] = useState<Focus>(null);
    const [month, setMonth] = useState(last);
    const [open, setOpen] = useState<string | null>(null);

    const active = useMemo(() => {
        if (focus?.kind === "roles") return focus.roles;
        if (focus?.kind === "month") return roles.filter((r) => focus.month >= r.from && focus.month <= (r.to ?? last));
        return null;
    }, [focus, last]);

    const lit = useMemo(() => {
        if (!active) return null;
        return new Set(active.flatMap((r) => Array.from({ length: (r.to ?? last) - r.from + 1 }, (_, i) => r.from + i)));
    }, [active, last]);

    const dimming = !!active?.length;
    const skill = focus?.kind === "roles" ? focus.skill : undefined;
    const activeSkills = skill ? [skill] : focus?.kind === "product" ? focus.product.tech : (active?.flatMap((r) => r.skills) ?? []);
    /** Only when at least one product uses the skill, so the job never lights up with all its products dimmed */
    const dimProduct = (product: Product) => !!skill && !product.tech.includes(skill) && products.some((p) => p.tech.includes(skill));
    const dimRole = (role: Role) => dimming && !active.includes(role);
    const dimSkill = (skill: string) => activeSkills.length > 0 && !activeSkills.includes(skill);

    const doing = roles
        .filter((r) => month >= r.from && month <= (r.to ?? last))
        .map((r) => `${r.title}, ${r.place}`)
        .join(". ");

    const clear = () => setFocus(null);
    /** Hover, tap and keyboard focus all explore the same way */
    const explore = (next: Focus) => ({
        [EXPLORE]: "",
        onPointerEnter: () => setFocus(next),
        onPointerLeave: (e: PointerEvent) => {
            if (e.pointerType !== "touch") clear();
        },
        onFocus: (e: FocusEvent) => {
            if (e.currentTarget.matches(":focus-visible")) setFocus(next);
        },
        onBlur: (e: FocusEvent) => {
            if (!(e.relatedTarget instanceof Element && e.relatedTarget.closest(`[${EXPLORE}]`))) clear();
        },
    });

    const goTo = (value: number, pointer: number | null) => {
        const next = Math.max(0, Math.min(last, value));
        setMonth(next);
        setFocus({ kind: "month", month: next, pointer });
    };
    const scrub = (e: PointerEvent<HTMLDivElement>) => {
        const box = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - box.left;
        goTo(Math.round((x / box.width) * last), x);
    };
    const step = (e: KeyboardEvent<HTMLDivElement>) => {
        const steps: Record<string, number> = {
            ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 12, PageDown: -12, Home: -count, End: count,
        };
        const by = steps[e.key];
        if (by === undefined) return;
        e.preventDefault();
        const next = Math.max(0, Math.min(last, month + by));
        goTo(next, (next / last) * e.currentTarget.clientWidth);
    };

    const [now, ...rest] = roles;
    const row = (role: Role) => (
        <RoleRow
            key={role.id}
            role={role}
            open={open === role.id}
            lit={!!active?.includes(role)}
            dim={dimRole(role)}
            onToggle={() => setOpen(open === role.id ? null : role.id)}
            explore={explore({ kind: "roles", roles: [role] })}
        />
    );

    return (
        <div
            onPointerDown={(e) => {
                if (e.pointerType === "touch" && !(e.target as Element).closest(`[${EXPLORE}]`)) clear();
            }}
        >
            <div
                {...{ [EXPLORE]: "" }}
                role="slider"
                tabIndex={0}
                aria-label="Career timeline, one dot per month"
                aria-valuemin={0}
                aria-valuemax={last}
                aria-valuenow={month}
                aria-valuetext={`${monthLabel(month)}: ${doing || "Between roles"}`}
                className="cursor-crosshair touch-pan-y"
                onPointerMove={scrub}
                onPointerDown={scrub}
                onPointerLeave={(e) => {
                    if (e.pointerType !== "touch") clear();
                }}
                onBlur={clear}
                onKeyDown={step}
            >
                <DotLine
                    count={count}
                    shape={focus?.kind === "product" ? focus.product.slug : "line"}
                    lit={lit}
                    pointer={focus?.kind === "month" ? focus.pointer : null}
                    className="h-18"
                />
            </div>

            <p aria-hidden="true" className="flex h-12 gap-3.5 text-sm text-muted-foreground">
                {focus?.kind === "month" || focus?.kind === "product" ? (
                    <>
                        <b className="shrink-0 font-semibold text-foreground">
                            {focus.kind === "month" ? monthLabel(focus.month) : focus.product.name}
                        </b>
                        <span className="line-clamp-2">{focus.kind === "month" ? doing || "Between roles" : focus.product.caption}</span>
                    </>
                ) : (
                    <>
                        <span className="grow">2016</span>
                        <span>Now</span>
                    </>
                )}
            </p>

            {now && (
                <Section title="Now" accent className={cn("pt-1 pb-6 transition-opacity", dimRole(now) && "opacity-30")}>
                    <h3 className="text-2xl leading-tight font-semibold tracking-tight sm:text-[1.625rem]">
                        {now.title} at {now.place}
                    </h3>
                    <p className="mt-1 text-[0.9375rem] text-muted-foreground">Through Multivision Consulting, since October 2024</p>
                    <p className="mt-3 mb-3.5 text-[1.0625rem]">
                        I build AI products for telecom networks in the NOSSIS&nbsp;Genius&nbsp;studio.
                    </p>
                    <ul>
                        {products.map((product) => (
                            <li key={product.slug} className={cn("border-t transition-opacity", dimProduct(product) && "opacity-30")}>
                                <Link
                                    href={`/work/${product.slug}`}
                                    className="group grid grid-cols-[1fr_auto] items-baseline gap-x-2.5 py-2.5 sm:grid-cols-[auto_1fr_auto]"
                                    {...explore({ kind: "product", product })}
                                >
                                    <strong className="font-semibold decoration-accent decoration-[1.5px] underline-offset-4 group-hover:underline">
                                        {product.name}
                                    </strong>
                                    <span className="order-1 col-span-2 text-muted-foreground sm:order-none sm:col-span-1">{product.summary}</span>
                                    <span className="text-[0.9375rem] text-muted-foreground">{product.status}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </Section>
            )}

            <Section title="Before">{rest.filter((r) => r.kind === "work").map(row)}</Section>
            <Section title="Education">{rest.filter((r) => r.kind === "education").map(row)}</Section>
            <Section title="Skills">
                <ul className="flex flex-wrap gap-x-1.5 pt-1">
                    {skills.map((skill, i) => {
                        const used = roles.filter((r) => r.skills.includes(skill));
                        const className = cn("transition-opacity", dimSkill(skill) && "opacity-30");
                        return (
                            <li key={skill} className={className}>
                                {used.length ? (
                                    <button type="button" className="cursor-default" {...explore({ kind: "roles", roles: used, skill })}>
                                        {skill}
                                    </button>
                                ) : (
                                    skill
                                )}
                                {i < skills.length - 1 && ","}
                            </li>
                        );
                    })}
                </ul>
            </Section>
        </div>
    );
}

type SectionProps = { title: string; accent?: boolean; className?: string; children: React.ReactNode };

function Section({ title, accent, className, children }: SectionProps) {
    return (
        <section className={cn("grid gap-x-7 border-t py-4.5 sm:grid-cols-[6.5rem_1fr]", accent && "border-t-0", className)}>
            <h2 className={cn("pt-1 font-semibold", accent && "text-accent")}>{title}</h2>
            <div className="min-w-0">{children}</div>
        </section>
    );
}

type RoleRowProps = {
    role: Role;
    open: boolean;
    lit: boolean;
    dim: boolean;
    onToggle: () => void;
    explore: React.ComponentPropsWithoutRef<"button">;
};

function RoleRow({ role, open, lit, dim, onToggle, explore }: RoleRowProps) {
    const id = `role-${role.id}`;
    return (
        <div className={cn("transition-opacity", dim && "opacity-30")}>
            <button
                type="button"
                aria-expanded={open}
                aria-controls={id}
                onClick={onToggle}
                className="grid w-full cursor-pointer grid-cols-[1.875rem_1fr] gap-x-3 py-1.5 text-left sm:grid-cols-[1.875rem_1fr_auto] sm:gap-x-4"
                {...explore}
            >
                <span className={cn("logo mt-1 size-7.5 overflow-hidden rounded-full", role.logo?.solid && "logo-solid", lit && "logo-lit")}>
                    {role.logo && <Image src={role.logo.src} alt="" className="size-full object-contain" />}
                </span>
                <span className="min-w-0">
                    <strong className="block font-semibold">{role.title}</strong>
                    <span className="block text-[0.9375rem] text-muted-foreground">{role.place}</span>
                </span>
                <span className="col-start-2 text-[0.9375rem] text-muted-foreground sm:col-start-auto sm:leading-6">{role.dates}</span>
            </button>
            <div id={id} className={cn("grid transition-[grid-template-rows] duration-300 ease-out", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                <div className={cn("overflow-hidden pl-10.5 text-[0.9375rem] transition-[visibility] duration-300 sm:pl-11.5", !open && "invisible")}>
                    {role.detail && <p className="max-w-prose">{role.detail}</p>}
                    {role.href && (
                        <a href={role.href} target="_blank" rel="noreferrer" className="link inline-block text-muted-foreground">
                            {new URL(role.href).hostname.replace("www.", "")}
                        </a>
                    )}
                    <div className="h-3" />
                </div>
            </div>
        </div>
    );
}
