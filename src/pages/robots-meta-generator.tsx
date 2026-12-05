import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function RobotsMetaGenerator() {
    return (
        <SimpleToolLayout
            toolId="robots-meta-generator"
            toolName="Robots Meta Tag Generator"
            seoTitle="Robots Meta Tag Generator Online Free"
            seoDescription={'Generate <meta name="robots"> tags for index/noindex and follow/nofollow.'}
            keywords={["robots meta tag","noindex generator","seo meta robots"]}
            heading="Robots Meta Tag Generator"
            subheading="Configure index and follow directives for search engines."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [idx, setIdx] = useState('index');
    const [fol, setFol] = useState('follow');
    const tag = `<meta name="robots" content="${idx}, ${fol}" />`;
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-3">
                <select value={idx} onChange={(e) => setIdx(e.target.value)} className="rounded-xl bg-[var(--bg)] border border-[var(--border)] p-2"><option value="index">index</option><option value="noindex">noindex</option></select>
                <select value={fol} onChange={(e) => setFol(e.target.value)} className="rounded-xl bg-[var(--bg)] border border-[var(--border)] p-2"><option value="follow">follow</option><option value="nofollow">nofollow</option></select>
            </div>
            <pre className="p-3 rounded-xl bg-[var(--bg)] border border-[var(--border)] font-mono text-xs">{tag}</pre>
        </div>
    );
}
