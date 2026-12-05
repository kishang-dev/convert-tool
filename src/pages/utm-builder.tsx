import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function UtmBuilder() {
    return (
        <SimpleToolLayout
            toolId="utm-builder"
            toolName="UTM Link Builder"
            seoTitle="Google Analytics UTM Link Builder Online Free"
            seoDescription="Build campaign tracking URLs with utm_source, utm_medium, and utm_campaign."
            keywords={["utm builder","campaign url builder","google analytics utm"]}
            heading="UTM Campaign URL Builder"
            subheading="Create trackable marketing URLs for Google Analytics."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [url, setUrl] = useState('https://toolbasketai.com');
    const [src, setSrc] = useState('newsletter');
    const [med, setMed] = useState('email');
    const out = `${url}?utm_source=${encodeURIComponent(src)}&utm_medium=${encodeURIComponent(med)}`;
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-3 text-sm">
            <input type="text" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="URL" className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3" />
            <div className="grid grid-cols-2 gap-3">
                <input type="text" value={src} onChange={(e) => setSrc(e.target.value)} placeholder="utm_source" className="rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3" />
                <input type="text" value={med} onChange={(e) => setMed(e.target.value)} placeholder="utm_medium" className="rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3" />
            </div>
            <div className="p-3 rounded-xl bg-[var(--bg)] border border-[var(--border)] font-mono text-xs break-all">{out}</div>
        </div>
    );
}
