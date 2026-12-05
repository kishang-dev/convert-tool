import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function AgeCalculator() {
    return (
        <SimpleToolLayout
            toolId="age-calculator"
            toolName="Age Calculator"
            seoTitle="Age Calculator Online Free — Exact Age in Years, Months & Days"
            seoDescription="Calculate your exact age in years, months, and days from your date of birth."
            keywords={["age calculator","birthday calculator","exact age"]}
            heading="Age & Birthday Calculator"
            subheading="Find your exact age from your date of birth."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [dob, setDob] = useState('2000-01-01');
    const diff = Date.now() - new Date(dob).getTime();
    const years = Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25)));
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4">
            <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} className="rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" />
            <div className="text-2xl font-extrabold text-[var(--accent)]">{years} Years Old</div>
        </div>
    );
}
