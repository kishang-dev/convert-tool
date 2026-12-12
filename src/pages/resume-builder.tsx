import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/router';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Button from '@/components/Button';
import Card from '@/components/Card';
import Toast from '@/components/Toast';
import SEO from '@/components/SEO';
import ResumeTemplate from '@/components/ResumeTemplate';
import { RESUME_TEMPLATES_250 } from '@/data/resumeTemplates250';
import { resumeAPI, ResumeData } from '@/lib/api';
import { LuUpload as Upload, LuFileText as FileText, LuDownload as Download, LuSave as Save, LuPalette as Palette, LuUser as User, LuBriefcase as Briefcase, LuGraduationCap as GraduationCap, LuCode as Code, LuGlobe as Globe, LuPlus as Plus, LuTrash2 as Trash2, LuPenLine as Edit3, LuChevronRight as ChevronRight, LuCircleCheck as CheckCircle, LuLayoutDashboard as Layout, LuEye as Eye, LuX as X, LuClock as Clock, LuUsers as Users, LuBookOpen as BookOpen, LuHeart as Heart, LuSparkles as Sparkles, LuChevronDown as ChevronDown, LuSearch as Search } from "react-icons/lu";
import { LuTriangleAlert as AlertTriangle } from "react-icons/lu";
import { useAuthStore } from '@/store/authStore';
import * as gtag from '@/lib/gtag';
import ToolSEOContent from '@/components/ToolSEOContent';
import Breadcrumbs from '@/components/Breadcrumbs';
import AdBanner from '@/components/AdBanner';

