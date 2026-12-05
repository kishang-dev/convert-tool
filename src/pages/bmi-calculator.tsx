import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function BmiCalculator() {
    return (
        <SimpleToolLayout
            toolId="bmi-calculator"
            toolName="BMI Calculator"
            seoTitle="BMI Calculator Online Free — Body Mass Index"
            seoDescription="Calculate your Body Mass Index (BMI) using height in cm and weight in kg."
            keywords={["bmi calculator","body mass index","health calculator"]}
            heading="BMI Calculator"
            subheading="Calculate your Body Mass Index (BMI) in seconds."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [w, setW] = useState(70);
    const [h, setH] = useState(175);
    const bmi = h > 0 ? w / Math.pow(h / 100, 2) : 0;
    const cat = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal' : bmi < 30 ? 'Overweight' : 'Obese';
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-xs mb-1">Weight (kg)</label><input type="number" value={w} onChange={(e) => setW(Number(e.target.value))} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" /></div>
                <div><label className="block text-xs mb-1">Height (cm)</label><input type="number" value={h} onChange={(e) => setH(Number(e.target.value))} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" /></div>
            </div>
            <div className="text-2xl font-extrabold text-[var(--accent)]">BMI: {bmi.toFixed(1)} ({cat})</div>
        </div>
    );
}
