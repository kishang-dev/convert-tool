import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function TemperatureConverter() {
    return (
        <SimpleToolLayout
            toolId="temperature-converter"
            toolName="Temperature Converter"
            seoTitle="Temperature Converter — Celsius, Fahrenheit & Kelvin"
            seoDescription="Convert temperatures between Celsius, Fahrenheit, and Kelvin."
            keywords={["temperature converter","celsius to fahrenheit","kelvin converter"]}
            heading="Temperature Converter"
            subheading="Convert Celsius to Fahrenheit and Kelvin instantly."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [c, setC] = useState(25);
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-3 text-sm">
            <label className="block text-xs">Celsius (°C)</label>
            <input type="number" value={c} onChange={(e) => setC(Number(e.target.value))} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3" />
            <div className="font-bold">Fahrenheit: {((c * 9) / 5 + 32).toFixed(2)} °F · Kelvin: {(c + 273.15).toFixed(2)} K</div>
        </div>
    );
}
