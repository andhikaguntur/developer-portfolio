'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import {
    Terminal,
    Database,
    Globe,
    Cpu,
    MapPin,
    Briefcase,
    Mail,
    Github,
    Instagram,
    Linkedin,
    FileText,
    Workflow,
    GitBranch,
    Binary,
    Boxes,
    Sparkles,
    CheckCircle2,
    Code2,
    BarChart3,
    Layers,
    ArrowUpRight,
} from 'lucide-react';

import avatarImage from '../../assets/ppporto.jpg';
import { useLoading } from '@/context/LoadingContext';

const SOCIALS = [
    { name: 'GitHub', href: 'https://github.com/andhikaguntur', icon: Github },
    { name: 'Instagram', href: 'https://instagram.com/andhika.guntur', icon: Instagram },
    { name: 'LinkedIn', href: 'https://linkedin.com/in/andhika-guntur', icon: Linkedin },
];

const IMPACT_STATS = [
    { value: '3.85', label: 'GPA / 4.00', detail: 'Information Systems' },
    { value: '90+', label: 'Mentored', detail: 'Lab Assistant' },
    { value: '200+', label: 'Impacted', detail: 'HIMASISFO Programs' },
];

function CyclingButton() {
    const phrases = [
        'Aspiring IT Business Analyst',
        'Business Process Modeling',
        'Requirements Engineering',
        'Digital Solutions Enthusiast',
    ];
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => setIndex((i) => (i + 1) % phrases.length), 3500);
        return () => clearInterval(interval);
    }, [phrases.length]);

    return (
        <div className="flex items-center justify-center md:justify-start relative h-6 overflow-hidden w-full cursor-default">
            <AnimatePresence mode="wait">
                <motion.span
                    key={index}
                    initial={{ y: 10, opacity: 0, filter: 'blur(2px)' }}
                    animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                    exit={{ y: -10, opacity: 0, filter: 'blur(2px)' }}
                    transition={{ duration: 0.6, ease: 'easeInOut' }}
                    className="absolute text-xs md:text-sm font-semibold uppercase tracking-[0.18em] text-primary whitespace-nowrap"
                >
                    {phrases[index]}
                </motion.span>
            </AnimatePresence>
        </div>
    );
}

