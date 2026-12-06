import { CATAN } from '../../content/catan';

// Turkish names for the image keys used in cost blocks.
const NAMES = { res_brick: 'Tuğla', res_lumber: 'Odun', res_wool: 'Yün', res_grain: 'Buğday', res_ore: 'Demir' };

// One content section as plain text for the AI, with its PDF page refs. Images carry no rule text and are skipped.
export function sectionText(s) {
  const lines = s.blocks.map((b) => {
    if (b.type === 'p') return b.text;
    if (b.type === 'example') return `${b.title || 'Örnek'}: ${b.text}`;
    if (b.type === 'list') return b.items.map((i) => `- ${i}`).join('\n');
    if (b.type === 'cost') return `${b.label} maliyeti: ${b.items.map((k) => NAMES[k] || k).join(' + ')}`;
    return null;
  });
  return [`## ${s.title} (s. ${s.pages.join(', ')})`, ...lines.filter(Boolean)].join('\n');
}

// The summary is left out: it repeats the sections and the prompt is capped at 16,000 chars.
const book = (c) => c.sections.map(sectionText).join('\n\n');

// Rulebook text per game id (same ids as GAMES). Games without one get the general helper.
export const RULES = { catan: book(CATAN) };