const INITIAL_DATA: ResumeData = {
    _id: undefined,
    title: 'Senior Software Engineer — 2026',
    personalInfo: {
        fullName: 'Alexandra Carter',
        email: 'alexandra.carter@gmail.com',
        phone: '+1 (555) 234-7890',
        address: 'San Francisco, CA 94102',
        summary: 'Results-driven Senior Software Engineer with 7+ years of experience building scalable web applications and leading cross-functional teams. Passionate about clean architecture, developer experience, and delivering high-impact products that serve millions of users.',
        linkedin: 'linkedin.com/in/alexandracarter',
        github: 'github.com/alexcarter',
        website: 'alexandracarter.dev'
    },
    experience: [
        {
            company: 'Stripe',
            position: 'Senior Software Engineer',
            location: 'San Francisco, CA',
            startDate: 'Jan 2022',
            endDate: '',
            current: true,
            description: 'Led development of Stripe\'s next-gen payment dashboard used by 2M+ merchants. Architected a micro-frontend system reducing load time by 42%. Mentored a team of 5 engineers and drove adoption of TypeScript across 3 product squads.'
        },
        {
            company: 'Airbnb',
            position: 'Software Engineer II',
            location: 'San Francisco, CA',
            startDate: 'Mar 2019',
            endDate: 'Dec 2021',
            current: false,
            description: 'Built and maintained critical booking flow features handling $1B+ in annual transactions. Implemented A/B testing framework that improved conversion rates by 18%. Collaborated with design and product to ship 12 major features on time.'
        },
        {
            company: 'HubSpot',
            position: 'Software Engineer',
            location: 'Boston, MA',
            startDate: 'Jun 2017',
            endDate: 'Feb 2019',
            current: false,
            description: 'Developed CRM integrations and REST APIs consumed by 50,000+ business customers. Reduced API response time by 35% through query optimization and Redis caching. Contributed to open-source tooling used across the engineering org.'
        }
    ],
    education: [
        {
            school: 'University of California, Berkeley',
            degree: 'Bachelor of Science',
            fieldOfStudy: 'Computer Science',
            location: 'Berkeley, CA',
            startDate: 'Aug 2013',
            endDate: 'May 2017',
            description: 'GPA: 3.8/4.0 — Dean\'s List all semesters. Senior thesis on distributed systems fault tolerance. President of Women in Computing club.'
        },
        {
            school: 'Stanford Online (Coursera)',
            degree: 'Professional Certificate',
            fieldOfStudy: 'Machine Learning Specialization',
            location: 'Online',
            startDate: 'Jan 2021',
            endDate: 'Aug 2021',
            description: 'Completed Andrew Ng\'s ML Specialization with distinction. Built projects covering supervised learning, neural networks, and recommender systems.'
        }
    ],
    skills: [
        'TypeScript', 'React', 'Next.js', 'Node.js', 'GraphQL',
        'PostgreSQL', 'Redis', 'AWS', 'Docker', 'Kubernetes',
        'Python', 'System Design', 'CI/CD', 'REST APIs', 'Git'
    ],
    projects: [
        {
            name: 'OpenFlow — API Gateway',
            description: 'Built an open-source API gateway with rate limiting, auth middleware, and real-time analytics. Gained 2,400+ GitHub stars and adopted by 300+ developers worldwide.',
            link: 'github.com/alexcarter/openflow',
            technologies: ['Node.js', 'TypeScript', 'Redis', 'Docker']
        },
        {
            name: 'Budgetly — Personal Finance App',
            description: 'Full-stack SaaS app for expense tracking and budget forecasting with 1,800+ active users. Featured on Product Hunt as #3 Product of the Day.',
            link: 'budgetly.app',
            technologies: ['Next.js', 'PostgreSQL', 'Stripe', 'Tailwind CSS']
        },
        {
            name: 'NeuralSort — ML Document Classifier',
            description: 'Document classification tool using fine-tuned BERT achieving 94% accuracy. Deployed on AWS Lambda, processing 10k+ documents/day for an enterprise client.',
            link: 'github.com/alexcarter/neuralsort',
            technologies: ['Python', 'PyTorch', 'AWS Lambda', 'FastAPI']
        }
    ],
    languages: [
        { language: 'English', proficiency: 'Native' },
        { language: 'Spanish', proficiency: 'Fluent' },
        { language: 'French', proficiency: 'Conversational' }
    ],
    certifications: [
        { name: 'AWS Certified Solutions Architect', issuer: 'Amazon Web Services', date: 'Mar 2023' },
        { name: 'Google Cloud Professional Data Engineer', issuer: 'Google', date: 'Nov 2022' },
        { name: 'Certified Kubernetes Administrator (CKA)', issuer: 'CNCF', date: 'Jul 2021' }
    ],
    awards: [
        { title: 'Engineer of the Year', issuer: 'Stripe', date: '2023' },
        { title: 'Best Hackathon Project', issuer: 'TechCrunch Disrupt', date: '2020' },
        { title: "Dean's List — Academic Excellence", issuer: 'UC Berkeley', date: '2017' }
    ],
    interests: [
        'Open Source', 'Rock Climbing', 'Technical Writing',
        'Chess', 'Photography', 'Hiking'
    ],
    references: [
        { name: 'Dr. Emily Chen', position: 'CTO', company: 'Stripe', contact: 'emily.chen@stripe.com' }
    ],
    publications: [
        { title: 'Scaling Micro-Frontends for 2M+ Users', publisher: 'Smashing Magazine', date: 'Aug 2024' }
    ],
    volunteer: [{ organization: 'Girls Who Code', role: 'Lead Mentor', startDate: '2020', endDate: 'Present', description: 'Mentoring high school girls in JavaScript and React.' }],
    softSkills: ['Leadership', 'Communication', 'Problem Solving'],
    coursework: ['Data Structures', 'Algorithms', 'Machine Learning'],
    patents: [{ title: 'Distributed Database Consistency', date: '2025', description: 'System for resolving cross-node conflicts.' }],
    speakingEngagements: [{ title: 'Keynote: The Future of React', event: 'ReactConf', date: 'Oct 2025' }],
    testimonials: [{ name: 'Sarah Jenkins', quote: 'An exceptional engineer who elevated our entire team.', position: 'VP of Engineering' }],
    template: 't1',
    color: '#3b82f6',
    font: 'Inter',
    styling: {
        fontSize: {
            name: 48,
            headings: 14,
            body: 10
        },
        sectionFonts: { name: 'Inter', headings: 'Inter', body: 'Inter' },
        lineHeight: 1.5,
        margins: 'normal',
        pageSize: 'A4'
    }
};

const TEMPLATES = RESUME_TEMPLATES_250;

