import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function Stopwatch() {
    return (
        <SimpleToolLayout
            toolId="stopwatch"
            toolName="Online Stopwatch"
            seoTitle="Online Precision Stopwatch Free"
            seoDescription="Measure elapsed time accurately with our free online stopwatch."
            keywords={["online stopwatch","stopwatch timer","elapsed time"]}
            heading="Online Stopwatch"
            subheading="Track elapsed time in seconds."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [sec, setSec] = useState(0);
    const [on, setOn] = useState(false);
    React.useEffect(() => { if (!on) return; const t = setInterval(() => setSec((s) => s + 1), 1000); return () => clearInterval(t); }, [on]);
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 text-center space-y-4">
            <div className="text-5xl font-extrabold font-mono text-[var(--accent)]">{sec}s</div>
            <div className="flex justify-center gap-3">
                <button onClick={() => setOn(!on)} className="px-5 py-2 rounded-xl bg-[var(--accent)] text-white text-sm font-semibold">{on ? 'Stop' : 'Start'}</button>
                <button onClick={() => { setOn(false); setSec(0); }} className="px-5 py-2 rounded-xl border border-[var(--border)] text-sm font-semibold">Reset</button>
            </div>
        </div>
    );
}
