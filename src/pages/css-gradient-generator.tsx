import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';
import ToolSEOContent from '@/components/ToolSEOContent';
import AdBanner from '@/components/AdBanner';
import { FiCopy, FiCheck } from 'react-icons/fi';

export default function CssGradientGenerator() {
    const [c1, setC1] = useState('#6366f1');
    const [c2, setC2] = useState('#ec4899');
    const [angle, setAngle] = useState(135);
    const [copied, setCopied] = useState(false);

    const css = `background: linear-gradient(${angle}deg, ${c1}, ${c2});`;

    const copy = () => {
        navigator.clipboard?.writeText(css);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
    };

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col">
            <SEO
                title="CSS Gradient Generator Online Free — Linear Gradient Maker"
                description="Create smooth CSS linear gradients with custom colors and angles, preview live, and copy CSS code."
                canonical="/css-gradient-generator"
                keywords={['css gradient generator', 'linear gradient maker', 'css background gradient']}
                breadcrumbs={[{ name: 'Tools', item: '/tools' }, { name: 'CSS Gradient Generator', item: '/css-gradient-generator' }]}
            />
            <Navbar />
            <main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
                <Breadcrumbs items={[{ label: 'Tools', href: '/tools' }, { label: 'CSS Gradient Generator', href: '/css-gradient-generator' }]} />
                <AdBanner adFormat="responsive" label="Advertisement" className="my-6" adSlot="2285841467" />
                <h1 className="text-3xl md:text-4xl font-extrabold mt-4 mb-2">CSS Gradient Generator</h1>
                <p className="text-[var(--text-muted)] mb-6">Design custom CSS linear gradients with live preview.</p>

                <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-5">
                    <div className="h-44 rounded-2xl border border-[var(--border)]" style={{ background: `linear-gradient(${angle}deg, ${c1}, ${c2})` }} />
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                        <div>
                            <label className="block text-xs font-medium mb-1">Color 1</label>
                            <input type="color" value={c1} onChange={(e) => setC1(e.target.value)} className="w-full h-10 rounded-lg cursor-pointer" />
                        </div>
                        <div>
                            <label className="block text-xs font-medium mb-1">Color 2</label>
                            <input type="color" value={c2} onChange={(e) => setC2(e.target.value)} className="w-full h-10 rounded-lg cursor-pointer" />
                        </div>
                        <div>
                            <label className="block text-xs font-medium mb-1">Angle: {angle}°</label>
                            <input type="range" min={0} max={360} value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="w-full" />
                        </div>
                    </div>
                    <div className="flex items-center gap-3 bg-[var(--bg)] border border-[var(--border)] rounded-xl p-4">
                        <code className="flex-1 font-mono text-sm">{css}</code>
                        <button onClick={copy} className="px-3 py-2 rounded-lg bg-[var(--accent)] text-white text-sm font-semibold flex items-center gap-1.5">
                            {copied ? <FiCheck /> : <FiCopy />} {copied ? 'Copied' : 'Copy'}
                        </button>
                    </div>
                </div>
                <ToolSEOContent toolName="CSS Gradient Generator" toolId="css-gradient-generator" />
            </main>
            <Footer />
        </div>
    );
}

