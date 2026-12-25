import "~/styles/globals.css";

import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { type Metadata } from "next";
import { Instrument_Sans } from "next/font/google";

import { Header } from "~/components/header";
import { ThemeProvider } from "~/components/theme-provider";

const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument" });

export const metadata: Metadata = {
    metadataBase: new URL("https://www.edgarssilva.com"),
    title: "Edgar Silva - Software Engineer",
    description: "Edgar Silva is a software engineer in Portugal, focused on production AI and distributed systems.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en" className={sans.variable} suppressHydrationWarning>
            <body>
                <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
                    <div className="mx-auto flex min-h-screen max-w-[47.5rem] flex-col px-5 sm:px-8">
                        <Header />
                        {children}
                        <footer className="mt-auto pt-12 pb-7 text-sm text-muted-foreground">© {new Date().getFullYear()} Edgar Silva</footer>
                    </div>
                </ThemeProvider>
                <SpeedInsights />
                <Analytics />
            </body>
        </html>
    );
}
