"use client";

import { motion } from "framer-motion";

const advocates = [
    { name: "Sir Alistair Vanguard", role: "Senior Partner", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800" },
    { name: "Eleanor Sterling", role: "Head of Litigation", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800" },
    { name: "Julian Thorne", role: "Constitutional Expert", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800" }
];

export function Team() {
    return (
        <section id="advocates" className="py-32 px-6 md:px-12 lg:px-24 bg-background">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-24 flex justify-between items-end"
                >
                    <div>
                        <span className="text-primary uppercase tracking-[0.4em] text-xs font-bold mb-4 block">The Advocates</span>
                        <h2 className="text-4xl md:text-6xl font-serif">Guardians of the Vault.</h2>
                    </div>
                    <p className="max-w-xs text-sm text-muted-foreground hidden md:block pb-2">
                        Collectively holding over three centuries of precedent and unwavering representation.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {advocates.map((member, i) => (
                        <motion.div
                            key={member.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className="group cursor-crosshair"
                        >
                            <div className="aspect-[3/4] overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 bg-muted/20 relative border border-primary/10">
                                <motion.img
                                    whileHover={{ scale: 1.05 }}
                                    src={member.image}
                                    alt={member.name}
                                    className="w-full h-full object-cover mix-blend-multiply opacity-80"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
                            </div>
                            <div className="mt-8 border-l border-primary/40 pl-6">
                                <h3 className="text-2xl font-serif">{member.name}</h3>
                                <p className="text-primary/60 uppercase tracking-widest text-xs mt-2 font-medium">{member.role}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
