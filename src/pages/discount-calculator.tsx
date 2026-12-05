import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function DiscountCalculator() {
    return (
        <SimpleToolLayout
            toolId="discount-calculator"
            toolName="Discount Calculator"
            seoTitle="Discount & Sale Price Calculator Online Free"
            seoDescription="Calculate final sale price and savings from any discount percentage."
            keywords={["discount calculator","sale price calculator","percent off"]}
            heading="Discount & Sale Price Calculator"
            subheading="Find out how much you save on any sale."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [price, setPrice] = useState(120);
    const [disc, setDisc] = useState(25);
    const saved = price * (disc / 100);
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-xs mb-1">Original Price</label><input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" /></div>
                <div><label className="block text-xs mb-1">Discount (%)</label><input type="number" value={disc} onChange={(e) => setDisc(Number(e.target.value))} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" /></div>
            </div>
            <div className="text-xl font-bold">Final Price: {(price - saved).toFixed(2)} (You save {saved.toFixed(2)})</div>
        </div>
    );
}
