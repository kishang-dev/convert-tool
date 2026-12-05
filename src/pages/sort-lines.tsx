import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function SortLines() {
    return (
        <SimpleToolLayout
            toolId="sort-lines"
            toolName="Sort Lines Alphabetically"
            seoTitle="Sort Text Lines Alphabetically Online Free"
            seoDescription="Sort any list of text lines A-Z or Z-A in one click."
            keywords={["sort lines","alphabetize list","sort text"]}
            heading="Alphabetical Line Sorter"
            subheading="Sort text lines alphabetically A-Z."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [txt, setTxt] = useState('zebra\napple\nmango');
    const sorted = txt.split('\n').sort().join('\n');
    return (
        <div className="grid md:grid-cols-2 gap-4 bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 text-sm">
            <textarea rows={6} value={txt} onChange={(e) => setTxt(e.target.value)} className="rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 font-mono" />
            <textarea rows={6} readOnly value={sorted} className="rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 font-mono" />
        </div>
    );
}
