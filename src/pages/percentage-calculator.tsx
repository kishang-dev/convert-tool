import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';
import ToolSEOContent from '@/components/ToolSEOContent';
import AdBanner from '@/components/AdBanner';

export default function PercentageCalculator() {
    const [pct, setPct] = useState(20);
    const [val, setVal] = useState(250);
    const result = (pct / 100) * val;

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col">
            <SEO
                title="Percentage Calculator Online Free — Fast % & Discount Math"
                description="Calculate percentages, discounts, and percentage increases or decreases online for free."
                canonical="/percentage-calculator"
                keywords={['percentage calculator', 'discount calculator', 'percent of number']}
                breadcrumbs={[{ name: 'Tools', item: '/tools' }, { name: 'Percentage Calculator', item: '/percentage-calculator' }]}
            />
            <Navbar />
            <main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
                <Breadcrumbs items={[{ label: 'Tools', href: '/tools' }, { label: 'Percentage Calculator', href: '/percentage-calculator' }]} />
                <AdBanner adFormat="responsive" label="Advertisement" className="my-6" adSlot="2285841467" />
                <h1 className="text-3xl md:text-4xl font-extrabold mt-4 mb-2">Percentage Calculator</h1>
                <p className="text-[var(--text-muted)] mb-6">Quickly compute what X% of Y equals.</p>

                <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-medium mb-1">Percentage (%)</label>
                            <input type="number" value={pct} onChange={(e) => setPct(Number(e.target.value))} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" />
                        </div>
                        <div>
                            <label className="block text-xs font-medium mb-1">Of Value</label>
                            <input type="number" value={val} onChange={(e) => setVal(Number(e.target.value))} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" />
                        </div>
                    </div>
                    <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-center text-2xl font-extrabold text-[var(--accent)]">
                        {pct}% of {val} = {Number.isInteger(result) ? result : result.toFixed(4)}
                    </div>
                </div>
                <ToolSEOContent toolName="Percentage Calculator" toolId="percentage-calculator" />
            </main>
            <Footer />
        </div>
    );
}

