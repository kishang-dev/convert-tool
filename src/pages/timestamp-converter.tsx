import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';
import ToolSEOContent from '@/components/ToolSEOContent';
import AdBanner from '@/components/AdBanner';

export default function TimestampConverter() {
    const [epoch, setEpoch] = useState(Math.floor(Date.now() / 1000).toString());
    const num = Number(epoch);
    const date = !isNaN(num) ? new Date(epoch.length > 11 ? num : num * 1000) : null;

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col">
            <SEO
                title="Unix Timestamp Converter Online Free — Epoch to Date"
                description="Convert Unix epoch timestamps (seconds or milliseconds) to human-readable UTC and local dates instantly."
                canonical="/timestamp-converter"
                keywords={['unix timestamp converter', 'epoch converter', 'timestamp to date']}
                breadcrumbs={[{ name: 'Tools', item: '/tools' }, { name: 'Timestamp Converter', item: '/timestamp-converter' }]}
            />
            <Navbar />
            <main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
                <Breadcrumbs items={[{ label: 'Tools', href: '/tools' }, { label: 'Timestamp Converter', href: '/timestamp-converter' }]} />
                <AdBanner adFormat="responsive" label="Advertisement" className="my-6" adSlot="2285841467" />
                <h1 className="text-3xl md:text-4xl font-extrabold mt-4 mb-2">Unix Timestamp Converter</h1>
                <p className="text-[var(--text-muted)] mb-6">Convert Unix epoch timestamps to ISO 8601, UTC, and local date/time.</p>

                <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4">
                    <div className="flex gap-3">
                        <input type="text" value={epoch} onChange={(e) => setEpoch(e.target.value)} className="flex-1 rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 font-mono text-sm" />
                        <button onClick={() => setEpoch(Math.floor(Date.now() / 1000).toString())} className="px-4 py-2 rounded-xl bg-[var(--accent)] text-white text-sm font-semibold">Now</button>
                    </div>
                    {date && !isNaN(date.getTime()) && (
                        <div className="space-y-2 text-sm font-mono">
                            <div className="p-3 rounded-xl bg-[var(--bg)] border border-[var(--border)]">ISO 8601: {date.toISOString()}</div>
                            <div className="p-3 rounded-xl bg-[var(--bg)] border border-[var(--border)]">UTC: {date.toUTCString()}</div>
                            <div className="p-3 rounded-xl bg-[var(--bg)] border border-[var(--border)]">Local: {date.toLocaleString()}</div>
                        </div>
                    )}
                </div>
                <ToolSEOContent toolName="Unix Timestamp Converter" toolId="timestamp-converter" />
            </main>
            <Footer />
        </div>
    );
}

