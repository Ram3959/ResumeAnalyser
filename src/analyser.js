// ─── Resume Analysis Engine ────────────────────────────────
// Core logic for parsing and scoring resumes
import * as pdfjsLib from 'pdfjs-dist';
// Worker copied from node_modules/pdfjs-dist/build/pdf.worker.min.mjs into /public
// Both API and worker are the SAME version — no mismatch
pdfjsLib.GlobalWorkerOptions.workerSrc = `${window.location.origin}/pdf.worker.min.mjs`;

// ─── Keyword Database ──────────────────────────────────────
const TECH_KEYWORDS = [
  'javascript','python','java','react','node','sql','html','css','typescript',
  'git','aws','docker','kubernetes','machine learning','data science','api',
  'rest','graphql','mongodb','postgresql','mysql','redis','linux','agile',
  'scrum','ci/cd','devops','tensorflow','pytorch','numpy','pandas','flask',
  'django','spring','angular','vue','php','ruby','swift','kotlin','c++','c#',
  'excel','power bi','tableau','figma','photoshop','illustrator',
];

const SOFT_SKILLS = [
  'leadership','communication','teamwork','problem-solving','analytical',
  'critical thinking','adaptability','creativity','management','collaboration',
  'time management','presentation','negotiation','mentoring','innovation',
];

const ACTION_VERBS = [
  'achieved','built','created','designed','developed','engineered','established',
  'enhanced','generated','implemented','improved','increased','launched','led',
  'managed','optimized','organized','produced','reduced','resolved','revamped',
  'spearheaded','streamlined','transformed','delivered','automated','analyzed',
  'coordinated','executed','facilitated','identified','initiated','mentored',
  'negotiated','oversaw','pioneered','collaborated','architected','deployed',
];

const WEAK_VERBS = [
  'responsible for','worked on','helped with','assisted','involved in',
  'participated in','was part of','tried to','attempted to',
];

// ─── OCR an image (canvas/blob/url) with Tesseract ────────────────
async function ocrImage(imageSource) {
  const { createWorker } = await import('tesseract.js');
  const worker = await createWorker('eng', 1, {
    logger: () => {}, // silence progress logs
  });
  const { data: { text } } = await worker.recognize(imageSource);
  await worker.terminate();
  return text;
}

// ─── Render a PDF page to a canvas data URL ────────────────────
async function pdfPageToImageUrl(page) {
  const scale = 2; // higher = better OCR accuracy
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement('canvas');
  canvas.width = viewport.width;
  canvas.height = viewport.height;
  const ctx = canvas.getContext('2d');
  await page.render({ canvasContext: ctx, viewport }).promise;
  return canvas.toDataURL('image/png');
}

// ─── Universal text extractor ───────────────────────────────
// Handles: text PDFs, image/scanned PDFs, PNG, JPG, WEBP screenshots
export async function extractTextFromFile(file) {
  const isImage = file.type.startsWith('image/');

  // ─ Image file (screenshot, PNG, JPG, WEBP) ─
  if (isImage) {
    const url = URL.createObjectURL(file);
    const text = await ocrImage(url);
    URL.revokeObjectURL(url);
    return text;
  }

  // ─ PDF file ─
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  let fullText = '';

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const pageText = content.items.map(item => item.str).join(' ');
    fullText += pageText + '\n';
  }

  // If the PDF has real text, return it directly
  if (fullText.trim().length >= 50) return fullText;

  // Otherwise it’s an image-based/scanned PDF — run OCR on each page
  let ocrText = '';
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const imgUrl = await pdfPageToImageUrl(page);
    const pageOcrText = await ocrImage(imgUrl);
    ocrText += pageOcrText + '\n';
  }
  return ocrText;
}

