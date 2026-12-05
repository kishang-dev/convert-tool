import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';
import ToolSEOContent from '@/components/ToolSEOContent';
import AdBanner from '@/components/AdBanner';
import { FiCopy, FiCheck } from 'react-icons/fi';

function convertJsonToCsv(input: string): string {
    try {
        const arr = JSON.parse(input);
        if (!Array.isArray(arr) || arr.length === 0) return '';
        const headers = Object.keys(arr[0]);
        const rows = arr.map((row) => headers.map((h) => JSON.stringify(row[h] ?? '')).join(','));
        return [headers.join(','), ...rows].join('\n');
    } catch {
        return 'Invalid JSON array';
    }
}

export default function JsonToCsv() {
    const [json, setJson] = useState('[\n  {"name": "Alice", "age": 28},\n  {"name": "Bob", "age": 32}\n]');
    const [copied, setCopied] = useState(false);
    const csv = convertJsonToCsv(json);

    const copy = () => {
        navigator.clipboard?.writeText(csv);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
    };

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col">
            <SEO
                title="JSON to CSV Converter Online Free — Export Excel-Ready CSV"
                description="Convert JSON arrays into clean, Excel-ready CSV data instantly in your browser."
                canonical="/json-to-csv"
                keywords={['json to csv', 'convert json to csv', 'json to excel csv']}
                breadcrumbs={[{ name: 'Tools', item: '/tools' }, { name: 'JSON to CSV', item: '/json-to-csv' }]}
            />
            <Navbar />
            <main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
                <Breadcrumbs items={[{ label: 'Tools', href: '/tools' }, { label: 'JSON to CSV', href: '/json-to-csv' }]} />
                <AdBanner adFormat="responsive" label="Advertisement" className="my-6" adSlot="2285841467" />
                <h1 className="text-3xl md:text-4xl font-extrabold mt-4 mb-2">JSON to CSV Converter</h1>
                <p className="text-[var(--text-muted)] mb-6">Convert JSON arrays to CSV format 100% client-side.</p>

                <div className="grid md:grid-cols-2 gap-4 bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6">
                    <textarea rows={10} value={json} onChange={(e) => setJson(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 font-mono text-xs" />
                    <div className="flex flex-col gap-2">
                        <pre className="flex-1 p-3 rounded-xl bg-[var(--bg)] border border-[var(--border)] font-mono text-xs overflow-x-auto">{csv}</pre>
                        <button onClick={copy} className="self-end px-4 py-2 rounded-lg bg-[var(--accent)] text-white text-sm font-semibold flex items-center gap-2">
                            {copied ? <FiCheck /> : <FiCopy />} {copied ? 'Copied' : 'Copy CSV'}
                        </button>
                    </div>
                </div>
                <ToolSEOContent toolName="JSON to CSV Converter" toolId="json-to-csv" />
            </main>
            <Footer />
        </div>
    );
}

