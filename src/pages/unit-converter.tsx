import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';
import ToolSEOContent from '@/components/ToolSEOContent';
import AdBanner from '@/components/AdBanner';

const UNITS: Record<string, Record<string, number>> = {
    Length: { Meter: 1, Kilometer: 1000, Centimeter: 0.01, Mile: 1609.34, Foot: 0.3048, Inch: 0.0254 },
    Weight: { Kilogram: 1, Gram: 0.001, Pound: 0.453592, Ounce: 0.0283495 },
    Data: { Byte: 1, Kilobyte: 1024, Megabyte: 1048576, Gigabyte: 1073741824 },
};

export default function UnitConverter() {
    const [cat, setCat] = useState<'Length' | 'Weight' | 'Data'>('Length');
    const [val, setVal] = useState(1);
    const keys = Object.keys(UNITS[cat]);
    const [from, setFrom] = useState(keys[0]);
    const [to, setTo] = useState(keys[1]);

    const result = (val * (UNITS[cat][from] || 1)) / (UNITS[cat][to] || 1);

    const changeCat = (c: 'Length' | 'Weight' | 'Data') => {
        setCat(c);
        const k = Object.keys(UNITS[c]);
        setFrom(k[0]);
        setTo(k[1]);
    };

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col">
            <SEO
                title="Universal Unit Converter Online Free — Length, Weight & Data"
                description="Convert units of length, weight, and digital data storage (KB, MB, GB) accurately online for free."
                canonical="/unit-converter"
                keywords={['unit converter', 'length converter', 'weight converter', 'mb to gb converter']}
                breadcrumbs={[{ name: 'Tools', item: '/tools' }, { name: 'Unit Converter', item: '/unit-converter' }]}
            />
            <Navbar />
            <main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
                <Breadcrumbs items={[{ label: 'Tools', href: '/tools' }, { label: 'Unit Converter', href: '/unit-converter' }]} />
                <AdBanner adFormat="responsive" label="Advertisement" className="my-6" adSlot="2285841467" />
                <h1 className="text-3xl md:text-4xl font-extrabold mt-4 mb-2">Universal Unit Converter</h1>
                <p className="text-[var(--text-muted)] mb-6">Convert length, weight, and data storage units instantly.</p>

                <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-5">
                    <div className="flex gap-2">
                        {(['Length', 'Weight', 'Data'] as const).map((c) => (
                            <button key={c} onClick={() => changeCat(c)} className={`px-4 py-2 rounded-xl text-sm font-semibold ${cat === c ? 'bg-[var(--accent)] text-white' : 'border border-[var(--border)]'}`}>{c}</button>
                        ))}
                    </div>
                    <div className="grid sm:grid-cols-3 gap-4 items-end">
                        <div>
                            <label className="block text-xs font-medium mb-1">Value</label>
                            <input type="number" value={val} onChange={(e) => setVal(Number(e.target.value))} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" />
                        </div>
                        <div>
                            <label className="block text-xs font-medium mb-1">From</label>
                            <select value={from} onChange={(e) => setFrom(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm">
                                {keys.map((k) => <option key={k} value={k}>{k}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-medium mb-1">To</label>
                            <select value={to} onChange={(e) => setTo(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm">
                                {keys.map((k) => <option key={k} value={k}>{k}</option>)}
                            </select>
                        </div>
                    </div>
                    <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-xl font-bold text-center">
                        {val} {from} = {Number.isInteger(result) ? result : result.toFixed(6)} {to}
                    </div>
                </div>
                <ToolSEOContent toolName="Unit Converter" toolId="unit-converter" />
            </main>
            <Footer />
        </div>
    );
}
