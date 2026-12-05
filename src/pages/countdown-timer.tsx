import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function CountdownTimer() {
    return (
        <SimpleToolLayout
            toolId="countdown-timer"
            toolName="Countdown Timer"
            seoTitle="Online Countdown Timer Free — Minutes & Seconds"
            seoDescription="Set a quick online countdown timer in minutes."
            keywords={["countdown timer","online timer","minute timer"]}
            heading="Online Countdown Timer"
            subheading="Start a quick countdown timer in your browser."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [sec, setSec] = useState(300);
    const [on, setOn] = useState(false);
    React.useEffect(() => { if (!on) return; const t = setInterval(() => setSec((s) => (s > 0 ? s - 1 : 0)), 1000); return () => clearInterval(t); }, [on]);
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 text-center space-y-4">
            <div className="text-5xl font-extrabold font-mono text-[var(--accent)]">{Math.floor(sec / 60)}:{String(sec % 60).padStart(2, '0')}</div>
            <div className="flex justify-center gap-3">
                <button onClick={() => setOn(!on)} className="px-5 py-2 rounded-xl bg-[var(--accent)] text-white text-sm font-semibold">{on ? 'Pause' : 'Start'}</button>
                <button onClick={() => { setOn(false); setSec(300); }} className="px-5 py-2 rounded-xl border border-[var(--border)] text-sm font-semibold">Reset 5m</button>
            </div>
        </div>
    );
}
