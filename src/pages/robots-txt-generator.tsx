import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';
import ToolSEOContent from '@/components/ToolSEOContent';
import AdBanner from '@/components/AdBanner';
import { FiCopy, FiCheck } from 'react-icons/fi';

export default function RobotsTxtGenerator() {
    const [sitemap, setSitemap] = useState('https://toolbasketai.com/sitemap.xml');
    const [disallow, setDisallow] = useState('/admin/\n/api/\n/private/');
    const [copied, setCopied] = useState(false);

    const output = `User-agent: *\nAllow: /\n${disallow.split('\n').filter(Boolean).map(p => `Disallow: ${p.trim()}`).join('\n')}\n\nSitemap: ${sitemap}`;

    const copy = () => {
        navigator.clipboard?.writeText(output);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
    };

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col">
            <SEO
                title="Robots.txt Generator Online Free — SEO Crawler Rules"
                description="Generate a clean, search-engine-compliant robots.txt file with Disallow rules and Sitemap URL in seconds."
                canonical="/robots-txt-generator"
                keywords={['robots.txt generator', 'seo robots.txt', 'crawler rules generator']}
                breadcrumbs={[{ name: 'Tools', item: '/tools' }, { name: 'Robots.txt Generator', item: '/robots-txt-generator' }]}
            />
            <Navbar />
            <main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
                <Breadcrumbs items={[{ label: 'Tools', href: '/tools' }, { label: 'Robots.txt Generator', href: '/robots-txt-generator' }]} />
                <AdBanner adFormat="responsive" label="Advertisement" className="my-6" adSlot="2285841467" />
                <h1 className="text-3xl md:text-4xl font-extrabold mt-4 mb-2">Robots.txt Generator</h1>
                <p className="text-[var(--text-muted)] mb-6">Create a valid robots.txt file to guide Googlebot and other search crawlers.</p>

                <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Sitemap URL</label>
                        <input type="text" value={sitemap} onChange={(e) => setSitemap(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Disallowed Paths (one per line)</label>
                        <textarea rows={4} value={disallow} onChange={(e) => setDisallow(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm font-mono" />
                    </div>
                    <div className="flex justify-end">
                        <button onClick={copy} className="px-4 py-2 rounded-lg bg-[var(--accent)] text-white text-sm font-semibold flex items-center gap-2">
                            {copied ? <FiCheck /> : <FiCopy />} {copied ? 'Copied' : 'Copy robots.txt'}
                        </button>
                    </div>
                    <pre className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-xs font-mono overflow-x-auto">{output}</pre>
                </div>
                <ToolSEOContent toolName="Robots.txt Generator" toolId="robots-txt-generator" />
            </main>
            <Footer />
        </div>
    );
}

