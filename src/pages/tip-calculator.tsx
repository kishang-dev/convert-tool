import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function TipCalculator() {
    return (
        <SimpleToolLayout
            toolId="tip-calculator"
            toolName="Tip Calculator"
            seoTitle="Tip & Bill Split Calculator Online Free"
            seoDescription="Calculate restaurant tips and split bills evenly among friends."
            keywords={["tip calculator","bill splitter","restaurant tip"]}
            heading="Tip & Bill Split Calculator"
            subheading="Quickly calculate tip amounts and per-person totals."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [bill, setBill] = useState(100);
    const [tip, setTip] = useState(15);
    const [people, setPeople] = useState(2);
    const total = bill * (1 + tip / 100);
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div><label className="block text-xs mb-1">Bill</label><input type="number" value={bill} onChange={(e) => setBill(Number(e.target.value))} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" /></div>
                <div><label className="block text-xs mb-1">Tip (%)</label><input type="number" value={tip} onChange={(e) => setTip(Number(e.target.value))} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" /></div>
                <div><label className="block text-xs mb-1">People</label><input type="number" min={1} value={people} onChange={(e) => setPeople(Math.max(1, Number(e.target.value)))} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" /></div>
            </div>
            <div className="text-xl font-bold">Total: {total.toFixed(2)} · Per Person: {(total / people).toFixed(2)}</div>
        </div>
    );
}
