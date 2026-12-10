import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';
import ToolSEOContent from '@/components/ToolSEOContent';
import AdBanner from '@/components/AdBanner';

export default function ChmodCalculator() {
    const [perms, setPerms] = useState({
        owner: { r: true, w: true, x: true },
        group: { r: true, w: false, x: true },
        public: { r: true, w: false, x: true },
    });

    const calc = (p: { r: boolean; w: boolean; x: boolean }) => (p.r ? 4 : 0) + (p.w ? 2 : 0) + (p.x ? 1 : 0);
    const sym = (p: { r: boolean; w: boolean; x: boolean }) => `${p.r ? 'r' : '-'}${p.w ? 'w' : '-'}${p.x ? 'x' : '-'}`;

    const octal = `${calc(perms.owner)}${calc(perms.group)}${calc(perms.public)}`;
    const symbolic = `${sym(perms.owner)}${sym(perms.group)}${sym(perms.public)}`;

    const toggle = (role: 'owner' | 'group' | 'public', bit: 'r' | 'w' | 'x') => {
        setPerms((prev) => ({ ...prev, [role]: { ...prev[role], [bit]: !prev[role][bit] } }));
    };

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col">
            <SEO
                title="Chmod Calculator Online — Linux File Permissions Converter"
                description="Calculate Linux chmod permissions in octal (755, 644) and symbolic (rwxr-xr-x) formats interactively."
                canonical="/chmod-calculator"
                keywords={['chmod calculator', 'linux permissions calculator', 'chmod 755']}
                breadcrumbs={[{ name: 'Tools', item: '/tools' }, { name: 'Chmod Calculator', item: '/chmod-calculator' }]}
            />
            <Navbar />
            <main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
                <Breadcrumbs items={[{ label: 'Tools', href: '/tools' }, { label: 'Chmod Calculator', href: '/chmod-calculator' }]} />
                <AdBanner adFormat="responsive" label="Advertisement" className="my-6" adSlot="2285841467" />
                <h1 className="text-3xl md:text-4xl font-extrabold mt-4 mb-2">Linux Chmod Permissions Calculator</h1>
                <p className="text-[var(--text-muted)] mb-6">Toggle permissions to get the exact octal and symbolic chmod command.</p>

                <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                        {(['owner', 'group', 'public'] as const).map((role) => (
                            <div key={role} className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)] space-y-3">
                                <div className="font-bold capitalize">{role}</div>
                                {(['r', 'w', 'x'] as const).map((bit) => (
                                    <label key={bit} className="flex items-center justify-center gap-2 text-sm cursor-pointer">
                                        <input type="checkbox" checked={perms[role][bit]} onChange={() => toggle(role, bit)} />
                                        <span>{bit === 'r' ? 'Read (4)' : bit === 'w' ? 'Write (2)' : 'Execute (1)'}</span>
                                    </label>
                                ))}
                            </div>
                        ))}
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4 font-mono text-sm">
                        <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)]">Octal: <strong>chmod {octal} file</strong></div>
                        <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)]">Symbolic: <strong>{symbolic}</strong></div>
                    </div>
                </div>
                <ToolSEOContent toolName="Chmod Calculator" toolId="chmod-calculator" />
            </main>
            <Footer />
        </div>
    );
}

