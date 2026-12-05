import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';
import ToolSEOContent from '@/components/ToolSEOContent';
import AdBanner from '@/components/AdBanner';

export default function BinaryTextConverter() {
    const [text, setText] = useState('Hello');
    const binary = text.split('').map((c) => c.charCodeAt(0).toString(2).padStart(8, '0')).join(' ');
    const hex = text.split('').map((c) => c.charCodeAt(0).toString(16).padStart(2, '0')).join(' ');

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col">
            <SEO
                title="Binary & Hex Text Converter Online Free"
                description="Convert plain text to binary (0101) and hexadecimal (Hex) codes instantly in your browser."
                canonical="/binary-text-converter"
                keywords={['binary converter', 'text to binary', 'text to hex']}
                breadcrumbs={[{ name: 'Tools', item: '/tools' }, { name: 'Binary & Hex Converter', item: '/binary-text-converter' }]}
            />
            <Navbar />
            <main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
                <Breadcrumbs items={[{ label: 'Tools', href: '/tools' }, { label: 'Binary & Hex Converter', href: '/binary-text-converter' }]} />
                <AdBanner adFormat="responsive" label="Advertisement" className="my-6" adSlot="2285841467" />
                <h1 className="text-3xl md:text-4xl font-extrabold mt-4 mb-2">Binary & Hex Text Converter</h1>
                <p className="text-[var(--text-muted)] mb-6">Translate text into 8-bit binary and hexadecimal values.</p>

                <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4">
                    <textarea rows={4} value={text} onChange={(e) => setText(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" placeholder="Enter text..." />
                    <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)] font-mono text-xs break-all">
                        <strong className="block mb-1">Binary:</strong> {binary}
                    </div>
                    <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)] font-mono text-xs break-all">
                        <strong className="block mb-1">Hexadecimal:</strong> {hex}
                    </div>
                </div>
                <ToolSEOContent toolName="Binary & Hex Converter" toolId="binary-text-converter" />
            </main>
            <Footer />
        </div>
    );
}

