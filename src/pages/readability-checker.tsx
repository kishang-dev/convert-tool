import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function ReadabilityChecker() {
    return (
        <SimpleToolLayout
            toolId="readability-checker"
            toolName="Readability Checker"
            seoTitle="Readability & Average Word Length Checker"
            seoDescription="Check average sentence length and word length for clearer SEO writing."
            keywords={["readability checker","sentence length","seo writing tool"]}
            heading="Readability Checker"
            subheading="Measure average words per sentence for clearer writing."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [txt, setTxt] = useState('Short sentences are easy to read. They improve user engagement and SEO.');
    const words = txt.trim() ? txt.trim().split(/\s+/).length : 0;
    const sents = txt.trim() ? txt.split(/[.!?]+/).filter(Boolean).length : 1;
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4 text-sm">
            <textarea rows={4} value={txt} onChange={(e) => setTxt(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3" />
            <div className="font-bold">Avg Words/Sentence: {(words / Math.max(1, sents)).toFixed(1)}</div>
        </div>
    );
}
