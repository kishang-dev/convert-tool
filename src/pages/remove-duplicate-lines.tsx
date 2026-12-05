import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function RemoveDuplicateLines() {
    return (
        <SimpleToolLayout
            toolId="remove-duplicate-lines"
            toolName="Remove Duplicate Lines"
            seoTitle="Remove Duplicate Lines Online Free — Clean Text Lists"
            seoDescription="Deduplicate text lists and remove repeated lines instantly."
            keywords={["remove duplicate lines","deduplicate list","unique lines"]}
            heading="Remove Duplicate Lines"
            subheading="Paste lines to remove all duplicate entries."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [txt, setTxt] = useState('apple\nbanana\napple\norange');
    const unique = Array.from(new Set(txt.split('\n'))).join('\n');
    return (
        <div className="grid md:grid-cols-2 gap-4 bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 text-sm">
            <textarea rows={6} value={txt} onChange={(e) => setTxt(e.target.value)} className="rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 font-mono" />
            <textarea rows={6} readOnly value={unique} className="rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 font-mono" />
        </div>
    );
}
