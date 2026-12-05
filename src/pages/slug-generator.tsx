import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';
import ToolSEOContent from '@/components/ToolSEOContent';
import AdBanner from '@/components/AdBanner';
import { FiCopy, FiCheck } from 'react-icons/fi';

export default function SlugGenerator() {
    const [input, setInput] = useState('10 Best Free Online PDF & SEO Tools in 2026!');
    const [copied, setCopied] = useState(false);

    const slug = input
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');

    const copy = () => {
        navigator.clipboard?.writeText(slug);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
    };

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col">
            <SEO
                title="SEO URL Slug Generator Online Free — Clean Permalinks"
                description="Convert any title or headline into a clean, SEO-friendly URL slug instantly. Remove special characters and format permalinks for WordPress, Next.js, and blogs."
                canonical="/slug-generator"
                keywords={['slug generator', 'url slug generator', 'seo friendly url', 'permalink generator']}
                breadcrumbs={[{ name: 'Tools', item: '/tools' }, { name: 'Slug Generator', item: '/slug-generator' }]}
            />
            <Navbar />
            <main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
                <Breadcrumbs items={[{ label: 'Tools', href: '/tools' }, { label: 'Slug Generator', href: '/slug-generator' }]} />
                <AdBanner adFormat="responsive" label="Advertisement" className="my-6" adSlot="2285841467" />
                <h1 className="text-3xl md:text-4xl font-extrabold mt-4 mb-2">SEO URL Slug Generator</h1>
                <p className="text-[var(--text-muted)] mb-6">Turn any article title or heading into a clean, search-engine-friendly URL slug.</p>

                <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Input Title</label>
                        <input type="text" value={input} onChange={(e) => setInput(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" />
                    </div>
                    <div className="flex items-center gap-3 bg-[var(--bg)] border border-[var(--border)] rounded-xl p-4">
                        <code className="flex-1 font-mono text-sm break-all">{slug}</code>
                        <button onClick={copy} className="px-3 py-2 rounded-lg bg-[var(--accent)] text-white text-sm font-semibold flex items-center gap-1.5">
                            {copied ? <FiCheck /> : <FiCopy />} {copied ? 'Copied' : 'Copy'}
                        </button>
                    </div>
                </div>
                <ToolSEOContent toolName="URL Slug Generator" toolId="slug-generator" />
            </main>
            <Footer />
        </div>
    );
}

