'use client';

import type React from "react";
import { motion } from "framer-motion";

export default function RevealSection({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
    const variants = {
        hidden: { y: 20, opacity: 0, filter: "blur(3px)" },
        visible: { y: 0, opacity: 1, filter: "blur(0px)" }
    };

    return <motion.section className={className + " motion"}
        initial={"hidden"}
        animate={"visible"}
        variants={variants}
        transition={{ delay: delay, duration: 0.4, ease: "easeOut" }}
    >
        {children}
    </motion.section>;
}
