import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function CssFlexboxPlayground() {
    return (
        <SimpleToolLayout
            toolId="css-flexbox-playground"
            toolName="CSS Flexbox Generator"
            seoTitle="CSS Flexbox Code Generator Online Free"
            seoDescription="Generate CSS Flexbox justify-content and align-items rules."
            keywords={["css flexbox generator","flexbox playground","css flex"]}
            heading="CSS Flexbox Generator"
            subheading="Test justify-content and align-items visually."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [jc, setJc] = useState('center');
    const [ai, setAi] = useState('center');
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-3">
                <select value={jc} onChange={(e) => setJc(e.target.value)} className="rounded-xl bg-[var(--bg)] border border-[var(--border)] p-2">
                    <option value="flex-start">flex-start</option><option value="center">center</option><option value="space-between">space-between</option>
                </select>
                <select value={ai} onChange={(e) => setAi(e.target.value)} className="rounded-xl bg-[var(--bg)] border border-[var(--border)] p-2">
                    <option value="flex-start">flex-start</option><option value="center">center</option><option value="flex-end">flex-end</option>
                </select>
            </div>
            <div className="h-32 rounded-xl bg-[var(--bg)] border border-[var(--border)] flex p-3 gap-2" style={{ justifyContent: jc, alignItems: ai }}>
                <div className="w-10 h-10 rounded bg-[var(--accent)]" /><div className="w-10 h-10 rounded bg-[var(--accent)]" />
            </div>
            <code className="block font-mono text-xs">display: flex; justify-content: {jc}; align-items: {ai};</code>
        </div>
    );
}
