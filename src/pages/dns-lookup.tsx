import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function DnsLookup() {
    const [domain, setDomain] = useState('google.com');
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const lookup = async () => {
        setLoading(true);
        setError('');
        try {
            const res = await fetch(`${API_BASE}/api/utils/dns-lookup`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ domain }),
            });
            const json = await res.json();
            if (!json.success) throw new Error(json.message || 'Lookup failed');
            setData(json);
        } catch (e: any) {
            setError(e.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <SimpleToolLayout
            toolId="dns-lookup"
            toolName="DNS Lookup Tool"
            seoTitle="DNS Lookup Tool Online Free — Check A, MX, TXT & NS Records"
            seoDescription="Perform instant DNS lookups for any domain. Check A, MX, TXT, and NS records online for free."
            keywords={['dns lookup', 'mx record checker', 'txt record lookup', 'domain dns']}
            heading="DNS Record Lookup Tool"
            subheading="Inspect A, MX, TXT, and NS DNS records for any domain."
        >
            <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4">
                <div className="flex gap-3">
                    <input type="text" value={domain} onChange={(e) => setDomain(e.target.value)} placeholder="example.com" className="flex-1 rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" />
                    <button onClick={lookup} disabled={loading} className="px-5 py-2.5 rounded-xl bg-[var(--accent)] text-white text-sm font-semibold">
                        {loading ? 'Checking...' : 'Lookup'}
                    </button>
                </div>
                {error && <div className="text-red-500 text-sm">{error}</div>}
                {data && (
                    <pre className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-xs font-mono overflow-x-auto">
                        {JSON.stringify(data.records, null, 2)}
                    </pre>
                )}
            </div>
        </SimpleToolLayout>
    );
}

