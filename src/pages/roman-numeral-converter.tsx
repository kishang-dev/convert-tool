import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function RomanNumeralConverter() {
    return (
        <SimpleToolLayout
            toolId="roman-numeral-converter"
            toolName="Roman Numeral Converter"
            seoTitle="Roman Numeral Converter Online Free — Number to Roman"
            seoDescription="Convert numbers (1-3999) into Roman numerals instantly."
            keywords={["roman numeral converter","number to roman","roman numerals"]}
            heading="Roman Numeral Converter"
            subheading="Convert integers into Roman numerals."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [num, setNum] = useState(2026);
    const toRoman = (n: number) => {
        if (n < 1 || n > 3999) return 'Enter 1 - 3999';
        const map: [number, string][] = [[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
        let res = '';
        for (const [v, s] of map) { while (n >= v) { res += s; n -= v; } }
        return res;
    };
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4">
            <input type="number" min={1} max={3999} value={num} onChange={(e) => setNum(Number(e.target.value))} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" />
            <div className="text-3xl font-extrabold text-[var(--accent)] font-mono">{toRoman(num)}</div>
        </div>
    );
}
