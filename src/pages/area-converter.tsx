import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function AreaConverter() {
    return (
        <SimpleToolLayout
            toolId="area-converter"
            toolName="Area Converter"
            seoTitle="Area Converter — Sq Meters, Sq Feet & Acres"
            seoDescription="Convert land and room area between square meters, square feet, and acres."
            keywords={["area converter","sq ft to sq m","acres converter"]}
            heading="Area Converter"
            subheading="Convert square meters to square feet and acres."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [sqm, setSqm] = useState(100);
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-3 text-sm">
            <label className="block text-xs">Square Meters (m²)</label>
            <input type="number" value={sqm} onChange={(e) => setSqm(Number(e.target.value))} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3" />
            <div className="font-bold">{(sqm * 10.7639).toFixed(2)} sq ft · {(sqm * 0.000247105).toFixed(5)} acres</div>
        </div>
    );
}
