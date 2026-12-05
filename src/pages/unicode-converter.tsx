import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function UnicodeConverter() {
    return (
        <SimpleToolLayout
            toolId="unicode-converter"
            toolName="Unicode Escape Converter"
            seoTitle="Unicode Escape Sequence Converter Online Free"
            seoDescription="Convert text into JavaScript/JSON \uXXXX Unicode escape sequences."
            keywords={["unicode converter","unicode escape","utf16 escape"]}
            heading="Unicode Escape Converter"
            subheading="Convert characters into \uXXXX Unicode escape sequences."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [txt, setTxt] = useState('ToolBasketAI');
    const out = txt.split('').map((c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0')).join('');
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-3 text-sm">
            <input type="text" value={txt} onChange={(e) => setTxt(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3" />
            <div className="p-3 rounded-xl bg-[var(--bg)] border border-[var(--border)] font-mono text-xs break-all">{out}</div>
        </div>
    );
}
