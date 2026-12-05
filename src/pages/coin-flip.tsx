import React, { useState } from 'react';
import SimpleToolLayout from '@/components/SimpleToolLayout';

export default function CoinFlip() {
    return (
        <SimpleToolLayout
            toolId="coin-flip"
            toolName="Coin Flipper"
            seoTitle="Online Coin Flipper — Heads or Tails"
            seoDescription="Flip a virtual coin online for quick Heads or Tails decisions."
            keywords={["coin flip","heads or tails","flip a coin"]}
            heading="Virtual Coin Flipper"
            subheading="Flip a fair virtual coin for Heads or Tails."
        >
            <ToolInner />
        </SimpleToolLayout>
    );
}

function ToolInner() {
    const [side, setSide] = useState('Heads');
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-8 text-center space-y-4">
            <div className="text-4xl font-extrabold text-[var(--accent)]">{side}</div>
            <button onClick={() => setSide(Math.random() < 0.5 ? 'Heads' : 'Tails')} className="px-6 py-2.5 rounded-xl bg-[var(--accent)] text-white text-sm font-semibold">Flip Coin</button>
        </div>
    );
}
