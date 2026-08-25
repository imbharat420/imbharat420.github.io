/*
 * fabrication-scan patterns — verbatim from docs/03-BUILD-KIT_1.md §6.1.
 * A fact-shaped string may only ship if it sits in sample-data treatment,
 * carries an evidence annotation, or appears in research/evidence.md.
 */
export const FACT_PATTERNS = [
  { name: 'money',      re: /₹\s?[\d,]+/g },
  { name: 'percent',    re: /\b\d{1,3}(\.\d+)?\s?%/g },
  { name: 'duration',   re: /\b\d{1,3}\s?(days?|working days?|months?|hours?)\b/gi },
  { name: 'statute',    re: /\b(Section|Sec\.|u\/s|Rule|Clause)\s?\d+[A-Z]{0,2}\b/g },
  { name: 'formNumber', re: /\b(ITR|GSTR|MGT|AOC|DIR|SPICe|Form)[-\s]?\d+[A-Z]?\b/g },
];

/* A line-level waiver: `<!-- evidence:E-023 -->` or `// evidence:E-023`. */
export const EVIDENCE_ANNOTATION = /evidence\s*:\s*[A-Za-z]{0,3}-?\w+/i;
