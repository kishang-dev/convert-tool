import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function WheelSpinner() {
    return (
        <SimpleToolLayout
            toolId="wheel-spinner"
            toolName="Random Name Picker"
            seoTitle="Random Name & Decision Picker Online Free"
            seoDescription="Pick a random winner or item from a list of names."
            keywords={["random name picker","decision picker","winner picker"]}
            heading="Random Name & Decision Picker"
            subheading="Enter options (one per line) and pick one at random."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [list, setList] = useState('Alice\nBob\nCharlie');
    const [pick, setPick] = useState('Alice');
    const choose = () => { const arr = list.split('\n').filter(Boolean); if (arr.length) setPick(arr[Math.floor(Math.random() * arr.length)]); };
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4">
            <textarea rows={4} value={list} onChange={(e) => setList(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" />
            <div className="flex items-center justify-between">
                <div className="text-xl font-bold text-[var(--accent)]">Winner: {pick}</div>
                <button onClick={choose} className="px-5 py-2 rounded-xl bg-[var(--accent)] text-white text-sm font-semibold">Pick Random</button>
            </div>
        </div>
    );
}
