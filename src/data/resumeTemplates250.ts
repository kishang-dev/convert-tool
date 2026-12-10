import { ResumeData } from '@/lib/api';

export interface ResumeTemplateMeta {
    id: string;
    name: string;
    category: string;
    description: string;
}

const esc = (s?: string) =>
    (s || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

const m = <T,>(a: T[], f: (item: T) => string) => a.map(f).join('');

function buildEngine(data: ResumeData) {
    const p = data.personalInfo || ({} as any);
    const D = {
        name: esc(p.fullName || 'Your Name'),
        role: esc(data.experience?.[0]?.position || 'Professional'),
        email: esc(p.email || ''),
        phone: esc(p.phone || ''),
        loc: esc(p.address || ''),
        link: esc(p.linkedin || p.website || ''),
        summary: esc(p.summary || ''),
        exp: (data.experience || []).map((e) => ({
            co: esc(e.company),
            role: esc(e.position),
            date: `${esc(e.startDate)}${e.endDate ? ` – ${esc(e.endDate)}` : ' – Present'}`,
            pts: (e.description || '')
                .split('\n')
                .map((x) => x.replace(/^[•\-*]\s*/, '').trim())
                .filter(Boolean)
                .map(esc),
        })),
        proj: (data.projects || []).map((pr) => ({
            n: esc(pr.name),
            t: esc(pr.link || ''),
            d: esc(pr.description),
        })),
        pubs: [] as { n: string; d: string; s: string }[],
        vol: [] as { n: string; t: string; d: string }[],
        edu: (data.education || []).map((ed) => ({
            s: esc(ed.school),
            d: `${esc(ed.degree)}${ed.fieldOfStudy ? ` in ${esc(ed.fieldOfStudy)}` : ''}`,
            t: `${esc(ed.startDate)}${ed.endDate ? ` – ${esc(ed.endDate)}` : ''}`,
        })),
        skills: (data.skills || []).map(esc),
        langs: (data.languages || []).map((l: any) =>
            typeof l === 'string' ? [esc(l), ''] : [esc(l.name || l.language || ''), esc(l.level || l.proficiency || '')]
        ),
        certs: (data.certifications || []).map((c: any) => ({
            n: esc(c.name || c.title || ''),
            s: esc(c.issuer || ''),
            t: esc(c.date || c.year || ''),
        })),
        interests: '',
        ref: { n: '', r: '', e: '' },
    };

    const contact = [D.email, D.phone, D.loc, D.link].filter(Boolean);
    const ini = D.name
        .split(' ')
        .filter(Boolean)
        .map((w) => w[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();

    let mode = '';
    const HC = (x: string) => 'text-xs font-bold tracking-[.18em] uppercase ' + x;
    const sec = (t: string, hc: string, b: string) => {
        if (!b) return '';
        if (mode === 'skip' && t === 'Skills') return '';
        return mode === 'row'
            ? `<section class="grid sm:grid-cols-[120px_1fr] gap-4 border-t border-slate-200 py-4"><h2 class="${hc}">${t}</h2><div>${b}</div></section>`
            : `<section class="${mode === 'card' ? 'bg-white rounded-xl shadow-sm p-5 mb-4' : 'mb-6'}"><h2 class="${hc} mb-3">${t}</h2>${b}</section>`;
    };

    const E = (o: any) =>
        m(
            D.exp,
            (e) =>
                `<div class="mb-4 ${o.tl || ''}"><div class="flex justify-between gap-3"><b class="${o.c}">${e.co}</b><span class="text-gray-500 shrink-0">${e.date}</span></div><p class="${o.r}">${e.role}</p>${
                    o.b
                        ? `<ul class="list-disc ml-4 mt-1 space-y-0.5">${m(e.pts, (pt) => `<li>${pt}</li>`)}</ul>`
                        : `<p class="mt-1 leading-relaxed">${e.pts.join(' ')}</p>`
                }</div>`
        );

    const P = (o: any) =>
        m(
            D.proj,
            (pr) =>
                `<div class="mb-3"><div class="flex justify-between gap-3"><b class="${o.c}">${pr.n}</b><span class="${o.l} shrink-0">${pr.t}</span></div><p class="leading-relaxed">${pr.d}</p></div>`
        );

    const main = (hc: string, o: any) =>
        (D.summary ? sec('Profile', hc, `<p class="leading-relaxed">${D.summary}</p>`) : '') +
        (D.exp.length ? sec('Experience', hc, E(o)) : '') +
        (D.proj.length ? sec('Projects', hc, P(o)) : '');

    const side = (hc: string, ch: string) =>
        (D.edu.length
            ? sec(
                  'Education',
                  hc,
                  m(
                      D.edu,
                      (e) =>
                          `<div class="mb-2"><b class="block">${e.s}</b><span class="block text-gray-500">${e.d}</span><span class="block text-gray-400 text-[10px]">${e.t}</span></div>`
                  )
              )
            : '') +
        (D.skills.length
            ? sec('Skills', hc, `<div class="flex flex-wrap gap-1.5">${m(D.skills, (s) => `<span class="${ch}">${s}</span>`)}</div>`)
            : '') +
        (D.langs.length
            ? sec(
                  'Languages',
                  hc,
                  m(D.langs, (l) => `<div class="flex justify-between mb-1"><b>${l[0]}</b><span class="text-gray-500">${l[1]}</span></div>`)
              )
            : '') +
        (D.certs.length
            ? sec(
                  'Certifications',
                  hc,
                  m(D.certs, (c) => `<div class="mb-2"><b class="block">${c.n}</b><span class="text-gray-500">${c.s}${c.t ? ` · ${c.t}` : ''}</span></div>`)
              )
            : '');

    const cl = () => m(contact, (x) => `<p>${x}</p>`);

    const T: { n: string; d: string; cat: string; r: () => string }[] = [
        {
            n: 'Classic Blue',
            cat: 'Classic',
            d: 'Clean two-column layout with a blue top bar and skill pills.',
            r: () => {
                const hc = HC('text-slate-700'),
                    o = { c: 'text-slate-900', r: 'text-blue-600 font-semibold', l: 'text-blue-600' };
                return `<div class="text-xs text-slate-600"><div class="h-1.5 bg-blue-600"></div><header class="px-10 pt-9 pb-6 flex flex-wrap justify-between gap-4 border-b border-slate-100"><div><h1 class="text-5xl font-extrabold tracking-tight text-slate-900">${D.name}</h1><p class="text-blue-600 font-semibold mt-1">${D.role}</p></div><div class="sm:text-right leading-5">${cl()}</div></header><div class="px-10 py-7 grid md:grid-cols-[1fr_230px] gap-10"><div>${main(hc, o)}</div><aside>${side(hc, 'text-[10px] text-blue-600 border border-blue-200 bg-blue-50 rounded-full px-2.5 py-0.5')}</aside></div></div>`;
            },
        },
        {
            n: 'Navy Sidebar',
            cat: 'Sidebar',
            d: 'Navy sidebar for contact, skills and credentials; career story on the right.',
            r: () => {
                const hc = HC('text-slate-900 border-b border-slate-200 pb-1'),
                    o = { c: 'text-slate-900', r: 'text-sky-700 font-semibold', l: 'text-sky-700', b: 1 };
                return `<div class="grid md:grid-cols-[250px_1fr] text-xs text-slate-600"><aside class="dk bg-slate-800 text-slate-200 p-7"><div class="w-16 h-16 rounded-full bg-sky-500 text-white text-xl font-bold grid place-items-center mb-4">${ini}</div><div class="space-y-1 mb-6 break-words">${cl()}</div>${side(HC('text-sky-300'), 'text-[10px] bg-white/10 text-white rounded px-2 py-0.5')}</aside><div class="p-8"><h1 class="text-4xl font-extrabold text-slate-900">${D.name}</h1><p class="text-sky-700 font-semibold mb-5">${D.role}</p>${main(hc, o)}</div></div>`;
            },
        },
        {
            n: 'Executive Serif',
            cat: 'Executive',
            d: 'Centered serif header with a refined single-column body.',
            r: () => {
                const hc = HC('serif text-slate-900 border-b border-slate-300 pb-1'),
                    o = { c: 'text-slate-900', r: 'italic text-slate-500', l: 'text-slate-500', b: 1 };
                return `<div class="p-10 text-xs text-slate-600"><header class="text-center border-b-2 border-slate-900 pb-4 mb-6"><h1 class="serif text-4xl font-extrabold text-slate-900">${D.name}</h1><p class="serif italic text-slate-500 mt-1">${D.role}</p><p class="mt-2">${contact.join(' · ')}</p></header>${main(hc, o)}<div class="grid sm:grid-cols-2 gap-x-10">${side(hc, 'text-[10px] bg-slate-100 text-slate-700 rounded px-2 py-0.5')}</div></div>`;
            },
        },
        {
            n: 'Minimal Rows',
            cat: 'Minimal',
            d: 'Quiet label-and-content rows separated by hairlines.',
            r: () => {
                mode = 'row';
                const hc = HC('text-slate-400'),
                    o = { c: 'text-slate-900', r: 'text-slate-500', l: 'text-slate-500', b: 1 };
                return `<div class="p-10 text-xs text-slate-600"><h1 class="text-4xl font-bold tracking-tight text-slate-900">${D.name}</h1><p class="text-slate-500 mt-1">${D.role} · ${contact.join(' · ')}</p><div class="mt-6">${main(hc, o)}${side(hc, 'text-[10px] border border-slate-300 text-slate-700 rounded px-2 py-0.5')}</div></div>`;
            },
        },
        {
            n: 'Emerald Band',
            cat: 'Modern',
            d: 'Solid green header band with a tinted sidebar.',
            r: () => {
                const hc = HC('text-emerald-700'),
                    o = { c: 'text-slate-900', r: 'text-emerald-700 font-semibold', l: 'text-emerald-700' };
                return `<div class="text-xs text-slate-600"><header class="bg-emerald-700 text-white px-10 py-8"><h1 class="text-4xl font-extrabold">${D.name}</h1><p class="text-emerald-100 font-medium">${D.role}</p><p class="text-emerald-100 mt-3">${contact.join('  ·  ')}</p></header><div class="grid md:grid-cols-[1fr_235px]"><div class="p-9">${main(hc, o)}</div><aside class="bg-emerald-50 p-7">${side(hc, 'text-[10px] bg-white text-emerald-800 border border-emerald-200 rounded px-2 py-0.5')}</aside></div></div>`;
            },
        },
        {
            n: 'Violet Accent',
            cat: 'Modern',
            d: 'Bold left accent bar with a clean two-column body.',
            r: () => {
                const hc = HC('text-violet-700'),
                    o = { c: 'text-slate-900', r: 'text-violet-700 font-semibold', l: 'text-violet-700', b: 1 };
                return `<div class="border-l-[12px] border-violet-600 p-9 text-xs text-slate-600"><header class="mb-6"><h1 class="text-4xl font-black tracking-tight text-slate-900">${D.name}</h1><p class="text-violet-700 font-semibold">${D.role}</p><p class="mt-1">${contact.join(' · ')}</p></header><div class="grid md:grid-cols-[1fr_220px] gap-9"><div>${main(hc, o)}</div><aside class="md:border-l md:border-slate-100 md:pl-7">${side(hc, 'text-[10px] bg-violet-50 text-violet-700 rounded px-2 py-0.5')}</aside></div></div>`;
            },
        },
        {
            n: 'ATS Classic',
            cat: 'ATS',
            d: 'Black-and-white, recruiter-friendly format with serif text.',
            r: () => {
                const hc = HC('text-black border-b-2 border-black pb-0.5'),
                    o = { c: 'text-black', r: 'italic', l: 'text-black', b: 1 };
                return `<div class="p-10 text-xs text-gray-700" style="font-family:Georgia,serif"><header class="text-center mb-5"><h1 class="text-3xl font-bold text-black uppercase tracking-wide">${D.name}</h1><p>${D.role}</p><p class="mt-1">${contact.join(' | ')}</p></header>${main(hc, o)}${side(hc, 'text-[10px] border border-gray-400 px-2 py-0.5')}</div>`;
            },
        },
        {
            n: 'Soft Cards',
            cat: 'Modern',
            d: 'Light gray page with white rounded cards and an indigo accent.',
            r: () => {
                mode = 'card';
                const hc = HC('text-indigo-600'),
                    o = { c: 'text-slate-900', r: 'text-indigo-600 font-semibold', l: 'text-indigo-600' };
                return `<div class="bg-slate-100 p-6 text-xs text-slate-600"><header class="bg-white rounded-xl shadow-sm p-6 mb-4 flex flex-wrap justify-between gap-3 items-center"><div class="flex items-center gap-4"><div class="w-14 h-14 rounded-xl bg-indigo-600 text-white text-lg font-bold grid place-items-center">${ini}</div><div><h1 class="text-3xl font-extrabold text-slate-900">${D.name}</h1><p class="text-indigo-600 font-semibold">${D.role}</p></div></div><div class="sm:text-right">${cl()}</div></header><div class="grid md:grid-cols-[1fr_250px] gap-4"><div>${main(hc, o)}</div><aside>${side(hc, 'text-[10px] bg-indigo-50 text-indigo-700 rounded-full px-2.5 py-0.5')}</aside></div></div>`;
            },
        },
        {
            n: 'Teal Light Sidebar',
            cat: 'Sidebar',
            d: 'Soft gray sidebar with a monogram and a teal underline accent.',
            r: () => {
                const hc = HC('text-teal-700'),
                    o = { c: 'text-slate-900', r: 'text-teal-700 font-semibold', l: 'text-teal-700' };
                return `<div class="grid md:grid-cols-[240px_1fr] text-xs text-slate-600"><aside class="bg-slate-50 p-7 border-r border-slate-100"><div class="w-16 h-16 rounded-full border-2 border-teal-600 text-teal-700 text-xl font-bold grid place-items-center mb-4">${ini}</div><div class="space-y-1 mb-6 break-words">${cl()}</div>${side(hc, 'text-[10px] bg-teal-50 text-teal-800 rounded px-2 py-0.5')}</aside><div class="p-9"><h1 class="text-4xl font-extrabold text-slate-900">${D.name}</h1><p class="text-teal-700 font-semibold mb-1">${D.role}</p><div class="h-1 w-16 bg-teal-600 mb-6"></div>${main(hc, o)}</div></div>`;
            },
        },
        {
            n: 'Burgundy Elegant',
            cat: 'Executive',
            d: 'Framed page with a centered monogram and refined serif headings.',
            r: () => {
                const hc = HC('serif text-rose-900 border-b border-rose-200 pb-1'),
                    o = { c: 'text-slate-900', r: 'serif italic text-rose-800', l: 'text-rose-800' };
                return `<div class="m-4 border border-rose-200 p-8 text-xs text-slate-600"><header class="text-center mb-6"><div class="w-14 h-14 mx-auto rounded-full border border-rose-800 text-rose-900 serif text-xl grid place-items-center mb-2">${ini}</div><h1 class="serif text-4xl font-extrabold text-rose-950">${D.name}</h1><p class="uppercase tracking-[.25em] text-[10px] text-rose-800 mt-1">${D.role}</p><p class="mt-2">${contact.join(' · ')}</p></header><div class="grid md:grid-cols-[1fr_225px] gap-9"><div>${main(hc, o)}</div><aside>${side(hc, 'text-[10px] border border-rose-200 text-rose-900 rounded-full px-2.5 py-0.5')}</aside></div></div>`;
            },
        },
    ];

    const PAL = ['blue', 'emerald', 'violet', 'rose', 'amber', 'teal', 'indigo', 'cyan', 'orange', 'fuchsia', 'sky', 'slate'];
    const HS = [
        (c: string) => `text-xs font-bold tracking-[.18em] uppercase text-${c}-700`,
        (c: string) => `text-sm font-bold text-slate-900 border-b-2 border-${c}-300 pb-1`,
        (c: string) => `text-xs font-bold uppercase tracking-widest text-slate-800 border-l-4 border-${c}-500 pl-2`,
    ];
    const CH = [
        (c: string) => `text-[10px] text-${c}-700 border border-${c}-200 bg-${c}-50 rounded-full px-2.5 py-0.5`,
        (c: string) => `text-[10px] bg-${c}-100 text-${c}-800 rounded px-2 py-0.5`,
        () => 'text-[10px] border border-slate-300 text-slate-700 px-2 py-0.5',
    ];

    const FAM: [string, string, (ctx: any) => string][] = [
        ['Color Sidebar', 'Bold colored sidebar with white text beside a clean main column.', ({ c, hc, nm, o }) => `<div class='grid md:grid-cols-[245px_1fr] text-xs text-slate-600'><aside class='dw bg-${c}-700 text-white p-7'><div class='w-14 h-14 rounded-full bg-white/20 text-lg font-bold grid place-items-center mb-4'>${ini}</div><div class='space-y-1 mb-6 break-words'>${cl()}</div>${side(HC('text-white/70'), 'text-[10px] bg-white/15 rounded px-2 py-0.5')}</aside><div class='p-8'><h1 class='text-4xl ${nm} text-slate-900'>${D.name}</h1><p class='text-${c}-700 font-semibold mb-5'>${D.role}</p>${main(hc, o)}</div></div>`],
        ['Tinted Right Panel', 'Accent-ruled header with a softly tinted right-hand panel.', ({ c, hc, ch, nm, o }) => `<div class='text-xs text-slate-600'><header class='px-9 pt-8 pb-5 border-b-4 border-${c}-600 flex flex-wrap justify-between gap-3 items-end'><div><h1 class='text-4xl ${nm} text-slate-900'>${D.name}</h1><p class='text-${c}-700 font-semibold'>${D.role}</p></div><div class='sm:text-right'>${cl()}</div></header><div class='grid md:grid-cols-[1fr_235px]'><div class='p-8'>${main(hc, o)}</div><aside class='bg-${c}-50 p-7'>${side(hc, ch)}</aside></div></div>`],
        ['Centered Split', 'Centered header and a divider between main and side columns.', ({ c, hc, ch, nm, o }) => `<div class='p-9 text-xs text-slate-600'><header class='text-center pb-5 mb-6 border-b border-${c}-200'><h1 class='text-4xl ${nm} text-slate-900'>${D.name}</h1><p class='text-${c}-700 font-semibold uppercase tracking-[.2em] text-[11px] mt-1'>${D.role}</p><p class='mt-2'>${contact.join(' · ')}</p></header><div class='grid md:grid-cols-[1fr_1px_230px] gap-8'><div>${main(hc, o)}</div><i class='hidden md:block bg-${c}-100'></i><aside>${side(hc, ch)}</aside></div></div>`],
        ['Accent Rows', 'Label-and-content rows under a thin colored top bar.', ({ c, ch, nm, o }) => ((mode = 'row'), `<div class='text-xs text-slate-600'><div class='h-2 bg-${c}-600'></div><div class='p-10'><h1 class='text-4xl ${nm} text-slate-900'>${D.name}</h1><p class='text-${c}-700 font-semibold'>${D.role}</p><p class='mb-4'>${contact.join(' · ')}</p>${main(HC('text-' + c + '-700'), o)}${side(HC('text-' + c + '-700'), ch)}</div></div>`)],
        ['Name Box', 'Name in a solid color block with a tinted contact strip.', ({ c, hc, ch, nm, o }) => `<div class='p-8 text-xs text-slate-600'><header class='mb-6'><div class='bg-${c}-700 text-white px-6 py-5'><h1 class='text-4xl ${nm}'>${D.name}</h1><p class='text-white/80 font-medium'>${D.role}</p></div><p class='bg-${c}-50 px-6 py-2 text-${c}-900'>${contact.join('  ·  ')}</p></header><div class='grid md:grid-cols-[1fr_230px] gap-9'><div>${main(hc, o)}</div><aside>${side(hc, ch)}</aside></div></div>`],
        ['Three-Column Footer', 'Single-column story with credentials in a three-column footer.', ({ c, hc, ch, nm, o }) => `<div class='p-10 text-xs text-slate-600'><header class='mb-5 flex flex-wrap justify-between gap-3 items-end'><div><h1 class='text-4xl ${nm} text-slate-900'>${D.name}</h1><p class='text-${c}-700 font-semibold'>${D.role}</p></div><div class='sm:text-right'>${cl()}</div></header><div class='h-px bg-${c}-200 mb-6'></div>${main(hc, o)}<div class='grid sm:grid-cols-3 gap-x-8'>${side(hc, ch)}</div></div>`],
        ['Left Rule', 'Thin vertical accent rules guide the eye down each column.', ({ c, hc, ch, nm, o }) => `<div class='p-9 text-xs text-slate-600'><header class='mb-6'><h1 class='text-4xl ${nm} text-slate-900'>${D.name}</h1><p class='text-${c}-700 font-semibold'>${D.role}</p><p class='mt-1'>${contact.join(' · ')}</p></header><div class='grid md:grid-cols-[1fr_225px] gap-8'><div class='border-l-2 border-${c}-300 pl-5'>${main(hc, o)}</div><aside class='border-l-2 border-${c}-300 pl-5'>${side(hc, ch)}</aside></div></div>`],
        ['Top-Rule Cards', 'White cards with a colored top rule on a light gray page.', ({ c, hc, ch, nm, o }) => ((mode = 'card'), `<div class='bg-slate-100 p-6 text-xs text-slate-600'><header class='bg-white rounded-xl shadow-sm p-6 mb-4 border-t-4 border-${c}-500'><h1 class='text-3xl ${nm} text-slate-900'>${D.name}</h1><p class='text-${c}-700 font-semibold'>${D.role}</p><p class='mt-1'>${contact.join(' · ')}</p></header><div class='grid md:grid-cols-[1fr_245px] gap-4'><div class='[&>section]:border-t-4 [&>section]:border-${c}-400'>${main(hc, o)}</div><aside class='[&>section]:border-t-4 [&>section]:border-${c}-400'>${side(hc, ch)}</aside></div></div>`)],
        ['Monogram Panel', 'Tinted left panel with a solid monogram and a short accent line.', ({ c, hc, ch, nm, o }) => `<div class='grid md:grid-cols-[240px_1fr] text-xs text-slate-600'><aside class='bg-${c}-50 p-7'><div class='w-16 h-16 rounded-full bg-${c}-600 text-white text-xl font-bold grid place-items-center mb-4'>${ini}</div><div class='space-y-1 mb-6 break-words'>${cl()}</div>${side(hc, ch)}</aside><div class='p-9'><h1 class='text-4xl ${nm} text-slate-900'>${D.name}</h1><p class='text-${c}-700 font-semibold'>${D.role}</p><div class='h-1 w-14 bg-${c}-600 my-4'></div>${main(hc, o)}</div></div>`],
        ['Career Timeline', 'Experience shown on a vertical timeline with dot markers.', ({ c, hc, ch, nm, o }) => { const to = { ...o, tl: `border-l-2 border-${c}-300 pl-4 relative before:content-[''] before:absolute before:-left-[5px] before:top-1 before:w-2 before:h-2 before:rounded-full before:bg-${c}-500` }; return `<div class='p-9 text-xs text-slate-600'><header class='mb-6 pb-4 border-b border-slate-200'><h1 class='text-4xl ${nm} text-slate-900'>${D.name}</h1><p class='text-${c}-700 font-semibold'>${D.role}</p><p class='mt-1'>${contact.join(' · ')}</p></header><div class='grid md:grid-cols-[1fr_225px] gap-9'><div>${main(hc, to)}</div><aside>${side(hc, ch)}</aside></div></div>`; }],
        ['Skill Pills Header', 'Tinted header carrying contact details and all skills as pills.', ({ c, hc, ch, nm, o }) => ((mode = 'skip'), `<div class='text-xs text-slate-600'><header class='bg-${c}-50 px-9 py-7'><h1 class='text-4xl ${nm} text-slate-900'>${D.name}</h1><p class='text-${c}-700 font-semibold'>${D.role}</p><p class='mt-1'>${contact.join(' · ')}</p><div class='flex flex-wrap gap-1.5 mt-4'>${m(D.skills, (s) => `<span class='${ch}'>${s}</span>`)}</div></header><div class='grid md:grid-cols-[1fr_230px] gap-9 p-9'><div>${main(hc, o)}</div><aside>${side(hc, ch)}</aside></div></div>`)],
        ['Framed Serif', 'Thin framed page with a centered monogram and serif name.', ({ c, hc, ch, o }) => `<div class='m-4 border-2 border-${c}-200 p-8 text-xs text-slate-600'><header class='text-center mb-6'><div class='w-14 h-14 mx-auto rounded-full border border-${c}-700 text-${c}-800 serif text-xl grid place-items-center mb-2'>${ini}</div><h1 class='serif text-4xl font-extrabold text-slate-900'>${D.name}</h1><p class='uppercase tracking-[.25em] text-[10px] text-${c}-700 mt-1'>${D.role}</p><p class='mt-2'>${contact.join(' · ')}</p></header><div class='grid md:grid-cols-[1fr_225px] gap-9'><div>${main(hc, o)}</div><aside>${side(hc, ch)}</aside></div></div>`],
    ];

    FAM.forEach(([fn, fd, f], fi) => {
        for (let k = 0; k < 6; k++) {
            const c = PAL[(fi * 2 + k) % 12];
            T.push({
                n: `${fn} · ${c[0].toUpperCase() + c.slice(1)}`,
                cat: fn,
                d: fd,
                r: () => f({ c, hc: HS[k % 3](c) + (k % 2 ? ' serif' : ''), ch: CH[k % 3](c), nm: k % 2 ? 'serif font-extrabold' : 'font-extrabold tracking-tight', o: { c: 'text-slate-900', r: `text-${c}-700 font-semibold`, l: `text-${c}-700`, b: k % 2 } }),
            });
        }
    });

    const FAM2: [string, string, (ctx: any) => string][] = [
        ['Contact Bar', 'Colored contact strip across the top, then a clean two-column body.', ({ c, hc, ch, nm, o }) => `<div class='text-xs text-slate-600'><div class='bg-${c}-700 text-white px-9 py-2 flex flex-wrap gap-x-6 gap-y-1 text-[11px]'>${m(contact, (x) => `<span>${x}</span>`)}</div><header class='px-9 pt-7 pb-5'><h1 class='text-4xl ${nm} text-slate-900'>${D.name}</h1><p class='text-${c}-700 font-semibold'>${D.role}</p></header><div class='px-9 pb-9 grid md:grid-cols-[1fr_230px] gap-9'><div>${main(hc, o)}</div><aside>${side(hc, ch)}</aside></div></div>`],
        ['Dark Right Panel', 'Charcoal right-hand panel for contact and credentials.', ({ c, hc, nm, o }) => `<div class='grid md:grid-cols-[1fr_250px] text-xs text-slate-600'><div class='p-9'><h1 class='text-4xl ${nm} text-slate-900'>${D.name}</h1><p class='text-${c}-700 font-semibold mb-5'>${D.role}</p>${main(hc, o)}</div><aside class='dk bg-slate-900 text-slate-200 p-7'><div class='space-y-1 mb-6 break-words'>${cl()}</div>${side(HC('text-' + c + '-300'), 'text-[10px] bg-white/10 text-white rounded px-2 py-0.5')}</aside></div>`],
        ['Initials Square', 'Square initials badge beside the name, contact on the right.', ({ c, hc, ch, nm, o }) => `<div class='text-xs text-slate-600'><header class='flex items-center gap-5 px-9 pt-8 pb-6 border-b border-slate-200'><div class='w-16 h-16 bg-${c}-600 text-white text-2xl font-bold grid place-items-center shrink-0'>${ini}</div><div class='flex-1'><h1 class='text-4xl ${nm} text-slate-900'>${D.name}</h1><p class='text-${c}-700 font-semibold'>${D.role}</p></div><div class='hidden sm:block text-right'>${cl()}</div></header><div class='p-9 grid md:grid-cols-[1fr_225px] gap-9'><div>${main(hc, o)}</div><aside>${side(hc, ch)}</aside></div></div>`],
        ['Magazine Columns', 'Sections flow across two even columns under a ruled header.', ({ c, hc, ch, nm, o }) => `<div class='p-9 text-xs text-slate-600'><header class='mb-6 pb-4 border-b-2 border-${c}-600 flex flex-wrap justify-between gap-3 items-end'><div><h1 class='text-4xl ${nm} text-slate-900'>${D.name}</h1><p class='text-${c}-700 font-semibold'>${D.role}</p></div><div class='sm:text-right'>${cl()}</div></header><div class='md:columns-2 gap-9 [&>section]:break-inside-avoid'>${main(hc, o)}${side(hc, ch)}</div></div>`],
        ['Split Header', 'Two-tone header: solid name block beside a tinted contact block.', ({ c, hc, ch, nm, o }) => `<div class='text-xs text-slate-600'><header class='grid sm:grid-cols-2'><div class='bg-${c}-700 text-white p-8'><h1 class='text-4xl ${nm}'>${D.name}</h1><p class='text-white/80 font-medium'>${D.role}</p></div><div class='bg-${c}-50 p-8 flex flex-col justify-center'>${cl()}</div></header><div class='p-9 grid md:grid-cols-[1fr_230px] gap-9'><div>${main(hc, o)}</div><aside>${side(hc, ch)}</aside></div></div>`],
        ['Boxed Sidebar', 'Credentials in a thin outlined box beside the main story.', ({ c, hc, ch, nm, o }) => `<div class='p-8 text-xs text-slate-600'><header class='mb-6'><h1 class='text-4xl ${nm} text-slate-900'>${D.name}</h1><p class='text-${c}-700 font-semibold'>${D.role}</p><p class='mt-1'>${contact.join(' · ')}</p></header><div class='grid md:grid-cols-[235px_1fr] gap-7'><aside class='border border-${c}-200 rounded-lg p-5 self-start'>${side(hc, ch)}</aside><div>${main(hc, o)}</div></div></div>`],
        ['Centered Headings', 'Section titles centered between fine lines; calm and balanced.', ({ c, ch, nm, o }) => `<div class='p-10 text-xs text-slate-600'><header class='text-center mb-7'><h1 class='text-4xl ${nm} text-slate-900'>${D.name}</h1><p class='text-${c}-700 font-semibold uppercase tracking-[.2em] text-[11px] mt-1'>${D.role}</p><p class='mt-2'>${contact.join(' · ')}</p></header>${main(`text-xs font-bold uppercase tracking-[.25em] text-${c}-700 flex items-center gap-3 before:content-[''] before:h-px before:flex-1 before:bg-${c}-200 after:content-[''] after:h-px after:flex-1 after:bg-${c}-200`, o)}<div class='grid sm:grid-cols-2 gap-x-10'>${side(`text-xs font-bold uppercase tracking-[.25em] text-${c}-700`, ch)}</div></div>`],
        ['Label Headings', 'Section titles as soft filled labels in a two-column page.', ({ c, ch, nm, o }) => { const hc = `inline-block bg-${c}-100 text-${c}-800 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded`; return `<div class='p-9 text-xs text-slate-600'><header class='mb-6 flex flex-wrap justify-between gap-3 items-start'><div><h1 class='text-4xl ${nm} text-slate-900'>${D.name}</h1><p class='inline-block mt-1 bg-${c}-600 text-white font-semibold px-3 py-0.5 rounded-full'>${D.role}</p></div><div class='sm:text-right'>${cl()}</div></header><div class='grid md:grid-cols-[1fr_225px] gap-9'><div>${main(hc, o)}</div><aside>${side(hc, ch)}</aside></div></div>`; }],
        ['Numbered Sections', 'Sections numbered 1, 2, 3 for a structured, editorial feel.', ({ c, ch, nm, o }) => { const hc = `text-xs font-bold uppercase tracking-widest text-slate-800 [counter-increment:s] before:content-[counter(s)] before:mr-2 before:text-${c}-600`; return `<div class='p-9 text-xs text-slate-600 [counter-reset:s]'><header class='mb-6 pb-4 border-b border-slate-200'><h1 class='text-4xl ${nm} text-slate-900'>${D.name}</h1><p class='text-${c}-700 font-semibold'>${D.role}</p><p class='mt-1'>${contact.join(' · ')}</p></header><div class='grid md:grid-cols-[1fr_225px] gap-9'><div>${main(hc, o)}</div><aside>${side(hc, ch)}</aside></div></div>`; }],
        ['Paper On Tint', 'White sheet with a soft shadow resting on a tinted background.', ({ c, hc, ch, nm, o }) => `<div class='bg-${c}-50 p-5 text-xs text-slate-600'><div class='bg-white rounded-lg shadow-md'><header class='px-8 pt-8 pb-5 border-b border-${c}-100 flex flex-wrap justify-between gap-3'><div><h1 class='text-4xl ${nm} text-slate-900'>${D.name}</h1><p class='text-${c}-700 font-semibold'>${D.role}</p></div><div class='sm:text-right'>${cl()}</div></header><div class='p-8 grid md:grid-cols-[1fr_225px] gap-8'><div>${main(hc, o)}</div><aside>${side(hc, ch)}</aside></div></div></div>`],
    ];

    FAM2.forEach(([fn, fd, f], fi) => {
        for (let k = 0; k < 8; k++) {
            const c = PAL[(fi * 5 + k) % 12];
            T.push({
                n: `${fn} · ${c[0].toUpperCase() + c.slice(1)}`,
                cat: fn,
                d: fd,
                r: () => f({ c, hc: HS[k % 3](c) + (k % 2 ? ' serif' : ''), ch: CH[(k + 1) % 3](c), nm: k % 2 ? 'serif font-extrabold' : 'font-extrabold tracking-tight', o: { c: 'text-slate-900', r: `text-${c}-700 font-semibold`, l: `text-${c}-700`, b: (k >> 1) % 2 } }),
            });
        }
    });

    const FAM3: [string, string, (ctx: any) => string][] = [
        ['Corner Accent', 'A colored corner mark at the top-left with a clean two-column body.', ({ c, hc, ch, nm, o }) => `<div class='relative overflow-hidden text-xs text-slate-600'><i class='absolute top-0 left-0 w-24 h-24 bg-${c}-600' style='clip-path:polygon(0 0,100% 0,0 100%)'></i><header class='px-9 pt-9 pb-5 sm:pl-28'><h1 class='text-4xl ${nm} text-slate-900'>${D.name}</h1><p class='text-${c}-700 font-semibold'>${D.role}</p><p class='mt-1'>${contact.join(' · ')}</p></header><div class='px-9 pb-9 grid md:grid-cols-[1fr_225px] gap-9'><div>${main(hc, o)}</div><aside>${side(hc, ch)}</aside></div></div>`],
        ['Two-Column Footer', 'Main story first, credentials in an even two-column footer.', ({ c, hc, ch, nm, o }) => `<div class='p-10 text-xs text-slate-600'><header class='mb-6 flex flex-wrap justify-between gap-3 items-end border-b border-${c}-200 pb-4'><div><h1 class='text-4xl ${nm} text-slate-900'>${D.name}</h1><p class='text-${c}-700 font-semibold'>${D.role}</p></div><div class='sm:text-right'>${cl()}</div></header>${main(hc, o)}<div class='grid sm:grid-cols-2 gap-x-10'>${side(hc, ch)}</div></div>`],
        ['Underline Name', 'Large name over a full-width rule, role and contact on one line.', ({ c, hc, ch, nm, o }) => `<div class='p-9 text-xs text-slate-600'><h1 class='text-5xl ${nm} text-slate-900 pb-3 border-b-4 border-${c}-600'>${D.name}</h1><div class='flex flex-wrap justify-between gap-2 py-3 border-b border-slate-200 mb-6'><b class='text-${c}-700'>${D.role}</b><span>${contact.join(' · ')}</span></div><div class='grid md:grid-cols-[1fr_225px] gap-9'><div>${main(hc, o)}</div><aside>${side(hc, ch)}</aside></div></div>`],
        ['Bar Headings', 'Full-width colored bars as section headings.', ({ c, ch, nm, o }) => { const hc = `bg-${c}-700 text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1.5`; return `<div class='p-9 text-xs text-slate-600'><header class='mb-6 flex flex-wrap justify-between gap-3 items-end'><div><h1 class='text-4xl ${nm} text-slate-900'>${D.name}</h1><p class='text-${c}-700 font-semibold'>${D.role}</p></div><div class='sm:text-right'>${cl()}</div></header><div class='grid md:grid-cols-[1fr_225px] gap-8'><div>${main(hc, o)}</div><aside>${side(hc, ch)}</aside></div></div>`; }],
        ['Dotted Classic', 'Traditional Georgia-style page with dotted section rules.', ({ c, ch, o }) => { const hc = `text-base font-bold text-${c}-800 border-b-2 border-dotted border-${c}-300 pb-1`; return `<div class='p-10 text-xs text-slate-700' style='font-family:Georgia,serif'><header class='text-center mb-6'><h1 class='text-4xl font-bold text-slate-900'>${D.name}</h1><p class='italic text-${c}-800'>${D.role}</p><p class='mt-1'>${contact.join(' · ')}</p></header>${main(hc, o)}<div class='grid sm:grid-cols-2 gap-x-10'>${side(hc, ch)}</div></div>`; }],
        ['Gradient Band', 'Subtle two-tone gradient header over a white two-column page.', ({ c, hc, ch, nm, o }) => `<div class='text-xs text-slate-600'><header class='bg-gradient-to-r from-${c}-700 to-${c}-500 text-white px-9 py-8 flex flex-wrap justify-between gap-3 items-end'><div><h1 class='text-4xl ${nm}'>${D.name}</h1><p class='text-white/85 font-medium'>${D.role}</p></div><div class='sm:text-right text-white/90'>${cl()}</div></header><div class='p-9 grid md:grid-cols-[1fr_230px] gap-9'><div>${main(hc, o)}</div><aside>${side(hc, ch)}</aside></div></div>`],
        ['Slim Sidebar', 'Narrow light sidebar with a roomy main column.', ({ c, hc, ch, nm, o }) => `<div class='grid md:grid-cols-[205px_1fr] text-xs text-slate-600'><aside class='bg-slate-50 border-r border-slate-100 p-5'><div class='space-y-1 mb-5 break-words'>${cl()}</div>${side(hc, ch)}</aside><div class='p-9'><h1 class='text-4xl ${nm} text-slate-900'>${D.name}</h1><p class='text-${c}-700 font-semibold mb-6'>${D.role}</p>${main(hc, o)}</div></div>`],
        ['Shaded Label Column', 'Rows with softly shaded section labels on the left.', ({ c, ch, nm, o }) => ((mode = 'row'), `<div class='p-10 text-xs text-slate-600'><header class='mb-5'><h1 class='text-4xl ${nm} text-slate-900'>${D.name}</h1><p class='text-${c}-700 font-semibold'>${D.role} · <span class='text-slate-500 font-normal'>${contact.join(' · ')}</span></p></header><div class='[&_h2]:bg-${c}-50 [&_h2]:px-3 [&_h2]:py-1 [&_h2]:self-start [&_h2]:rounded'>${main(HC('text-' + c + '-800'), o)}${side(HC('text-' + c + '-800'), ch)}</div></div>`)],
        ['Heavy Left Mark', 'Thick accent bar beside the name and a shaded side panel.', ({ c, hc, ch, nm, o }) => `<div class='p-9 text-xs text-slate-600'><header class='mb-6 border-l-[10px] border-${c}-600 pl-4'><h1 class='text-4xl ${nm} text-slate-900'>${D.name}</h1><p class='text-${c}-700 font-semibold'>${D.role}</p><p class='mt-1'>${contact.join(' · ')}</p></header><div class='grid md:grid-cols-[1fr_235px] gap-8'><div>${main(hc, o)}</div><aside class='bg-slate-50 rounded-lg p-5 self-start'>${side(hc, ch)}</aside></div></div>`],
        ['Outlined Sections', 'Every section in a thin outlined box, two columns.', ({ c, hc, ch, nm, o }) => `<div class='p-8 text-xs text-slate-600'><header class='mb-5 flex flex-wrap justify-between gap-3 items-end'><div><h1 class='text-4xl ${nm} text-slate-900'>${D.name}</h1><p class='text-${c}-700 font-semibold'>${D.role}</p></div><div class='sm:text-right'>${cl()}</div></header><div class='grid md:grid-cols-[1fr_235px] gap-5 [&_section]:border [&_section]:border-${c}-200 [&_section]:rounded-lg [&_section]:p-4 [&_section]:mb-4'><div>${main(hc, o)}</div><aside>${side(hc, ch)}</aside></div></div>`],
    ];

    FAM3.forEach(([fn, fd, f], fi) => {
        for (let k = 0; k < 5; k++) {
            const c = PAL[(fi * 7 + k) % 12];
            T.push({
                n: `${fn} · ${c[0].toUpperCase() + c.slice(1)}`,
                cat: fn,
                d: fd,
                r: () => f({ c, hc: HS[k % 3](c) + (k % 2 ? ' serif' : ''), ch: CH[(k + 2) % 3](c), nm: k % 2 ? 'serif font-extrabold' : 'font-extrabold tracking-tight', o: { c: 'text-slate-900', r: `text-${c}-700 font-semibold`, l: `text-${c}-700`, b: (k + fi) % 2 } }),
            });
        }
    });

    const FAM4: [string, string, number, (ctx: any) => string][] = [
        ['Right Badge', 'Name on the left with a bold initials badge filling the right of the header.', 5, ({ c, hc, ch, nm, o }) => `<div class='text-xs text-slate-600'><header class='flex items-stretch border-b border-slate-200'><div class='flex-1 px-9 py-7'><h1 class='text-4xl ${nm} text-slate-900'>${D.name}</h1><p class='text-${c}-700 font-semibold'>${D.role}</p><p class='mt-1'>${contact.join(' · ')}</p></div><div class='bg-${c}-700 text-white text-4xl font-bold grid place-items-center w-28'>${ini}</div></header><div class='p-9 grid md:grid-cols-[1fr_225px] gap-9'><div>${main(hc, o)}</div><aside>${side(hc, ch)}</aside></div></div>`],
        ['Divided Header', 'Name and contact separated by a fine vertical line.', 5, ({ c, hc, ch, nm, o }) => `<div class='text-xs text-slate-600'><header class='grid sm:grid-cols-[1fr_auto_1fr] gap-6 items-center px-9 py-7 border-b border-slate-100'><h1 class='text-3xl ${nm} text-slate-900'>${D.name}</h1><i class='hidden sm:block w-px self-stretch bg-${c}-300'></i><div><p class='text-${c}-700 font-semibold mb-1'>${D.role}</p>${cl()}</div></header><div class='p-9 grid md:grid-cols-[1fr_225px] gap-9'><div>${main(hc, o)}</div><aside class='md:border-l md:border-slate-100 md:pl-7'>${side(hc, ch)}</aside></div></div>`],
        ['Spotlight Summary', 'Profile highlighted in a tinted callout under the header.', 5, ({ c, hc, ch, nm, o }) => `<div class='text-xs text-slate-600'><header class='px-9 pt-8 pb-5 flex flex-wrap justify-between gap-3 items-end'><div><h1 class='text-4xl ${nm} text-slate-900'>${D.name}</h1><p class='text-${c}-700 font-semibold'>${D.role}</p></div><div class='sm:text-right'>${cl()}</div></header><div class='mx-9 mb-6 bg-${c}-50 border-l-4 border-${c}-500 p-4 leading-relaxed text-slate-700'>${D.summary}</div><div class='px-9 pb-9 grid md:grid-cols-[1fr_225px] gap-9'><div class='[&>section:first-child]:hidden'>${main(hc, o)}</div><aside>${side(hc, ch)}</aside></div></div>`],
        ['Square Markers', 'Small colored square markers lead every section title.', 5, ({ c, ch, nm, o }) => { const hc = `text-xs font-bold uppercase tracking-widest text-slate-800 before:content-[''] before:inline-block before:w-2 before:h-2 before:bg-${c}-600 before:mr-2`; return `<div class='p-9 text-xs text-slate-600'><header class='mb-6 flex flex-wrap justify-between gap-3 items-end'><div><h1 class='text-4xl ${nm} text-slate-900'>${D.name}</h1><p class='text-${c}-700 font-semibold'>${D.role}</p></div><div class='sm:text-right'>${cl()}</div></header><div class='grid md:grid-cols-[1fr_225px] gap-9'><div>${main(hc, o)}</div><aside>${side(hc, ch)}</aside></div></div>`; }],
        ['Letterhead', 'Centered letterhead between double rules, single-column body.', 5, ({ c, hc, ch, nm, o }) => `<div class='p-10 text-xs text-slate-600'><header class='text-center py-4 mb-6 border-y-4 border-double border-${c}-300'><h1 class='text-4xl ${nm} text-slate-900'>${D.name}</h1><p class='uppercase tracking-[.3em] text-[10px] text-${c}-700 mt-1'>${D.role}</p><p class='mt-2'>${contact.join(' • ')}</p></header>${main(hc, o)}<div class='grid sm:grid-cols-2 gap-x-10'>${side(hc, ch)}</div></div>`],
        ['Stacked Name', 'Light first name stacked over a bold colored last name.', 5, ({ c, hc, ch, o }) => `<div class='p-9 text-xs text-slate-600'><header class='mb-6 flex flex-wrap justify-between gap-4 items-end'><h1 class='text-5xl leading-none text-slate-900'><span class='font-light'>${D.name.split(' ')[0] || ''}</span><br><span class='font-extrabold text-${c}-700'>${D.name.split(' ').slice(1).join(' ')}</span></h1><div class='sm:text-right'><p class='text-${c}-700 font-semibold mb-1'>${D.role}</p>${cl()}</div></header><div class='grid md:grid-cols-[1fr_225px] gap-9'><div>${main(hc, o)}</div><aside>${side(hc, ch)}</aside></div></div>`],
        ['Header Over Sidebar', 'Full-width colored header above a tinted left sidebar.', 4, ({ c, hc, ch, nm, o }) => `<div class='text-xs text-slate-600'><header class='bg-${c}-700 text-white px-9 py-6 flex flex-wrap justify-between gap-3 items-center'><div><h1 class='text-3xl ${nm}'>${D.name}</h1><p class='text-white/85 font-medium'>${D.role}</p></div><div class='sm:text-right text-white/90'>${cl()}</div></header><div class='grid md:grid-cols-[245px_1fr]'><aside class='bg-${c}-50 p-7'>${side(hc, ch)}</aside><div class='p-8'>${main(hc, o)}</div></div></div>`],
        ['Folder Tabs', 'Section titles styled as folder tabs on a thin colored line.', 4, ({ c, ch, nm, o }) => { const hc = `inline-block rounded-t-md bg-${c}-600 text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1`; return `<div class='p-9 text-xs text-slate-600'><header class='mb-6 flex flex-wrap justify-between gap-3 items-end'><div><h1 class='text-4xl ${nm} text-slate-900'>${D.name}</h1><p class='text-${c}-700 font-semibold'>${D.role}</p></div><div class='sm:text-right'>${cl()}</div></header><div class='grid md:grid-cols-[1fr_225px] gap-8 [&_section]:border-t-2 [&_section]:border-${c}-600'><div>${main(hc, o)}</div><aside>${side(hc, ch)}</aside></div></div>`; }],
    ];

    FAM4.forEach(([fn, fd, cnt, f], fi) => {
        for (let k = 0; k < cnt; k++) {
            const c = PAL[(fi * 5 + k + 3) % 12];
            T.push({
                n: `${fn} · ${c[0].toUpperCase() + c.slice(1)}`,
                cat: fn,
                d: fd,
                r: () => f({ c, hc: HS[(k + fi) % 3](c) + (k % 2 ? ' serif' : ''), ch: CH[(k + 1) % 3](c), nm: k % 2 ? 'serif font-extrabold' : 'font-extrabold tracking-tight', o: { c: 'text-slate-900', r: `text-${c}-700 font-semibold`, l: `text-${c}-700`, b: (k + fi) % 2 } }),
            });
        }
    });

    return T;
}

const dummyData: ResumeData = {
    template: 't1',
    personalInfo: { fullName: 'Alexandra Carter', email: 'a@b.com', phone: '123', address: 'SF', summary: '' },
    experience: [],
    education: [],
    skills: [],
    projects: [],
    languages: [],
    color: '',
    font: '',
};

export const RESUME_TEMPLATES_250: ResumeTemplateMeta[] = buildEngine(dummyData).map((t, i) => ({
    id: `t${i + 1}`,
    name: `${i + 1}. ${t.n}`,
    category: t.cat,
    description: t.d,
}));

export function renderResumeTemplateHtml(templateId: string, data: ResumeData): string {
    const list = buildEngine(data);
    const idx = Math.max(0, Math.min(list.length - 1, (parseInt(templateId.replace(/^t/i, ''), 10) || 1) - 1));
    return list[idx].r();
}

