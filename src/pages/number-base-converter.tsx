import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function NumberBaseConverter() {
    return (
        <SimpleToolLayout
            toolId="number-base-converter"
            toolName="Number Base Converter"
            seoTitle="Binary, Octal, Decimal & Hex Converter Online Free"
            seoDescription="Convert numbers between Binary, Octal, Decimal, and Hexadecimal."
            keywords={["number base converter","decimal to binary","decimal to hex"]}
            heading="Number Base Converter"
            subheading="Convert decimal integers to Binary, Octal, and Hexadecimal."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [dec, setDec] = useState(255);
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-3 font-mono text-sm">
            <input type="number" value={dec} onChange={(e) => setDec(Number(e.target.value))} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3" />
            <div>Binary: <strong>{dec.toString(2)}</strong></div>
            <div>Octal: <strong>{dec.toString(8)}</strong></div>
            <div>Hex: <strong>{dec.toString(16).toUpperCase()}</strong></div>
        </div>
    );
}
