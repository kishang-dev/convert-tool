import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function HtmlEntityEncoder() {
    return (
        <SimpleToolLayout
            toolId="html-entity-encoder"
            toolName="HTML Entity Encoder"
            seoTitle="HTML Entity Encoder & Escaper Online Free"
            seoDescription={'Escape special HTML characters (<, >, &, ") into safe HTML entities.'}
            keywords={["html entity encoder","escape html","html entities"]}
            heading="HTML Entity Encoder"
            subheading="Convert HTML tags into escaped HTML entities."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [txt, setTxt] = useState('<div class="app">Hello & Welcome</div>');
    const enc = txt.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-3 text-sm">
            <textarea rows={3} value={txt} onChange={(e) => setTxt(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 font-mono" />
            <pre className="p-3 rounded-xl bg-[var(--bg)] border border-[var(--border)] font-mono text-xs overflow-x-auto">{enc}</pre>
        </div>
    );
}
