import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function MailtoLinkGenerator() {
    return (
        <SimpleToolLayout
            toolId="mailto-link-generator"
            toolName="Mailto Link Generator"
            seoTitle="HTML Mailto Link Generator Online Free"
            seoDescription="Create HTML mailto links with pre-filled subject and body."
            keywords={["mailto generator","html email link","mailto link"]}
            heading="HTML Mailto Link Generator"
            subheading="Build a mailto: link with subject and body."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [email, setEmail] = useState('hello@toolbasketai.com');
    const [sub, setSub] = useState('Inquiry');
    const link = `mailto:${email}?subject=${encodeURIComponent(sub)}`;
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-3 text-sm">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3" />
            <input type="text" value={sub} onChange={(e) => setSub(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3" />
            <div className="p-3 rounded-xl bg-[var(--bg)] border border-[var(--border)] font-mono text-xs break-all">{link}</div>
        </div>
    );
}
