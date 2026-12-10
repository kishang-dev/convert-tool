import React, { useMemo } from 'react';
import { ResumeData } from '@/lib/api';
import { renderResumeTemplateHtml } from '@/data/resumeTemplates250';

interface ResumeTemplateProps {
    data: ResumeData;
    template: string;
    primaryColor?: string;
    customStyle?: Record<string, any>;
}

const GlobalStyles = () => (
    <style
        dangerouslySetInnerHTML={{
            __html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&display=swap');
        @media print {
            .resume-page { box-shadow:none!important;margin:0!important;width:100%!important; }
            * { -webkit-print-color-adjust:exact!important;print-color-adjust:exact!important; }
        }
        .resume-page { -webkit-print-color-adjust:exact!important;print-color-adjust:exact!important;background:white;box-sizing:border-box;font-family:'Inter',system-ui,sans-serif; }
        .resume-page .serif { font-family:'Playfair Display',Georgia,serif; }
        .resume-page .dk b, .resume-page .dk h1, .resume-page .dk h2 { color:#fff!important; }
        .resume-page .dk .text-gray-500, .resume-page .dk .text-gray-400 { color:#cbd5e1!important; }
        .resume-page .dw b, .resume-page .dw h1, .resume-page .dw h2 { color:#fff!important; }
        .resume-page .dw .text-gray-500, .resume-page .dw .text-gray-400 { color:rgba(255,255,255,.78)!important; }
        `,
        }}
    />
);

const ResumeTemplate = React.memo(function ResumeTemplate({ data, template, primaryColor, customStyle = {} }: ResumeTemplateProps) {
    const html = useMemo(() => renderResumeTemplateHtml(template || 't1', data), [template, data]);

    const bodyFont = data.styling?.sectionFonts?.body || data.font || 'Inter';
    const bodySize = data.styling?.fontSize?.body || 10;
    const nameFont = data.styling?.sectionFonts?.name || bodyFont;
    const nameSize = data.styling?.fontSize?.name || 48;
    const headingFont = data.styling?.sectionFonts?.headings || bodyFont;
    const headingSize = data.styling?.fontSize?.headings || 14;

    const dynamicCss = useMemo(() => {
        const rules = [
            `.resume-page { font-family: '${bodyFont}', system-ui, sans-serif !important; font-size: ${bodySize}px !important; }`,
            `.resume-page h1 { font-family: '${nameFont}', system-ui, sans-serif !important; font-size: ${nameSize}px !important; line-height: 1.1 !important; }`,
            `.resume-page h2 { font-family: '${headingFont}', system-ui, sans-serif !important; font-size: ${headingSize}px !important; }`,
        ];
        if (primaryColor) {
            rules.push(`.resume-page h2 { color: ${primaryColor} !important; border-color: ${primaryColor} !important; }`);
        }
        if (customStyle.paperBg) rules.push(`.resume-page { background-color: ${customStyle.paperBg} !important; }`);
        if (customStyle.textColor) rules.push(`.resume-page, .resume-page p, .resume-page li { color: ${customStyle.textColor} !important; }`);
        if (customStyle.lineHeight) rules.push(`.resume-page p, .resume-page li { line-height: ${customStyle.lineHeight} !important; }`);
        if (customStyle.letterSpacing) rules.push(`.resume-page { letter-spacing: ${customStyle.letterSpacing}em !important; }`);
        if (customStyle.pagePadding) rules.push(`.resume-page > div { padding: ${customStyle.pagePadding}px !important; }`);
        if (customStyle.sectionGap) rules.push(`.resume-page section { margin-bottom: ${customStyle.sectionGap}px !important; }`);
        if (customStyle.nameTransform) rules.push(`.resume-page h1 { text-transform: ${customStyle.nameTransform} !important; }`);
        if (customStyle.headingTransform) rules.push(`.resume-page h2 { text-transform: ${customStyle.headingTransform} !important; }`);
        if (customStyle.headingBorder) rules.push(`.resume-page h2 { border-bottom-style: ${customStyle.headingBorder} !important; border-bottom-width: ${customStyle.headingBorder === 'none' ? '0px' : '1px'} !important; }`);
        if (customStyle.headerAlign) rules.push(`.resume-page header { text-align: ${customStyle.headerAlign} !important; }`);
        if (customStyle.bulletStyle) rules.push(`.resume-page ul { list-style-type: ${customStyle.bulletStyle} !important; }`);
        if (customStyle.pillRadius !== undefined) rules.push(`.resume-page span.rounded, .resume-page span.rounded-full { border-radius: ${customStyle.pillRadius}px !important; }`);
        if (customStyle.pageBorder) rules.push(`.resume-page { border: ${customStyle.pageBorderWidth || 2}px ${customStyle.pageBorder} ${primaryColor || '#cbd5e1'} !important; }`);
        if (customStyle.nameWeight) rules.push(`.resume-page h1 { font-weight: ${customStyle.nameWeight} !important; }`);
        if (customStyle.bodyWeight) rules.push(`.resume-page p, .resume-page li { font-weight: ${customStyle.bodyWeight} !important; }`);
        if (customStyle.hideSummary) rules.push(`.resume-page section:has(h2:contains("Profile")) { display: none !important; }`);
        if (customStyle.projMarker === 'dash') rules.push(`.resume-page ul { list-style: none !important; padding-left: 0 !important; } .resume-page ul li::before { content: "– "; font-weight: 700; }`);
        if (customStyle.projMarker === 'arrow') rules.push(`.resume-page ul { list-style: none !important; padding-left: 0 !important; } .resume-page ul li::before { content: "→ "; font-weight: 700; }`);
        if (customStyle.projMarker === 'check') rules.push(`.resume-page ul { list-style: none !important; padding-left: 0 !important; } .resume-page ul li::before { content: "✓ "; font-weight: 700; }`);
        if (customStyle.projMarker === 'star') rules.push(`.resume-page ul { list-style: none !important; padding-left: 0 !important; } .resume-page ul li::before { content: "★ "; font-weight: 700; }`);
        if (customStyle.projMarker === 'number') rules.push(`.resume-page ul { list-style-type: decimal !important; }`);
        return rules.join('\n');
    }, [bodyFont, bodySize, nameFont, nameSize, headingFont, headingSize, primaryColor, customStyle]);

    return (
        <>
            <GlobalStyles />
            <style dangerouslySetInnerHTML={{ __html: dynamicCss }} />
            <div
                className="bg-white w-[794px] min-h-[1123px] resume-page overflow-hidden flex flex-col justify-start items-stretch text-left"
                dangerouslySetInnerHTML={{ __html: html }}
            />
        </>
    );
});

export default ResumeTemplate;
