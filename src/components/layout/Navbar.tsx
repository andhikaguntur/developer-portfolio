'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import {
    Sun,
    Moon,
    Menu,
    X,
    Home,
    User,
    Trophy,
    Briefcase,
    Mail,
    Github,
    Instagram,
    Linkedin
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'About', href: '/about', icon: User },
    { name: 'Achievements', href: '/achievements', icon: Trophy },
    { name: 'Projects', href: '/projects', icon: Briefcase },
    { name: 'Contact', href: '/contact', icon: Mail },
];

const SOCIALS = [
    { name: 'GitHub', href: 'https://github.com/andhikaguntur', icon: Github },
    { name: 'Instagram', href: 'https://instagram.com/andhika.guntur', icon: Instagram },
    { name: 'LinkedIn', href: 'https://linkedin.com/in/andhika-guntur', icon: Linkedin },
];

const ThemeToggle = () => {
    const { theme, toggleTheme } = useTheme();
    return (
        <button
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-muted/50 hover:bg-muted border border-border transition-all duration-300 flex items-center justify-center cursor-pointer"
            aria-label="Toggle Theme"
        >
            {theme === 'dark' ? (
                <Sun size={17} className="text-yellow-500" />
            ) : (
                <Moon size={17} className="text-slate-700" />
            )}
        </button>
    );
};

export default function Navbar() {
    const pathname = usePathname();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, 'change', (latest) => {
        const next = latest > 36;
        setIsScrolled((prev) => (prev === next ? prev : next));
    });

    const isActive = (path: string) => {
        if (path === '/' && pathname === '/') return true;
        if (path !== '/' && pathname.startsWith(path)) return true;
        return false;
    };

    return (
        <>
            {/* Desktop Scroll-Aware Dynamic Navbar */}
            <div className="hidden lg:flex fixed top-0 inset-x-0 z-50 justify-center pointer-events-none px-4 md:px-8 lg:px-12">
                <motion.header
                    initial={false}
                    animate={{
                        maxWidth: isScrolled ? 860 : 1400,
                        marginTop: isScrolled ? 16 : 12,
                        height: isScrolled ? 58 : 72,
                        borderRadius: isScrolled ? 9999 : 22,
                        paddingLeft: isScrolled ? 22 : 28,
                        paddingRight: isScrolled ? 22 : 28,
                    }}
                    transition={{ type: 'spring', stiffness: 280, damping: 30 }}
                    className={cn(
                        'pointer-events-auto w-full flex items-center justify-between border transition-colors duration-300',
                        isScrolled
                            ? 'bg-background/85 backdrop-blur-xl border-border/80 shadow-xl shadow-foreground/5'
                            : 'bg-background/70 backdrop-blur-md border-border/50 shadow-sm'
                    )}
                >
                    {/* Brand / Logo */}
                    <div className="flex items-center shrink-0">
                        <Link
                            href="/"
                            className="text-lg xl:text-xl font-bold font-heading tracking-tighter hover:opacity-80 transition-opacity"
                        >
                            PORTFOLIO<span className="text-primary">.</span>
                        </Link>
                    </div>

                    {/* Main Navigation */}
                    <nav className="flex items-center gap-1">
                        {NAV_ITEMS.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    'flex items-center gap-2 rounded-full transition-all duration-300 group relative',
                                    isScrolled ? 'px-3.5 py-2' : 'px-4 py-2.5',
                                    isActive(item.href)
                                        ? 'text-primary font-semibold'
                                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                                )}
                            >
                                {isActive(item.href) && (
                                    <motion.div
                                        layoutId="navbar-active"
                                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                                        className="absolute inset-0 bg-primary/10 rounded-full"
                                    />
                                )}
                                <item.icon
                                    size={15}
                                    className={cn(
                                        'transition-transform duration-300 group-hover:scale-110 relative z-10',
                                        isActive(item.href)
                                            ? 'text-primary'
                                            : 'text-muted-foreground group-hover:text-foreground'
                                    )}
                                />
                                <span className="text-sm relative z-10">{item.name}</span>
                            </Link>
                        ))}
                    </nav>

                    {/* Right Side / Theme Toggle */}
                    <div className="flex items-center gap-3 shrink-0">
                        <ThemeToggle />
                    </div>
                </motion.header>
            </div>

            {/* Mobile Scroll-Aware Header */}
            <div className="lg:hidden fixed top-0 inset-x-0 z-50 pointer-events-none">
                <motion.header
                    initial={false}
                    animate={{
                        marginTop: isScrolled ? 10 : 0,
                        marginLeft: isScrolled ? 14 : 0,
                        marginRight: isScrolled ? 14 : 0,
                        borderRadius: isScrolled ? 20 : 0,
                    }}
                    transition={{ type: 'spring', stiffness: 280, damping: 30 }}
                    className={cn(
                        'pointer-events-auto h-16 px-5 flex items-center justify-between transition-colors duration-300',
                        isScrolled
                            ? 'bg-background/90 backdrop-blur-xl border border-border/80 shadow-lg shadow-foreground/5'
                            : 'bg-background/80 backdrop-blur-md border-b border-border'
                    )}
                >
                    <Link href="/" className="text-xl font-bold font-heading tracking-tighter">
                        PORTFOLIO<span className="text-primary">.</span>
                    </Link>
                    <div className="flex items-center gap-3">
                        <ThemeToggle />
                        <button
                            onClick={() => setMobileMenuOpen(true)}
                            className="p-2 rounded-lg bg-muted/50 cursor-pointer"
                            aria-label="Open navigation menu"
                        >
                            <Menu size={22} />
                        </button>
                    </div>
                </motion.header>
            </div>

            {/* Mobile Sidebar Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMobileMenuOpen(false)}
                            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[60] lg:hidden"
                        />
                        <motion.div
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed top-0 left-0 bottom-0 w-80 bg-background border-r border-border z-[70] p-8 lg:hidden flex flex-col"
                        >
                            <div className="flex justify-between items-center mb-10">
                                <span className="text-xl font-bold font-heading tracking-tighter">NAV</span>
                                <button
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="p-2 hover:bg-muted rounded-lg transition-colors"
                                    aria-label="Close navigation menu"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            <nav className="flex flex-col gap-2 mt-4">
                                {NAV_ITEMS.map((item) => (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className={cn(
                                            'flex items-center gap-4 p-4 rounded-2xl transition-all',
                                            isActive(item.href)
                                                ? 'bg-primary/10 text-primary font-bold'
                                                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                                        )}
                                    >
                                        <item.icon size={20} />
                                        <span className="text-lg">{item.name}</span>
                                    </Link>
                                ))}
                            </nav>

                            <div className="mt-auto space-y-6">
                                <div className="flex justify-center gap-4">
                                    {SOCIALS.map((social) => (
                                        <a
                                            key={social.name}
                                            href={social.href}
                                            className="p-3 rounded-xl bg-muted/50 text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            <social.icon size={20} />
                                        </a>
                                    ))}
                                </div>
                                <p className="text-[10px] text-muted-foreground text-center uppercase tracking-widest">
                                    © 2026 Portfolio
                                </p>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
