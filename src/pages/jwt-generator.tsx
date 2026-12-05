import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function JwtGenerator() {
    return (
        <SimpleToolLayout
            toolId="jwt-generator"
            toolName="JWT Payload Previewer"
            seoTitle="JWT Structure & Base64Url Builder Online Free"
            seoDescription="Build and inspect unsigned JWT header and payload Base64Url segments."
            keywords={["jwt builder","jwt encoder","base64url jwt"]}
            heading="JWT Structure Builder"
            subheading="Encode JSON header and payload into Base64Url JWT segments."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [payload, setPayload] = useState('{"sub":"123","name":"ToolBasketAI"}');
    const b64 = (s: string) => { try { return btoa(s).replace(/=/g,'').replace(/\+/g,'-').replace(/\//g,'_'); } catch { return ''; } };
    const token = `${b64('{"alg":"HS256","typ":"JWT"}')}.${b64(payload)}.signature`;
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-3 text-sm">
            <textarea rows={3} value={payload} onChange={(e) => setPayload(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 font-mono" />
            <div className="p-3 rounded-xl bg-[var(--bg)] border border-[var(--border)] font-mono text-xs break-all">{token}</div>
        </div>
    );
}
