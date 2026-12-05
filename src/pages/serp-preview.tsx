import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function SerpPreview() {
    return (
        <SimpleToolLayout
            toolId="serp-preview"
            toolName="Google SERP Preview"
            seoTitle="Google SERP Snippet Preview Tool Online Free"
            seoDescription="Preview how your title tag and meta description appear in Google Search results."
            keywords={["serp preview","google snippet preview","seo title length"]}
            heading="Google SERP Snippet Preview"
            subheading="Check title and meta description length for Google Search."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [title, setTitle] = useState('ToolBasketAI — Free Online PDF, SEO & Dev Tools');
    const [desc, setDesc] = useState('150+ free online tools for PDFs, images, developers, and SEO. Fast, private, and no registration required.');
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4 text-sm">
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3" />
            <textarea rows={2} value={desc} onChange={(e) => setDesc(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3" />
            <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)] space-y-1">
                <div className="text-xs text-[var(--text-muted)]">https://toolbasketai.com</div>
                <div className="text-lg font-semibold text-blue-500">{title}</div>
                <div className="text-xs text-[var(--text-muted)]">{desc}</div>
            </div>
        </div>
    );
}
