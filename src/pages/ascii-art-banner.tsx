import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function AsciiArtBanner() {
    return (
        <SimpleToolLayout
            toolId="ascii-art-banner"
            toolName="ASCII Banner Generator"
            seoTitle="Text to ASCII Box Banner Generator Online Free"
            seoDescription="Wrap any text in a clean ASCII box banner for code comments and READMEs."
            keywords={["ascii banner","text box generator","code comment banner"]}
            heading="ASCII Box Banner Generator"
            subheading="Create clean ASCII comment banners for your code."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [txt, setTxt] = useState('ToolBasketAI');
    const line = '+' + '-'.repeat(txt.length + 2) + '+';
    const box = `${line}\n| ${txt} |\n${line}`;
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-3 text-sm">
            <input type="text" value={txt} onChange={(e) => setTxt(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3" />
            <pre className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)] font-mono text-xs">{box}</pre>
        </div>
    );
}