const THUMBNAIL_RESUME_DATA: ResumeData = {
    template: 't1',
    personalInfo: {
        fullName: 'Alexandra Carter',
        email: 'alex@example.com',
        phone: '+1 (555) 234-7890',
        address: 'San Francisco, CA',
        summary: 'Senior Software Engineer with 7+ years of experience building scalable web applications.',
    },
    experience: [
        { company: 'Stripe', position: 'Senior Software Engineer', location: 'SF', startDate: '2022', endDate: 'Present', current: true, description: 'Led payment dashboard development used by 2M+ merchants.\nArchitected micro-frontend system reducing load time by 42%.' },
        { company: 'Airbnb', position: 'Software Engineer II', location: 'SF', startDate: '2019', endDate: '2021', current: false, description: 'Built critical booking flow features handling $1B+ in transactions.\nImproved conversion rates by 18% via A/B testing.' },
        { company: 'HubSpot', position: 'Software Engineer', location: 'Boston', startDate: '2017', endDate: '2019', current: false, description: 'Developed CRM integrations and REST APIs for 50,000+ customers.' },
    ],
    education: [
        { school: 'UC Berkeley', degree: 'B.S. Computer Science', fieldOfStudy: 'CS', location: 'CA', startDate: '2013', endDate: '2017', description: '' },
    ],
    skills: ['TypeScript', 'React', 'Next.js', 'Node.js', 'PostgreSQL', 'AWS', 'Docker'],
    projects: [
        { name: 'OpenFlow API Gateway', link: 'github.com/openflow', description: 'Open-source API gateway with rate limiting and real-time analytics.', technologies: ['Node.js', 'Redis'] },
        { name: 'Budgetly SaaS', link: 'budgetly.app', description: 'Full-stack personal finance app with 1,800+ active users.', technologies: ['Next.js', 'PostgreSQL'] },
    ],
    languages: [{ language: 'English', proficiency: 'Native' }, { language: 'Spanish', proficiency: 'Conversational' }],
    color: '#6366f1',
    font: 'Inter',
};

