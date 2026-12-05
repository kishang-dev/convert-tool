import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';
import ToolSEOContent from '@/components/ToolSEOContent';
import AdBanner from '@/components/AdBanner';

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

export default function AspectRatioCalculator() {
    const [w, setW] = useState(1920);
    const [h, setH] = useState(1080);
    const d = w > 0 && h > 0 ? gcd(w, h) : 1;

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col">
            <SEO
                title="Aspect Ratio Calculator Online Free — Video & Image Dimensions"
                description="Calculate image and video aspect ratios (16:9, 4:3, 9:16) from pixel width and height."
                canonical="/aspect-ratio-calculator"
                keywords={['aspect ratio calculator', '16:9 calculator', 'screen resolution ratio']}
                breadcrumbs={[{ name: 'Tools', item: '/tools' }, { name: 'Aspect Ratio Calculator', item: '/aspect-ratio-calculator' }]}
            />
            <Navbar />
            <main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
                <Breadcrumbs items={[{ label: 'Tools', href: '/tools' }, { label: 'Aspect Ratio Calculator', href: '/aspect-ratio-calculator' }]} />
                <AdBanner adFormat="responsive" label="Advertisement" className="my-6" adSlot="2285841467" />
                <h1 className="text-3xl md:text-4xl font-extrabold mt-4 mb-2">Aspect Ratio Calculator</h1>
                <p className="text-[var(--text-muted)] mb-6">Find the exact aspect ratio for any width and height in pixels.</p>

                <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Width (px)</label>
                            <input type="number" value={w} onChange={(e) => setW(Number(e.target.value))} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Height (px)</label>
                            <input type="number" value={h} onChange={(e) => setH(Number(e.target.value))} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" />
                        </div>
                    </div>
                    <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-center text-2xl font-extrabold text-[var(--accent)]">
                        {w > 0 && h > 0 ? `${w / d}:${h / d}` : '—'}
                    </div>
                </div>
                <ToolSEOContent toolName="Aspect Ratio Calculator" toolId="aspect-ratio-calculator" />
            </main>
            <Footer />
        </div>
    );
}

