'use client';

import { useEffect, useState } from 'react';
import {
    AnimatePresence,
    motion,
    useMotionTemplate,
    useMotionValue,
    useSpring,
} from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Layers } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { getProjectGallery, projects } from '@/lib/projects';
import { cn, truncateWords } from '@/lib/utils';

const FEATURED_PROJECTS = projects.slice(0, 3);
const AUTO_ADVANCE_MS = 6500;

export default function HomeProjects() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    const activeProject = FEATURED_PROJECTS[activeIndex] ?? FEATURED_PROJECTS[0];
    const gallery = getProjectGallery(activeProject).slice(0, 3);

    // 3D tilt + cursor spotlight motion values
    const spotlightX = useMotionValue(50);
    const spotlightY = useMotionValue(50);

    const rotateX = useSpring(0, { stiffness: 180, damping: 22 });
    const rotateY = useSpring(0, { stiffness: 180, damping: 22 });

    const spotlightBg = useMotionTemplate`radial-gradient(420px circle at ${spotlightX}% ${spotlightY}%, hsl(var(--foreground) / 0.08), transparent 70%)`;

    useEffect(() => {
        if (isPaused || FEATURED_PROJECTS.length <= 1) return;

        const timer = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % FEATURED_PROJECTS.length);
        }, AUTO_ADVANCE_MS);

        return () => clearInterval(timer);
    }, [isPaused]);

    const handleStageMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;

        spotlightX.set(x * 100);
        spotlightY.set(y * 100);

        rotateX.set((0.5 - y) * 6);
        rotateY.set((x - 0.5) * 6);
    };

    const handleStageMouseLeave = () => {
        rotateX.set(0);
        rotateY.set(0);
        spotlightX.set(50);
        spotlightY.set(50);
    };

    const goPrev = () => {
        setActiveIndex((prev) => (prev - 1 + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length);
    };

    const goNext = () => {
        setActiveIndex((prev) => (prev + 1) % FEATURED_PROJECTS.length);
    };

    return (
        <section
            id="projects"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="w-full py-12 md:py-16 border-t border-border/60"
        >
            <div className="container-wide">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.5 }}
                    className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
                >
                    <div>
                        <span className="text-muted-foreground text-xs md:text-sm uppercase tracking-widest mb-3 block">
                            Selected Work &mdash; 02
                        </span>
                        <h2 className="text-3xl md:text-5xl font-bold tracking-tighter">
                            Featured <span className="text-muted-foreground italic">Projects.</span>
                        </h2>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="hidden sm:flex items-center gap-1.5">
                            <button
                                type="button"
                                onClick={goPrev}
                                aria-label="Previous project"
                                className="p-2 rounded-full border border-border bg-card hover:bg-muted text-foreground transition-colors cursor-pointer"
                            >
                                <ChevronLeft size={16} />
                            </button>
                            <button
                                type="button"
                                onClick={goNext}
                                aria-label="Next project"
                                className="p-2 rounded-full border border-border bg-card hover:bg-muted text-foreground transition-colors cursor-pointer"
                            >
                                <ChevronRight size={16} />
                            </button>
                        </div>

                        <Link
                            href="/projects"
                            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
                        >
                            Explore All ({projects.length})
                            <ArrowUpRight className="w-4 h-4 text-primary" />
                        </Link>
                    </div>
                </motion.div>

                {/* Interactive Split Stage */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
                    {/* Left Column: Interactive Project Index */}
                    <div className="lg:col-span-5 flex flex-col gap-3">
                        {FEATURED_PROJECTS.map((project, index) => {
                            const isActive = index === activeIndex;

                            return (
                                <motion.div
                                    key={project.slug}
                                    role="button"
                                    tabIndex={0}
                                    onClick={() => setActiveIndex(index)}
                                    onKeyDown={(event) => {
                                        if (event.key === 'Enter' || event.key === ' ') {
                                            event.preventDefault();
                                            setActiveIndex(index);
                                        }
                                    }}
                                    layout
                                    transition={{ layout: { type: 'spring', stiffness: 320, damping: 30 } }}
                                    className={cn(
                                        'relative w-full text-left rounded-2xl md:rounded-3xl p-5 md:p-6 border transition-colors overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                                        isActive
                                            ? 'border-foreground/25 bg-card shadow-md'
                                            : 'border-border/70 bg-card/40 hover:bg-card/80 hover:border-border'
                                    )}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="home-project-active-bar"
                                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                                            className="absolute left-0 top-4 bottom-4 w-1 rounded-r-full bg-foreground"
                                        />
                                    )}

                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex items-center gap-3">
                                            <span
                                                className={cn(
                                                    'text-xs font-mono font-bold px-2 py-0.5 rounded-md border',
                                                    isActive
                                                        ? 'bg-foreground text-background border-foreground'
                                                        : 'bg-muted text-muted-foreground border-border/60'
                                                )}
                                            >
                                                {String(index + 1).padStart(2, '0')}
                                            </span>
                                            <span className="text-[11px] font-mono text-muted-foreground font-semibold">
                                                {project.year}
                                            </span>
                                        </div>

                                        <div className="flex flex-wrap justify-end gap-1.5">
                                            {project.categories.map((category) => (
                                                <span
                                                    key={category}
                                                    className="px-2 py-0.5 rounded-md bg-muted/70 text-[10px] font-bold uppercase tracking-wider text-muted-foreground"
                                                >
                                                    {category}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <h3
                                        className={cn(
                                            'text-lg md:text-xl font-bold tracking-tight mt-3 transition-colors',
                                            isActive ? 'text-foreground' : 'text-foreground/80'
                                        )}
                                    >
                                        {project.title}
                                    </h3>

                                    {project.subtitle && (
                                        <p className="text-xs font-medium text-muted-foreground mt-1">
                                            {project.subtitle}
                                        </p>
                                    )}

                                    <AnimatePresence initial={false}>
                                        {isActive && (
                                            <motion.div
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                exit={{ opacity: 0, height: 0 }}
                                                transition={{ duration: 0.25 }}
                                                className="overflow-hidden"
                                            >
                                                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed pt-3">
                                                    {truncateWords(project.description, 16)}
                                                </p>

                                                <div className="pt-4 flex items-center justify-between">
                                                    <Link
                                                        href={`/projects/${project.slug}`}
                                                        onClick={(event) => event.stopPropagation()}
                                                        className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-foreground hover:gap-2.5 transition-all"
                                                    >
                                                        Open Case Study
                                                        <ArrowUpRight size={14} />
                                                    </Link>
                                                </div>

                                                {/* Subtle auto-advance progress bar */}
                                                {!isPaused && (
                                                    <div className="mt-4 h-[2px] w-full bg-muted rounded-full overflow-hidden">
                                                        <motion.div
                                                            key={project.slug}
                                                            initial={{ scaleX: 0 }}
                                                            animate={{ scaleX: 1 }}
                                                            transition={{
                                                                duration: AUTO_ADVANCE_MS / 1000,
                                                                ease: 'linear',
                                                            }}
                                                            style={{ transformOrigin: 'left' }}
                                                            className="h-full bg-foreground/60"
                                                        />
                                                    </div>
                                                )}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Right Column: 3D Tilt Spotlight Preview Stage */}
                    <div
                        className="lg:col-span-7 [perspective:1200px]"
                        onMouseMove={handleStageMouseMove}
                        onMouseLeave={handleStageMouseLeave}
                    >
                        <motion.div
                            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                            className="relative h-full rounded-3xl border border-border bg-card overflow-hidden shadow-lg group"
                        >
                            {/* Dynamic cursor spotlight */}
                            <motion.div
                                style={{ background: spotlightBg }}
                                className="absolute inset-0 pointer-events-none z-20"
                            />

                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeProject.slug}
                                    initial={{ opacity: 0, y: 14, scale: 0.985 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -14, scale: 0.985 }}
                                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                                    className="h-full flex flex-col"
                                >
                                    <Link
                                        href={`/projects/${activeProject.slug}`}
                                        className="flex-1 flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-3xl"
                                    >
                                        {/* Preview Media */}
                                        <div className="relative aspect-[16/10] w-full bg-muted overflow-hidden border-b border-border/60">
                                            <Image
                                                src={activeProject.image || '/assets/projects/sad.png'}
                                                alt={activeProject.title}
                                                fill
                                                unoptimized
                                                priority
                                                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                                                sizes="(max-width: 1024px) 100vw, 60vw"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent opacity-80 pointer-events-none" />

                                            {/* Floating Stage Pill */}
                                            <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
                                                <span className="px-3 py-1 rounded-full bg-background/85 backdrop-blur-md border border-border text-[10px] font-mono font-bold uppercase tracking-widest text-foreground">
                                                    Case Study {String(activeIndex + 1).padStart(2, '0')} /{' '}
                                                    {String(FEATURED_PROJECTS.length).padStart(2, '0')}
                                                </span>
                                                <span className="p-2 rounded-full bg-background/85 backdrop-blur-md border border-border text-foreground group-hover:bg-foreground group-hover:text-background transition-colors">
                                                    <ArrowUpRight size={15} />
                                                </span>
                                            </div>
                                        </div>

                                        {/* Stage Footer with Fanned Documentation Thumbnails */}
                                        <div className="p-6 md:p-7 flex-1 flex flex-col justify-between gap-5">
                                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                                <div className="space-y-1 min-w-0">
                                                    <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                                                        <Layers size={13} />
                                                        <span>Key Stack</span>
                                                    </div>
                                                    <div className="flex flex-wrap gap-1.5 pt-1">
                                                        {activeProject.stack.slice(0, 4).map((tech) => (
                                                            <span
                                                                key={tech}
                                                                className="px-2.5 py-1 rounded-lg bg-muted/70 border border-border/50 text-[10px] font-bold uppercase tracking-wider text-foreground"
                                                            >
                                                                {tech}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>

                                                {/* Fanned Mini Documentation Preview */}
                                                <div className="flex items-center shrink-0">
                                                    <div className="flex items-center -space-x-3 group-hover:space-x-1 transition-all duration-300">
                                                        {gallery.map((thumb, idx) => (
                                                            <motion.div
                                                                key={`${activeProject.slug}-thumb-${idx}`}
                                                                initial={{ opacity: 0, scale: 0.85, rotate: (idx - 1) * 4 }}
                                                                animate={{ opacity: 1, scale: 1, rotate: (idx - 1) * 4 }}
                                                                transition={{ delay: 0.08 + idx * 0.05 }}
                                                                whileHover={{ y: -4, rotate: 0, scale: 1.08, zIndex: 20 }}
                                                                className="relative w-14 h-10 rounded-lg overflow-hidden border-2 border-background bg-muted shadow-md"
                                                            >
                                                                <Image
                                                                    src={thumb}
                                                                    alt={`${activeProject.title} preview ${idx + 1}`}
                                                                    fill
                                                                    unoptimized
                                                                    className="object-cover"
                                                                    sizes="56px"
                                                                />
                                                            </motion.div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="pt-4 border-t border-border/70 flex items-center justify-between gap-4">
                                                <span className="text-xs text-muted-foreground">
                                                    Click stage to explore documentation &amp; gallery
                                                </span>
                                                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-foreground group-hover:gap-3 transition-all shrink-0">
                                                    View Details
                                                    <ArrowUpRight size={15} />
                                                </span>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            </AnimatePresence>
                        </motion.div>
                    </div>
                </div>

                {/* Bottom CTA */}
                <div className="mt-12 text-center">
                    <Link
                        href="/projects"
                        className="inline-flex items-center gap-2 text-xs md:text-sm uppercase tracking-widest font-bold text-foreground border-b-2 border-foreground pb-2 hover:opacity-70 transition-opacity"
                    >
                        Explore All Work Gallery
                    </Link>
                </div>
            </div>
        </section>
    );
}
