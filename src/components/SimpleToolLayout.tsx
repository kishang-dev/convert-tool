import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';
import ToolSEOContent from '@/components/ToolSEOContent';
import AdBanner from '@/components/AdBanner';

interface SimpleToolLayoutProps {
    toolId: string;
    toolName: string;
    seoTitle: string;
    seoDescription: string;
    keywords: string[];
    heading: string;
    subheading: string;
    children: React.ReactNode;
}

export default function SimpleToolLayout({
    toolId,
    toolName,
    seoTitle,
    seoDescription,
    keywords,
    heading,
    subheading,
    children,
}: SimpleToolLayoutProps) {
    const canonical = `/${toolId}`;
    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col">
            <SEO
                title={seoTitle}
                description={seoDescription}
                canonical={canonical}
                keywords={keywords}
                breadcrumbs={[
                    { name: 'Tools', item: '/tools' },
                    { name: toolName, item: canonical },
                ]}
            />
            <Navbar />
            <main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full">
                <Breadcrumbs items={[{ label: 'Tools', href: '/tools' }, { label: toolName, href: canonical }]} />
                <AdBanner adFormat="responsive" label="Advertisement" className="my-6" adSlot="2285841467" />
                <h1 className="text-3xl md:text-4xl font-extrabold mt-4 mb-2">{heading}</h1>
                <p className="text-[var(--text-muted)] mb-6">{subheading}</p>
                {children}
                <ToolSEOContent toolName={toolName} toolId={toolId} />
            </main>
            <Footer />
        </div>
    );
}

