'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import Link from 'next/link';

export default function HomeCta() {
    return (
        <section className="w-full pt-12 md:pt-16 pb-6 border-t border-border/60">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="max-w-7xl mx-auto rounded-3xl border border-border bg-card/70 p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
            >
                <div className="space-y-3 max-w-2xl">
                    <span className="text-xs font-bold uppercase tracking-widest text-primary block">
                        Let&apos;s Collaborate &mdash; 04
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-foreground">
                        Looking for an{' '}
                        <span className="text-muted-foreground italic">
                            IT Business Analyst
                        </span>{' '}
                        or digital solution partner?
                    </h2>
                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                        Open to internship opportunities, requirements engineering &amp; BPMN analysis
                        projects, or full-stack collaboration.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <Link
                        href="/contact"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-foreground text-background text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-opacity"
                    >
                        <Mail size={16} />
                        Get in Touch
                    </Link>
                    <Link
                        href="/about"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-border bg-background hover:bg-muted text-foreground text-xs font-bold uppercase tracking-widest transition-colors"
                    >
                        About &amp; Experience
                        <ArrowUpRight size={16} />
                    </Link>
                </div>
            </motion.div>
        </section>
    );
}
