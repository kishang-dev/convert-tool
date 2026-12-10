import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function TimeZoneConverter() {
    return (
        <SimpleToolLayout
            toolId="time-zone-converter"
            toolName="Time Zone Converter"
            seoTitle="World Time Zone Converter Online Free"
            seoDescription="View current time across UTC, New York, London, Tokyo, and India."
            keywords={["time zone converter","world clock","utc converter"]}
            heading="World Time Zone Converter"
            subheading="Check current time across major global time zones."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [now, setNow] = useState<Date | null>(null);
    React.useEffect(() => { setNow(new Date()); }, []);
    const zones = ['UTC', 'America/New_York', 'Europe/London', 'Asia/Kolkata', 'Asia/Tokyo'];
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-2 text-sm font-mono">
            {zones.map((z) => (
                <div key={z} className="flex flex-col sm:flex-row sm:justify-between gap-1 p-2.5 rounded-lg bg-[var(--bg)] border border-[var(--border)]">
                    <span>{z}</span>
                    <strong>{now ? now.toLocaleString('en-US', { timeZone: z }) : 'Loading...'}</strong>
                </div>
            ))}
        </div>
    );
}
