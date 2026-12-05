import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function CssBorderRadius() {
    return (
        <SimpleToolLayout
            toolId="css-border-radius"
            toolName="CSS Border Radius Generator"
            seoTitle="CSS Border Radius Generator Online Free"
            seoDescription="Visually adjust CSS border-radius corners and copy the CSS."
            keywords={["css border radius","border radius generator","rounded corners css"]}
            heading="CSS Border Radius Generator"
            subheading="Preview and copy CSS border-radius values."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [r, setR] = useState(24);
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4 text-center">
            <div className="w-32 h-32 mx-auto bg-[var(--accent)]" style={{ borderRadius: `${r}px` }} />
            <input type="range" min={0} max={64} value={r} onChange={(e) => setR(Number(e.target.value))} className="w-full" />
            <code className="block font-mono text-sm">border-radius: {r}px;</code>
        </div>
    );
}
