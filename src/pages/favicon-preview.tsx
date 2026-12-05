import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function FaviconPreview() {
    return (
        <SimpleToolLayout
            toolId="favicon-preview"
            toolName="Favicon & Tab Previewer"
            seoTitle="Website Favicon & Browser Tab Previewer"
            seoDescription="Preview how your website title appears in a browser tab."
            keywords={["favicon preview","browser tab preview","seo title preview"]}
            heading="Browser Tab Title Previewer"
            subheading="Preview how your page title looks in a browser tab."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [title, setTitle] = useState('ToolBasketAI — 150+ Free Tools');
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4 text-sm">
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3" />
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-t-xl bg-[var(--bg)] border border-[var(--border)] text-xs font-medium max-w-xs truncate">
                <span className="w-3 h-3 rounded-full bg-[var(--accent)] inline-block" /> {title}
            </div>
        </div>
    );
}
