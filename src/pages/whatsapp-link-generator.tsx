import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function WhatsappLinkGenerator() {
    return (
        <SimpleToolLayout
            toolId="whatsapp-link-generator"
            toolName="WhatsApp Link Generator"
            seoTitle="WhatsApp Click-to-Chat Link Generator Online Free"
            seoDescription="Create wa.me click-to-chat WhatsApp links with pre-filled messages."
            keywords={["whatsapp link generator","wa.me link","click to chat"]}
            heading="WhatsApp Link Generator"
            subheading="Generate a direct wa.me chat link with a custom message."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [phone, setPhone] = useState('15551234567');
    const [msg, setMsg] = useState('Hello!');
    const link = `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`;
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-3 text-sm">
            <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone with country code" className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3" />
            <input type="text" value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Message" className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3" />
            <div className="p-3 rounded-xl bg-[var(--bg)] border border-[var(--border)] font-mono text-xs break-all">{link}</div>
        </div>
    );
}