const TemplateLibraryGrid = React.memo(function TemplateLibraryGrid({
    activeTemplate,
    onSelectTemplate,
}: {
    activeTemplate: string;
    onSelectTemplate: (id: string) => void;
}) {
    const [limit, setLimit] = useState(25);
    const visible = TEMPLATES.slice(0, limit);
    return (
        <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
                {visible.map(t => (
                    <div
                        key={t.id}
                        onClick={() => {
                            onSelectTemplate(t.id);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className={`group cursor-pointer relative rounded-xl overflow-hidden border-2 transition-all duration-300 ${activeTemplate === t.id
                            ? 'border-blue-500 ring-4 ring-blue-500/20 scale-[1.03] shadow-xl z-10'
                            : 'border-[var(--border)] hover:border-[var(--accent)] hover:scale-[1.02]'
                            }`}
                    >
                        <div className="aspect-[1/1.414] bg-white overflow-hidden relative grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[794px] origin-top scale-[0.18] sm:scale-[0.17] md:scale-[0.18] pointer-events-none transform-gpu">
                                <ResumeTemplate data={THUMBNAIL_RESUME_DATA} template={t.id} />
                            </div>
                        </div>
                        <div className={`absolute inset-0 bg-gradient-to-t from-black/95 via-black/10 to-transparent transition-opacity duration-500 flex flex-col justify-end p-4 ${activeTemplate === t.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                            <p className="text-gray-900 dark:text-white text-[10px] font-black uppercase tracking-tighter sm:tracking-widest leading-none mb-1">{t.name}</p>
                            {activeTemplate === t.id && <p className="text-blue-400 text-[8px] font-black uppercase tracking-widest">Currently Active</p>}
                        </div>
                        {activeTemplate === t.id && (
                            <div className="absolute top-3 right-3 bg-blue-500 text-gray-900 dark:text-white rounded-full p-1.5 shadow-xl z-20 animate-bounce-subtle">
                                <CheckCircle size={14} />
                            </div>
                        )}
                    </div>
                ))}
            </div>
            {limit < TEMPLATES.length && (
                <div className="mt-8 text-center">
                    <button
                        type="button"
                        onClick={() => setLimit(l => Math.min(TEMPLATES.length, l + 50))}
                        className="px-6 py-2.5 rounded-full bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)] text-xs font-bold text-[var(--text)] transition-colors"
                    >
                        Load More Templates ({TEMPLATES.length - limit} remaining)
                    </button>
                </div>
            )}
        </>
    );
});

export default function ResumeBuilder() {
    const router = useRouter();
    const { user } = useAuthStore();
    const [step, setStep] = useState(3);
    const [resumeData, setResumeData] = useState<ResumeData>(THUMBNAIL_RESUME_DATA);
    const [customStyle, setCustomStyle] = useState<Record<string, any>>({});
    const [saving, setSaving] = useState(false);
    const [loading, setLoading] = useState(false);
    const [mobilePreviewOpen, setMobilePreviewOpen] = useState(false);
    const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
    const previewContainerRef = useRef<HTMLDivElement>(null);
    const resumeRef = useRef<HTMLDivElement>(null);
    const [previewScale, setPreviewScale] = useState(0.75);
    const [resumeContentHeight, setResumeContentHeight] = useState(1123);

    const handleSave = async () => {
        try {
            setSaving(true);
            await resumeAPI.saveResume(resumeData);
            setToast({ message: 'Resume saved!', type: 'success' });
        } catch {
            setToast({ message: 'Failed to save resume.', type: 'error' });
        } finally {
            setSaving(false);
        }
    };

    const handleSelectTemplate = React.useCallback((id: string) => {
        setResumeData(prev => ({ ...prev, template: id }));
    }, []);

    const handleExport = () => {
        window.print();
    };

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col">
            <SEO title="Free AI Resume Builder — 240+ Professional Templates" description="Build a job-winning resume in minutes." canonical="/resume-builder" />
            <Navbar />
            <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
                {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
                {step === 3 && (
                    <div className="flex flex-col gap-10 animate-slideIn">
                        {/* Final Review Header & Actions */}
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-[var(--surface)] p-4 rounded border border-[var(--border)] gap-4">
                            <div>
                                <h2 className="text-2xl font-black gradient-text tracking-tighter">Luxury Presentation</h2>
                                <p className="text-gray-500 dark:text-gray-400 text-sm">Your professional identity is ready for global deployment.</p>
                            </div>
                            <div className="flex gap-3 items-center shrink-0">
                                <button onClick={() => setStep(2)} className="text-sm text-[var(--text)] opacity-60 hover:opacity-100 transition-opacity px-3 py-1.5">
                                    ← Back to Editing
                                </button>
                                <button
                                    onClick={handleExport}
                                    disabled={loading}
                                    className="flex items-center gap-2 px-4 py-2 bg-[var(--accent)] text-white text-sm font-semibold rounded hover:opacity-90 transition-opacity shadow-md disabled:opacity-60"
                                >
                                    <Download size={16} />
                                    {loading ? 'Exporting...' : 'Export to PDF'}
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                            {/* Sidebar: Stylizing */}
                            <div className="lg:col-span-1 space-y-6">
                                <div className="flex items-center gap-3 mb-4 text-pink-500 px-2">
                                    <Palette size={20} />
                                    <h3 className="text-xl font-bold">Visual Vitals</h3>
                                </div>

                                <Card className="p-6 bg-[var(--surface)] border-[var(--border)] rounded">
                                    <label className="text-[10px] text-gray-500 dark:text-gray-500 uppercase font-black tracking-widest block mb-6">Accent Profile</label>
                                    <div className="flex flex-wrap gap-3">
                                        {['#3b82f6', '#10b981', '#ef4444', '#f59e0b', '#8b5cf6', '#000000', '#6366f1', '#ec4899', '#14b8a6'].map(c => (
                                            <button
                                                key={c}
                                                onClick={() => setResumeData({ ...resumeData, color: c })}
                                                className={`w-10 h-10 rounded-xl border-2 transition-all hover:scale-110 ${resumeData.color === c ? 'border-white ring-4 ring-white/10' : 'border-transparent'}`}
                                                style={{ backgroundColor: c }}
                                            />
                                        ))}
                                    </div>
                                </Card>

                                <div className="p-6 bg-[var(--surface)] border border-[var(--border)] rounded-2xl shadow-sm space-y-6">
                                    <label className="text-[10px] text-[var(--text-muted)] uppercase font-extrabold tracking-widest block">Master Typography</label>
                                    <div className="space-y-6">
                                        <div className="space-y-2">
                                            <p className="text-[10px] text-[var(--text-muted)] uppercase font-extrabold tracking-wider">Primary Glyph (Name)</p>
                                            <div className="flex gap-2">
                                                <input
                                                    type="number"
                                                    className="bg-[var(--bg)] border border-[var(--border)] rounded-xl px-3 py-2 text-sm w-20 outline-none text-[var(--text)] focus:border-[var(--accent)]"
                                                    value={resumeData.styling?.fontSize.name}
                                                    onChange={e => setResumeData(prev => ({
                                                        ...prev,
                                                        styling: { ...prev.styling!, fontSize: { ...prev.styling!.fontSize, name: parseInt(e.target.value) || 0 } }
                                                    }))}
                                                />
                                                <select
                                                    className="bg-[var(--bg)] border border-[var(--border)] rounded-xl px-3 py-2 text-sm flex-1 outline-none text-[var(--text)] focus:border-[var(--accent)]"
                                                    value={resumeData.styling?.sectionFonts.name}
                                                    onChange={e => setResumeData(prev => ({
                                                        ...prev,
                                                        styling: { ...prev.styling!, sectionFonts: { ...prev.styling!.sectionFonts, name: e.target.value } }
                                                    }))}
                                                >
                                                    <option value="Inter">Inter</option>
                                                    <option value="Lora">Lora</option>
                                                    <option value="Outfit">Outfit</option>
                                                    <option value="JetBrains Mono">Mono</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <p className="text-[10px] text-[var(--text-muted)] uppercase font-extrabold tracking-wider">Headings Interface</p>
                                            <div className="flex gap-2">
                                                <input
                                                    type="number"
                                                    className="bg-[var(--bg)] border border-[var(--border)] rounded-xl px-3 py-2 text-sm w-20 outline-none text-[var(--text)] focus:border-[var(--accent)]"
                                                    value={resumeData.styling?.fontSize.headings}
                                                    onChange={e => setResumeData(prev => ({
                                                        ...prev,
                                                        styling: { ...prev.styling!, fontSize: { ...prev.styling!.fontSize, headings: parseInt(e.target.value) || 0 } }
                                                    }))}
                                                />
                                                <select
                                                    className="bg-[var(--bg)] border border-[var(--border)] rounded-xl px-3 py-2 text-sm flex-1 outline-none text-[var(--text)] focus:border-[var(--accent)]"
                                                    value={resumeData.styling?.sectionFonts.headings}
                                                    onChange={e => setResumeData(prev => ({
                                                        ...prev,
                                                        styling: { ...prev.styling!, sectionFonts: { ...prev.styling!.sectionFonts, headings: e.target.value } }
                                                    }))}
                                                >
                                                    <option value="Inter">Inter</option>
                                                    <option value="Lora">Lora</option>
                                                    <option value="Outfit">Outfit</option>
                                                    <option value="JetBrains Mono">Mono</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <p className="text-[10px] text-[var(--text-muted)] uppercase font-extrabold tracking-wider">Core Data (Body)</p>
                                            <div className="flex gap-2">
                                                <input
                                                    type="number"
                                                    className="bg-[var(--bg)] border border-[var(--border)] rounded-xl px-3 py-2 text-sm w-20 outline-none text-[var(--text)] focus:border-[var(--accent)]"
                                                    value={resumeData.styling?.fontSize.body}
                                                    onChange={e => setResumeData(prev => ({
                                                        ...prev,
                                                        styling: { ...prev.styling!, fontSize: { ...prev.styling!.fontSize, body: parseInt(e.target.value) || 0 } }
                                                    }))}
                                                />
                                                <select
                                                    className="bg-[var(--bg)] border border-[var(--border)] rounded-xl px-3 py-2 text-sm flex-1 outline-none text-[var(--text)] focus:border-[var(--accent)]"
                                                    value={resumeData.styling?.sectionFonts.body}
                                                    onChange={e => setResumeData(prev => ({
                                                        ...prev,
                                                        styling: { ...prev.styling!, sectionFonts: { ...prev.styling!.sectionFonts, body: e.target.value } }
                                                    }))}
                                                >
                                                    <option value="Inter">Inter</option>
                                                    <option value="Lora">Lora</option>
                                                    <option value="Outfit">Outfit</option>
                                                    <option value="JetBrains Mono">Mono</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-5 bg-[var(--surface)] border border-[var(--border)] rounded-2xl shadow-sm space-y-4">
                                    <div className="flex items-center justify-between">
                                        <label className="text-[10px] text-[var(--text-muted)] uppercase font-extrabold tracking-widest">Pro Customizations (20+)</label>
                                        <button onClick={() => setCustomStyle({})} className="text-[10px] font-bold text-[var(--accent)] hover:underline">Reset</button>
                                    </div>
                                    <div className="grid grid-cols-2 gap-3 text-xs">
                                        <div>
                                            <span className="block text-[10px] text-[var(--text-muted)] mb-1">Custom Accent</span>
                                            <input type="color" value={resumeData.color || '#6366f1'} onChange={(e) => setResumeData({ ...resumeData, color: e.target.value })} className="w-full h-8 rounded cursor-pointer" />
                                        </div>
                                        <div>
                                            <span className="block text-[10px] text-[var(--text-muted)] mb-1">Text Color</span>
                                            <input type="color" value={customStyle.textColor || '#334155'} onChange={(e) => setCustomStyle(s => ({ ...s, textColor: e.target.value }))} className="w-full h-8 rounded cursor-pointer" />
                                        </div>
                                        <div>
                                            <span className="block text-[10px] text-[var(--text-muted)] mb-1">Paper Tint</span>
                                            <select value={customStyle.paperBg || '#ffffff'} onChange={(e) => setCustomStyle(s => ({ ...s, paperBg: e.target.value }))} className="w-full rounded-lg bg-[var(--bg)] border border-[var(--border)] p-1.5 text-xs">
                                                <option value="#ffffff">Pure White</option>
                                                <option value="#f8fafc">Cool Slate</option>
                                                <option value="#fffbeb">Warm Cream</option>
                                                <option value="#f0fdf4">Soft Mint</option>
                                            </select>
                                        </div>
                                        <div>
                                            <span className="block text-[10px] text-[var(--text-muted)] mb-1">Header Align</span>
                                            <select value={customStyle.headerAlign || 'left'} onChange={(e) => setCustomStyle(s => ({ ...s, headerAlign: e.target.value }))} className="w-full rounded-lg bg-[var(--bg)] border border-[var(--border)] p-1.5 text-xs">
                                                <option value="left">Left</option>
                                                <option value="center">Center</option>
                                                <option value="right">Right</option>
                                            </select>
                                        </div>
                                        <div>
                                            <span className="block text-[10px] text-[var(--text-muted)] mb-1">Line Height ({customStyle.lineHeight || 1.5})</span>
                                            <input type="range" min={1.2} max={2.0} step={0.1} value={customStyle.lineHeight || 1.5} onChange={(e) => setCustomStyle(s => ({ ...s, lineHeight: Number(e.target.value) }))} className="w-full" />
                                        </div>
                                        <div>
                                            <span className="block text-[10px] text-[var(--text-muted)] mb-1">Section Gap ({customStyle.sectionGap || 24}px)</span>
                                            <input type="range" min={10} max={40} value={customStyle.sectionGap || 24} onChange={(e) => setCustomStyle(s => ({ ...s, sectionGap: Number(e.target.value) }))} className="w-full" />
                                        </div>
                                        <div>
                                            <span className="block text-[10px] text-[var(--text-muted)] mb-1">Page Padding ({customStyle.pagePadding || 36}px)</span>
                                            <input type="range" min={16} max={56} value={customStyle.pagePadding || 36} onChange={(e) => setCustomStyle(s => ({ ...s, pagePadding: Number(e.target.value) }))} className="w-full" />
                                        </div>
                                        <div>
                                            <span className="block text-[10px] text-[var(--text-muted)] mb-1">Letter Spacing</span>
                                            <input type="range" min={-0.02} max={0.08} step={0.01} value={customStyle.letterSpacing || 0} onChange={(e) => setCustomStyle(s => ({ ...s, letterSpacing: Number(e.target.value) }))} className="w-full" />
                                        </div>
                                        <div>
                                            <span className="block text-[10px] text-[var(--text-muted)] mb-1">Skill Pill Radius</span>
                                            <select value={customStyle.pillRadius ?? 9999} onChange={(e) => setCustomStyle(s => ({ ...s, pillRadius: Number(e.target.value) }))} className="w-full rounded-lg bg-[var(--bg)] border border-[var(--border)] p-1.5 text-xs">
                                                <option value={0}>Square</option>
                                                <option value={4}>Rounded</option>
                                                <option value={9999}>Pill</option>
                                            </select>
                                        </div>
                                        <div>
                                            <span className="block text-[10px] text-[var(--text-muted)] mb-1">Name Case</span>
                                            <select value={customStyle.nameTransform || 'none'} onChange={(e) => setCustomStyle(s => ({ ...s, nameTransform: e.target.value }))} className="w-full rounded-lg bg-[var(--bg)] border border-[var(--border)] p-1.5 text-xs">
                                                <option value="none">Normal</option>
                                                <option value="uppercase">UPPERCASE</option>
                                                <option value="capitalize">Capitalize</option>
                                            </select>
                                        </div>
                                        <div>
                                            <span className="block text-[10px] text-[var(--text-muted)] mb-1">Heading Case</span>
                                            <select value={customStyle.headingTransform || 'uppercase'} onChange={(e) => setCustomStyle(s => ({ ...s, headingTransform: e.target.value }))} className="w-full rounded-lg bg-[var(--bg)] border border-[var(--border)] p-1.5 text-xs">
                                                <option value="uppercase">UPPERCASE</option>
                                                <option value="capitalize">Capitalize</option>
                                                <option value="none">Normal</option>
                                            </select>
                                        </div>
                                        <div>
                                            <span className="block text-[10px] text-[var(--text-muted)] mb-1">Heading Border</span>
                                            <select value={customStyle.headingBorder || 'solid'} onChange={(e) => setCustomStyle(s => ({ ...s, headingBorder: e.target.value }))} className="w-full rounded-lg bg-[var(--bg)] border border-[var(--border)] p-1.5 text-xs">
                                                <option value="solid">Solid</option>
                                                <option value="dashed">Dashed</option>
                                                <option value="dotted">Dotted</option>
                                                <option value="none">None</option>
                                            </select>
                                        </div>
                                        <div className="col-span-2">
                                            <span className="block text-[10px] text-[var(--text-muted)] mb-1">Project &amp; List Pointer Pattern</span>
                                            <select value={customStyle.projMarker || 'default'} onChange={(e) => setCustomStyle(s => ({ ...s, projMarker: e.target.value }))} className="w-full rounded-lg bg-[var(--bg)] border border-[var(--border)] p-1.5 text-xs">
                                                <option value="default">Default Bullets (•)</option>
                                                <option value="dash">Dashed (–)</option>
                                                <option value="arrow">Arrow (→)</option>
                                                <option value="check">Checkmark (✓)</option>
                                                <option value="star">Star (★)</option>
                                                <option value="number">Numbered (1. 2.)</option>
                                            </select>
                                        </div>
                                        <div>
                                            <span className="block text-[10px] text-[var(--text-muted)] mb-1">Page Border</span>
                                            <select value={customStyle.pageBorder || ''} onChange={(e) => setCustomStyle(s => ({ ...s, pageBorder: e.target.value }))} className="w-full rounded-lg bg-[var(--bg)] border border-[var(--border)] p-1.5 text-xs">
                                                <option value="">None</option>
                                                <option value="solid">Solid</option>
                                                <option value="dashed">Dashed</option>
                                                <option value="double">Double</option>
                                            </select>
                                        </div>
                                        <div>
                                            <span className="block text-[10px] text-[var(--text-muted)] mb-1">Name Weight</span>
                                            <select value={customStyle.nameWeight || '800'} onChange={(e) => setCustomStyle(s => ({ ...s, nameWeight: e.target.value }))} className="w-full rounded-lg bg-[var(--bg)] border border-[var(--border)] p-1.5 text-xs">
                                                <option value="600">SemiBold</option>
                                                <option value="700">Bold</option>
                                                <option value="800">ExtraBold</option>
                                                <option value="900">Black</option>
                                            </select>
                                        </div>
                                        <div className="col-span-2">
                                            <span className="block text-[10px] text-[var(--text-muted)] mb-1">Bullet Style</span>
                                            <select value={customStyle.bulletStyle || 'disc'} onChange={(e) => setCustomStyle(s => ({ ...s, bulletStyle: e.target.value }))} className="w-full rounded-lg bg-[var(--bg)] border border-[var(--border)] p-1.5 text-xs">
                                                <option value="disc">Disc</option>
                                                <option value="circle">Circle</option>
                                                <option value="square">Square</option>
                                                <option value="none">None</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-3 pt-4">
                                    <Button variant="secondary" className="w-full text-xs font-bold py-3 bg-[var(--surface)] border-[var(--border)] text-[var(--text)] hover:border-[var(--accent)]" onClick={handleSave}>
                                        <Save size={16} className="mr-2 text-[var(--accent)]" /> Save Cloud Backup
                                    </Button>
                                </div>
                            </div>

                            {/* Main Presentation Area */}
                            <div className="lg:col-span-3 space-y-6">
                                {/* The High-Def Preview */}
                                <div className="relative group w-full" ref={previewContainerRef}>
                                    {/* Bounding box: dynamically sized to match actual resume content height */}
                                    <div
                                        className="relative w-full shadow-xl border border-[var(--border)] rounded-2xl bg-white overflow-hidden"
                                        style={{ height: `${resumeContentHeight * previewScale}px` }}
                                    >
                                        <div
                                            className="absolute top-0 left-0 origin-top-left"
                                            style={{ width: '794px', transform: `scale(${previewScale})`, transformOrigin: 'top left' }}
                                        >
                                            <div ref={resumeRef} className="w-[794px] bg-white">
                                                <ResumeTemplate data={resumeData} template={resumeData.template} primaryColor={resumeData.color} customStyle={customStyle} />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Luxury Template Library */}
                                <div className="space-y-4 pt-6 border-t border-[var(--border)]">
                                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                                        <div>
                                            <h3 className="text-2xl font-black uppercase tracking-tight text-[var(--text)]">Design Template Library</h3>
                                            <p className="text-[var(--text-muted)] text-xs sm:text-sm">Select a high-performance ATS template layout.</p>
                                        </div>
                                        <div className="text-[10px] font-extrabold text-[var(--text-muted)] uppercase tracking-widest bg-[var(--surface-hover)] px-4 py-2 rounded-full border border-[var(--border)]">
                                            {TEMPLATES.length} Live Layouts
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
                                        {TEMPLATES.map(t => (
                                            <div
                                                key={t.id}
                                                onClick={() => {
                                                    setResumeData({ ...resumeData, template: t.id });
                                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                                }}
                                                className={`group cursor-pointer relative rounded-xl overflow-hidden border-2 transition-all duration-300 ${resumeData.template === t.id
                                                    ? 'border-blue-500 ring-4 ring-blue-500/20 scale-[1.03] shadow-xl z-10'
                                                    : 'border-[var(--border)] hover:border-[var(--accent)] hover:scale-[1.02]'
                                                    }`}
                                            >
                                                {/* Thumbnail Rendering */}
                                                <div className="aspect-[1/1.414] bg-white overflow-hidden relative grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700">
                                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[794px] origin-top scale-[0.18] sm:scale-[0.17] md:scale-[0.18] pointer-events-none transform-gpu">
                                                        <ResumeTemplate data={THUMBNAIL_RESUME_DATA} template={t.id} />
                                                    </div>
                                                </div>

                                                {/* Overlay Info */}
                                                <div className={`absolute inset-0 bg-gradient-to-t from-black/95 via-black/10 to-transparent transition-opacity duration-500 flex flex-col justify-end p-4 ${resumeData.template === t.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                                                    }`}>
                                                    <p className="text-gray-900 dark:text-white text-[10px] font-black uppercase tracking-tighter sm:tracking-widest leading-none mb-1">{t.name}</p>
                                                    {resumeData.template === t.id && <p className="text-blue-400 text-[8px] font-black uppercase tracking-widest">Currently Active</p>}
                                                </div>

                                                {/* Active Badge */}
                                                {resumeData.template === t.id && (
                                                    <div className="absolute top-3 right-3 bg-blue-500 text-gray-900 dark:text-white rounded-full p-1.5 shadow-xl z-20 animate-bounce-subtle">
                                                        <CheckCircle size={14} />
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                {/* Mobile Preview Modal */}
                {mobilePreviewOpen && (
                    <div className="fixed inset-0 z-50 lg:hidden animate-fadeIn flex flex-col bg-black/90 backdrop-blur-xl">
                        <div className="flex justify-between items-center px-4 py-3 bg-[var(--surface)] border-b border-[var(--border)]">
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                                <h3 className="text-sm font-bold tracking-tight text-[var(--text)]">Live Resume Preview</h3>
                            </div>
                            <button
                                onClick={() => setMobilePreviewOpen(false)}
                                className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-[var(--text)] hover:bg-white/20 transition-all"
                            >
                                <X size={18} />
                            </button>
                        </div>
                        <div className="flex-1 overflow-y-auto p-4 flex flex-col items-center justify-start">
                            <div className="w-full max-w-[400px] overflow-hidden rounded-xl shadow-2xl border border-[var(--border)] bg-white my-2" style={{ transform: 'scale(0.85)', transformOrigin: 'top center' }}>
                                <ResumeTemplate data={resumeData} template={resumeData.template} primaryColor={resumeData.color} />
                            </div>
                        </div>
                        <div className="p-4 bg-[var(--surface)] border-t border-[var(--border)]">
                            <Button onClick={() => setMobilePreviewOpen(false)} className="w-full py-3 bg-blue-600 text-white font-bold text-xs rounded-xl shadow-lg">
                                Back to Editing
                            </Button>
                        </div>
                    </div>
                )}

                {/* Mobile Bottom Navigation Bar (Step 2) */}
                {step === 2 && (
                    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[var(--surface)]/95 border-t border-[var(--border)] backdrop-blur-md p-3 shadow-2xl flex items-center justify-between gap-3">
                        <Button
                            variant="secondary"
                            size="md"
                            onClick={() => setMobilePreviewOpen(true)}
                            className="flex-1 py-3 text-xs font-bold flex items-center justify-center gap-2 bg-[var(--bg)] border-[var(--border)] text-[var(--text)] rounded-xl"
                        >
                            <Eye size={16} />
                            Preview Resume
                        </Button>

                        <Button
                            variant="accent"
                            size="md"
                            onClick={() => setStep(3)}
                            className="flex-1 py-3 text-xs font-bold flex items-center justify-center gap-2 bg-blue-600 text-white shadow-lg rounded-xl"
                        >
                            <Palette size={16} />
                            Next: Style & Export →
                        </Button>
                    </div>
                )}

                <ToolSEOContent toolName="Free Resume Builder — 50+ Professional Templates" toolDescription="Build a professional resume in minutes with ToolBasketAI" />
            </main>
            <Footer />
        </div>
    );
}
