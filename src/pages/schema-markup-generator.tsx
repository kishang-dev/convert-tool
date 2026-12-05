import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';
import ToolSEOContent from '@/components/ToolSEOContent';
import AdBanner from '@/components/AdBanner';
import { FiCopy, FiCheck } from 'react-icons/fi';

export default function SchemaMarkupGenerator() {
    const [type, setType] = useState<'Organization' | 'Article' | 'FAQPage'>('Organization');
    const [name, setName] = useState('ToolBasketAI');
    const [url, setUrl] = useState('https://toolbasketai.com');
    const [copied, setCopied] = useState(false);

    const schemaObj =
        type === 'Organization'
            ? { '@context': 'https://schema.org', '@type': 'Organization', name, url }
            : type === 'Article'
                ? { '@context': 'https://schema.org', '@type': 'Article', headline: name, url }
                : {
                      '@context': 'https://schema.org',
                      '@type': 'FAQPage',
                      mainEntity: [{ '@type': 'Question', name: `What is ${name}?`, acceptedAnswer: { '@type': 'Answer', text: `${name} is available at ${url}.` } }],
                  };

    const output = `<script type="application/ld+json">\n${JSON.stringify(schemaObj, null, 2)}\n</script>`;

    const copy = () => {
        navigator.clipboard?.writeText(output);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
    };

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col">
            <SEO
                title="JSON-LD Schema Markup Generator Online Free — Rich Snippets"
                description="Generate valid JSON-LD structured data for Organization, Article, and FAQPage schemas to boost Google rich snippets."
                canonical="/schema-markup-generator"
                keywords={['schema markup generator', 'json-ld generator', 'structured data seo']}
                breadcrumbs={[{ name: 'Tools', item: '/tools' }, { name: 'Schema Markup Generator', item: '/schema-markup-generator' }]}
            />
            <Navbar />
            <main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
                <Breadcrumbs items={[{ label: 'Tools', href: '/tools' }, { label: 'Schema Markup Generator', href: '/schema-markup-generator' }]} />
                <AdBanner adFormat="responsive" label="Advertisement" className="my-6" adSlot="2285841467" />
                <h1 className="text-3xl md:text-4xl font-extrabold mt-4 mb-2">JSON-LD Schema Markup Generator</h1>
                <p className="text-[var(--text-muted)] mb-6">Create Google-ready JSON-LD structured data for rich search results.</p>

                <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4">
                    <div className="grid md:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Schema Type</label>
                            <select value={type} onChange={(e) => setType(e.target.value as any)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm">
                                <option value="Organization">Organization</option>
                                <option value="Article">Article</option>
                                <option value="FAQPage">FAQPage</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Name / Headline</label>
                            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">URL</label>
                            <input type="text" value={url} onChange={(e) => setUrl(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" />
                        </div>
                    </div>
                    <div className="flex justify-end">
                        <button onClick={copy} className="px-4 py-2 rounded-lg bg-[var(--accent)] text-white text-sm font-semibold flex items-center gap-2">
                            {copied ? <FiCheck /> : <FiCopy />} {copied ? 'Copied' : 'Copy JSON-LD'}
                        </button>
                    </div>
                    <pre className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-xs font-mono overflow-x-auto">{output}</pre>
                </div>
                <ToolSEOContent toolName="Schema Markup Generator" toolId="schema-markup-generator" />
            </main>
            <Footer />
        </div>
    );
}

