import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function FindAndReplace() {
    return (
        <SimpleToolLayout
            toolId="find-and-replace"
            toolName="Find and Replace Text"
            seoTitle="Bulk Find and Replace Text Online Free"
            seoDescription="Find and replace words or phrases across large text blocks."
            keywords={["find and replace","bulk text replace","replace text online"]}
            heading="Bulk Find & Replace"
            subheading="Replace all occurrences of a word or phrase."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [txt, setTxt] = useState('Hello world, hello universe');
    const [find, setFind] = useState('hello');
    const [rep, setRep] = useState('hi');
    const out = find ? txt.split(find).join(rep) : txt;
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-3 text-sm">
            <div className="grid grid-cols-2 gap-3">
                <input type="text" value={find} onChange={(e) => setFind(e.target.value)} placeholder="Find" className="rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3" />
                <input type="text" value={rep} onChange={(e) => setRep(e.target.value)} placeholder="Replace" className="rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3" />
            </div>
            <textarea rows={4} value={txt} onChange={(e) => setTxt(e.target.value)} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3" />
            <div className="p-3 rounded-xl bg-[var(--bg)] border border-[var(--border)]">{out}</div>
        </div>
    );
}
