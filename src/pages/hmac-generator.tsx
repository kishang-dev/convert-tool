import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function HmacGenerator() {
    const [text, setText] = useState('hello world');
    const [secret, setSecret] = useState('my-secret-key');
    const [algorithm, setAlgorithm] = useState('sha256');
    const [hmac, setHmac] = useState('');

    const generate = async () => {
        try {
            const res = await fetch(`${API_BASE}/api/utils/hmac`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text, secret, algorithm }),
            });
            const json = await res.json();
            if (json.success) setHmac(json.hmac);
        } catch {
            setHmac('Backend unavailable');
        }
    };

    return (
        <SimpleToolLayout
            toolId="hmac-generator"
            toolName="HMAC Signature Generator"
            seoTitle="HMAC-SHA256 & SHA512 Generator Online Free"
            seoDescription="Generate HMAC-SHA256, HMAC-SHA512, and HMAC-MD5 cryptographic signatures with a secret key."
            keywords={['hmac generator', 'hmac sha256', 'hmac signature']}
            heading="HMAC Signature Generator"
            subheading="Compute keyed-hash message authentication codes (HMAC) securely."
        >
            <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-4">
                <textarea rows={3} value={text} onChange={(e) => setText(e.target.value)} placeholder="Message" className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" />
                <div className="grid sm:grid-cols-2 gap-4">
                    <input type="text" value={secret} onChange={(e) => setSecret(e.target.value)} placeholder="Secret Key" className="rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" />
                    <select value={algorithm} onChange={(e) => setAlgorithm(e.target.value)} className="rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm">
                        <option value="sha256">SHA-256</option>
                        <option value="sha512">SHA-512</option>
                        <option value="sha1">SHA-1</option>
                        <option value="md5">MD5</option>
                    </select>
                </div>
                <button onClick={generate} className="px-5 py-2.5 rounded-xl bg-[var(--accent)] text-white text-sm font-semibold">Generate HMAC</button>
                {hmac && <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)] font-mono text-xs break-all">{hmac}</div>}
            </div>
        </SimpleToolLayout>
    );
}

