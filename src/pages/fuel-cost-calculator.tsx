import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function FuelCostCalculator() {
    return (
        <SimpleToolLayout
            toolId="fuel-cost-calculator"
            toolName="Fuel Cost Calculator"
            seoTitle="Fuel & Trip Cost Calculator Online Free"
            seoDescription="Calculate total fuel needed and trip cost based on distance and mileage."
            keywords={["fuel cost calculator","gas calculator","trip cost"]}
            heading="Fuel & Trip Cost Calculator"
            subheading="Estimate fuel consumption and cost for your road trip."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [dist, setDist] = useState(300);
    const [mpg, setMpg] = useState(30);
    const [price, setPrice] = useState(3.5);
    const cost = mpg > 0 ? (dist / mpg) * price : 0;
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div><label className="block text-xs mb-1">Distance</label><input type="number" value={dist} onChange={(e) => setDist(Number(e.target.value))} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" /></div>
                <div><label className="block text-xs mb-1">Efficiency (km/L or MPG)</label><input type="number" value={mpg} onChange={(e) => setMpg(Number(e.target.value))} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" /></div>
                <div><label className="block text-xs mb-1">Fuel Price</label><input type="number" step="0.1" value={price} onChange={(e) => setPrice(Number(e.target.value))} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" /></div>
            </div>
            <div className="text-xl font-bold">Estimated Trip Cost: {cost.toFixed(2)}</div>
        </div>
    );
}
