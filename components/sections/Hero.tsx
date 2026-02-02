"use client";

import { motion } from "framer-motion";

export function Hero() {
    return (
        <section className="relative h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 pt-20">
            <div className="max-w-5xl mx-auto md:mx-0 z-10">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mb-4 flex items-center gap-4"
                >
                    <div className="h-[1px] w-12 bg-primary" />
                    <span className="text-primary uppercase tracking-[0.3em] text-sm font-medium">Est. 1924</span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="text-6xl md:text-8xl lg:text-9xl font-serif font-medium tracking-tight leading-[0.95] mb-10 text-foreground"
                >
                    Advocacy as <br />
                    <span className="italic text-primary">Unwavering</span> <br />
                    as Law.
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="max-w-2xl text-xl md:text-2xl text-muted-foreground leading-relaxed font-light border-l-2 border-primary/30 pl-8 ml-2"
                >
                    For over a century, Vanguard Legal has stood as a monolithic pillar of justice, providing sophisticated counsel for those who demand excellence and unwavering commitment.
                </motion.p>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 1 }}
                className="absolute bottom-12 right-6 md:right-12 text-sm text-primary/60 tracking-widest uppercase writing-mode-vertical-rl rotate-180"
                style={{ writingMode: 'vertical-rl' }}
            >
                Scroll to Enter the Vault
            </motion.div>
        </section>
    );
}
