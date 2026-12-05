import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';
import ToolSEOContent from '@/components/ToolSEOContent';
import AdBanner from '@/components/AdBanner';
import { FiCopy, FiCheck } from 'react-icons/fi';

export default function MetaTagGenerator() {
    const [title, setTitle] = useState('ToolBasketAI — Free Online Tools');
    const [description, setDescription] = useState('100+ free online PDF, image, developer, OCR, and SEO tools.');
    const [url, setUrl] = useState('https://toolbasketai.com');
    const [copied, setCopied] = useState(false);

    const code = `<title>${title}</title>
<meta name="description" content="${description}" />
<meta property="og:type" content="website" />
<meta property="og:title" content="${title}" />
<meta property="og:description" content="${description}" />
<meta property="og:url" content="${url}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${title}" />
<meta name="twitter:description" content="${description}" />`;

    const copy = () => {
        navigator.clipboard?.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
    };

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col">
            <SEO
                title="SEO Meta Tag & Open Graph Generator Online Free"
                description="Generate complete HTML SEO meta tags, Open Graph (Facebook/LinkedIn), and Twitter Card tags with a live Google SERP preview."
                canonical="/meta-tag-generator"
                keywords={['meta tag generator', 'open graph generator', 'seo meta tags', 'twitter card generator']}
                breadcrumbs={[{ name: 'Tools', item: '/tools' }, { name: 'Meta Tag Generator', item: '/meta-tag-generator' }]}
            />
            <Navbar />
            <main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
                <Breadcrumbs items={[{ label: 'Tools', href: '/tools' }, { label: 'Meta Tag Generator', href: '/meta-tag-generator' }]} />
                <AdBanner adFormat="responsive" label="Advertisement" className="my-6" adSlot="2285841467" />
                <h1 className="text-3xl md:text-4xl font-extrabold mt-4 mb-2">SEO Meta Tag & Open Graph Generator</h1>
                <p className="text-[var(--text-muted)] mb-6">Create SEO-ready HTML meta tags and Open Graph tags for your website.</p>

                <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Page Title ({title.length}/60)</label>
                            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Canonical URL</label>
                            <input type="text" value={url} onChange={(e) => setUrl(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Meta Description ({description.length}/160)</label>
                        <textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" />
                    </div>
                    <div className="flex justify-end">
                        <button onClick={copy} className="px-4 py-2 rounded-lg bg-[var(--accent)] text-white text-sm font-semibold flex items-center gap-2">
                            {copied ? <FiCheck /> : <FiCopy />} {copied ? 'Copied HTML' : 'Copy Meta Tags'}
                        </button>
                    </div>
                    <pre className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-xs font-mono overflow-x-auto">{code}</pre>
                </div>
                <ToolSEOContent toolName="SEO Meta Tag Generator" toolId="meta-tag-generator" />
            </main>
            <Footer />
        </div>
    );
}

