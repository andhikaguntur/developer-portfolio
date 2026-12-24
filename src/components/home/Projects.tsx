'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import {
    PROJECT_CATEGORIES,
    projects,
    type ProjectCategory,
    type ProjectItem,
} from '@/lib/projects';
import { cn, truncateWords } from '@/lib/utils';

interface ProjectsProps {
    limit?: number;
}

type FilterOption = 'All' | ProjectCategory;

export default function Projects({ limit }: ProjectsProps) {
    const [selectedCategory, setSelectedCategory] = useState<FilterOption>('All');

    const baseItems = limit ? projects.slice(0, limit) : projects;
    const items =
        selectedCategory === 'All'
            ? baseItems
            : baseItems.filter((project) => project.categories.includes(selectedCategory));

    return (
        <section
            id="projects"
            className={cn(
                'w-full bg-background',
                limit ? 'py-12 md:py-16 border-t border-border/60' : 'pt-0 pb-6 md:pb-10'
            )}
        >
            <div className="container-wide">
                {limit && (
                    <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                        <div>
                            <span className="text-muted-foreground text-xs md:text-sm uppercase tracking-widest mb-3 block">
                                Selected Work &mdash; 02
                            </span>
                            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter">
                                Featured <span className="text-muted-foreground italic">Projects.</span>
                            </h2>
                        </div>
                        <Link
                            href="/projects"
                            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
                        >
                            Explore All Work
                            <ArrowUpRight className="w-4 h-4 text-primary" />
                        </Link>
                    </div>
                )}

                {!limit && (
                    <div className="mb-8 flex flex-wrap gap-2">
                        <button
                            type="button"
                            onClick={() => setSelectedCategory('All')}
                            className={cn(
                                'px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider border transition-all cursor-pointer',
                                selectedCategory === 'All'
                                    ? 'bg-foreground text-background border-foreground'
                                    : 'bg-card text-muted-foreground border-border hover:text-foreground hover:border-foreground/30'
                            )}
                        >
                            All
                        </button>

                        {PROJECT_CATEGORIES.map((category) => {
                            const isActive = selectedCategory === category;

                            return (
                                <button
                                    key={category}
                                    type="button"
                                    onClick={() => setSelectedCategory(category)}
                                    className={cn(
                                        'px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider border transition-all cursor-pointer',
                                        isActive
                                            ? 'bg-foreground text-background border-foreground'
                                            : 'bg-card text-muted-foreground border-border hover:text-foreground hover:border-foreground/30'
                                    )}
                                >
                                    {category}
                                </button>
                            );
                        })}
                    </div>
                )}

                {items.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {items.map((project: ProjectItem, index: number) => {
                            return (
                                <motion.div
                                    key={project.slug}
                                    initial={{ opacity: 0, y: 24 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.45, delay: index * 0.06 }}
                                    className="group flex flex-col bg-card border border-border rounded-3xl overflow-hidden card-hover"
                                >
                                    <Link
                                        href={`/projects/${project.slug}`}
                                        className="flex-1 flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-3xl"
                                    >
                                        <div className="aspect-video bg-muted relative overflow-hidden flex items-center justify-center border-b border-border/40">
                                            <Image
                                                src={project.image || "/assets/projects/sad.png"}
                                                alt={project.title}
                                                fill
                                                unoptimized
                                                className="object-cover group-hover:scale-105 transition-transform duration-700"
                                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-card/60 via-transparent to-transparent opacity-40 pointer-events-none" />
                                        </div>

                                        <div className="p-6 md:p-8 flex-1 flex flex-col">
                                            <div className="flex justify-between items-start mb-2">
                                                <h3 className="text-xl md:text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                                                    {project.title}
                                                </h3>
                                                <span className="text-xs font-mono bg-muted px-2 py-1 rounded text-muted-foreground shrink-0 ml-2 font-semibold">{project.year}</span>
                                            </div>

                                            {project.subtitle && (
                                                <p className="text-xs font-medium text-primary mb-3">
                                                    {project.subtitle}
                                                </p>
                                            )}

                                            <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-5">
                                                {truncateWords(project.description, 18)}
                                            </p>

                                            <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                                                {project.categories.map((category: string) => (
                                                    <span
                                                        key={category}
                                                        className="px-2.5 py-1 bg-muted/60 text-[10px] font-bold uppercase tracking-wider rounded-md text-foreground border border-border/40"
                                                    >
                                                        {category}
                                                    </span>
                                                ))}
                                            </div>

                                            <div className="pt-4 border-t border-border">
                                                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-foreground group-hover:gap-4 transition-all">
                                                    View Details <ArrowUpRight className="w-4 h-4 text-primary" />
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="py-16 text-center border border-dashed border-border rounded-3xl bg-card/50 space-y-4">
                        <p className="text-sm text-muted-foreground">
                            Belum ada project pada kategori ini.
                        </p>
                        <button
                            type="button"
                            onClick={() => setSelectedCategory('All')}
                            className="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider bg-foreground text-background hover:opacity-90 transition-opacity"
                        >
                            Tampilkan Semua
                        </button>
                    </div>
                )}

                {limit && (
                    <div className="mt-12 text-center">
                        <Link href="/projects" className="inline-flex items-center gap-2 text-xs md:text-sm uppercase tracking-widest font-bold text-foreground border-b-2 border-foreground pb-2 hover:opacity-70 transition-opacity">
                            Explore All Work Gallery
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
}
