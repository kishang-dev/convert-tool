import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function LineCounter() {
    return (
        <SimpleToolLayout
            toolId="line-counter"
            toolName="Line & Paragraph Counter"
            seoTitle="Line & Paragraph Counter Online Free"
            seoDescription="Count total lines, non-empty lines, and paragraphs in any text."
            keywords={["line counter","paragraph counter","count lines"]}
            heading="Line & Paragraph Counter"
            subheading="Count lines and paragraphs in your text."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [txt, setTxt] = useState('Line 1\nLine 2\n\nLine 3');
    const lines = txt ? txt.split('\n').length : 0;
    const nonEmpty = txt ? txt.split('\n').filter((l) => l.trim()).length : 0;
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-3 text-sm">
            <textarea rows={5} value={txt} onChange={(e) => setTxt(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 font-mono" />
            <div className="font-bold">Total Lines: {lines} · Non-Empty: {nonEmpty}</div>
        </div>
    );
}
