import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';
import ToolSEOContent from '@/components/ToolSEOContent';
import AdBanner from '@/components/AdBanner';

export default function WordCounter() {
    const [text, setText] = useState('');
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const chars = text.length;
    const charsNoSpace = text.replace(/\s/g, '').length;
    const sentences = text.trim() ? text.split(/[.!?]+/).filter(Boolean).length : 0;
    const readingTime = Math.max(1, Math.ceil(words / 200));

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col">
            <SEO
                title="Word Counter & Character Counter Online Free — Reading Time"
                description="Count words, characters, sentences, and estimated reading time online for free. Instant client-side text analyzer for writers and SEO."
                canonical="/word-counter"
                keywords={['word counter', 'character counter', 'reading time calculator', 'text analyzer']}
                breadcrumbs={[{ name: 'Tools', item: '/tools' }, { name: 'Word Counter', item: '/word-counter' }]}
            />
            <Navbar />
            <main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
                <Breadcrumbs items={[{ label: 'Tools', href: '/tools' }, { label: 'Word Counter', href: '/word-counter' }]} />
                <AdBanner adFormat="responsive" label="Advertisement" className="my-6" adSlot="2285841467" />
                <h1 className="text-3xl md:text-4xl font-extrabold mt-4 mb-2">Word & Character Counter</h1>
                <p className="text-[var(--text-muted)] mb-8">Analyze word count, characters, sentences, and reading time in real time.</p>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
                    {[
                        { label: 'Words', val: words },
                        { label: 'Characters', val: chars },
                        { label: 'No Spaces', val: charsNoSpace },
                        { label: 'Sentences', val: sentences },
                        { label: 'Read Time', val: `${readingTime} min` },
                    ].map((s) => (
                        <div key={s.label} className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-4 text-center">
                            <div className="text-2xl font-extrabold text-[var(--accent)]">{s.val}</div>
                            <div className="text-xs text-[var(--text-muted)] mt-1">{s.label}</div>
                        </div>
                    ))}
                </div>

                <textarea
                    rows={10}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Paste or type your text here..."
                    className="w-full rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-4 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                />
                <ToolSEOContent toolName="Word Counter" toolId="word-counter" />
            </main>
            <Footer />
        </div>
    );
}

