import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function CompoundInterestCalculator() {
    return (
        <SimpleToolLayout
            toolId="compound-interest-calculator"
            toolName="Compound Interest Calculator"
            seoTitle="Compound Interest Calculator Online Free — Investment Growth"
            seoDescription="Calculate compound interest and future investment value over time."
            keywords={["compound interest calculator","investment calculator","interest calculator"]}
            heading="Compound Interest Calculator"
            subheading="Estimate investment growth with annual compounding."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [p, setP] = useState(10000);
    const [r, setR] = useState(8);
    const [t, setT] = useState(10);
    const total = p * Math.pow(1 + r / 100, t);
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div><label className="block text-xs mb-1">Principal</label><input type="number" value={p} onChange={(e) => setP(Number(e.target.value))} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" /></div>
                <div><label className="block text-xs mb-1">Rate (%)</label><input type="number" value={r} onChange={(e) => setR(Number(e.target.value))} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" /></div>
                <div><label className="block text-xs mb-1">Years</label><input type="number" value={t} onChange={(e) => setT(Number(e.target.value))} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" /></div>
            </div>
            <div className="text-2xl font-extrabold text-[var(--accent)]">Future Value: {total.toFixed(2)}</div>
        </div>
    );
}
