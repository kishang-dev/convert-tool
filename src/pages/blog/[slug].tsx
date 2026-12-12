import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';
import { blogApi } from '@/services/api';
import { FiCalendar, FiClock, FiUser, FiArrowLeft } from 'react-icons/fi';
import Link from 'next/link';
import Image from 'next/image';

export default function BlogPost() {
    const router = useRouter();
    const { slug } = router.query;

    const [blog, setBlog] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [notFound, setNotFound] = useState(false);

    useEffect(() => {
        if (!slug) return;
        const slugStr = Array.isArray(slug) ? slug[0] : slug;
        setLoading(true);
        setNotFound(false);
        blogApi.getBlogById(slugStr)
            .then(res => {
                if (res.success && res.data) {
                    setBlog(res.data);
                } else {
                    setNotFound(true);
                }
            })
            .catch(() => setNotFound(true))
            .finally(() => setLoading(false));
    }, [slug]);

    const [activeSec, setActiveSec] = useState<string>('');

    const sections = React.useMemo(() => {
        const text = blog?.content || '';
        const list: { id: string; title: string }[] = [];
        text.split(/\r?\n/).forEach((line: string, i: number) => {
            const clean = line.trim();
            if (/^#{2,3}\s+/.test(clean)) {
                list.push({ id: `sec-${i}`, title: clean.replace(/^#{2,3}\s+/, '').trim() });
            }
        });
        return list;
    }, [blog?.content]);

    const scrollToSection = (id: string) => {
        setActiveSec(id);
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const renderContent = (text: string) => {
        if (!text) return null;
        return text.split(/\r?\n/).map((line, i) => {
            const clean = line.trim();
            if (!clean) return null;
            if (clean === '---') {
                return <hr key={i} className="border-[var(--border)] my-8" />;
            }
            if (clean.startsWith('### ')) {
                return <h3 id={`sec-${i}`} key={i} className="scroll-mt-24 text-xl sm:text-2xl font-bold font-['Sora',sans-serif] mt-8 mb-3 text-[var(--text)]">{clean.replace(/^###\s+/, '').trim()}</h3>;
            }
            if (clean.startsWith('## ')) {
                return <h2 id={`sec-${i}`} key={i} className="scroll-mt-24 text-2xl sm:text-3xl font-bold font-['Sora',sans-serif] mt-10 mb-4 text-[var(--text)]">{clean.replace(/^##\s+/, '').trim()}</h2>;
            }
            return <p key={i} className="text-base sm:text-[17px] text-[var(--text-muted)] leading-[1.8] font-['Poppins',sans-serif] mb-5">{clean}</p>;
        });
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[var(--bg)] flex flex-col">
                <Navbar />

            {/* ChatGPT-style Right-Side Section Minimap */}
            {sections.length > 0 && (
                <aside
                    aria-label="Article sections"
                    className="hidden lg:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-[3px] max-h-[65vh] overflow-y-auto py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                    {sections.map((sec) => {
                        const isActive = activeSec === sec.id;
                        return (
                            <button
                                key={sec.id}
                                type="button"
                                onClick={() => scrollToSection(sec.id)}
                                className="group relative flex items-center gap-2 py-0.5 pl-2 cursor-pointer"
                                aria-label={`Jump to ${sec.title}`}
                            >
                                <span className="pointer-events-none opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-150 whitespace-nowrap max-w-[240px] truncate px-3 py-1.5 rounded-lg bg-[var(--surface)] border border-[var(--border)] shadow-lg text-xs font-medium text-[var(--text)]">
                                    {sec.title}
                                </span>
                                <span
                                    className={`block h-[3px] rounded-full transition-all duration-150 ${
                                        isActive
                                            ? 'w-8 bg-[var(--accent)]'
                                            : 'w-5 bg-slate-400/70 group-hover:w-8 group-hover:bg-[var(--accent)]'
                                    }`}
                                />
                            </button>
                        );
                    })}
                </aside>
            )}
                <main className="flex-1 max-w-4xl mx-auto px-6 py-12 w-full animate-pulse">
                    <div className="h-8 bg-[var(--surface)] rounded w-1/3 mb-6" />
                    <div className="h-14 bg-[var(--surface)] rounded mb-4" />
                    <div className="h-[420px] bg-[var(--surface)] rounded-[24px] mb-8" />
                    {[1, 2, 3].map(i => <div key={i} className="h-5 bg-[var(--surface)] rounded mb-3" />)}
                </main>
                <Footer />
            </div>
        );
    }

    if (notFound || !blog) {
        return (
            <div className="min-h-screen bg-[var(--bg)] flex flex-col items-center justify-center text-[var(--text)]">
                <Navbar />

            {/* ChatGPT-style Right-Side Section Minimap */}
            {sections.length > 0 && (
                <aside
                    aria-label="Article sections"
                    className="hidden lg:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-[3px] max-h-[65vh] overflow-y-auto py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                    {sections.map((sec) => {
                        const isActive = activeSec === sec.id;
                        return (
                            <button
                                key={sec.id}
                                type="button"
                                onClick={() => scrollToSection(sec.id)}
                                className="group relative flex items-center gap-2 py-0.5 pl-2 cursor-pointer"
                                aria-label={`Jump to ${sec.title}`}
                            >
                                <span className="pointer-events-none opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-150 whitespace-nowrap max-w-[240px] truncate px-3 py-1.5 rounded-lg bg-[var(--surface)] border border-[var(--border)] shadow-lg text-xs font-medium text-[var(--text)]">
                                    {sec.title}
                                </span>
                                <span
                                    className={`block h-[3px] rounded-full transition-all duration-150 ${
                                        isActive
                                            ? 'w-8 bg-[var(--accent)]'
                                            : 'w-5 bg-slate-400/70 group-hover:w-8 group-hover:bg-[var(--accent)]'
                                    }`}
                                />
                            </button>
                        );
                    })}
                </aside>
            )}
                <div className="text-center py-20">
                    <h1 className="text-5xl font-bold mb-4">404</h1>
                    <p className="text-[var(--text-muted)] mb-6">Blog post not found.</p>
                    <Link href="/blog" className="text-[var(--accent)] font-semibold hover:underline">← Back to Blog</Link>
                </div>
                <Footer />
            </div>
        );
    }

    const structuredData = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "mainEntityOfPage": { "@type": "WebPage", "@id": `https://toolbasketai.com/blog/${blog.slug}` },
        "headline": blog.title,
        "description": blog.excerpt,
        "image": blog.image,
        "author": { "@type": "Person", "name": blog.author },
        "publisher": { "@type": "Organization", "name": "ToolBasketAI", "logo": { "@type": "ImageObject", "url": "https://toolbasketai.com/logo.png" } },
        "datePublished": blog.date
    };

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col">
            <SEO
                title={`${blog.title} | ToolBasketAI Blog`}
                description={blog.excerpt}
                canonical={`/blog/${blog.slug}`}
                structuredData={structuredData}
            />

            <Head>
                <meta property="og:image" content={blog.image} />
                <meta name="twitter:image" content={blog.image} />
            </Head>

            <Navbar />

            {/* ChatGPT-style Right-Side Section Minimap */}
            {sections.length > 0 && (
                <aside
                    aria-label="Article sections"
                    className="hidden lg:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-[3px] max-h-[65vh] overflow-y-auto py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                    {sections.map((sec) => {
                        const isActive = activeSec === sec.id;
                        return (
                            <button
                                key={sec.id}
                                type="button"
                                onClick={() => scrollToSection(sec.id)}
                                className="group relative flex items-center gap-2 py-0.5 pl-2 cursor-pointer"
                                aria-label={`Jump to ${sec.title}`}
                            >
                                <span className="pointer-events-none opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-150 whitespace-nowrap max-w-[240px] truncate px-3 py-1.5 rounded-lg bg-[var(--surface)] border border-[var(--border)] shadow-lg text-xs font-medium text-[var(--text)]">
                                    {sec.title}
                                </span>
                                <span
                                    className={`block h-[3px] rounded-full transition-all duration-150 ${
                                        isActive
                                            ? 'w-8 bg-[var(--accent)]'
                                            : 'w-5 bg-slate-400/70 group-hover:w-8 group-hover:bg-[var(--accent)]'
                                    }`}
                                />
                            </button>
                        );
                    })}
                </aside>
            )}

            <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 md:py-12 animate-fadeIn">
                <div className="mb-2 sm:hidden">
                    <Breadcrumbs
                        items={[
                            { label: 'Blogs', href: '/blog' },
                            { label: blog.title.length > 24 ? blog.title.slice(0, 24) + '...' : blog.title, href: `/blog/${blog.slug}` }
                        ]}
                    />
                </div>
                <div className="mb-2 hidden sm:block">
                    <Breadcrumbs
                        items={[
                            { label: 'Blogs', href: '/blog' },
                            { label: blog.title, href: `/blog/${blog.slug}` }
                        ]}
                    />
                </div>

                <Link href="/blog" className="inline-flex items-center gap-2 text-[var(--text-muted)] hover:text-[var(--accent)] font-['Poppins',sans-serif] font-semibold text-[14px] mb-8 transition-colors">
                    <FiArrowLeft size={16} /> Back to all articles
                </Link>

                <article>
                    <div className="mb-8">
                        <div className="inline-block bg-[var(--accent-soft)] text-[var(--accent)] text-[12px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full mb-6">
                            {blog.category}
                        </div>
                        <h1 className="font-['Sora',sans-serif] font-extrabold text-2xl sm:text-4xl md:text-[48px] leading-[1.2] tracking-[-.02em] text-[var(--text)] mb-4 sm:mb-6 break-words">
                            {blog.title}
                        </h1>
                        <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-[13px] sm:text-[14px] text-[var(--text-muted)] font-['Poppins',sans-serif] font-medium border-b border-[var(--border)] pb-6 mb-6">
                            <span className="flex items-center gap-2"><FiUser size={16} className="text-[var(--accent)]" /> {blog.author}</span>
                            <span className="flex items-center gap-2"><FiCalendar size={16} className="text-[var(--accent)]" /> {blog.date}</span>
                            <span className="flex items-center gap-2"><FiClock size={16} className="text-[var(--accent)]" /> {blog.readTime}</span>
                        </div>
                    </div>

                    <div className="overflow-hidden mb-12 shadow-[0_20px_50px_rgba(20,20,43,0.12)] border border-[var(--border)]">
                        <Image src={blog.image} alt={blog.title} width={1200} height={630} className="w-full h-auto object-contain" />
                    </div>

                    <div className="max-w-3xl mx-auto">
                        <p className="text-base sm:text-[21px] text-[var(--text)] leading-[1.65] font-['Sora',sans-serif] font-medium mb-8">
                            {blog.excerpt}
                        </p>
                        <div className="prose prose-invert max-w-none">
                            {renderContent(blog.content || '')}
                        </div>
                    </div>
                </article>
            </main>

            <Footer />
        </div>
    );
}
