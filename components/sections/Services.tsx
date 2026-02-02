"use client";

import { motion } from "framer-motion";
import { Gavel, Shield, Landmark, BookOpen } from "lucide-react";

const services = [
    {
        title: "Constitutional Advocacy",
        desc: "Defending the fundamental pillars of civil and corporate sovereignty.",
        icon: Landmark
    },
    {
        title: "Litigation Strategy",
        desc: "High-stakes representation with a focus on overwhelming technical dominance.",
        icon: Gavel
    },
    {
        title: "Corporate Governance",
        desc: "Architecting the legal frameworks that define institutional longevity.",
        icon: Shield
    },
    {
        title: "Interpreted Statutes",
        desc: "Deciphering the most complex regulatory landscapes in the modern era.",
        icon: BookOpen
    }
];

export function Services() {
    return (
        <section id="precedent" className="py-32 px-6 md:px-12 lg:px-24">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-24"
                >
                    <span className="text-primary uppercase tracking-[0.4em] text-xs font-bold mb-4 block">Our Precedent</span>
                    <h2 className="text-4xl md:text-6xl font-serif">Fields of Command.</h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-primary/10 border border-primary/10">
                    {services.map((service, i) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-background p-12 hover:bg-secondary/5 transition-all group flex flex-col justify-between aspect-square"
                        >
                            <service.icon className="w-12 h-12 text-primary/40 group-hover:text-primary transition-colors mb-8" />
                            <div>
                                <h3 className="text-2xl font-serif mb-4">{service.title}</h3>
                                <p className="text-muted-foreground text-sm font-light leading-relaxed">
                                    {service.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
