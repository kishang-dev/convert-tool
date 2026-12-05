import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function GpaCalculator() {
    return (
        <SimpleToolLayout
            toolId="gpa-calculator"
            toolName="GPA Calculator"
            seoTitle="GPA Calculator Online Free — Grade Point Average"
            seoDescription="Calculate your semester GPA from course grades and credits."
            keywords={["gpa calculator","grade point average","college gpa"]}
            heading="GPA Calculator"
            subheading="Enter comma-separated grade points (e.g. 4.0, 3.7, 3.3) to compute GPA."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [grades, setGrades] = useState('4.0, 3.7, 3.3, 3.8');
    const nums = grades.split(',').map((s) => parseFloat(s.trim())).filter((n) => !isNaN(n));
    const gpa = nums.length ? nums.reduce((a, b) => a + b, 0) / nums.length : 0;
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4">
            <input type="text" value={grades} onChange={(e) => setGrades(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" />
            <div className="text-2xl font-extrabold text-[var(--accent)]">GPA: {gpa.toFixed(2)}</div>
        </div>
    );
}
