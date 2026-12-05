import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';
import ToolSEOContent from '@/components/ToolSEOContent';
import AdBanner from '@/components/AdBanner';

function hexToRgb(hex: string) {
    const clean = hex.replace('#', '');
    const num = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
    if (isNaN(num)) return { r: 0, g: 0, b: 0 };
    return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

function rgbToHsl(r: number, g: number, b: number) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case r: h = (g - b) / d + (g < b ? 6 : 0); break;
            case g: h = (b - r) / d + 2; break;
            case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
    }
    return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

export default function ColorConverter() {
    const [hex, setHex] = useState('#6366f1');
    const { r, g, b } = hexToRgb(hex);
    const { h, s, l } = rgbToHsl(r, g, b);

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col">
            <SEO
                title="Color Converter Online — HEX, RGB, HSL Color Picker & Converter"
                description="Convert colors between HEX, RGB, and HSL formats instantly online. Pick any color and copy CSS-ready color codes for web design."
                canonical="/color-converter"
                keywords={['color converter', 'hex to rgb', 'rgb to hsl', 'css color picker']}
                breadcrumbs={[{ name: 'Tools', item: '/tools' }, { name: 'Color Converter', item: '/color-converter' }]}
            />
            <Navbar />
            <main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
                <Breadcrumbs items={[{ label: 'Tools', href: '/tools' }, { label: 'Color Converter', href: '/color-converter' }]} />
                <AdBanner adFormat="responsive" label="Advertisement" className="my-6" adSlot="2285841467" />
                <h1 className="text-3xl md:text-4xl font-extrabold mt-4 mb-2">HEX, RGB & HSL Color Converter</h1>
                <p className="text-[var(--text-muted)] mb-8">Pick a color or enter a HEX code to convert between HEX, RGB, and HSL.</p>

                <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 grid md:grid-cols-2 gap-6 items-center">
                    <div className="space-y-4">
                        <div className="flex items-center gap-4">
                            <input type="color" value={hex} onChange={(e) => setHex(e.target.value)} className="w-16 h-16 rounded-xl cursor-pointer border-0" />
                            <input type="text" value={hex} onChange={(e) => setHex(e.target.value)} className="flex-1 rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 font-mono" />
                        </div>
                        <div className="space-y-2 text-sm font-mono">
                            <div className="p-3 rounded-xl bg-[var(--bg)] border border-[var(--border)]">HEX: {hex.toUpperCase()}</div>
                            <div className="p-3 rounded-xl bg-[var(--bg)] border border-[var(--border)]">RGB: rgb({r}, {g}, {b})</div>
                            <div className="p-3 rounded-xl bg-[var(--bg)] border border-[var(--border)]">HSL: hsl({h}, {s}%, {l}%)</div>
                        </div>
                    </div>
                    <div className="h-48 rounded-2xl border border-[var(--border)] shadow-inner" style={{ backgroundColor: hex }} />
                </div>
                <ToolSEOContent toolName="Color Converter" toolId="color-converter" />
            </main>
            <Footer />
        </div>
    );
}

