import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';
import ToolSEOContent from '@/components/ToolSEOContent';
import AdBanner from '@/components/AdBanner';
import { FiCopy, FiCheck } from 'react-icons/fi';

export default function MarkdownTableGenerator() {
    const [csv, setCsv] = useState('Name,Role,Status\nAlice,Developer,Active\nBob,Designer,Active');
    const [copied, setCopied] = useState(false);

    const rows = csv.trim().split('\n').map((r) => r.split(',').map((c) => c.trim()));
    const md = rows.length > 0
        ? [
              `| ${rows[0].join(' | ')} |`,
              `| ${rows[0].map(() => '---').join(' | ')} |`,
              ...rows.slice(1).map((r) => `| ${r.join(' | ')} |`),
          ].join('\n')
        : '';

    const copy = () => {
        navigator.clipboard?.writeText(md);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
    };

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col">
            <SEO
                title="Markdown Table Generator Online Free — CSV to Markdown Table"
                description="Convert comma-separated data into clean Markdown tables for GitHub READMEs and documentation."
                canonical="/markdown-table-generator"
                keywords={['markdown table generator', 'csv to markdown', 'github table generator']}
                breadcrumbs={[{ name: 'Tools', item: '/tools' }, { name: 'Markdown Table Generator', item: '/markdown-table-generator' }]}
            />
            <Navbar />
            <main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
                <Breadcrumbs items={[{ label: 'Tools', href: '/tools' }, { label: 'Markdown Table Generator', href: '/markdown-table-generator' }]} />
                <AdBanner adFormat="responsive" label="Advertisement" className="my-6" adSlot="2285841467" />
                <h1 className="text-3xl md:text-4xl font-extrabold mt-4 mb-2">Markdown Table Generator</h1>
                <p className="text-[var(--text-muted)] mb-6">Paste CSV rows to generate a formatted Markdown table.</p>

                <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4">
                    <textarea rows={5} value={csv} onChange={(e) => setCsv(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 font-mono text-sm" />
                    <div className="flex justify-end">
                        <button onClick={copy} className="px-4 py-2 rounded-lg bg-[var(--accent)] text-white text-sm font-semibold flex items-center gap-2">
                            {copied ? <FiCheck /> : <FiCopy />} {copied ? 'Copied' : 'Copy Markdown'}
                        </button>
                    </div>
                    <pre className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-xs font-mono overflow-x-auto">{md}</pre>
                </div>
                <ToolSEOContent toolName="Markdown Table Generator" toolId="markdown-table-generator" />
            </main>
            <Footer />
        </div>
    );
}

