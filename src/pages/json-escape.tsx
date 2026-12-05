import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function JsonEscape() {
    return (
        <SimpleToolLayout
            toolId="json-escape"
            toolName="JSON String Escaper"
            seoTitle="JSON String Escape & Unescape Online Free"
            seoDescription="Escape quotes, newlines, and backslashes for valid JSON strings."
            keywords={["json escape","json string escaper","escape json"]}
            heading="JSON String Escaper"
            subheading="Escape any text into a valid JSON string literal."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [txt, setTxt] = useState('Line 1\n"Quoted"');
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-3 text-sm">
            <textarea rows={4} value={txt} onChange={(e) => setTxt(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 font-mono" />
            <pre className="p-3 rounded-xl bg-[var(--bg)] border border-[var(--border)] font-mono text-xs overflow-x-auto">{JSON.stringify(txt)}</pre>
        </div>
    );
}
