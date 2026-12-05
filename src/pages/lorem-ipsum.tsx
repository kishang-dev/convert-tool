import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';
import ToolSEOContent from '@/components/ToolSEOContent';
import AdBanner from '@/components/AdBanner';
import { FiCopy, FiCheck } from 'react-icons/fi';

const SAMPLE = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.';

export default function LoremIpsum() {
    const [count, setCount] = useState(3);
    const [copied, setCopied] = useState(false);
    const output = Array.from({ length: count }, () => SAMPLE).join('\n\n');

    const copy = () => {
        navigator.clipboard?.writeText(output);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
    };

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col">
            <SEO
                title="Lorem Ipsum Generator Online Free — Placeholder Text"
                description="Generate clean Lorem Ipsum placeholder text paragraphs for web design, mockups, and typography testing."
                canonical="/lorem-ipsum"
                keywords={['lorem ipsum generator', 'placeholder text generator', 'dummy text']}
                breadcrumbs={[{ name: 'Tools', item: '/tools' }, { name: 'Lorem Ipsum Generator', item: '/lorem-ipsum' }]}
            />
            <Navbar />
            <main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
                <Breadcrumbs items={[{ label: 'Tools', href: '/tools' }, { label: 'Lorem Ipsum Generator', href: '/lorem-ipsum' }]} />
                <AdBanner adFormat="responsive" label="Advertisement" className="my-6" adSlot="2285841467" />
                <h1 className="text-3xl md:text-4xl font-extrabold mt-4 mb-2">Lorem Ipsum Generator</h1>
                <p className="text-[var(--text-muted)] mb-6">Generate placeholder text paragraphs for your designs and layouts.</p>

                <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4">
                    <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <label className="text-sm font-medium">Paragraphs:</label>
                            <input type="number" min={1} max={20} value={count} onChange={(e) => setCount(Math.max(1, Math.min(20, Number(e.target.value))))} className="w-20 rounded-lg bg-[var(--bg)] border border-[var(--border)] p-2 text-sm" />
                        </div>
                        <button onClick={copy} className="px-4 py-2 rounded-lg bg-[var(--accent)] text-white text-sm font-semibold flex items-center gap-2">
                            {copied ? <FiCheck /> : <FiCopy />} {copied ? 'Copied' : 'Copy Text'}
                        </button>
                    </div>
                    <textarea rows={8} readOnly value={output} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-4 text-sm" />
                </div>
                <ToolSEOContent toolName="Lorem Ipsum Generator" toolId="lorem-ipsum" />
            </main>
            <Footer />
        </div>
    );
}

