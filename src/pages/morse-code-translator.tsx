import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';
import ToolSEOContent from '@/components/ToolSEOContent';
import AdBanner from '@/components/AdBanner';

const MORSE: Record<string, string> = {
    A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', J: '.---',
    K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-',
    U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..',
    '0': '-----', '1': '.----', '2': '..---', '3': '...--', '4': '....-', '5': '.....',
    '6': '-....', '7': '--...', '8': '---..', '9': '----.', ' ': '/',
};

export default function MorseCodeTranslator() {
    const [text, setText] = useState('SOS');
    const morse = text.toUpperCase().split('').map((c) => MORSE[c] || c).join(' ');

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col">
            <SEO
                title="Morse Code Translator Online Free — Text to Morse Code"
                description="Translate English text and numbers into international Morse code instantly."
                canonical="/morse-code-translator"
                keywords={['morse code translator', 'text to morse code', 'morse code generator']}
                breadcrumbs={[{ name: 'Tools', item: '/tools' }, { name: 'Morse Code Translator', item: '/morse-code-translator' }]}
            />
            <Navbar />
            <main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
                <Breadcrumbs items={[{ label: 'Tools', href: '/tools' }, { label: 'Morse Code Translator', href: '/morse-code-translator' }]} />
                <AdBanner adFormat="responsive" label="Advertisement" className="my-6" adSlot="2285841467" />
                <h1 className="text-3xl md:text-4xl font-extrabold mt-4 mb-2">Morse Code Translator</h1>
                <p className="text-[var(--text-muted)] mb-6">Convert text into international Morse code.</p>

                <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4">
                    <input type="text" value={text} onChange={(e) => setText(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" placeholder="Type text..." />
                    <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)] font-mono text-lg tracking-widest break-all">{morse}</div>
                </div>
                <ToolSEOContent toolName="Morse Code Translator" toolId="morse-code-translator" />
            </main>
            <Footer />
        </div>
    );
}

