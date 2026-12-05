import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function KeywordDensityChecker() {
    return (
        <SimpleToolLayout
            toolId="keyword-density-checker"
            toolName="Keyword Density Checker"
            seoTitle="SEO Keyword Density Checker Online Free"
            seoDescription="Analyze top keywords and word frequency in your article or blog post."
            keywords={["keyword density checker","seo keyword analyzer","word frequency"]}
            heading="SEO Keyword Density Checker"
            subheading="Find the most frequent words in your content."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [txt, setTxt] = useState('SEO tools help SEO writers optimize content for search engines.');
    const counts: Record<string, number> = {};
    txt.toLowerCase().match(/\b[a-z]{3,}\b/g)?.forEach((w) => { counts[w] = (counts[w] || 0) + 1; });
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6);
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4 text-sm">
            <textarea rows={4} value={txt} onChange={(e) => setTxt(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3" />
            <div className="flex flex-wrap gap-2">{top.map(([w, c]) => <span key={w} className="px-3 py-1 rounded-lg bg-[var(--bg)] border border-[var(--border)] font-mono text-xs">{w}: {c}</span>)}</div>
        </div>
    );
}
