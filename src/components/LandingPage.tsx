import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Footer from './Footer';
import HowItWorks from './HowItWorks';
import FAQ from './FAQ';
import {
    LandingHero,
    LandingCategories,
    LandingTools,
    LandingStats,
    LandingPremium,
    LandingBenefits,
    LandingAbout,
    LandingPricing,
    LandingCTA,
    LandingBlogs
} from './LandingSections';
import { allTools, C } from '../data/landingData';

export default function LandingPage() {
    const [rotIdx, setRotIdx] = useState(0);
    const [query, setQuery] = useState('');
    const [tab, setTab] = useState('all');

    const words = ['PDFs', 'Images', 'Documents', 'Conversions', 'Your Files', 'Any Task'];
    const wcolors = ['var(--accent)', '#4F46E5', '#2563EB', '#0EA5E9', '#6366F1', 'var(--accent)'];

    useEffect(() => {
        const timer = setInterval(() => {
            setRotIdx((prev) => (prev + 1) % words.length);
        }, 2200);
        return () => clearInterval(timer);
    }, [words.length]);

    const tabKeys = ['all', 'pdf', 'image', 'docs', 'ai', 'dev', 'ocr'];
    const tabLabels = { all: 'All Tools', pdf: 'PDF', image: 'Image', docs: 'Documents', ai: 'AI Suite', dev: 'Developer', ocr: 'OCR' };

    const q = query.trim().toLowerCase();
    let list = allTools;
    if (q) {
        list = list.filter(t => t[0].toLowerCase().includes(q) || t[2].toLowerCase().includes(q) || C[t[1] as keyof typeof C].label.toLowerCase().includes(q));
    } else if (tab !== 'all') {
        list = list.filter(t => t[1] === tab);
    }

    return (
        <div className="min-h-screen bg-[var(--bg)]">
            <Head>
                <title>ToolBasketAI | Free Online PDF, Image, and Document Tools</title>
                <meta name="description" content="Convert, merge, split, compress and process your PDFs, images and documents — entirely free, right in your browser. 150+ free tools with no sign-up required." />
                <meta name="keywords" content="PDF tools, image resizer, document converter, free OCR, AI tools, online tools, file converter" />
                <meta property="og:title" content="ToolBasketAI | Free Online PDF, Image, and Document Tools" />
                <meta property="og:description" content="Convert, merge, split, compress and process your PDFs, images and documents — entirely free, right in your browser." />
                <meta property="og:type" content="website" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="ToolBasketAI | Free Online PDF, Image, and Document Tools" />
                <meta name="twitter:description" content="Convert, merge, split, compress and process your PDFs, images and documents — entirely free, right in your browser." />
                <link rel="canonical" href="https://toolbasketai.com/" />
            </Head>

            <style>{`
                .feature-card:hover .feature-icon-box {
                    background: var(--accent) !important;
                    border-color: var(--accent) !important;
                    transform: translateY(-2px);
                }
                .feature-card:hover .feature-icon {
                    color: #fff !important;
                }
            `}</style>
            <main>
                <LandingHero
                    query={query}
                    setQuery={setQuery}
                    rotIdx={rotIdx}
                    wcolors={wcolors}
                    words={words}
                />


                <LandingTools
                    query={query}
                    list={list}
                    tabKeys={tabKeys}
                    tab={tab}
                    setTab={setTab}
                    setQuery={setQuery}
                    tabLabels={tabLabels}
                />

                <LandingStats />
                <LandingPremium />
                <HowItWorks />
                <LandingBenefits />
                <LandingAbout />

                {/* SEO-Rich Editorial Overview & Internal Links */}
                <section className="max-w-[1200px] mx-auto px-6 py-12">
                    <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-8 md:p-10 space-y-6">
                        <div className="max-w-3xl">
                            <h2 className="font-['Sora',sans-serif] text-2xl md:text-3xl font-extrabold text-[var(--text)] mb-3">
                                150+ Free Online PDF, Image, Developer &amp; SEO Tools in One Place
                            </h2>
                            <p className="text-[var(--text-muted)] text-sm md:text-base leading-relaxed">
                                ToolBasketAI is built for speed, privacy, and zero friction. Whether you need to{' '}
                                <a href="/merge-pdf" className="text-[var(--accent)] hover:underline font-medium">merge PDF files</a>,{' '}
                                <a href="/compress-pdf" className="text-[var(--accent)] hover:underline font-medium">compress PDFs without quality loss</a>,{' '}
                                <a href="/pdf-to-word" className="text-[var(--accent)] hover:underline font-medium">convert PDF to editable Word</a>,{' '}
                                <a href="/image-compressor" className="text-[var(--accent)] hover:underline font-medium">compress PNG &amp; JPG images</a>, or{' '}
                                <a href="/json-formatter" className="text-[var(--accent)] hover:underline font-medium">format JSON &amp; SQL client-side</a>, every utility runs fast with no watermarks and no mandatory sign-up.
                            </p>
                        </div>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 text-sm">
                            <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)]">
                                <h3 className="font-bold text-[var(--text)] mb-1">PDF &amp; Document Suite</h3>
                                <p className="text-xs text-[var(--text-muted)]">Merge, split, compress, rotate, unlock, watermark, and convert Word, Excel, and PowerPoint files.</p>
                            </div>
                            <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)]">
                                <h3 className="font-bold text-[var(--text)] mb-1">Image &amp; Design Tools</h3>
                                <p className="text-xs text-[var(--text-muted)]">Resize by pixel, crop, convert to WebP/PNG/JPG, generate QR codes, CSS gradients, and box shadows.</p>
                            </div>
                            <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)]">
                                <h3 className="font-bold text-[var(--text)] mb-1">Developer &amp; Network</h3>
                                <p className="text-xs text-[var(--text-muted)]">JSON/XML/SQL formatters, JWT decoder, DNS lookup, HTTP header checker, HMAC, and Chmod calculator.</p>
                            </div>
                            <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)]">
                                <h3 className="font-bold text-[var(--text)] mb-1">SEO &amp; Productivity</h3>
                                <p className="text-xs text-[var(--text-muted)]">SERP snippet preview, meta tag &amp; sitemap generators, keyword density, word counter, and EMI calculators.</p>
                            </div>
                        </div>
                    </div>
                </section>

                <FAQ />
                <LandingPricing />
                <LandingBlogs />
                <LandingCTA />
            </main>

            <Footer />
        </div>
    );
}
