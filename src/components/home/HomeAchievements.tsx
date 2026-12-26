'use client';

import { useRef, useState } from 'react';
import { AnimatePresence, motion, type PanInfo } from 'framer-motion';
import { ArrowUpRight, Award, ChevronLeft, ChevronRight, Maximize2, MoveHorizontal } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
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

const FEATURED_ACHIEVEMENTS: AchievementItem[] = achievementsData.slice(0, 4);

const CREDENTIAL_MARQUEE = [
    'IBM SkillsBuild • AI Agent for Data Analysis',
    'Hacktiv8 Indonesia',
    'BNSP • Junior Web Developer',
    'COMPFEST UI • Data Analytic Dash',
    'Refactory x UGM • Hackathon',
    'Alibaba Cloud Certification',
];

export default function HomeAchievements() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [selectedAchievement, setSelectedAchievement] = useState<AchievementItem | null>(null);
    const wasDraggedRef = useRef(false);

    const total = FEATURED_ACHIEVEMENTS.length;
    const activeItem = FEATURED_ACHIEVEMENTS[activeIndex] ?? FEATURED_ACHIEVEMENTS[0];

    const goNext = () => setActiveIndex((prev) => (prev + 1) % total);
    const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);

    const handleDragStart = () => {
        wasDraggedRef.current = true;
    };

    const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
        if (info.offset.x < -55 || info.velocity.x < -300) {
            goNext();
        } else if (info.offset.x > 55 || info.velocity.x > 300) {
            goPrev();
        }
        setTimeout(() => {
            wasDraggedRef.current = false;
        }, 60);
    };

    const handleFrontCardClick = (item: AchievementItem) => {
        if (wasDraggedRef.current) return;
        setSelectedAchievement(item);
    };

    return (
        <section id="achievements" className="w-full py-12 md:py-16 border-t border-border/60">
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
                        View Full Track Record ({achievementsData.length})
                        <ArrowUpRight className="w-4 h-4 text-primary" />
                    </Link>
                </motion.div>

                {/* Asymmetric Split: Interactive Draggable Deck Left + Timeline Selector Right */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                    {/* Left Column: Draggable 3D Certificate Deck */}
                    <div className="lg:col-span-6 flex flex-col gap-5">
                        <div className="relative h-[300px] sm:h-[360px] w-full select-none">
                            {FEATURED_ACHIEVEMENTS.map((item, index) => {
                                const offset = (index - activeIndex + total) % total;
                                const isFront = offset === 0;
                                const isVisible = offset <= 3;
                                const rotation =
                                    offset === 0 ? 0 : offset === 1 ? 2.5 : offset === 2 ? -2.2 : 1.4;

                                return (
                                    <motion.div
                                        key={item.id}
                                        style={{
                                            zIndex: total - offset,
                                            originX: 0.5,
                                            originY: 0.8,
                                        }}
                                        initial={false}
                                        animate={{
                                            scale: 1 - offset * 0.045,
                                            y: offset * 12,
                                            x: offset * 4,
                                            rotate: rotation,
                                            opacity: isVisible ? 1 - offset * 0.14 : 0,
                                        }}
                                        transition={{
                                            type: 'spring',
                                            stiffness: 260,
                                            damping: 24,
                                        }}
                                        drag={isFront ? 'x' : false}
                                        dragConstraints={{ left: 0, right: 0 }}
                                        dragElastic={0.45}
                                        onDragStart={isFront ? handleDragStart : undefined}
                                        onDragEnd={isFront ? handleDragEnd : undefined}
                                        whileDrag={{ scale: 0.98, rotate: -1.5, cursor: 'grabbing' }}
                                        whileHover={isFront ? { y: -4 } : undefined}
                                        onClick={isFront ? () => handleFrontCardClick(item) : () => setActiveIndex(index)}
                                        className={cn(
                                            'absolute inset-x-0 top-0 h-[260px] sm:h-[320px] rounded-3xl border bg-card overflow-hidden shadow-xl transition-shadow',
                                            isFront
                                                ? 'border-foreground/20 cursor-grab active:cursor-grabbing group'
                                                : 'border-border/80 cursor-pointer pointer-events-auto'
                                        )}
                                    >
                                        <Image
                                            src={item.image}
                                            alt={item.title}
                                            fill
                                            unoptimized
                                            draggable={false}
                                            className="object-cover pointer-events-none"
                                            sizes="(max-width: 1024px) 100vw, 50vw"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/15 to-transparent pointer-events-none" />

                                        {/* Front Card Overlay Metadata */}
                                        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
                                            <span className="px-2.5 py-1 rounded-full bg-background/85 backdrop-blur-md border border-border text-[10px] font-mono font-bold text-foreground">
                                                {item.year}
                                            </span>

                                            {isFront && (
                                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-background/85 backdrop-blur-md border border-border text-[10px] font-bold uppercase tracking-wider text-foreground opacity-90 group-hover:opacity-100 transition-opacity">
                                                    <Maximize2 size={11} />
                                                    Inspect
                                                </span>
                                            )}
                                        </div>

                                        <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3 pointer-events-none">
                                            <div className="min-w-0">
                                                <p className="text-[10px] font-bold uppercase tracking-widest text-primary truncate">
                                                    {item.organization}
                                                </p>
                                                <h3 className="text-base sm:text-lg font-bold text-foreground truncate">
                                                    {item.title}
                                                </h3>
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>

                        {/* Deck Controls & Counter */}
                        <div className="flex items-center justify-between gap-4 px-1">
                            <div className="flex items-center gap-2 text-[11px] font-medium text-muted-foreground">
                                <MoveHorizontal size={14} className="text-primary" />
                                <span>Drag card or click to inspect full certificate</span>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                                <button
                                    type="button"
                                    onClick={goPrev}
                                    aria-label="Previous certificate"
                                    className="p-2 rounded-full border border-border bg-card hover:bg-muted text-foreground transition-colors cursor-pointer"
                                >
                                    <ChevronLeft size={15} />
                                </button>

                                <div className="min-w-[44px] text-center text-xs font-mono font-bold text-foreground overflow-hidden">
                                    <AnimatePresence mode="wait">
                                        <motion.span
                                            key={activeIndex}
                                            initial={{ y: 8, opacity: 0 }}
                                            animate={{ y: 0, opacity: 1 }}
                                            exit={{ y: -8, opacity: 0 }}
                                            transition={{ duration: 0.18 }}
                                            className="inline-block"
                                        >
                                            {String(activeIndex + 1).padStart(2, '0')}/{String(total).padStart(2, '0')}
                                        </motion.span>
                                    </AnimatePresence>
                                </div>

                                <button
                                    type="button"
                                    onClick={goNext}
                                    aria-label="Next certificate"
                                    className="p-2 rounded-full border border-border bg-card hover:bg-muted text-foreground transition-colors cursor-pointer"
                                >
                                    <ChevronRight size={15} />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Interactive Milestone Timeline Selector */}
                    <div className="lg:col-span-6 flex flex-col gap-2.5">
                        {FEATURED_ACHIEVEMENTS.map((item, index) => {
                            const isActive = index === activeIndex;

                            return (
                                <motion.div
                                    key={item.id}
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
                                        'relative rounded-2xl p-4 md:p-5 border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                                        isActive
                                            ? 'bg-card border-foreground/25 shadow-sm'
                                            : 'bg-card/40 border-border/70 hover:bg-card/80 hover:border-border'
                                    )}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="home-achievement-active"
                                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                                            className="absolute left-0 top-3.5 bottom-3.5 w-1 rounded-r-full bg-foreground"
                                        />
                                    )}

                                    <div className="flex items-start justify-between gap-3">
                                        <div className="min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="text-[11px] font-mono font-semibold text-muted-foreground">
                                                    {item.year}
                                                </span>
                                                <span className="text-muted-foreground/50">&bull;</span>
                                                <span className="text-[10px] font-bold uppercase tracking-widest text-primary truncate">
                                                    {item.organization}
                                                </span>
                                            </div>
                                            <h3 className="text-base md:text-lg font-bold text-foreground tracking-tight">
                                                {item.title}
                                            </h3>
                                        </div>

                                        <Award
                                            size={18}
                                            className={cn(
                                                'shrink-0 mt-1 transition-colors',
                                                isActive ? 'text-foreground' : 'text-muted-foreground/60'
                                            )}
                                        />
                                    </div>

                                    <AnimatePresence initial={false}>
                                        {isActive && (
                                            <motion.div
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                exit={{ opacity: 0, height: 0 }}
                                                transition={{ duration: 0.24 }}
                                                className="overflow-hidden"
                                            >
                                                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed pt-2.5">
                                                    {truncateWords(item.description, 18)}
                                                </p>
                                                <div className="pt-3">
                                                    <button
                                                        type="button"
                                                        onClick={(event) => {
                                                            event.stopPropagation();
                                                            setSelectedAchievement(activeItem);
                                                        }}
                                                        className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-foreground hover:gap-2.5 transition-all cursor-pointer"
                                                    >
                                                        Inspect Certificate
                                                        <ArrowUpRight size={14} />
                                                    </button>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Subtle Monochrome Credential Marquee */}
                <div className="mt-12 relative overflow-hidden py-3 border-y border-border/50 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
                    <motion.div
                        animate={{ x: ['0%', '-50%'] }}
                        transition={{ repeat: Infinity, duration: 28, ease: 'linear' }}
                        className="flex items-center gap-8 w-max"
                    >
                        {[...CREDENTIAL_MARQUEE, ...CREDENTIAL_MARQUEE].map((label, index) => (
                            <div key={`${label}-${index}`} className="flex items-center gap-8 shrink-0">
                                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground whitespace-nowrap">
                                    {label}
                                </span>
                                <span className="w-1.5 h-1.5 rounded-full bg-border" />
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Bottom CTA */}
                <div className="mt-10 text-center">
                    <Link
                        href="/achievements"
                        className="inline-flex items-center gap-2 text-xs md:text-sm uppercase tracking-widest font-bold text-foreground border-b-2 border-foreground pb-2 hover:opacity-70 transition-opacity"
                    >
                        View Full Track Record
                    </Link>
                </div>
            </div>

            <DetailModal
                isOpen={!!selectedAchievement}
                onClose={() => setSelectedAchievement(null)}
                title={selectedAchievement?.title ?? ''}
                description={selectedAchievement?.description ?? ''}
                year={selectedAchievement?.year}
                organization={selectedAchievement?.organization}
                github={selectedAchievement?.github}
                live={selectedAchievement?.live}
                image={selectedAchievement?.image || '/assets/projects/sad.png'}
            />
        </section>
    );
}
