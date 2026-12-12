import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { allTools, C, toolIcons } from '@/data/landingData';
import { LuLayoutGrid, LuWrench } from 'react-icons/lu';

export default function ToolsRightRail() {
    const router = useRouter();
    const [open, setOpen] = useState(false);
    const [paused, setPaused] = useState(false);
    const [scrollPos, setScrollPos] = useState(0);

    // Continuous smooth orbital marquee using requestAnimationFrame
    useEffect(() => {
        if (!open || paused) return;
        let animId = 0;
        let last = performance.now();
        const tick = (now: number) => {
            const dt = now - last;
            last = now;
            setScrollPos((prev) => (prev + dt * 0.0004) % allTools.length);
            animId = requestAnimationFrame(tick);
        };
        animId = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(animId);
    }, [open, paused]);

    const VISIBLE = 6;
    const RADIUS = 100;
    const baseIdx = Math.floor(scrollPos);
    const frac = scrollPos - baseIdx;
    const visibleTools = Array.from({ length: VISIBLE }, (_, i) => ({
        item: allTools[(baseIdx + i) % allTools.length],
        pos: i - frac,
    }));

    return (
        <div
            className="hidden lg:flex fixed right-0 top-1/2 -translate-y-1/2 z-50 items-center justify-center"
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => {
                setOpen(false);
                setPaused(false);
            }}
        >
            {/* Half-Circle Orbital Arc */}
            {open && (
                <div
                    className="pointer-events-auto absolute right-5 top-1/2 -translate-y-1/2"
                    style={{ width: RADIUS + 90, height: RADIUS * 2 + 90 }}
                    onMouseEnter={() => setPaused(true)}
                    onMouseLeave={() => setPaused(false)}
                >
                    {visibleTools.map(({ item: [title, cat, , href], pos }) => {
                        const Icon = toolIcons[title] || LuWrench;
                        const catInfo = C[cat as keyof typeof C] || C.pdf;
                        const isActive = router.pathname === href;
                        const deg = -82 + (pos / (VISIBLE - 2)) * 164;
                        const rad = (deg * Math.PI) / 180;
                        const x = Math.cos(rad) * RADIUS;
                        const y = Math.sin(rad) * RADIUS;
                        const edgeFade = Math.max(0, Math.min(1, 1 - Math.max(0, Math.abs(deg) - 65) / 20));

                        return (
                            <Link
                                key={href}
                                href={href}
                                aria-label={title}
                                className={`group absolute flex items-center justify-center w-9 h-9 rounded-full backdrop-blur-md border transition-transform duration-150 shadow-md hover:scale-115 ${
                                    isActive
                                        ? 'bg-[var(--accent)] border-white/40 text-white'
                                        : 'bg-[var(--surface)]/95 border-[var(--border)] hover:border-[var(--accent)] text-[var(--text)]'
                                }`}
                                style={{
                                    right: `${x - 18}px`,
                                    top: `calc(50% + ${y}px - 18px)`,
                                    opacity: edgeFade,
                                }}
                            >
                                <span
                                    className="w-6 h-6 rounded-full grid place-items-center shrink-0"
                                    style={
                                        isActive
                                            ? { background: 'rgba(255,255,255,0.2)', color: '#fff' }
                                            : { background: catInfo.tint, color: catInfo.color }
                                    }
                                >
                                    <Icon size={13} />
                                </span>
                                <span className="pointer-events-none opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 absolute right-11 whitespace-nowrap px-2.5 py-1 rounded-full bg-[var(--surface)] border border-[var(--border)] shadow-xl text-[11px] font-semibold text-[var(--text)]">
                                    {title}
                                </span>
                            </Link>
                        );
                    })}
                </div>
            )}

            {/* Center Floating Trigger Icon (flush on right edge) */}
            <button
                type="button"
                aria-label="Quick tools orbital menu"
                className="relative z-10 w-9 h-10 rounded-l-full bg-[var(--accent)] text-white shadow-[0_0_16px_rgba(99,102,241,0.5)] grid place-items-center pl-1 hover:w-10 transition-all cursor-pointer border-2 border-r-0 border-white/25"
            >
                <LuLayoutGrid size={16} />
            </button>
        </div>
    );
}
