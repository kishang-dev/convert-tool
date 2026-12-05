import React, { useState, useCallback } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';
import ToolSEOContent from '@/components/ToolSEOContent';
import AdBanner from '@/components/AdBanner';
import { FiCopy, FiRefreshCw, FiCheck, FiShield } from 'react-icons/fi';

export default function PasswordGenerator() {
    const [length, setLength] = useState(16);
    const [upper, setUpper] = useState(true);
    const [lower, setLower] = useState(true);
    const [numbers, setNumbers] = useState(true);
    const [symbols, setSymbols] = useState(true);
    const [password, setPassword] = useState('K9#mP2$vL8@xQ4!z');
    const [copied, setCopied] = useState(false);

    const generate = useCallback(() => {
        let chars = '';
        if (upper) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        if (lower) chars += 'abcdefghijklmnopqrstuvwxyz';
        if (numbers) chars += '0123456789';
        if (symbols) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';
        if (!chars) chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
        const arr = new Uint32Array(length);
        crypto.getRandomValues(arr);
        let out = '';
        for (let i = 0; i < length; i++) out += chars[arr[i] % chars.length];
        setPassword(out);
        setCopied(false);
    }, [length, upper, lower, numbers, symbols]);

    const copy = () => {
        navigator.clipboard?.writeText(password);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
    };

    const strength = length >= 16 && upper && lower && numbers && symbols ? 'Very Strong' : length >= 12 ? 'Strong' : 'Moderate';

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col">
            <SEO
                title="Strong Password Generator Online Free — Secure Random Passwords"
                description="Generate cryptographically secure random passwords online for free. Customize length, uppercase, lowercase, numbers, and symbols 100% client-side."
                canonical="/password-generator"
                keywords={['password generator', 'strong password generator', 'random password generator', 'secure password']}
                breadcrumbs={[{ name: 'Tools', item: '/tools' }, { name: 'Password Generator', item: '/password-generator' }]}
            />
            <Navbar />
            <main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
                <Breadcrumbs items={[{ label: 'Tools', href: '/tools' }, { label: 'Password Generator', href: '/password-generator' }]} />
                <AdBanner adFormat="responsive" label="Advertisement" className="my-6" adSlot="2285841467" />
                <h1 className="text-3xl md:text-4xl font-extrabold mt-4 mb-2">Strong Password Generator</h1>
                <p className="text-[var(--text-muted)] mb-8">Create cryptographically secure, random passwords locally in your browser.</p>

                <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-6">
                    <div className="flex items-center gap-3 bg-[var(--bg)] border border-[var(--border)] rounded-xl p-4">
                        <code className="flex-1 text-lg md:text-xl font-mono break-all">{password}</code>
                        <button onClick={copy} className="px-3 py-2 rounded-lg bg-[var(--accent)] text-white flex items-center gap-1.5 text-sm font-semibold">
                            {copied ? <FiCheck /> : <FiCopy />} {copied ? 'Copied' : 'Copy'}
                        </button>
                        <button onClick={generate} className="px-3 py-2 rounded-lg border border-[var(--border)] hover:bg-[var(--surface-hover)] flex items-center gap-1.5 text-sm font-semibold">
                            <FiRefreshCw /> New
                        </button>
                    </div>

                    <div className="flex items-center gap-2 text-sm">
                        <FiShield className="text-green-500" />
                        <span>Strength: <strong>{strength}</strong></span>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">Length: {length}</label>
                        <input type="range" min={6} max={64} value={length} onChange={(e) => setLength(Number(e.target.value))} className="w-full" />
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {[
                            { label: 'Uppercase (A-Z)', val: upper, set: setUpper },
                            { label: 'Lowercase (a-z)', val: lower, set: setLower },
                            { label: 'Numbers (0-9)', val: numbers, set: setNumbers },
                            { label: 'Symbols (!@#)', val: symbols, set: setSymbols },
                        ].map((opt) => (
                            <label key={opt.label} className="flex items-center gap-2 p-3 rounded-xl border border-[var(--border)] cursor-pointer text-sm">
                                <input type="checkbox" checked={opt.val} onChange={(e) => opt.set(e.target.checked)} />
                                <span>{opt.label}</span>
                            </label>
                        ))}
                    </div>
                </div>

                <ToolSEOContent toolName="Strong Password Generator" toolId="password-generator" />
            </main>
            <Footer />
        </div>
    );
}

