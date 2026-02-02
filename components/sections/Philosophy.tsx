"use client";

import { motion } from "framer-motion";

export function Philosophy() {
    return (
        <section id="charter" className="relative min-h-screen py-32 px-6 md:px-12 lg:px-24 bg-secondary/10 flex items-center">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center max-w-7xl mx-auto">
                <div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-serif mb-12"
                    >
                        Our Sacred Charter.
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="space-y-8 text-lg text-muted-foreground font-light leading-relaxed"
                    >
                        <p>
                            Justice is not a fleeting moment; it is a monument built on the foundation of integrity, endurance, and profound expertise. At Vanguard, we treat every case as a transcription into history.
                        </p>
                        <p>
                            We do not just practice law; we uphold the pillar of civil order with a commitment that transcends modern transactional speeds. Our pace is deliberate. Our focus is absolute.
                        </p>
                    </motion.div>
                </div>

                <div className="relative aspect-[4/5] bg-muted/20 border border-primary/20 p-12 flex flex-col justify-end overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 -rotate-45 translate-x-16 -translate-y-16" />
                    <motion.div
                        initial={{ scale: 1.1, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 1.5 }}
                        className="absolute inset-0 z-0 bg-gradient-to-tr from-secondary/40 to-transparent"
                    />
                    <div className="z-10 relative">
                        <span className="text-primary font-serif italic text-6xl mb-6 block">"</span>
                        <p className="text-2xl font-serif italic mb-8 text-foreground">
                            The law is a fortress, and we are its unwavering architects.
                        </p>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-[1px] bg-primary" />
                            <span className="uppercase tracking-widest text-xs font-semibold">Senior Counsel</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
