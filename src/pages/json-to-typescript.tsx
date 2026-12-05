import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';
import ToolSEOContent from '@/components/ToolSEOContent';
import AdBanner from '@/components/AdBanner';
import { FiCopy, FiCheck } from 'react-icons/fi';

function jsonToTs(input: string): string {
    try {
        const obj = JSON.parse(input);
        const sample = Array.isArray(obj) ? obj[0] : obj;
        if (!sample || typeof sample !== 'object') return '// Provide a JSON object';
        const lines = Object.entries(sample).map(([k, v]) => {
            const t = Array.isArray(v) ? 'any[]' : v === null ? 'null' : typeof v;
            return `  ${k}: ${t};`;
        });
        return `export interface RootObject {\n${lines.join('\n')}\n}`;
    } catch {
        return '// Invalid JSON';
    }
}

export default function JsonToTypescript() {
    const [json, setJson] = useState('{\n  "id": 1,\n  "name": "ToolBasketAI",\n  "free": true\n}');
    const [copied, setCopied] = useState(false);
    const ts = jsonToTs(json);

    const copy = () => {
        navigator.clipboard?.writeText(ts);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
    };

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col">
            <SEO
                title="JSON to TypeScript Interface Generator Online Free"
                description="Convert JSON objects into clean TypeScript interfaces instantly in your browser."
                canonical="/json-to-typescript"
                keywords={['json to typescript', 'json to ts interface', 'typescript generator']}
                breadcrumbs={[{ name: 'Tools', item: '/tools' }, { name: 'JSON to TypeScript', item: '/json-to-typescript' }]}
            />
            <Navbar />
            <main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
                <Breadcrumbs items={[{ label: 'Tools', href: '/tools' }, { label: 'JSON to TypeScript', href: '/json-to-typescript' }]} />
                <AdBanner adFormat="responsive" label="Advertisement" className="my-6" adSlot="2285841467" />
                <h1 className="text-3xl md:text-4xl font-extrabold mt-4 mb-2">JSON to TypeScript Generator</h1>
                <p className="text-[var(--text-muted)] mb-6">Paste JSON to generate TypeScript interfaces client-side.</p>

                <div className="grid md:grid-cols-2 gap-4 bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6">
                    <textarea rows={10} value={json} onChange={(e) => setJson(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 font-mono text-xs" />
                    <div className="flex flex-col gap-2">
                        <pre className="flex-1 p-3 rounded-xl bg-[var(--bg)] border border-[var(--border)] font-mono text-xs overflow-x-auto">{ts}</pre>
                        <button onClick={copy} className="self-end px-4 py-2 rounded-lg bg-[var(--accent)] text-white text-sm font-semibold flex items-center gap-2">
                            {copied ? <FiCheck /> : <FiCopy />} {copied ? 'Copied' : 'Copy TS'}
                        </button>
                    </div>
                </div>
                <ToolSEOContent toolName="JSON to TypeScript Generator" toolId="json-to-typescript" />
            </main>
            <Footer />
        </div>
    );
}

