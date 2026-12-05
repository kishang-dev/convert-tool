import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';
import ToolSEOContent from '@/components/ToolSEOContent';
import AdBanner from '@/components/AdBanner';
import { FiCopy, FiCheck } from 'react-icons/fi';

export default function CssBoxShadow() {
    const [x, setX] = useState(0);
    const [y, setY] = useState(12);
    const [blur, setBlur] = useState(28);
    const [spread, setSpread] = useState(-4);
    const [copied, setCopied] = useState(false);

    const shadow = `${x}px ${y}px ${blur}px ${spread}px rgba(0, 0, 0, 0.25)`;
    const css = `box-shadow: ${shadow};`;

    const copy = () => {
        navigator.clipboard?.writeText(css);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
    };

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col">
            <SEO
                title="CSS Box Shadow Generator Online Free — Live Shadow Preview"
                description="Create smooth CSS box-shadow effects visually with sliders for X/Y offset, blur, and spread."
                canonical="/css-box-shadow"
                keywords={['css box shadow generator', 'box shadow maker', 'css shadow']}
                breadcrumbs={[{ name: 'Tools', item: '/tools' }, { name: 'CSS Box Shadow Generator', item: '/css-box-shadow' }]}
            />
            <Navbar />
            <main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
                <Breadcrumbs items={[{ label: 'Tools', href: '/tools' }, { label: 'CSS Box Shadow Generator', href: '/css-box-shadow' }]} />
                <AdBanner adFormat="responsive" label="Advertisement" className="my-6" adSlot="2285841467" />
                <h1 className="text-3xl md:text-4xl font-extrabold mt-4 mb-2">CSS Box Shadow Generator</h1>
                <p className="text-[var(--text-muted)] mb-6">Adjust offset, blur, and spread to generate clean CSS box shadows.</p>

                <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-6">
                    <div className="h-44 rounded-2xl bg-[var(--bg)] flex items-center justify-center">
                        <div className="w-36 h-24 rounded-xl bg-[var(--surface)] border border-[var(--border)]" style={{ boxShadow: shadow }} />
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                        <div><label>X Offset: {x}px</label><input type="range" min={-50} max={50} value={x} onChange={(e) => setX(Number(e.target.value))} className="w-full" /></div>
                        <div><label>Y Offset: {y}px</label><input type="range" min={-50} max={50} value={y} onChange={(e) => setY(Number(e.target.value))} className="w-full" /></div>
                        <div><label>Blur: {blur}px</label><input type="range" min={0} max={100} value={blur} onChange={(e) => setBlur(Number(e.target.value))} className="w-full" /></div>
                        <div><label>Spread: {spread}px</label><input type="range" min={-30} max={50} value={spread} onChange={(e) => setSpread(Number(e.target.value))} className="w-full" /></div>
                    </div>
                    <div className="flex items-center gap-3 bg-[var(--bg)] border border-[var(--border)] rounded-xl p-4">
                        <code className="flex-1 font-mono text-sm">{css}</code>
                        <button onClick={copy} className="px-3 py-2 rounded-lg bg-[var(--accent)] text-white text-sm font-semibold flex items-center gap-1.5">
                            {copied ? <FiCheck /> : <FiCopy />} {copied ? 'Copied' : 'Copy'}
                        </button>
                    </div>
                </div>
                <ToolSEOContent toolName="CSS Box Shadow Generator" toolId="css-box-shadow" />
            </main>
            <Footer />
        </div>
    );
}

