import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function HttpHeaderChecker() {
    const [url, setUrl] = useState('https://toolbasketai.com');
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const check = async () => {
        setLoading(true);
        setError('');
        try {
            const res = await fetch(`${API_BASE}/api/utils/http-headers`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url }),
            });
            const json = await res.json();
            if (!json.success) throw new Error(json.message || 'Check failed');
            setData(json);
        } catch (e: any) {
            setError(e.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <SimpleToolLayout
            toolId="http-header-checker"
            toolName="HTTP Header Checker"
            seoTitle="HTTP Header & Status Code Checker Online Free"
            seoDescription="Inspect HTTP response status codes, cache-control, security headers, and server headers for any URL."
            keywords={['http header checker', 'http status checker', 'response headers']}
            heading="HTTP Header & Status Checker"
            subheading="Check HTTP status codes and response headers for any website URL."
        >
            <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4">
                <div className="flex gap-3">
                    <input type="text" value={url} onChange={(e) => setUrl(e.target.value)} className="flex-1 rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" />
                    <button onClick={check} disabled={loading} className="px-5 py-2.5 rounded-xl bg-[var(--accent)] text-white text-sm font-semibold">
                        {loading ? 'Checking...' : 'Inspect'}
                    </button>
                </div>
                {error && <div className="text-red-500 text-sm">{error}</div>}
                {data && (
                    <div className="space-y-2">
                        <div className="text-sm font-semibold">Status: {data.status} {data.statusText}</div>
                        <pre className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-xs font-mono overflow-x-auto">
                            {JSON.stringify(data.headers, null, 2)}
                        </pre>
                    </div>
                )}
            </div>
        </SimpleToolLayout>
    );
}

