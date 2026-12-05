import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';
import ToolSEOContent from '@/components/ToolSEOContent';
import AdBanner from '@/components/AdBanner';
import { FiCopy, FiCheck } from 'react-icons/fi';

export default function SitemapGenerator() {
    const [urls, setUrls] = useState('https://toolbasketai.com/\nhttps://toolbasketai.com/tools\nhttps://toolbasketai.com/blog');
    const [freq, setFreq] = useState('weekly');
    const [priority, setPriority] = useState('0.8');
    const [copied, setCopied] = useState(false);

    const today = new Date().toISOString().split('T')[0];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
        .split('\n')
        .filter(Boolean)
        .map((u) => `  <url>\n    <loc>${u.trim()}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`)
        .join('\n')}\n</urlset>`;

    const copy = () => {
        navigator.clipboard?.writeText(xml);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
    };

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col">
            <SEO
                title="XML Sitemap Generator Online Free — SEO Sitemap Builder"
                description="Generate valid XML sitemaps for Google Search Console and Bing Webmaster Tools. Paste your URLs and export sitemap.xml instantly."
                canonical="/sitemap-generator"
                keywords={['xml sitemap generator', 'sitemap.xml builder', 'seo sitemap tool']}
                breadcrumbs={[{ name: 'Tools', item: '/tools' }, { name: 'XML Sitemap Generator', item: '/sitemap-generator' }]}
            />
            <Navbar />
            <main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
                <Breadcrumbs items={[{ label: 'Tools', href: '/tools' }, { label: 'XML Sitemap Generator', href: '/sitemap-generator' }]} />
                <AdBanner adFormat="responsive" label="Advertisement" className="my-6" adSlot="2285841467" />
                <h1 className="text-3xl md:text-4xl font-extrabold mt-4 mb-2">XML Sitemap Generator</h1>
                <p className="text-[var(--text-muted)] mb-6">Build a valid XML sitemap for your website in seconds.</p>

                <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">URLs (one per line)</label>
                        <textarea rows={5} value={urls} onChange={(e) => setUrls(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm font-mono" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Change Frequency</label>
                            <select value={freq} onChange={(e) => setFreq(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm">
                                <option value="daily">daily</option>
                                <option value="weekly">weekly</option>
                                <option value="monthly">monthly</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Priority</label>
                            <select value={priority} onChange={(e) => setPriority(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm">
                                <option value="1.0">1.0</option>
                                <option value="0.8">0.8</option>
                                <option value="0.5">0.5</option>
                            </select>
                        </div>
                    </div>
                    <div className="flex justify-end">
                        <button onClick={copy} className="px-4 py-2 rounded-lg bg-[var(--accent)] text-white text-sm font-semibold flex items-center gap-2">
                            {copied ? <FiCheck /> : <FiCopy />} {copied ? 'Copied XML' : 'Copy sitemap.xml'}
                        </button>
                    </div>
                    <pre className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-xs font-mono overflow-x-auto">{xml}</pre>
                </div>
                <ToolSEOContent toolName="XML Sitemap Generator" toolId="sitemap-generator" />
            </main>
            <Footer />
        </div>
    );
}

