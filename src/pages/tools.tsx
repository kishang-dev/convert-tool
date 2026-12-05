import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import Breadcrumbs from '@/components/Breadcrumbs';
import Link from 'next/link';
import { C } from '@/data/landingData';
import {
    LuFileText as FileText,
    LuImage as Image,
    LuCode as Code,
    LuScanText as ScanText,
    LuSparkles as Sparkles,
    LuSearch as Search,
    LuArrowRight as ArrowRight
} from 'react-icons/lu';

interface ToolItem {
    id: string;
    title: string;
    description: string;
    category: 'pdf' | 'image' | 'developer' | 'ocr' | 'ai';
    href: string;
    badge?: string;
}

const ALL_TOOLS: ToolItem[] = [
    // PDF Tools
    { id: 'merge-pdf', title: 'Merge PDF', description: 'Combine multiple PDF files into a single document.', category: 'pdf', href: '/merge-pdf', badge: 'Popular' },
    { id: 'split-pdf', title: 'Split PDF', description: 'Extract pages or split a PDF into separate files.', category: 'pdf', href: '/split-pdf', badge: 'Popular' },
    { id: 'compress-pdf', title: 'Compress PDF', description: 'Reduce PDF file size without quality loss.', category: 'pdf', href: '/compress-pdf', badge: 'Popular' },
    { id: 'protect-pdf', title: 'Protect PDF', description: 'Encrypt PDFs with a password and permissions.', category: 'pdf', href: '/protect-pdf' },
    { id: 'pdf-unlock', title: 'Unlock PDF', description: 'Remove password and restrictions from PDFs.', category: 'pdf', href: '/pdf-unlock' },
    { id: 'rotate-pdf', title: 'Rotate PDF', description: 'Rotate PDF pages clockwise or counter-clockwise.', category: 'pdf', href: '/rotate-pdf' },
    { id: 'pdf-to-word', title: 'PDF to Word', description: 'Convert PDFs to editable Microsoft Word files.', category: 'pdf', href: '/pdf-to-word', badge: 'Popular' },
    { id: 'word-to-pdf', title: 'Word to PDF', description: 'Convert Word documents (.docx) to PDF format.', category: 'pdf', href: '/word-to-pdf' },
    { id: 'pdf-to-excel', title: 'PDF to Excel', description: 'Extract tables from PDF into Excel spreadsheets.', category: 'pdf', href: '/pdf-to-excel' },
    { id: 'excel-to-pdf', title: 'Excel to PDF', description: 'Convert Excel spreadsheets (.xlsx) to PDF.', category: 'pdf', href: '/excel-to-pdf' },
    { id: 'pdf-to-pptx', title: 'PDF to PPTX', description: 'Convert PDF slides into PowerPoint presentations.', category: 'pdf', href: '/pdf-to-pptx' },
    { id: 'ppt-to-pdf', title: 'PPT to PDF', description: 'Convert PowerPoint slides (.pptx) to PDF.', category: 'pdf', href: '/ppt-to-pdf' },
    { id: 'html-to-pdf', title: 'HTML to PDF', description: 'Convert web pages and HTML code to PDF.', category: 'pdf', href: '/html-to-pdf' },
    { id: 'pdf-to-html', title: 'PDF to HTML', description: 'Convert PDF documents into web pages.', category: 'pdf', href: '/pdf-to-html' },
    { id: 'pdf-to-text', title: 'PDF to Text', description: 'Extract clean plain text from PDF files.', category: 'pdf', href: '/pdf-to-text' },
    { id: 'text-to-pdf', title: 'Text to PDF', description: 'Convert plain text files (.txt) into PDF format.', category: 'pdf', href: '/text-to-pdf' },
    { id: 'csv-to-pdf', title: 'CSV to PDF', description: 'Transform CSV spreadsheet data into PDF tables.', category: 'pdf', href: '/csv-to-pdf' },
    { id: 'pdf-to-csv', title: 'PDF to CSV', description: 'Extract table data from PDF into CSV format.', category: 'pdf', href: '/pdf-to-csv' },
    { id: 'pdf-to-speech', title: 'PDF to Speech', description: 'Listen to PDF documents spoken out loud.', category: 'pdf', href: '/pdf-to-speech' },
    { id: 'speech-to-pdf', title: 'Speech to PDF', description: 'Dictate voice notes directly into a PDF document.', category: 'pdf', href: '/speech-to-pdf' },
    { id: 'pdf-to-image', title: 'PDF to Image', description: 'Convert PDF pages into JPG or PNG images.', category: 'pdf', href: '/pdf-to-image' },
    { id: 'pdf-watermark', title: 'PDF Watermark', description: 'Add text or logo watermarks to PDF files.', category: 'pdf', href: '/pdf-watermark' },
    { id: 'pdf-number', title: 'PDF Page Numberer', description: 'Add page numbers to header or footer of PDF.', category: 'pdf', href: '/pdf-number' },
    { id: 'pdf-extract-pages', title: 'Extract PDF Pages', description: 'Extract specific page numbers into new PDF.', category: 'pdf', href: '/pdf-extract-pages' },
    { id: 'pdf-delete-pages', title: 'Delete PDF Pages', description: 'Remove unwanted or blank pages from PDF.', category: 'pdf', href: '/pdf-delete-pages' },
    { id: 'pdf-grayscale', title: 'PDF to Grayscale', description: 'Convert colored PDFs to monochrome black & white.', category: 'pdf', href: '/pdf-grayscale' },
    { id: 'pdf-metadata', title: 'PDF Metadata Editor', description: 'Edit PDF title, author, subject, and keywords.', category: 'pdf', href: '/pdf-metadata' },
    { id: 'pdf-reorder', title: 'Reorder PDF Pages', description: 'Organize and reorder PDF pages visually.', category: 'pdf', href: '/pdf-reorder' },
    { id: 'editor', title: 'Advanced PDF Editor', description: 'Annotate, draw, edit text and mark up PDF pages.', category: 'pdf', href: '/editor', badge: 'Pro' },

    // Image Tools
    { id: 'image-resizer', title: 'Image Resizer', description: 'Resize JPG, PNG & WebP by pixels or ratio.', category: 'image', href: '/image-resizer', badge: 'Popular' },
    { id: 'image-cropper', title: 'Image Cropper', description: 'Crop images freehand or with preset aspect ratios.', category: 'image', href: '/image-cropper' },
    { id: 'image-converter', title: 'Image Converter', description: 'Convert between JPG, PNG, WebP, AVIF, HEIC.', category: 'image', href: '/image-converter', badge: 'Popular' },
    { id: 'convert-to-jpg', title: 'Convert to JPG', description: 'Convert PNG, WebP, AVIF, and GIF to JPG.', category: 'image', href: '/convert-to-jpg' },
    { id: 'convert-to-png', title: 'Convert to PNG', description: 'Convert JPG, WebP, and GIF to transparent PNG.', category: 'image', href: '/convert-to-png' },
    { id: 'png-to-webp', title: 'PNG to WebP', description: 'Convert PNG images to next-gen lightweight WebP.', category: 'image', href: '/png-to-webp' },
    { id: 'jpg-to-webp', title: 'JPG to WebP', description: 'Compress JPG images into WebP for faster web.', category: 'image', href: '/jpg-to-webp' },
    { id: 'svg-to-image', title: 'SVG to Image', description: 'Convert SVG vector files into high-res PNG/JPG.', category: 'image', href: '/svg-to-image' },
    { id: 'image-watermark', title: 'Image Watermark', description: 'Add text or logo watermarks to your pictures.', category: 'image', href: '/image-watermark' },
    { id: 'image-compressor', title: 'Image Compressor', description: 'Reduce image file size by up to 90% online.', category: 'image', href: '/image-compressor', badge: 'Popular' },
    { id: 'image-palette', title: 'Color Palette Generator', description: 'Extract HEX color palettes from photos.', category: 'image', href: '/image-palette' },
    { id: 'svg-optimizer', title: 'SVG Optimizer', description: 'Minify and clean up SVG vector files.', category: 'image', href: '/svg-optimizer' },
    { id: 'svg', title: 'SVG Editor & Viewer', description: 'Inspect, edit, and preview SVG code live.', category: 'image', href: '/svg' },
    { id: 'text-to-image', title: 'Text to Image Creator', description: 'Generate visual graphic quotes & text banners.', category: 'image', href: '/text-to-image' },

    // Developer & Data Tools
    { id: 'base64', title: 'Base64 Encoder & Decoder', description: 'Encode & decode strings, images, and files to Base64.', category: 'developer', href: '/base64', badge: 'Popular' },
    { id: 'jwt', title: 'JWT Decoder', description: 'Decode and inspect JSON Web Tokens client-side.', category: 'developer', href: '/jwt', badge: 'Popular' },
    { id: 'json-formatter', title: 'JSON Formatter', description: 'Beautify, format, and minify JSON data.', category: 'developer', href: '/json-formatter', badge: 'Popular' },
    { id: 'json-validator', title: 'JSON Validator', description: 'Check JSON for syntax errors and validate schema.', category: 'developer', href: '/json-validator' },
    { id: 'json-diff', title: 'JSON Diff Checker', description: 'Compare two JSON objects side-by-side.', category: 'developer', href: '/json-diff' },
    { id: 'json-to-xml', title: 'JSON to XML', description: 'Convert JSON data into XML formatted strings.', category: 'developer', href: '/json-to-xml' },
    { id: 'yaml-json', title: 'YAML to JSON', description: 'Convert YAML configuration files to JSON format.', category: 'developer', href: '/yaml-json' },
    { id: 'csv-json', title: 'CSV to JSON', description: 'Convert CSV spreadsheets to JSON objects.', category: 'developer', href: '/csv-json' },
    { id: 'csv-to-excel', title: 'CSV to Excel', description: 'Convert raw CSV files into XLSX spreadsheets.', category: 'developer', href: '/csv-to-excel' },
    { id: 'excel-to-csv', title: 'Excel to CSV', description: 'Convert XLSX spreadsheets into raw CSV format.', category: 'developer', href: '/excel-to-csv' },
    { id: 'regex-tester', title: 'Regex Tester', description: 'Test and debug Regular Expressions in real-time.', category: 'developer', href: '/regex-tester' },
    { id: 'xml-tool', title: 'XML Formatter', description: 'Beautify, validate, and minify XML documents.', category: 'developer', href: '/xml-tool' },
    { id: 'sql-formatter', title: 'SQL Formatter', description: 'Beautify SQL queries for MySQL, Postgres, Oracle.', category: 'developer', href: '/sql-formatter', badge: 'Popular' },
    { id: 'sql-query-builder', title: 'SQL Query Builder', description: 'Build visual SQL SELECT queries without code.', category: 'developer', href: '/sql-query-builder' },
    { id: 'code-minifier', title: 'Code Minifier', description: 'Compress HTML, CSS, JavaScript, JSON, and TS.', category: 'developer', href: '/code-minifier' },
    { id: 'hash-generator', title: 'Hash & UUID Generator', description: 'Generate MD5, SHA-256, SHA-512, UUID v4.', category: 'developer', href: '/hash-generator' },
    { id: 'url-encoder', title: 'URL Encoder & Decoder', description: 'Encode or decode URI component strings.', category: 'developer', href: '/url-encoder' },
    { id: 'html-formatter', title: 'HTML Formatter', description: 'Format and beautify HTML markup code.', category: 'developer', href: '/html-formatter' },
    { id: 'css-formatter', title: 'CSS Formatter', description: 'Format and beautify CSS stylesheets.', category: 'developer', href: '/css-formatter' },
    { id: 'js-formatter', title: 'JS/TS Formatter', description: 'Beautify JavaScript and TypeScript code.', category: 'developer', href: '/js-formatter' },
    { id: 'case-converter', title: 'Case Converter', description: 'Switch between camelCase, snake_case, Title Case.', category: 'developer', href: '/case-converter' },
    { id: 'text-diff', title: 'Text Diff Checker', description: 'Compare text files side-by-side for changes.', category: 'developer', href: '/text-diff' },
    { id: 'text-to-word', title: 'Text to Word', description: 'Convert plain text files (.txt) into Word (.docx).', category: 'developer', href: '/text-to-word' },
    { id: 'word-to-text', title: 'Word to Text', description: 'Extract plain text from Word (.docx) files.', category: 'developer', href: '/word-to-text' },
    { id: 'html-to-word', title: 'HTML to Word', description: 'Convert HTML code into Microsoft Word documents.', category: 'developer', href: '/html-to-word' },

    // OCR Tools
    { id: 'ocr', title: 'Online OCR Tool', description: 'Extract text from scanned images and PDFs.', category: 'ocr', href: '/ocr', badge: 'Popular' },
    { id: 'image-to-text', title: 'Image to Text OCR', description: 'Convert photos and screenshots to editable text.', category: 'ocr', href: '/image-to-text' },
    { id: 'handwriting-ocr', title: 'Handwriting OCR', description: 'Recognize handwritten notes and convert to text.', category: 'ocr', href: '/handwriting-ocr' },
    { id: 'receipt-ocr', title: 'Receipt & Invoice OCR', description: 'Extract total amounts and date data from receipts.', category: 'ocr', href: '/receipt-ocr' },
    { id: 'pdf-ocr-text', title: 'PDF Text OCR', description: 'Make scanned PDF documents searchable & copyable.', category: 'ocr', href: '/pdf-ocr-text' },
    { id: 'multilingual-ocr', title: 'Multilingual OCR', description: 'OCR text recognition in 50+ world languages.', category: 'ocr', href: '/multilingual-ocr' },

    // AI & Creative Tools
    { id: 'resume-builder', title: 'AI Resume Builder', description: 'Create ATS-friendly resumes with AI assistance.', category: 'ai', href: '/resume-builder', badge: 'Popular' },
    { id: 'drowChart', title: 'AI Flowchart Maker', description: 'Build mind maps, flowcharts, and diagrams visually.', category: 'ai', href: '/drowChart' },
    { id: 'video-to-pdf', title: 'Video to PDF Notes', description: 'Extract video keyframes into PDF study notes.', category: 'ai', href: '/video-to-pdf' },
    { id: 'audio-to-transcript', title: 'Audio to Transcript', description: 'Transcribe MP3 audio recordings into text PDF.', category: 'ai', href: '/audio-to-transcript' },
    { id: 'reel-rig-studio', title: 'Reel Rig Studio', description: 'Create animated social media video shorts.', category: 'ai', href: '/reel-rig-studio' },
    { id: 'password-generator', title: 'Strong Password Generator', description: 'Generate cryptographically secure random passwords locally.', category: 'developer', href: '/password-generator', badge: 'New' },
    { id: 'qr-code-generator', title: 'QR Code Generator', description: 'Create custom QR codes with instant PNG download.', category: 'image', href: '/qr-code-generator', badge: 'New' },
    { id: 'color-converter', title: 'Color Converter', description: 'Convert HEX, RGB, and HSL colors with a live picker.', category: 'image', href: '/color-converter' },
    { id: 'word-counter', title: 'Word & Character Counter', description: 'Count words, characters, sentences, and reading time.', category: 'developer', href: '/word-counter' },
    { id: 'lorem-ipsum', title: 'Lorem Ipsum Generator', description: 'Generate placeholder text paragraphs for web design.', category: 'developer', href: '/lorem-ipsum' },
    { id: 'slug-generator', title: 'SEO URL Slug Generator', description: 'Convert headlines into clean, SEO-friendly URL slugs.', category: 'developer', href: '/slug-generator' },
    { id: 'meta-tag-generator', title: 'SEO Meta Tag Generator', description: 'Generate HTML SEO meta tags, Open Graph, and Twitter Cards.', category: 'developer', href: '/meta-tag-generator' },
    { id: 'robots-txt-generator', title: 'Robots.txt Generator', description: 'Create valid robots.txt crawler rules and sitemap links.', category: 'developer', href: '/robots-txt-generator' },
    { id: 'sitemap-generator', title: 'XML Sitemap Generator', description: 'Build valid sitemap.xml files for Google Search Console.', category: 'developer', href: '/sitemap-generator' },
    { id: 'schema-markup-generator', title: 'Schema Markup Generator', description: 'Generate JSON-LD structured data for rich snippets.', category: 'developer', href: '/schema-markup-generator' },
    { id: 'chmod-calculator', title: 'Linux Chmod Calculator', description: 'Calculate octal and symbolic Linux file permissions.', category: 'developer', href: '/chmod-calculator' },
    { id: 'cron-generator', title: 'Cron Expression Generator', description: 'Build and inspect 5-field cron job schedules.', category: 'developer', href: '/cron-generator' },
    { id: 'timestamp-converter', title: 'Unix Timestamp Converter', description: 'Convert Unix epoch timestamps to ISO, UTC, and local dates.', category: 'developer', href: '/timestamp-converter' },
    { id: 'unit-converter', title: 'Universal Unit Converter', description: 'Convert length, weight, and data storage units.', category: 'developer', href: '/unit-converter' },
    { id: 'aspect-ratio-calculator', title: 'Aspect Ratio Calculator', description: 'Calculate image and video aspect ratios from pixels.', category: 'image', href: '/aspect-ratio-calculator' },
    { id: 'css-gradient-generator', title: 'CSS Gradient Generator', description: 'Design custom CSS linear gradients with live preview.', category: 'developer', href: '/css-gradient-generator' },
    { id: 'css-box-shadow', title: 'CSS Box Shadow Generator', description: 'Create smooth CSS box-shadow effects visually.', category: 'developer', href: '/css-box-shadow' },
    { id: 'markdown-table-generator', title: 'Markdown Table Generator', description: 'Convert CSV rows into clean Markdown tables.', category: 'developer', href: '/markdown-table-generator' },
    { id: 'json-to-typescript', title: 'JSON to TypeScript', description: 'Convert JSON objects into TypeScript interfaces.', category: 'developer', href: '/json-to-typescript' },
    { id: 'json-to-csv', title: 'JSON to CSV Converter', description: 'Convert JSON arrays into Excel-ready CSV data.', category: 'developer', href: '/json-to-csv' },
    { id: 'binary-text-converter', title: 'Binary & Hex Converter', description: 'Translate plain text into binary and hexadecimal.', category: 'developer', href: '/binary-text-converter' },
    { id: 'morse-code-translator', title: 'Morse Code Translator', description: 'Convert English text into international Morse code.', category: 'developer', href: '/morse-code-translator' },
    { id: 'pomodoro-timer', title: 'Pomodoro Focus Timer', description: 'Stay productive with 25-minute focus sprints.', category: 'ai', href: '/pomodoro-timer' },
    { id: 'loan-emi-calculator', title: 'Loan & EMI Calculator', description: 'Calculate monthly loan EMI and total interest.', category: 'ai', href: '/loan-emi-calculator' },
    { id: 'percentage-calculator', title: 'Percentage Calculator', description: 'Quickly compute percentages and discounts.', category: 'ai', href: '/percentage-calculator' },
    { id: 'dns-lookup', title: 'DNS Lookup Tool', description: 'Check A, MX, TXT, and NS DNS records for any domain.', category: 'developer', href: '/dns-lookup', badge: 'New' },
    { id: 'http-header-checker', title: 'HTTP Header Checker', description: 'Inspect HTTP status codes and response headers for any URL.', category: 'developer', href: '/http-header-checker', badge: 'New' },
    { id: 'hmac-generator', title: 'HMAC Signature Generator', description: 'Compute HMAC-SHA256 and SHA-512 signatures with a secret key.', category: 'developer', href: '/hmac-generator', badge: 'New' },
    { id: 'my-ip-address', title: 'What Is My IP Address', description: 'View your detected IP address and browser request headers.', category: 'developer', href: '/my-ip-address', badge: 'New' },
    { id: 'user-agent-parser', title: 'User-Agent Parser', description: 'Decode User-Agent strings to identify browser, OS, and device.', category: 'developer', href: '/user-agent-parser', badge: 'New' },
    { id: 'age-calculator', title: 'Age Calculator', description: 'Calculate your exact age in years from your date of birth.', category: 'ai', href: '/age-calculator', badge: 'New' },
    { id: 'bmi-calculator', title: 'BMI Calculator', description: 'Calculate your Body Mass Index (BMI) in seconds.', category: 'ai', href: '/bmi-calculator', badge: 'New' },
    { id: 'compound-interest-calculator', title: 'Compound Interest Calculator', description: 'Estimate investment growth with annual compounding.', category: 'ai', href: '/compound-interest-calculator', badge: 'New' },
    { id: 'tip-calculator', title: 'Tip Calculator', description: 'Quickly calculate tip amounts and per-person bill splits.', category: 'ai', href: '/tip-calculator', badge: 'New' },
    { id: 'discount-calculator', title: 'Discount Calculator', description: 'Find out final sale price and savings from any discount.', category: 'ai', href: '/discount-calculator', badge: 'New' },
    { id: 'gpa-calculator', title: 'GPA Calculator', description: 'Calculate your semester GPA from course grade points.', category: 'ai', href: '/gpa-calculator', badge: 'New' },
    { id: 'electricity-cost-calculator', title: 'Electricity Cost Calculator', description: 'Estimate daily and monthly electricity cost in kWh.', category: 'ai', href: '/electricity-cost-calculator', badge: 'New' },
    { id: 'fuel-cost-calculator', title: 'Fuel Cost Calculator', description: 'Estimate fuel consumption and trip cost for your road trip.', category: 'ai', href: '/fuel-cost-calculator', badge: 'New' },
    { id: 'roman-numeral-converter', title: 'Roman Numeral Converter', description: 'Convert integers (1-3999) into Roman numerals.', category: 'developer', href: '/roman-numeral-converter', badge: 'New' },
    { id: 'number-base-converter', title: 'Number Base Converter', description: 'Convert decimal integers to Binary, Octal, and Hexadecimal.', category: 'developer', href: '/number-base-converter', badge: 'New' },
    { id: 'temperature-converter', title: 'Temperature Converter', description: 'Convert Celsius to Fahrenheit and Kelvin instantly.', category: 'ai', href: '/temperature-converter', badge: 'New' },
    { id: 'speed-converter', title: 'Speed Converter', description: 'Convert speeds between km/h, mph, m/s, and knots.', category: 'ai', href: '/speed-converter', badge: 'New' },
    { id: 'area-converter', title: 'Area Converter', description: 'Convert square meters to square feet and acres.', category: 'ai', href: '/area-converter', badge: 'New' },
    { id: 'time-zone-converter', title: 'Time Zone Converter', description: 'Check current time across major global time zones.', category: 'ai', href: '/time-zone-converter', badge: 'New' },
    { id: 'countdown-timer', title: 'Countdown Timer', description: 'Start a quick online countdown timer in your browser.', category: 'ai', href: '/countdown-timer', badge: 'New' },
    { id: 'stopwatch', title: 'Online Stopwatch', description: 'Track elapsed time accurately in seconds.', category: 'ai', href: '/stopwatch', badge: 'New' },
    { id: 'random-number-generator', title: 'Random Number Generator', description: 'Pick a random integer between any min and max range.', category: 'ai', href: '/random-number-generator', badge: 'New' },
    { id: 'coin-flip', title: 'Coin Flipper', description: 'Flip a fair virtual coin for Heads or Tails decisions.', category: 'ai', href: '/coin-flip', badge: 'New' },
    { id: 'wheel-spinner', title: 'Random Name Picker', description: 'Pick a random winner or item from a list of names.', category: 'ai', href: '/wheel-spinner', badge: 'New' },
    { id: 'utm-builder', title: 'UTM Link Builder', description: 'Create trackable Google Analytics UTM campaign URLs.', category: 'developer', href: '/utm-builder', badge: 'New' },
    { id: 'whatsapp-link-generator', title: 'WhatsApp Link Generator', description: 'Generate a direct wa.me chat link with a custom message.', category: 'developer', href: '/whatsapp-link-generator', badge: 'New' },
    { id: 'mailto-link-generator', title: 'Mailto Link Generator', description: 'Build an HTML mailto: link with subject and body.', category: 'developer', href: '/mailto-link-generator', badge: 'New' },
    { id: 'html-entity-encoder', title: 'HTML Entity Encoder', description: 'Escape HTML tags into safe HTML entities.', category: 'developer', href: '/html-entity-encoder', badge: 'New' },
    { id: 'unicode-converter', title: 'Unicode Escape Converter', description: 'Convert characters into \\uXXXX Unicode escape sequences.', category: 'developer', href: '/unicode-converter', badge: 'New' },
    { id: 'ascii-art-banner', title: 'ASCII Banner Generator', description: 'Create clean ASCII comment banners for your code.', category: 'developer', href: '/ascii-art-banner', badge: 'New' },
    { id: 'reverse-text', title: 'Reverse Text Generator', description: 'Flip any text string backwards instantly.', category: 'developer', href: '/reverse-text', badge: 'New' },
    { id: 'remove-duplicate-lines', title: 'Remove Duplicate Lines', description: 'Deduplicate text lists and remove repeated lines.', category: 'developer', href: '/remove-duplicate-lines', badge: 'New' },
    { id: 'sort-lines', title: 'Sort Lines Alphabetically', description: 'Sort any list of text lines alphabetically A-Z.', category: 'developer', href: '/sort-lines', badge: 'New' },
    { id: 'find-and-replace', title: 'Find and Replace Text', description: 'Replace all occurrences of a word or phrase in bulk.', category: 'developer', href: '/find-and-replace', badge: 'New' },
    { id: 'line-counter', title: 'Line & Paragraph Counter', description: 'Count total lines and non-empty lines in your text.', category: 'developer', href: '/line-counter', badge: 'New' },
    { id: 'json-escape', title: 'JSON String Escaper', description: 'Escape any text into a valid JSON string literal.', category: 'developer', href: '/json-escape', badge: 'New' },
    { id: 'jwt-generator', title: 'JWT Structure Builder', description: 'Encode JSON header and payload into Base64Url JWT segments.', category: 'developer', href: '/jwt-generator', badge: 'New' },
    { id: 'css-border-radius', title: 'CSS Border Radius Generator', description: 'Preview and copy CSS border-radius values.', category: 'developer', href: '/css-border-radius', badge: 'New' },
    { id: 'css-flexbox-playground', title: 'CSS Flexbox Generator', description: 'Test justify-content and align-items visually.', category: 'developer', href: '/css-flexbox-playground', badge: 'New' },
    { id: 'css-grid-generator', title: 'CSS Grid Generator', description: 'Configure columns and gap to generate CSS Grid code.', category: 'developer', href: '/css-grid-generator', badge: 'New' },
    { id: 'favicon-preview', title: 'Favicon & Tab Previewer', description: 'Preview how your page title looks in a browser tab.', category: 'developer', href: '/favicon-preview', badge: 'New' },
    { id: 'serp-preview', title: 'Google SERP Preview', description: 'Check title and meta description length for Google Search.', category: 'developer', href: '/serp-preview', badge: 'New' },
    { id: 'keyword-density-checker', title: 'Keyword Density Checker', description: 'Find the most frequent words in your SEO content.', category: 'developer', href: '/keyword-density-checker', badge: 'New' },
    { id: 'readability-checker', title: 'Readability Checker', description: 'Measure average words per sentence for clearer writing.', category: 'developer', href: '/readability-checker', badge: 'New' },
    { id: 'robots-meta-generator', title: 'Robots Meta Tag Generator', description: 'Configure index and follow directives for search engines.', category: 'developer', href: '/robots-meta-generator', badge: 'New' },
];