function MiniMochika() {
    return (
        <motion.div
            initial={{ y: 80, x: -20, rotate: 20, scale: 0.8 }}
            animate={{ y: -20, x: 20, rotate: 5, scale: 1 }}
            exit={{ y: 80, x: -20, rotate: 20, scale: 0.8 }}
            transition={{
                type: 'spring',
                stiffness: 300,
                damping: 15,
                mass: 0.8,
            }}
            className="absolute top-0 right-0 z-0 w-24 h-24 pointer-events-none"
        >
            {/* Speech Bubble */}
            <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.5 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="absolute -top-12 left-0 bg-foreground text-background text-[10px] font-bold px-3 py-1.5 rounded-full whitespace-nowrap shadow-xl border border-border z-30"
            >
                Peek-a-boo! ✨
                <div className="absolute -bottom-1 left-4 w-2 h-2 bg-foreground rotate-45" />
            </motion.div>

            {/* Mochika Body */}
            <div className="w-20 h-20 bg-gradient-to-b from-white via-zinc-100 to-zinc-300 rounded-2xl border border-white/60 shadow-[0_10px_20px_rgba(0,0,0,0.2),inset_0_-8px_16px_rgba(0,0,0,0.1),inset_0_8px_16px_rgba(255,255,255,0.9)] relative flex items-center justify-center overflow-visible">
                {/* Antenna */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-1 h-5 bg-zinc-400 rounded-full origin-bottom">
                    <div className="absolute -top-1.5 -left-[3px] w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
                </div>

                {/* Face / Visor */}
                <div className="w-[50px] h-[30px] bg-zinc-900 rounded-[12px] flex items-center justify-center relative shadow-[inset_0_2px_8px_rgba(0,0,0,0.9)] overflow-hidden">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[50%] bg-gradient-to-b from-white/20 to-transparent rounded-b-full blur-[1px]" />

                    {/* Glowing Eyes */}
                    <div className="flex gap-2.5">
                        <div className="w-[7px] h-[11px] bg-cyan-400 rounded-full shadow-[0_0_8px_rgba(34,211,238,0.9)] animate-pulse" />
                        <div className="w-[7px] h-[11px] bg-cyan-400 rounded-full shadow-[0_0_8px_rgba(34,211,238,0.9)] animate-pulse" />
                    </div>
                </div>

                {/* Blushing cheeks */}
                <div className="absolute bottom-4 left-4 w-2 h-1 bg-pink-400/40 rounded-full blur-[1px]" />
                <div className="absolute bottom-4 right-4 w-2 h-1 bg-pink-400/40 rounded-full blur-[1px]" />
            </div>
        </motion.div>
    );
}

export default function Hero() {
    const [isHoveringAvatar, setIsHoveringAvatar] = useState(false);
    const { isDone } = useLoading();

    return (
        <section className="w-full py-6 md:py-12 pb-16 md:pb-24">
            <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row gap-12 lg:gap-16 items-start">
                {/* Left Sidebar (Sticky Profile Card) */}
                <motion.aside
                    initial={{ opacity: 0, x: -20 }}
                    animate={isDone ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="w-full md:w-[320px] shrink-0 flex flex-col gap-5 md:sticky md:top-28 md:self-start"
                >
                    {/* Profile Avatar */}
                    <div className="relative w-44 md:w-full max-w-[240px] mx-auto md:mx-0">
                        <motion.div
                            onMouseEnter={() => setIsHoveringAvatar(true)}
                            onMouseLeave={() => setIsHoveringAvatar(false)}
                            whileHover={{ scale: 1.04 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                            className="relative w-full aspect-square rounded-full overflow-hidden border border-border/60 shadow-sm bg-muted/10 group z-10"
                        >
                            <Image
                                src={avatarImage}
                                alt="Andhika Guntur Ramadan"
                                fill
                                sizes="(max-width: 768px) 176px, 240px"
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                                priority
                            />
                        </motion.div>
                        <AnimatePresence>{isHoveringAvatar && <MiniMochika />}</AnimatePresence>
                    </div>

                    {/* Status Pill + Identity */}
                    <div className="flex flex-col gap-2 text-center md:text-left">

                        <h1 className="text-3xl lg:text-4xl font-black font-heading tracking-tighter text-foreground mt-1">
                            Andhika Guntur
                        </h1>
                        <p className="text-xs font-semibold text-muted-foreground tracking-wider uppercase">
                            Information Systems Student
                        </p>
                    </div>

                    {/* Dynamic Cycling Focus */}
                    <CyclingButton />

                    {/* Social Icons */}
                    <div className="flex items-center justify-center md:justify-start gap-2.5">
                        {SOCIALS.map((social) => (
                            <a
                                key={social.name}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2.5 rounded-xl bg-muted/40 hover:bg-muted border border-border/60 hover:border-border transition-all text-muted-foreground hover:text-foreground hover:-translate-y-0.5"
                                aria-label={social.name}
                            >
                                <social.icon size={17} />
                            </a>
                        ))}
                    </div>

                    {/* Primary CTAs */}
                    <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 pt-1">
                        <Link
                            href="/projects"
                            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-foreground text-background text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-opacity"
                        >
                            Explore Projects
                            <ArrowUpRight size={15} />
                        </Link>
                        <Link
                            href="/contact"
                            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-border bg-card hover:bg-muted text-foreground text-xs font-bold uppercase tracking-widest transition-colors"
                        >
                            Contact Me
                        </Link>
                    </div>

                    {/* Bio / Key Details */}
                    <div className="text-sm text-foreground flex flex-col gap-3.5 pt-5 border-t border-border/60">
                        <div className="flex items-center gap-3 group cursor-default">
                            <Briefcase
                                size={16}
                                className="text-muted-foreground group-hover:text-primary transition-colors shrink-0"
                            />
                            <span className="text-foreground font-medium text-xs leading-snug">
                                Aspiring IT Business Analyst &amp; Digital Solutions
                            </span>
                        </div>
                        <div className="flex items-center gap-3 group cursor-default">
                            <MapPin
                                size={16}
                                className="text-muted-foreground group-hover:text-primary transition-colors shrink-0"
                            />
                            <span className="text-foreground font-medium text-xs">
                                Sleman, D.I. Yogyakarta
                            </span>
                        </div>
                        <div className="flex items-center gap-3 group">
                            <Mail
                                size={16}
                                className="text-muted-foreground group-hover:text-primary transition-colors shrink-0"
                            />
                            <a
                                href="mailto:andhikaguntur77.ag@gmail.com"
                                className="text-foreground font-medium hover:text-primary transition-colors text-xs break-all"
                            >
                                andhikaguntur77.ag@gmail.com
                            </a>
                        </div>
                    </div>
                </motion.aside>

                {/* Right Area (Summary, Impact Bento Strip, & Bento Skills Grid) */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isDone ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.25 }}
                    className="flex-1 flex flex-col gap-12 min-w-0"
                >
                    {/* Summary Section */}
                    <div className="space-y-6">
                        <div>
                            <span className="text-muted-foreground text-xs md:text-sm uppercase tracking-widest mb-3 block">
                                Profile &amp; Overview &mdash; 01
                            </span>
                            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter">
                                Professional <span className="text-muted-foreground italic">Summary</span>
                            </h2>
                        </div>

                        <div className="bg-card/50 border border-border/60 rounded-3xl p-6 md:p-8 shadow-sm">
                            <p className="text-foreground text-base md:text-xl font-light leading-relaxed border-l-4 border-primary pl-5 md:pl-6">
                                Information Systems undergraduate at{' '}
                                <strong className="font-semibold text-foreground">
                                    UPN &quot;Veteran&quot; Yogyakarta
                                </strong>{' '}
                                with a <strong className="font-semibold text-primary">GPA of 3.85</strong>, aspiring to
                                pursue opportunities in{' '}
                                <strong className="font-semibold text-foreground">IT Business Analysis</strong> and{' '}
                                <strong className="font-semibold text-foreground">
                                    Digital Solution Development
                                </strong>
                                . Experienced in academic mentorship and organizational roles, with practical
                                competencies in business process modeling, requirements specification, database
                                management, and system design.
                            </p>
                        </div>

                        {/* Quick Impact Bento Strip */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4">
                            {IMPACT_STATS.map((stat) => (
                                <div
                                    key={stat.label}
                                    className="p-4 md:p-5 rounded-2xl bg-card border border-border/60 flex flex-col justify-between gap-1"
                                >
                                    <span className="text-2xl md:text-3xl font-black font-heading tracking-tight text-foreground">
                                        {stat.value}
                                    </span>
                                    <div>
                                        <p className="text-[11px] font-bold uppercase tracking-wider text-primary">
                                            {stat.label}
                                        </p>
                                        <p className="text-[11px] text-muted-foreground mt-0.5">
                                            {stat.detail}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Categorized Skills Section - 2-Column Bento Grid */}
                    <div className="space-y-6">
                        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                            <div>
                                <h2 className="text-3xl md:text-4xl font-bold tracking-tighter">
                                    Skills &amp; <span className="text-muted-foreground italic">Competencies</span>
                                </h2>
                            </div>
                            <Link
                                href="/about"
                                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
                            >
                                Experience &amp; Education
                                <ArrowUpRight size={14} />
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                            {/* Category 1: Core Focus (Full-Width Bento Highlight) */}
                            <motion.div
                                whileHover={{ y: -2 }}
                                className="xl:col-span-2 border border-border rounded-3xl p-6 md:p-7 transition-all bg-card shadow-sm"
                            >
                                <div className="flex flex-wrap justify-between items-start gap-3 mb-3">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2.5 rounded-xl bg-foreground text-background">
                                            <Workflow size={18} />
                                        </div>
                                        <h3 className="text-lg md:text-xl font-black font-heading text-foreground tracking-tight">
                                            Business &amp; System Analysis
                                        </h3>
                                    </div>
                                    <span className="text-[10px] px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full uppercase tracking-widest font-bold">
                                        Core Focus
                                    </span>
                                </div>
                                <p className="text-sm text-muted-foreground mb-5">
                                    Methodologies and frameworks used for discovering requirements, modeling workflows,
                                    and designing solutions.
                                </p>

                                <div className="flex flex-wrap gap-2.5">
                                    {[
                                        { name: 'Requirement Analysis', icon: FileText },
                                        { name: 'Business Process Modeling (BPMN)', icon: Workflow },
                                        { name: 'Software Requirements Specification (SRS)', icon: CheckCircle2 },
                                        { name: 'Product Requirements Document (PRD)', icon: FileText },
                                        { name: 'System Design & Architecture', icon: Boxes },
                                        { name: 'Data & Process Flow Analysis', icon: BarChart3 },
                                    ].map((skill) => (
                                        <div
                                            key={skill.name}
                                            className="flex items-center gap-2 px-3 py-2 border border-border/60 rounded-xl bg-muted/30 hover:bg-muted transition-colors text-foreground"
                                        >
                                            <skill.icon size={15} className="text-foreground shrink-0" />
                                            <span className="text-xs font-semibold tracking-wide">
                                                {skill.name}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>

                            {/* Category 2: Web & Database Development */}
                            <motion.div
                                whileHover={{ y: -2 }}
                                className="border border-border/70 rounded-3xl p-6 transition-all bg-background shadow-sm flex flex-col"
                            >
                                <div className="flex justify-between items-start gap-2 mb-3">
                                    <div className="flex items-center gap-2.5">
                                        <div className="p-2 rounded-xl bg-muted border border-border text-foreground">
                                            <Code2 size={18} />
                                        </div>
                                        <h3 className="text-lg font-black font-heading text-foreground tracking-tight">
                                            Web &amp; Database
                                        </h3>
                                    </div>
                                    <span className="text-[10px] px-2.5 py-1 bg-muted text-muted-foreground border border-border/50 rounded-full uppercase tracking-widest font-bold shrink-0">
                                        Development
                                    </span>
                                </div>
                                <p className="text-xs md:text-sm text-muted-foreground mb-5">
                                    Database modeling, SQL querying, structured web development, and algorithms.
                                </p>

                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {[
                                        { name: 'Database & SQL', icon: Database },
                                        { name: 'Schema Design', icon: Layers },
                                        { name: 'HTML, CSS, JS', icon: Globe },
                                        { name: 'PHP Backend', icon: Cpu },
                                        { name: 'Algorithms & Data Structures', icon: Binary },
                                    ].map((skill) => (
                                        <div
                                            key={skill.name}
                                            className="flex items-center gap-2 px-3 py-1.5 border border-border/60 rounded-xl bg-muted/20 hover:bg-muted transition-colors text-foreground"
                                        >
                                            <skill.icon size={14} className="text-foreground shrink-0" />
                                            <span className="text-xs font-semibold">{skill.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>

                            {/* Category 3: Tools & Workspace */}
                            <motion.div
                                whileHover={{ y: -2 }}
                                className="border border-border/70 rounded-3xl p-6 transition-all bg-background shadow-sm flex flex-col"
                            >
                                <div className="flex justify-between items-start gap-2 mb-3">
                                    <div className="flex items-center gap-2.5">
                                        <div className="p-2 rounded-xl bg-muted border border-border text-foreground">
                                            <Sparkles size={18} />
                                        </div>
                                        <h3 className="text-lg font-black font-heading text-foreground tracking-tight">
                                            Tools &amp; Workspace
                                        </h3>
                                    </div>
                                    <span className="text-[10px] px-2.5 py-1 bg-muted text-muted-foreground border border-border/50 rounded-full uppercase tracking-widest font-bold shrink-0">
                                        Tooling
                                    </span>
                                </div>
                                <p className="text-xs md:text-sm text-muted-foreground mb-5">
                                    Developer tools, version control, and AI-assisted daily workflows.
                                </p>

                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {[
                                        { name: 'Antigravity (AI IDE)', icon: Sparkles },
                                        { name: 'VS Code', icon: Terminal },
                                        { name: 'Git & GitHub', icon: GitBranch },
                                        { name: 'Diagramming & BPMN Tools', icon: Workflow },
                                    ].map((skill) => (
                                        <div
                                            key={skill.name}
                                            className="flex items-center gap-2 px-3 py-1.5 border border-border/60 rounded-xl bg-muted/20 hover:bg-muted transition-colors text-foreground"
                                        >
                                            <skill.icon size={14} className="text-foreground shrink-0" />
                                            <span className="text-xs font-semibold">{skill.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>

                            {/* Category 4: Interpersonal & Professional */}
                            <motion.div
                                whileHover={{ y: -2 }}
                                className="xl:col-span-2 border border-border/70 rounded-3xl p-6 transition-all bg-background shadow-sm"
                            >
                                <div className="flex flex-wrap justify-between items-start gap-2 mb-3">
                                    <div className="flex items-center gap-2.5">
                                        <div className="p-2 rounded-xl bg-muted border border-border text-foreground">
                                            <CheckCircle2 size={18} />
                                        </div>
                                        <h3 className="text-lg font-black font-heading text-foreground tracking-tight">
                                            Interpersonal &amp; Professional
                                        </h3>
                                    </div>
                                    <span className="text-[10px] px-2.5 py-1 bg-muted text-muted-foreground border border-border/50 rounded-full uppercase tracking-widest font-bold">
                                        Soft Skills
                                    </span>
                                </div>
                                <p className="text-xs md:text-sm text-muted-foreground mb-4">
                                    Cross-functional communication, team collaboration, and structured problem
                                    resolution.
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {[
                                        'Problem Solving',
                                        'Communication',
                                        'Team Leadership',
                                        'Stakeholder Collaboration',
                                        'Analytical & Critical Thinking',
                                        'Time Management',
                                        'Adaptability',
                                        'Academic Mentorship',
                                    ].map((skill) => (
                                        <span
                                            key={skill}
                                            className="px-3.5 py-1.5 text-xs font-bold tracking-wide border border-border/60 bg-muted/20 rounded-xl text-foreground hover:bg-muted transition-colors cursor-default"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
