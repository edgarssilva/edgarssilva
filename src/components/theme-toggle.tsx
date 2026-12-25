"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
    const { resolvedTheme, setTheme } = useTheme();

    return (
        <button
            type="button"
            aria-label="Switch between light and dark"
            title="Switch between light and dark"
            className="icon-button cursor-pointer"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        >
            <SunIcon className="size-4.5 dark:hidden" />
            <MoonIcon className="hidden size-4.5 dark:block" />
        </button>
    );
}
