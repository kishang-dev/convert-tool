import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function ReverseText() {
    return (
        <SimpleToolLayout
            toolId="reverse-text"
            toolName="Reverse Text Generator"
            seoTitle="Reverse Text & Mirror String Generator Online Free"
            seoDescription="Reverse any text string character-by-character or word-by-word."
            keywords={["reverse text","backwards text","mirror text"]}
            heading="Reverse Text Generator"
            subheading="Flip any text backwards instantly."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [txt, setTxt] = useState('ToolBasketAI');
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-3 text-sm">
            <input type="text" value={txt} onChange={(e) => setTxt(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3" />
            <div className="p-3 rounded-xl bg-[var(--bg)] border border-[var(--border)] font-mono">{txt.split('').reverse().join('')}</div>
        </div>
    );
}
