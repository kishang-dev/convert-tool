import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';
import ToolSEOContent from '@/components/ToolSEOContent';
import AdBanner from '@/components/AdBanner';

const PRESETS = [
    { label: 'Every minute', expr: '* * * * *' },
    { label: 'Every 5 minutes', expr: '*/5 * * * *' },
    { label: 'Every hour', expr: '0 * * * *' },
    { label: 'Every day at midnight', expr: '0 0 * * *' },
    { label: 'Every Monday at 9 AM', expr: '0 9 * * 1' },
];

export default function CronGenerator() {
    const [expr, setExpr] = useState('0 9 * * 1');
    const parts = expr.trim().split(/\s+/);
    const valid = parts.length === 5;

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col">
            <SEO
                title="Cron Expression Generator & Tester Online Free"
                description="Build and test 5-field cron job schedules (* * * * *) with quick presets for Linux crontab, GitHub Actions, and cloud schedulers."
                canonical="/cron-generator"
                keywords={['cron generator', 'crontab generator', 'cron expression tester']}
                breadcrumbs={[{ name: 'Tools', item: '/tools' }, { name: 'Cron Generator', item: '/cron-generator' }]}
            />
            <Navbar />
            <main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
                <Breadcrumbs items={[{ label: 'Tools', href: '/tools' }, { label: 'Cron Generator', href: '/cron-generator' }]} />
                <AdBanner adFormat="responsive" label="Advertisement" className="my-6" adSlot="2285841467" />
                <h1 className="text-3xl md:text-4xl font-extrabold mt-4 mb-2">Cron Expression Generator</h1>
                <p className="text-[var(--text-muted)] mb-6">Create and inspect 5-field cron schedules for Linux, Node.js, and CI/CD.</p>

                <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-5">
                    <input type="text" value={expr} onChange={(e) => setExpr(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-4 font-mono text-lg text-center" />
                    <div className="text-center text-sm text-[var(--text-muted)]">
                        {valid ? `Minute (${parts[0]}) · Hour (${parts[1]}) · Day (${parts[2]}) · Month (${parts[3]}) · Weekday (${parts[4]})` : 'Enter a valid 5-field cron expression'}
                    </div>
                    <div className="flex flex-wrap gap-2 justify-center">
                        {PRESETS.map((p) => (
                            <button key={p.expr} onClick={() => setExpr(p.expr)} className="px-3 py-1.5 rounded-lg border border-[var(--border)] hover:bg-[var(--surface-hover)] text-xs font-medium">
                                {p.label}
                            </button>
                        ))}
                    </div>
                </div>
                <ToolSEOContent toolName="Cron Expression Generator" toolId="cron-generator" />
            </main>
            <Footer />
        </div>
    );
}

