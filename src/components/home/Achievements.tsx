'use client';

import React, { useState } from 'react';
import { motion } from "framer-motion";
import { Plus, ArrowUpRight } from "lucide-react";
import Link from 'next/link';
import Image from 'next/image';
import achievementsData from '@/data/achievements.json';
import DetailModal from '@/components/shared/DetailModal';
import { cn, truncateWords } from '@/lib/utils';

interface AchievementItem {
    id: number;
    year: string;
    title: string;
    organization: string;
    description: string;
    image: string;
    github?: string;
    live?: string;
}

interface AchievementsProps {
    limit?: number;
}

export default function Achievements({ limit }: AchievementsProps) {
    const [selectedAchievement, setSelectedAchievement] = useState<AchievementItem | null>(null);
    const items = limit ? achievementsData.slice(0, limit) : achievementsData;

    return (
        <section
            id="achievements"
            className={cn(
                'w-full bg-background',
                limit ? 'py-12 md:py-16 border-t border-border/60' : 'pt-0 pb-6 md:pb-10'
            )}
        >
            <div className="container-wide">
                {limit && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
                    >
                        <div>
                            <span className="text-muted-foreground text-xs md:text-sm uppercase tracking-widest mb-3 block">
                                Certifications &amp; Honors &mdash; 03
                            </span>
                            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter">
                                Featured <span className="text-muted-foreground italic">Milestones.</span>
                            </h2>
                        </div>
                        <Link
                            href="/achievements"
                            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
                        >
                            View Full Track Record
                            <ArrowUpRight className="w-4 h-4 text-primary" />
                        </Link>
                    </motion.div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {items.map((item: AchievementItem, index: number) => {
                        return (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.8, delay: index * 0.1 }}
                                onClick={() => setSelectedAchievement(item)}
                                className="group flex flex-col bg-card border border-border rounded-3xl overflow-hidden card-hover cursor-pointer"
                            >
                                <div className="aspect-video bg-muted relative overflow-hidden flex items-center justify-center border-b border-border/40">
                                    <Image 
                                        src={item.image || "/assets/projects/sad.png"} 
                                        alt={item.title} 
                                        fill
                                        unoptimized
                                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-card/60 via-transparent to-transparent opacity-60 pointer-events-none" />
                                </div>

                                <div className="p-6 md:p-8 flex-1 flex flex-col">
                                    <div className="flex justify-between items-start mb-4">
                                        <h3 className="text-xl md:text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                                            {item.title}
                                        </h3>
                                        <span className="text-xs font-mono bg-muted px-2 py-1 rounded text-muted-foreground shrink-0 ml-2 font-semibold">{item.year}</span>
                                    </div>

                                    <div className="text-primary font-bold text-xs uppercase tracking-widest mb-4">
                                        {item.organization}
                                    </div>

                                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-5 flex-1">
                                        {truncateWords(item.description, 18)}
                                    </p>

                                    <div className="w-full pt-4 border-t border-border mt-auto">
                                        <div className="flex justify-between items-center">
                                            <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                                                Verified Track Record
                                            </div>
                                            <Plus size={16} className="text-primary group-hover:rotate-90 transition-transform duration-500" />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {limit && (
                    <div className="mt-12 text-center">
                        <Link href="/achievements" className="inline-flex items-center gap-2 text-xs md:text-sm uppercase tracking-widest font-bold text-foreground border-b-2 border-foreground pb-2 hover:opacity-70 transition-opacity">
                            View Full Track Record
                        </Link>
                    </div>
                )}
            </div>

            <DetailModal 
                isOpen={!!selectedAchievement}
                onClose={() => setSelectedAchievement(null)}
                title={selectedAchievement?.title ?? ""}
                description={selectedAchievement?.description ?? ""}
                year={selectedAchievement?.year}
                organization={selectedAchievement?.organization}
                github={selectedAchievement?.github}
                live={selectedAchievement?.live}
                image={selectedAchievement?.image || "/assets/projects/sad.png"}
            />
        </section>
    );
}
