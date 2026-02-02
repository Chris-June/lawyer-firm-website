"use client";

import { motion } from "framer-motion";

export function Contact() {
    return (
        <section id="contact" className="py-40 px-6 md:px-12 lg:px-24 bg-secondary/5">
            <div className="max-w-4xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="space-y-12"
                >
                    <h2 className="text-5xl md:text-7xl font-serif">Seek Counsel.</h2>
                    <p className="text-xl text-muted-foreground font-light max-w-2xl mx-auto">
                        Inquiry is the first step toward resolution. Our vaults are open for those who seek unyielding advocacy.
                    </p>

                    <div className="pt-12 flex flex-col items-center gap-8">
                        <a
                            href="mailto:chambers@vanguard-legal.com"
                            className="text-3xl md:text-4xl font-serif border-b-2 border-primary/20 hover:border-primary transition-all pb-2 text-primary"
                        >
                            chambers@vanguard-legal.com
                        </a>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 pt-16 border-t border-primary/10 w-full">
                            <div>
                                <h4 className="text-xs uppercase tracking-widest font-bold mb-4">London</h4>
                                <p className="text-sm text-muted-foreground">The Royal Exchange, EC3V 3DG</p>
                            </div>
                            <div>
                                <h4 className="text-xs uppercase tracking-widest font-bold mb-4">New York</h4>
                                <p className="text-sm text-muted-foreground">30 Rockefeller Plaza, NY 10112</p>
                            </div>
                            <div>
                                <h4 className="text-xs uppercase tracking-widest font-bold mb-4">Geneva</h4>
                                <p className="text-sm text-muted-foreground">Rue du Rhône 8, 1204</p>
                            </div>
                            <div>
                                <h4 className="text-xs uppercase tracking-widest font-bold mb-4">Hong Kong</h4>
                                <p className="text-sm text-muted-foreground">Two IFC, Central</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
