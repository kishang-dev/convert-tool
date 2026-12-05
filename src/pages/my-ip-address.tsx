import React, { useEffect, useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function MyIpAddress() {
    const [info, setInfo] = useState<any>(null);

    useEffect(() => {
        fetch(`${API_BASE}/api/utils/ip`)
            .then((r) => r.json())
            .then(setInfo)
            .catch(() => setInfo({ ip: 'Unavailable', userAgent: navigator.userAgent }));
    }, []);

    return (
        <SimpleToolLayout
            toolId="my-ip-address"
            toolName="What Is My IP Address"
            seoTitle="What Is My IP Address? — Public IP & Browser Info"
            seoDescription="Check your current IP address, User-Agent, and browser language headers instantly."
            keywords={['what is my ip', 'my ip address', 'ip checker']}
            heading="What Is My IP Address?"
            subheading="View your detected IP address and browser request headers."
        >
            <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-3 font-mono text-sm">
                <div>IP Address: <strong>{info?.ip || 'Loading...'}</strong></div>
                <div className="break-all text-xs text-[var(--text-muted)]">User-Agent: {info?.userAgent || ''}</div>
            </div>
        </SimpleToolLayout>
    );
}