export default function AllToolsPage() {
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [searchQuery, setSearchQuery] = useState<string>('');

    const filteredTools = ALL_TOOLS.filter((tool) => {
        const matchesCategory = selectedCategory === 'all' || tool.category === selectedCategory;
        const matchesSearch = tool.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            tool.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const categoryIcons: Record<string, any> = {
        pdf: <FileText size={18} />,
        image: <Image size={18} />,
        developer: <Code size={18} />,
        ocr: <ScanText size={18} />,
        ai: <Sparkles size={18} />
    };

    return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
            <SEO
                toolId="tools"
                canonical="/tools"
                breadcrumbs={[
                    { name: 'Home', item: '/' },
                    { name: 'All Tools', item: '/tools' }
                ]}
                structuredData={{
                    '@context': 'https://schema.org',
                    '@type': 'CollectionPage',
                    name: 'All Free Online Web Tools — ToolBasketAI',
                    description: 'Explore 150+ free online converters, PDF editors, developer utilities, image optimizers, OCR tools, and AI tools.',
                    url: 'https://toolbasketai.com/tools',
                    mainEntity: {
                        '@type': 'ItemList',
                        numberOfItems: ALL_TOOLS.length,
                        itemListElement: ALL_TOOLS.map((tool, idx) => ({
                            '@type': 'ListItem',
                            position: idx + 1,
                            name: tool.title,
                            description: tool.description,
                            url: `https://toolbasketai.com${tool.href}`,
                        })),
                    },
                }}
            />
            <Navbar />

            <main className="max-w-6xl mx-auto px-4 py-8 md:py-12">
                <Breadcrumbs items={[{ label: 'All Tools', href: '/tools' }]} />

                <div className="text-center max-w-3xl mx-auto mb-10 animate-fadeIn">
                    <h1 className="text-3xl md:text-5xl font-extrabold mb-4">
                        All Free Online Web Tools
                    </h1>
                    <p className="text-[var(--text-muted)] text-base md:text-lg">
                        Explore 150+ free online converters, PDF editors, developer utilities, image optimizers, OCR tools, and AI tools — 100% free with no registration.
                    </p>

                    {/* Search Bar */}
                    <div className="mt-8 relative max-w-xl mx-auto">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={20} />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search 150+ tools (e.g. merge pdf, json formatter, resize image)..."
                            className="w-full pl-12 pr-4 py-3 bg-[var(--surface)] border border-[var(--border-strong)] rounded-full text-sm text-[var(--text)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors shadow-sm"
                        />
                    </div>
                </div>

                {/* Category Filter Pills */}
                <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
                    <button
                        onClick={() => setSelectedCategory('all')}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                            selectedCategory === 'all'
                                ? 'bg-[var(--accent)] text-white shadow-md'
                                : 'bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)] border border-[var(--border)]'
                        }`}
                    >
                        All Tools ({ALL_TOOLS.length})
                    </button>
                    {[
                        { id: 'pdf', label: 'PDF Tools' },
                        { id: 'image', label: 'Image Tools' },
                        { id: 'developer', label: 'Developer Tools' },
                        { id: 'ocr', label: 'OCR Tools' },
                        { id: 'ai', label: 'AI Tools' }
                    ].map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setSelectedCategory(cat.id)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                                selectedCategory === cat.id
                                    ? 'bg-[var(--accent)] text-white shadow-md'
                                    : 'bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)] border border-[var(--border)]'
                            }`}
                        >
                            {categoryIcons[cat.id]}
                            {cat.label}
                        </button>
                    ))}
                </div>

                {/* Grid of Tools */}
                {filteredTools.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                        {filteredTools.map((tool) => {
                            const catKey = (tool.category === 'developer' ? 'dev' : tool.category) as keyof typeof C;
                            const catInfo = C[catKey] || C.pdf;
                            return (
                                <Link
                                    key={tool.id}
                                    href={tool.href}
                                    className="group p-4 bg-[var(--surface)] border border-[var(--border)] rounded-[14px] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] transition-all flex flex-col gap-2.5"
                                >
                                    <div className="flex items-start justify-between gap-2.5">
                                        <div className="flex items-center gap-3 min-w-0">
                                            <div
                                                className="w-9 h-9 rounded-[10px] grid place-items-center shrink-0"
                                                style={{ background: catInfo.tint, color: catInfo.color }}
                                            >
                                                {categoryIcons[tool.category]}
                                            </div>
                                            <div className="min-w-0">
                                                <h3 className="font-bold text-[14px] text-[var(--text)] truncate">
                                                    {tool.title}
                                                </h3>
                                                <div className="text-[11.5px] font-medium" style={{ color: catInfo.color }}>
                                                    {catInfo.label}
                                                </div>
                                            </div>
                                        </div>
                                        <ArrowRight size={15} className="text-[var(--text-muted)] group-hover:text-[var(--text)] group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
                                    </div>
                                    <p className="text-[12.5px] text-[var(--text-muted)] leading-[1.5] line-clamp-3">
                                        {tool.description}
                                    </p>
                                </Link>
                            );
                        })}
                    </div>
                ) : (
                    <div className="text-center py-16 text-[var(--text-muted)]">
                        <p className="text-lg font-semibold mb-2">No tools match your search query</p>
                        <p className="text-sm">Try searching for terms like &quot;pdf&quot;, &quot;json&quot;, &quot;image&quot;, or &quot;ocr&quot;.</p>
                    </div>
                )}
            </main>
            <Footer />
        </div>
    );
}
