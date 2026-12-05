import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';
import ToolSEOContent from '@/components/ToolSEOContent';
import AdBanner from '@/components/AdBanner';

export default function PomodoroTimer() {
    const [seconds, setSeconds] = useState(25 * 60);
    const [running, setRunning] = useState(false);

    useEffect(() => {
        if (!running) return;
        const t = setInterval(() => setSeconds((s) => (s > 0 ? s - 1 : 0)), 1000);
        return () => clearInterval(t);
    }, [running]);

    const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
    const secs = String(seconds % 60).padStart(2, '0');

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col">
            <SEO
                title="Pomodoro Focus Timer Online Free — 25 Minute Study Timer"
                description="Stay productive with our free online Pomodoro timer. Switch between 25-minute focus sessions and 5-minute or 15-minute breaks."
                canonical="/pomodoro-timer"
                keywords={['pomodoro timer', 'focus timer online', '25 minute study timer']}
                breadcrumbs={[{ name: 'Tools', item: '/tools' }, { name: 'Pomodoro Timer', item: '/pomodoro-timer' }]}
            />
            <Navbar />
            <main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
                <Breadcrumbs items={[{ label: 'Tools', href: '/tools' }, { label: 'Pomodoro Timer', href: '/pomodoro-timer' }]} />
                <AdBanner adFormat="responsive" label="Advertisement" className="my-6" adSlot="2285841467" />
                <h1 className="text-3xl md:text-4xl font-extrabold mt-4 mb-2">Pomodoro Focus Timer</h1>
                <p className="text-[var(--text-muted)] mb-6">Boost focus with 25-minute work sprints and timed breaks.</p>

                <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-8 text-center space-y-6">
                    <div className="text-6xl md:text-7xl font-extrabold font-mono text-[var(--accent)]">{mins}:{secs}</div>
                    <div className="flex flex-wrap justify-center gap-3">
                        <button onClick={() => setRunning(!running)} className="px-6 py-2.5 rounded-xl bg-[var(--accent)] text-white font-semibold">{running ? 'Pause' : 'Start'}</button>
                        <button onClick={() => { setRunning(false); setSeconds(25 * 60); }} className="px-4 py-2.5 rounded-xl border border-[var(--border)] text-sm font-semibold">Focus (25m)</button>
                        <button onClick={() => { setRunning(false); setSeconds(5 * 60); }} className="px-4 py-2.5 rounded-xl border border-[var(--border)] text-sm font-semibold">Short Break (5m)</button>
                        <button onClick={() => { setRunning(false); setSeconds(15 * 60); }} className="px-4 py-2.5 rounded-xl border border-[var(--border)] text-sm font-semibold">Long Break (15m)</button>
                    </div>
                </div>
                <ToolSEOContent toolName="Pomodoro Timer" toolId="pomodoro-timer" />
            </main>
            <Footer />
        </div>
    );
}

