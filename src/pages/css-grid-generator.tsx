import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function CssGridGenerator() {
    return (
        <SimpleToolLayout
            toolId="css-grid-generator"
            toolName="CSS Grid Generator"
            seoTitle="CSS Grid Layout Generator Online Free"
            seoDescription="Generate CSS Grid template-columns and gap rules."
            keywords={["css grid generator","grid layout css","css grid"]}
            heading="CSS Grid Generator"
            subheading="Configure columns and gap to generate CSS Grid code."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [cols, setCols] = useState(3);
    const [gap, setGap] = useState(16);
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-3">
                <div><label className="block text-xs mb-1">Columns: {cols}</label><input type="range" min={1} max={6} value={cols} onChange={(e) => setCols(Number(e.target.value))} className="w-full" /></div>
                <div><label className="block text-xs mb-1">Gap: {gap}px</label><input type="range" min={0} max={32} value={gap} onChange={(e) => setGap(Number(e.target.value))} className="w-full" /></div>
            </div>
            <code className="block font-mono text-xs">display: grid; grid-template-columns: repeat({cols}, 1fr); gap: {gap}px;</code>
        </div>
    );
}
