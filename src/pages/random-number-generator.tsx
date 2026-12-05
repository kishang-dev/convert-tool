import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function RandomNumberGenerator() {
    return (
        <SimpleToolLayout
            toolId="random-number-generator"
            toolName="Random Number Generator"
            seoTitle="Random Number Generator Online Free — Min & Max"
            seoDescription="Generate random integers between any minimum and maximum range."
            keywords={["random number generator","rng","dice roller"]}
            heading="Random Number Generator"
            subheading="Pick a random number between min and max."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [min, setMin] = useState(1);
    const [max, setMax] = useState(100);
    const [val, setVal] = useState(42);
    const roll = () => setVal(Math.floor(Math.random() * (max - min + 1)) + min);
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4 text-center">
            <div className="grid grid-cols-2 gap-4">
                <input type="number" value={min} onChange={(e) => setMin(Number(e.target.value))} className="rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" />
                <input type="number" value={max} onChange={(e) => setMax(Number(e.target.value))} className="rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" />
            </div>
            <div className="text-5xl font-extrabold text-[var(--accent)]">{val}</div>
            <button onClick={roll} className="px-6 py-2.5 rounded-xl bg-[var(--accent)] text-white text-sm font-semibold">Generate</button>
        </div>
    );
}
