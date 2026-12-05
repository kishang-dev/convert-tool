import React, { useEffect, useRef } from 'react';

interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    alpha: number;
    size: number;
    color: string;
}

const COLORS = ['#6366F1', '#8B5CF6', '#38BDF8', '#EC4899'];

export default function SplashCursor() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        if (typeof window === 'undefined' || window.matchMedia('(pointer: coarse)').matches) return;

        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);
        const particles: Particle[] = [];
        let animId = 0;

        const onResize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };

        const onMove = (e: MouseEvent) => {
            for (let i = 0; i < 2; i++) {
                particles.push({
                    x: e.clientX + (Math.random() - 0.5) * 6,
                    y: e.clientY + (Math.random() - 0.5) * 6,
                    vx: (Math.random() - 0.5) * 1.2,
                    vy: (Math.random() - 0.5) * 1.2 - 0.3,
                    alpha: 0.9,
                    size: Math.random() * 2.2 + 1.2,
                    color: COLORS[Math.floor(Math.random() * COLORS.length)],
                });
            }
            if (particles.length > 60) particles.splice(0, particles.length - 60);
        };

        const render = () => {
            ctx.clearRect(0, 0, width, height);
            for (let i = particles.length - 1; i >= 0; i--) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;
                p.alpha -= 0.035;
                if (p.alpha <= 0) {
                    particles.splice(i, 1);
                    continue;
                }
                ctx.globalAlpha = p.alpha;
                ctx.fillStyle = p.color;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.globalAlpha = 1;
            animId = requestAnimationFrame(render);
        };

        window.addEventListener('resize', onResize);
        window.addEventListener('mousemove', onMove, { passive: true });
        animId = requestAnimationFrame(render);

        return () => {
            window.removeEventListener('resize', onResize);
            window.removeEventListener('mousemove', onMove);
            cancelAnimationFrame(animId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[9999]"
        />
    );
}
