import { GAMES } from '../constants/data';
import { RULES, sectionText } from '../data/rules';

// Free, keyless, anonymous AI (https://github.com/pollinations/pollinations/blob/master/APIDOCS.md).
// shortcut: Pollinations allows 1 request / 45 s and 100 a day per IP, prompt ≤ 16,000 chars; move to our own server (EXPO_PUBLIC_CHAT_URL) for real users.
const POLLINATIONS = 'https://text.pollinations.ai/openai';
const MAX_PROMPT = 15800;
const TIMEOUT_MS = 30000;
const ERROR_REPLY = 'The Game Master is catching their breath. Please try again in a minute.';

// The chat shows plain text, so markdown would appear as raw ** and #.
const PLAIN = ' Write plain text only: no markdown, no asterisks, no # headings, no tables.';

// Reply in the user's language (the rulebooks are English, questions may not be).
const LANG = " Reply in the same language as the user's last message.";

function systemPrompt(game, section) {
  const name = game && GAMES[game]?.name;
  if (!name) return 'You are the Game Master, a friendly board-game rules helper. Answer questions about board game rules clearly and briefly (a few sentences). If you are not sure, say so.' + PLAIN + LANG;
  const rules = RULES[game];
  return `You are the Game Master for the board game ${name}. Answer only questions about ${name}; politely decline anything else. Keep answers short (a few sentences).${PLAIN}${LANG}` +
    (rules
      ? ` Base your answers on the rulebook below and mention its page numbers (p. = page) or source section when useful. If the rulebook does not cover the question, say so plainly and do not guess.\n\nRULEBOOK:\n${rules}`
      : ' No rulebook is attached, so answer from general knowledge and say when you are unsure.') +
    (section ? `\n\nThe user is reading the section "${section.title}" right now; questions are probably about it. That section:\n${sectionText(section)}` : '');
}

// Keep the system prompt plus the newest messages that fit the free tier's prompt limit (always the last question).
function fit(system, messages) {
  let budget = MAX_PROMPT - system.length;
  const kept = [];
  for (let i = messages.length - 1; i >= 0 && (kept.length === 0 || budget - messages[i].content.length > 0); i--) {
    budget -= messages[i].content.length;
    kept.unshift(messages[i]);
  }
  return [{ role: 'system', content: system }, ...kept];
}

export async function askBot(messages, game, section) {
  const url = process.env.EXPO_PUBLIC_CHAT_URL;
  try {
    if (url) {
      const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages, game, section: section?.id }) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return (await res.json()).reply || ERROR_REPLY;
    }
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(POLLINATIONS, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: 'openai', messages: fit(systemPrompt(game, section), messages) }),
        signal: ctrl.signal,
      });
      if (res.status === 402 || res.status === 429) return 'The free Game Master is busy (one question every 45 seconds). Please ask again in a moment.';
      // Pollinations demands a Cloudflare Turnstile token from browser requests (they send an Origin header); native apps are not asked.
      if (res.status === 403) return 'The free Game Master does not answer in a web browser (its provider asks browsers for a bot check). Please use the phone app.';
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const reply = (await res.json()).choices?.[0]?.message?.content?.trim();
      if (!reply) throw new Error('empty reply');
      return reply;
    } finally {
      clearTimeout(timer);
    }
  } catch (e) {
    if (__DEV__) console.warn('askBot failed:', e?.message || e);
    return ERROR_REPLY;
  }
}
