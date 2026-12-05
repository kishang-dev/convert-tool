import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function SpeedConverter() {
    return (
        <SimpleToolLayout
            toolId="speed-converter"
            toolName="Speed Converter"
            seoTitle="Speed Converter — km/h, mph, m/s & Knots"
            seoDescription="Convert speeds between km/h, mph, m/s, and knots."
            keywords={["speed converter","kmh to mph","mph to kmh"]}
            heading="Speed Converter"
            subheading="Convert km/h to mph, m/s, and knots."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [kmh, setKmh] = useState(100);
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-3 text-sm">
            <label className="block text-xs">Kilometers per hour (km/h)</label>
            <input type="number" value={kmh} onChange={(e) => setKmh(Number(e.target.value))} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3" />
            <div className="font-bold">{(kmh * 0.621371).toFixed(2)} mph · {(kmh / 3.6).toFixed(2)} m/s · {(kmh * 0.539957).toFixed(2)} knots</div>
        </div>
    );
}
