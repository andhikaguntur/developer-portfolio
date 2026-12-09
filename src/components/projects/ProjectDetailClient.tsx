'use client';

import { useEffect, useState, useCallback, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowLeft,
    ArrowUpRight,
    ChevronLeft,
    ChevronRight,
    ExternalLink,
    Github,
    Images,
    Maximize2,
    X,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import type { ProjectItem } from '@/lib/projects';

interface ProjectDetailClientProps {
    project: ProjectItem;
    gallery: string[];
    otherProjects: ProjectItem[];
}

const emptySubscribe = () => () => { };

export default function ProjectDetailClient({
    project,
    gallery,
    otherProjects,
}: ProjectDetailClientProps) {
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
    const isClient = useSyncExternalStore(
        emptySubscribe,
        () => true,
        () => false
    );

    const closeLightbox = useCallback(() => setLightboxIndex(null), []);

    const showPrev = useCallback(() => {
        setLightboxIndex((prev) =>
            prev === null ? null : (prev - 1 + gallery.length) % gallery.length
        );
    }, [gallery.length]);

    const showNext = useCallback(() => {
        setLightboxIndex((prev) =>
            prev === null ? null : (prev + 1) % gallery.length
        );
    }, [gallery.length]);

    useEffect(() => {
        if (lightboxIndex === null) return;

        document.body.style.overflow = 'hidden';

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') closeLightbox();
            if (event.key === 'ArrowLeft') showPrev();
            if (event.key === 'ArrowRight') showNext();
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflow = 'unset';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [lightboxIndex, closeLightbox, showPrev, showNext]);

    return (
        <div className="w-full max-w-5xl mx-auto">
            {/* Back Link */}
            <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="mb-8"
            >
                <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors group"
                >
                    <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                    Back to Projects
                </Link>
            </motion.div>

            {/* Header */}
            <motion.header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05 }}
                className="mb-10 space-y-4"
            >
                <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs font-mono bg-muted px-2.5 py-1 rounded-md text-muted-foreground font-semibold">
                        {project.year}
                    </span>
                    {project.subtitle && (
                        <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                            {project.subtitle}
                        </span>
                    )}
                </div>

                <h1 className="text-3xl md:text-5xl font-bold tracking-tighter text-foreground">
                    {project.title}
                </h1>
            </motion.header>

            {/* Cover Image */}
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="aspect-video w-full rounded-2xl md:rounded-3xl overflow-hidden bg-muted border border-border relative mb-10"
            >
                <Image
                    src={project.image || '/assets/projects/sad.png'}
                    alt={project.title}
                    fill
                    unoptimized
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 1024px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent pointer-events-none" />
            </motion.div>

            {/* Description, Stack & Links */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-12 border-b border-border"
            >
                <div className="lg:col-span-2 space-y-4">
                    <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                        Project Overview
                    </h2>
                    <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                        {project.description}
                    </p>
                </div>

                <div className="space-y-6">
                    {project.categories?.length > 0 && (
                        <div>
                            <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">
                                Category
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {project.categories.map((category) => (
                                    <span
                                        key={category}
                                        className="px-3 py-1.5 bg-primary/10 text-[10px] font-bold uppercase tracking-wider rounded-lg text-primary border border-primary/20"
                                    >
                                        {category}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    <div>
                        <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">
                            Tools &amp; Focus
                        </h2>
                        <div className="flex flex-wrap gap-2">
                            {project.stack.map((tech) => (
                                <span
                                    key={tech}
                                    className="px-3 py-1.5 bg-muted/60 text-[10px] font-bold uppercase tracking-wider rounded-lg text-foreground border border-border/50"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>

                    {(project.github || project.live) && (
                        <div className="flex flex-wrap gap-3 pt-2">
                            {project.github && (
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-foreground text-background font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-opacity"
                                >
                                    <Github size={16} />
                                    Source Code
                                </a>
                            )}
                            {project.live && (
                                <a
                                    href={project.live}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-border hover:bg-muted font-bold text-xs uppercase tracking-widest transition-colors"
                                >
                                    <ExternalLink size={16} />
                                    Live Demo
                                </a>
                            )}
                        </div>
                    )}
                </div>
            </motion.div>

            {/* Small Documentation Gallery */}
            <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="py-12 border-b border-border"
            >
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2.5">
                        <Images className="w-4 h-4 text-primary" />
                        <h2 className="text-sm font-bold uppercase tracking-widest text-foreground">
                            Documentation Gallery
                        </h2>
                    </div>
                    <span className="text-xs font-mono text-muted-foreground">
                        {gallery.length} Shots
                    </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4">
                    {gallery.map((src, index) => (
                        <button
                            key={`${src}-${index}`}
                            type="button"
                            onClick={() => setLightboxIndex(index)}
                            aria-label={`Open documentation image ${index + 1}`}
                            className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-muted border border-border hover:border-primary/40 transition-all text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        >
                            <Image
                                src={src}
                                alt={`${project.title} documentation ${index + 1}`}
                                fill
                                unoptimized
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                                sizes="(max-width: 640px) 50vw, 250px"
                            />
                            <div className="absolute inset-0 bg-background/0 group-hover:bg-background/30 transition-colors flex items-center justify-center">
                                <span className="opacity-0 group-hover:opacity-100 transition-opacity p-2 rounded-full bg-background/80 backdrop-blur-sm border border-border text-foreground">
                                    <Maximize2 className="w-4 h-4" />
                                </span>
                            </div>
                            <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-background/80 backdrop-blur-sm text-[10px] font-mono font-semibold text-foreground border border-border/50">
                                {String(index + 1).padStart(2, '0')}
                            </span>
                        </button>
                    ))}
                </div>
            </motion.section>

            {/* Other Projects */}
            {otherProjects.length > 0 && (
                <section className="pt-12">
                    <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-6">
                        More Projects
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {otherProjects.map((item) => (
                            <Link
                                key={item.slug}
                                href={`/projects/${item.slug}`}
                                className="group flex items-center justify-between gap-4 p-5 rounded-2xl bg-card border border-border hover:border-primary/40 transition-all"
                            >
                                <div className="min-w-0">
                                    <div className="text-[11px] font-mono text-muted-foreground mb-1">
                                        {item.year}
                                    </div>
                                    <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors truncate">
                                        {item.title}
                                    </h3>
                                    {item.subtitle && (
                                        <p className="text-xs text-muted-foreground truncate mt-0.5">
                                            {item.subtitle}
                                        </p>
                                    )}
                                </div>
                                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {/* Lightbox Modal for Documentation Gallery */}
            {isClient &&
                createPortal(
                    <AnimatePresence>
                        {lightboxIndex !== null && (
                            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    onClick={closeLightbox}
                                    className="absolute inset-0 bg-background/85 backdrop-blur-md"
                                />

                                <motion.div
                                    initial={{ opacity: 0, scale: 0.96 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.96 }}
                                    className="relative z-10 w-full max-w-4xl bg-card border border-border rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl"
                                >
                                    <div className="flex items-center justify-between px-5 py-3.5 border-b border-border">
                                        <span className="text-xs font-mono text-muted-foreground">
                                            {project.title} &mdash; {String(lightboxIndex + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={closeLightbox}
                                            aria-label="Close gallery preview"
                                            className="p-1.5 rounded-full bg-muted/60 hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                                        >
                                            <X size={18} />
                                        </button>
                                    </div>

                                    <div className="relative aspect-video w-full bg-muted">
                                        <Image
                                            src={gallery[lightboxIndex]}
                                            alt={`${project.title} documentation ${lightboxIndex + 1}`}
                                            fill
                                            unoptimized
                                            className="object-contain"
                                            sizes="(max-width: 1024px) 100vw, 900px"
                                        />

                                        {gallery.length > 1 && (
                                            <>
                                                <button
                                                    type="button"
                                                    onClick={showPrev}
                                                    aria-label="Previous image"
                                                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-background/80 hover:bg-background border border-border text-foreground transition-colors cursor-pointer"
                                                >
                                                    <ChevronLeft size={20} />
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={showNext}
                                                    aria-label="Next image"
                                                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-background/80 hover:bg-background border border-border text-foreground transition-colors cursor-pointer"
                                                >
                                                    <ChevronRight size={20} />
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </motion.div>
                            </div>
                        )}
                    </AnimatePresence>,
                    document.body
                )}
        </div>
    );
}
