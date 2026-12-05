import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';
import ToolSEOContent from '@/components/ToolSEOContent';
import AdBanner from '@/components/AdBanner';

export default function LoanEmiCalculator() {
    const [principal, setPrincipal] = useState(500000);
    const [rate, setRate] = useState(8.5);
    const [months, setMonths] = useState(60);

    const r = rate / 12 / 100;
    const emi = r === 0 ? principal / months : (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
    const total = emi * months;
    const interest = total - principal;

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col">
            <SEO
                title="Loan & EMI Calculator Online Free — Monthly Payment Breakdown"
                description="Calculate monthly loan EMI, total interest payable, and total payment amount for home, car, and personal loans."
                canonical="/loan-emi-calculator"
                keywords={['emi calculator', 'loan calculator', 'monthly loan payment']}
                breadcrumbs={[{ name: 'Tools', item: '/tools' }, { name: 'Loan EMI Calculator', item: '/loan-emi-calculator' }]}
            />
            <Navbar />
            <main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
                <Breadcrumbs items={[{ label: 'Tools', href: '/tools' }, { label: 'Loan EMI Calculator', href: '/loan-emi-calculator' }]} />
                <AdBanner adFormat="responsive" label="Advertisement" className="my-6" adSlot="2285841467" />
                <h1 className="text-3xl md:text-4xl font-extrabold mt-4 mb-2">Loan & EMI Calculator</h1>
                <p className="text-[var(--text-muted)] mb-6">Calculate monthly EMI, total interest, and total repayment.</p>

                <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-6 space-y-6">
                    <div className="grid sm:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-xs font-medium mb-1">Loan Amount</label>
                            <input type="number" value={principal} onChange={(e) => setPrincipal(Number(e.target.value))} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" />
                        </div>
                        <div>
                            <label className="block text-xs font-medium mb-1">Interest Rate (% p.a.)</label>
                            <input type="number" step="0.1" value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" />
                        </div>
                        <div>
                            <label className="block text-xs font-medium mb-1">Tenure (Months)</label>
                            <input type="number" value={months} onChange={(e) => setMonths(Math.max(1, Number(e.target.value)))} className="w-full rounded-xl bg-[var(--bg)] border border-[var(--border)] p-3 text-sm" />
                        </div>
                    </div>
                    <div className="grid sm:grid-cols-3 gap-4 text-center">
                        <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)]"><div className="text-xs text-[var(--text-muted)]">Monthly EMI</div><div className="text-2xl font-extrabold text-[var(--accent)]">{emi.toFixed(2)}</div></div>
                        <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)]"><div className="text-xs text-[var(--text-muted)]">Total Interest</div><div className="text-2xl font-extrabold">{interest.toFixed(2)}</div></div>
                        <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)]"><div className="text-xs text-[var(--text-muted)]">Total Payment</div><div className="text-2xl font-extrabold">{total.toFixed(2)}</div></div>
                    </div>
                </div>
                <ToolSEOContent toolName="Loan & EMI Calculator" toolId="loan-emi-calculator" />
            </main>
            <Footer />
        </div>
    );
}

