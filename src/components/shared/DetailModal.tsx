'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';

interface DetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    description: string;
    year?: string;
    organization?: string;
    stack?: string[];
    github?: string;
    live?: string;
    icon?: React.ReactNode;
    image?: string;
}

const emptySubscribe = () => () => {};

export default function DetailModal({
    isOpen,
    onClose,
    title,
    description,
    year,
    organization,
    stack,
    github,
    live,
    icon,
    image,
}: DetailModalProps) {
    const isClient = useSyncExternalStore(
        emptySubscribe,
        () => true,
        () => false
    );

    // Prevent background scrolling and support Escape key when modal is open
    useEffect(() => {
        if (!isOpen) return;

        document.body.style.overflow = 'hidden';

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflow = 'unset';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, onClose]);

    if (!isClient) return null;

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-background/85 backdrop-blur-md"
                    />

                    {/* LinkedIn-style Split Modal */}
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-label={title}
                        initial={{ opacity: 0, scale: 0.96, y: 16 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96, y: 16 }}
                        transition={{ duration: 0.25 }}
                        className="relative w-full max-w-6xl max-h-[90vh] lg:h-[min(84vh,680px)] bg-background border border-border shadow-2xl rounded-2xl md:rounded-3xl overflow-hidden z-10 flex flex-col lg:flex-row"
                    >
                        {/* Left Column: Large Certificate / Media Viewer */}
                        {image && (
                            <div className="flex-1 bg-muted/50 dark:bg-black/60 relative flex items-center justify-center min-h-[240px] sm:min-h-[340px] lg:min-h-0 p-4 md:p-6 overflow-hidden">
                                <div className="relative w-full h-[240px] sm:h-[320px] lg:h-full">
                                    <Image
                                        src={image}
                                        alt={title}
                                        fill
                                        unoptimized
                                        className="object-contain"
                                        sizes="(max-width: 1024px) 100vw, 65vw"
                                    />
                                </div>
                            </div>
                        )}

                        {/* Right Column: Details & Actions */}
                        <div
                            className={`flex flex-col bg-background min-h-0 ${
                                image
                                    ? 'w-full lg:w-[380px] xl:w-[420px] shrink-0 border-t lg:border-t-0 lg:border-l border-border'
                                    : 'w-full'
                            }`}
                        >
                            {/* Top Bar with Close Button */}
                            <div className="px-6 py-4 border-b border-border flex items-center justify-between gap-3 shrink-0">
                                <div className="flex items-center gap-2.5 min-w-0">
                                    {icon && (
                                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                            {icon}
                                        </div>
                                    )}
                                    {year && (
                                        <span className="text-xs font-mono bg-muted px-2.5 py-1 rounded-md text-muted-foreground font-semibold">
                                            {year}
                                        </span>
                                    )}
                                    <span className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground truncate">
                                        Credential &amp; Detail
                                    </span>
                                </div>

                                <button
                                    type="button"
                                    onClick={onClose}
                                    aria-label="Close modal"
                                    className="p-2 rounded-full bg-muted/60 hover:bg-muted text-muted-foreground hover:text-foreground transition-colors shrink-0 cursor-pointer"
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            {/* Scrollable Content */}
                            <div className="flex-1 overflow-y-auto p-6 space-y-5">
                                <div className="space-y-2">
                                    {organization && (
                                        <p className="text-primary font-bold text-xs uppercase tracking-widest">
                                            {organization}
                                        </p>
                                    )}
                                    <h2 className="text-xl md:text-2xl font-black tracking-tight text-foreground leading-snug">
                                        {title}
                                    </h2>
                                </div>

                                <div className="h-px bg-border/60" />

                                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                                    {description}
                                </p>

                                {stack && stack.length > 0 && (
                                    <div className="flex flex-wrap gap-2 pt-2">
                                        {stack.map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-3 py-1.5 bg-muted/60 text-[10px] font-bold uppercase tracking-widest rounded-lg text-foreground border border-border/40"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Footer */}
                            <div className="px-6 py-4 border-t border-border flex flex-wrap items-center gap-3 shrink-0 bg-muted/10">
                                {github && (
                                    <a
                                        href={github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 min-w-[130px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-foreground text-background font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-opacity"
                                    >
                                        <Github size={16} />
                                        Source Code
                                    </a>
                                )}
                                {live && (
                                    <a
                                        href={live}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 min-w-[130px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-border hover:bg-muted font-bold text-xs uppercase tracking-widest transition-all"
                                    >
                                        <ExternalLink size={16} />
                                        Live Demo
                                    </a>
                                )}
                                {!github && !live && (
                                    <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                                        Verified Track Record
                                    </p>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>,
        document.body
    );
}