// ─── Word Count ────────────────────────────────────────────
export function getWordCount(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

// ─── Keyword Match ──────────────────────────────────────────
export function matchKeywords(text, jobDescription = '') {
  const lowerText = text.toLowerCase();
  const lowerJob  = jobDescription.toLowerCase();

  // Job-specific keywords extracted from job description
  const jobWords = lowerJob
    ? [...new Set(lowerJob.match(/\b[a-z]{3,}\b/g) || [])]
        .filter(w => !['the','and','for','with','that','this','are','have','from','will','your','you','our','can','was'].includes(w))
    : [];

  const allKeywords = [...new Set([...TECH_KEYWORDS, ...SOFT_SKILLS, ...jobWords])];

  const matched = allKeywords.filter(kw => lowerText.includes(kw));
  const missing = allKeywords.filter(kw => !lowerText.includes(kw) && (TECH_KEYWORDS.includes(kw) || SOFT_SKILLS.includes(kw)));

  // Job-specific matched vs missing
  const jobMatched = jobWords.filter(kw => lowerText.includes(kw));
  const jobMissing = jobWords.filter(kw => !lowerText.includes(kw));

  return { matched, missing: missing.slice(0, 15), jobMatched, jobMissing: jobMissing.slice(0, 10) };
}

// ─── Action Verbs Check ─────────────────────────────────────
export function checkActionVerbs(text) {
  const lowerText = text.toLowerCase();
  const found = ACTION_VERBS.filter(v => lowerText.includes(v));
  const weak  = WEAK_VERBS.filter(v => lowerText.includes(v));
  return { found, weak };
}

// ─── Metrics Check (numbers in text) ───────────────────────
export function checkMetrics(text) {
  const metricPatterns = [
    /\d+%/g,
    /\$[\d,]+/g,
    /\d+\+?\s*(users|clients|projects|employees|team|members|hours|days|months|years)/gi,
    /increased|decreased|reduced|improved|saved|grew|boosted/gi,
  ];
  let count = 0;
  metricPatterns.forEach(p => {
    const matches = text.match(p);
    if (matches) count += matches.length;
  });
  return count;
}

// ─── Contact Info Detection ─────────────────────────────────
export function checkContactInfo(text) {
  return {
    hasEmail:    /[\w.-]+@[\w.-]+\.\w{2,}/.test(text),
    hasPhone:    /(\+?\d[\d\s\-().]{8,})/.test(text),
    hasLinkedIn: /linkedin\.com/i.test(text),
    hasGitHub:   /github\.com/i.test(text),
  };
}

// ─── Section Detection ──────────────────────────────────────
export function detectSections(text) {
  const lowerText = text.toLowerCase();
  return {
    hasObjective:   /objective|summary|profile|about/.test(lowerText),
    hasExperience:  /experience|work history|employment/.test(lowerText),
    hasEducation:   /education|degree|university|college|school/.test(lowerText),
    hasSkills:      /skills|technologies|expertise|competencies/.test(lowerText),
    hasProjects:    /projects|portfolio|work samples/.test(lowerText),
    hasCertifications: /certification|certificate|certified|license/.test(lowerText),
  };
}

// ─── Master Score Calculator ────────────────────────────────
export function calculateScore(text, jobDescription = '') {
  const wordCount   = getWordCount(text);
  const keywords    = matchKeywords(text, jobDescription);
  const verbs       = checkActionVerbs(text);
  const metrics     = checkMetrics(text);
  const contact     = checkContactInfo(text);
  const sections    = detectSections(text);

  const breakdown = {};

  // 1. Keywords score (25 pts)
  const kwScore = Math.min(25, Math.round((keywords.matched.length / 20) * 25));
  breakdown.keywords = { score: kwScore, max: 25, label: 'Keyword Relevance' };

  // 2. Action verbs (20 pts)
  const verbScore = Math.min(20, Math.round((verbs.found.length / 8) * 20));
  breakdown.verbs = { score: verbScore, max: 20, label: 'Power Language' };

  // 3. Metrics & Impact (20 pts)
  const metricScore = Math.min(20, metrics * 4);
  breakdown.metrics = { score: metricScore, max: 20, label: 'Data & Impact' };

  // 4. Contact completeness (15 pts)
  const contactFields = Object.values(contact).filter(Boolean).length;
  const contactScore  = Math.round((contactFields / 4) * 15);
  breakdown.contact = { score: contactScore, max: 15, label: 'Contact Info' };

  // 5. Section structure (10 pts)
  const sectionFields = Object.values(sections).filter(Boolean).length;
  const sectionScore  = Math.round((sectionFields / 6) * 10);
  breakdown.sections = { score: sectionScore, max: 10, label: 'Resume Structure' };

  // 6. Word count (10 pts) — ideal 300-700
  let wordScore = 0;
  if (wordCount >= 300 && wordCount <= 700) wordScore = 10;
  else if (wordCount >= 200 && wordCount < 300) wordScore = 7;
  else if (wordCount > 700 && wordCount <= 900) wordScore = 7;
  else if (wordCount >= 100) wordScore = 4;
  breakdown.wordCount = { score: wordScore, max: 10, label: 'Length & Depth', wordCount };

  // Weak verb penalty
  const weakPenalty = Math.min(10, verbs.weak.length * 3);

  const total = Math.max(0, Math.min(100,
    kwScore + verbScore + metricScore + contactScore + sectionScore + wordScore - weakPenalty
  ));

  return { total, breakdown, keywords, verbs, metrics, contact, sections, wordCount };
}

// ─── Grade Helper ───────────────────────────────────────────
export function getGrade(score) {
  if (score >= 85) return { grade: 'A+', label: 'Excellent', color: '#10b981' };
  if (score >= 70) return { grade: 'A',  label: 'Great',     color: '#22d3ee' };
  if (score >= 55) return { grade: 'B',  label: 'Good',      color: '#6366f1' };
  if (score >= 40) return { grade: 'C',  label: 'Fair',      color: '#f59e0b' };
  return              { grade: 'D',  label: 'Needs Work', color: '#f43f5e' };
}
