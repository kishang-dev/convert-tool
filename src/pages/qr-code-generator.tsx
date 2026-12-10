import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';
import ToolSEOContent from '@/components/ToolSEOContent';
import AdBanner from '@/components/AdBanner';
import { FiDownload } from 'react-icons/fi';

export default function QrCodeGenerator() {
    const [text, setText] = useState('https://toolbasketai.com');
    const [size, setSize] = useState(256);
    const [fg, setFg] = useState('#000000');
    const [bg, setBg] = useState('#ffffff');

    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(text || 'https://toolbasketai.com')}&color=${fg.replace('#', '')}&bgcolor=${bg.replace('#', '')}`;

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col">
            <SEO
                title="Free QR Code Generator Online — Custom Colors & Instant Download"
                description="Create custom QR codes for URLs, text, Wi-Fi, and contact info online for free. Customize size and colors and download high-resolution PNG."
                canonical="/qr-code-generator"
                keywords={['qr code generator', 'free qr code maker', 'custom qr code online']}
                breadcrumbs={[{ name: 'Tools', item: '/tools' }, { name: 'QR Code Generator', item: '/qr-code-generator' }]}
            />
            <Navbar />
            <main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
                <Breadcrumbs items={[{ label: 'Tools', href: '/tools' }, { label: 'QR Code Generator', href: '/qr-code-generator' }]} />
                <AdBanner adFormat="responsive" label="Advertisement" className="my-6" adSlot="2285841467" />
                <h1 className="text-3xl md:text-4xl font-extrabold mt-4 mb-2">Free QR Code Generator</h1>
                <p className="text-[var(--text-muted)] mb-8">Generate high-resolution QR codes for links, text, and more.</p>

                <div className="grid md:grid-cols-2 gap-6 bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6">
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">URL or Text</label>
                            <textarea rows={4} value={text} onChange={(e) => setText(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" placeholder="Enter URL or text..." />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div>
                                <label className="block text-xs font-medium mb-1">Size (px)</label>
                                <input type="number" min={128} max={1000} value={size} onChange={(e) => setSize(Number(e.target.value))} className="w-full rounded-lg bg-[var(--bg)] border border-[var(--border)] p-2 text-sm" />
                            </div>
                            <div>
                                <label className="block text-xs font-medium mb-1">Foreground</label>
                                <input type="color" value={fg} onChange={(e) => setFg(e.target.value)} className="w-full h-9 rounded-lg cursor-pointer" />
                            </div>
                            <div>
                                <label className="block text-xs font-medium mb-1">Background</label>
                                <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="w-full h-9 rounded-lg cursor-pointer" />
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col items-center justify-center gap-4 bg-[var(--bg)] border border-[var(--border)] rounded-xl p-6">
                        <img src={qrUrl} alt="Generated QR Code" className="rounded-lg max-w-[240px]" />
                        <a href={qrUrl} download="qrcode.png" target="_blank" rel="noreferrer" className="px-4 py-2 rounded-lg bg-[var(--accent)] text-white text-sm font-semibold flex items-center gap-2">
                            <FiDownload /> Download PNG
                        </a>
                    </div>
                </div>
                <ToolSEOContent toolName="QR Code Generator" toolId="qr-code-generator" />
            </main>
            <Footer />
        </div>
    );
}

