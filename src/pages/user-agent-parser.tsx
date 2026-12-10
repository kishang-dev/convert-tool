import React, { useState, useEffect } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function UserAgentParser() {
    const [ua, setUa] = useState('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36');
    useEffect(() => {
        if (typeof navigator !== 'undefined') setUa(navigator.userAgent);
    }, []);
    const isMobile = /Mobile|Android|iPhone/i.test(ua);
    const browser = /Edg/i.test(ua) ? 'Edge' : /Chrome/i.test(ua) ? 'Chrome' : /Firefox/i.test(ua) ? 'Firefox' : /Safari/i.test(ua) ? 'Safari' : 'Other';
    const os = /Windows/i.test(ua) ? 'Windows' : /Mac OS/i.test(ua) ? 'macOS' : /Android/i.test(ua) ? 'Android' : /iPhone|iPad/i.test(ua) ? 'iOS' : /Linux/i.test(ua) ? 'Linux' : 'Unknown';

    return (
        <SimpleToolLayout
            toolId="user-agent-parser"
            toolName="User-Agent Parser"
            seoTitle="User-Agent Parser & Detector Online Free"
            seoDescription="Decode any User-Agent string to identify browser, operating system, and device type."
            keywords={['user agent parser', 'user agent detector', 'browser detector']}
            heading="User-Agent Parser"
            subheading="Inspect any User-Agent string to detect browser, OS, and device type."
        >
            <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4">
                <textarea rows={3} value={ua} onChange={(e) => setUa(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 font-mono text-xs" />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                    <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)]"><div className="text-xs text-[var(--text-muted)]">Browser</div><div className="font-bold">{browser}</div></div>
                    <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)]"><div className="text-xs text-[var(--text-muted)]">OS</div><div className="font-bold">{os}</div></div>
                    <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)]"><div className="text-xs text-[var(--text-muted)]">Device</div><div className="font-bold">{isMobile ? 'Mobile' : 'Desktop'}</div></div>
                </div>
            </div>
        </SimpleToolLayout>
    );
}

