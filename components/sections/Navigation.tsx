"use client";

import { motion } from "framer-motion";
import { Scale } from "lucide-react";

export function Navigation() {
    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8 }}
            className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 md:px-12 py-8 bg-gradient-to-b from-background to-transparent"
        >
            <div className="flex items-center gap-3">
                <Scale className="text-primary w-8 h-8" />
                <span className="text-2xl font-serif font-semibold tracking-tighter uppercase">Vanguard</span>
            </div>

            <div className="hidden md:flex items-center gap-12">
                {["Charter", "Precedent", "Advocates", "Contact"].map((item) => (
                    <a
                        key={item}
                        href={`#${item.toLowerCase()}`}
                        className="text-sm uppercase tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors relative group"
                    >
                        {item}
                        <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-primary group-hover:w-full transition-all duration-300" />
                    </a>
                ))}
            </div>

            <button className="px-8 py-3 bg-primary text-primary-foreground text-xs uppercase tracking-widest font-semibold hover:bg-primary/90 transition-all active:scale-95 border border-primary/20">
                Secure Counsel
            </button>
        </motion.nav>
    );
}
