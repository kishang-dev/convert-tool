import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function ElectricityCostCalculator() {
    return (
        <SimpleToolLayout
            toolId="electricity-cost-calculator"
            toolName="Electricity Cost Calculator"
            seoTitle="Electricity & kWh Cost Calculator Online Free"
            seoDescription="Estimate daily and monthly electricity cost for any appliance in watts."
            keywords={["electricity cost calculator","kwh calculator","power cost"]}
            heading="Electricity Cost Calculator"
            subheading="Calculate appliance energy usage and monthly electricity cost."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [watts, setWatts] = useState(1000);
    const [hours, setHours] = useState(4);
    const [rate, setRate] = useState(0.15);
    const monthly = ((watts * hours) / 1000) * 30 * rate;
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div><label className="block text-xs mb-1">Watts</label><input type="number" value={watts} onChange={(e) => setWatts(Number(e.target.value))} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" /></div>
                <div><label className="block text-xs mb-1">Hours/Day</label><input type="number" value={hours} onChange={(e) => setHours(Number(e.target.value))} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" /></div>
                <div><label className="block text-xs mb-1">Rate ($/kWh)</label><input type="number" step="0.01" value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" /></div>
            </div>
            <div className="text-xl font-bold">Estimated Monthly Cost: ${monthly.toFixed(2)}</div>
        </div>
    );
}
