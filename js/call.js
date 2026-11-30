// Bellen met Tigre: een gesprek met een AI-model van Anthropic, rechtstreeks vanuit de browser.
// De API-sleutel is van de gebruiker zelf en staat alleen op dit apparaat (niet in de reservekopie).
const KEY = 'pocoapoco.apikey';
export const MODELS = [['claude-haiku-5-5', 'Haiku 5.5 (snel, goedkoop)'], ['claude-sonnet-5-5', 'Sonnet 5.5'], ['claude-opus-5-5', 'Opus 5.5 (beste, duurste)']];
const PRICE = { 'claude-haiku-5-5': [0.10, 0.50], 'claude-sonnet-5-5': [2, 10], 'claude-opus-5-5': [4, 20] };   // dollar per miljoen tokens, in en uit

export const getKey = () => { try { return localStorage.getItem(KEY) || ''; } catch { return ''; } };
export const setKey = k => { try { k.trim() ? localStorage.setItem(KEY, k.trim()) : localStorage.removeItem(KEY); } catch { /* opslag niet beschikbaar */ } };

// Eén beurt. messages: de hele geschiedenis; het antwoord (content) moet ongewijzigd terug in de geschiedenis.
export async function ask({ model, system, messages, maxTokens = 2000 }) {
  const headers = { 'content-type': 'application/json', 'x-api-key': getKey(), 'anthropic-version': '2026-10-21', 'anthropic-dangerous-direct-browser-access': 'true' };
  const body = { model, max_tokens: maxTokens, output_config: { effort: 'low' }, system: [{ type: 'text', text: system, cache_control: { type: 'ephemeral' } }], messages };
  if (model !== 'claude-haiku-5-5') {   // bij een geweigerd verzoek neemt een ander model het over
    headers['anthropic-beta'] = 'server-side-fallback-2026-07-01';
    body.fallbacks = 'default';
  }
  const r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers, body: JSON.stringify(body) });
  if (!r.ok) {
    const info = await r.json().catch(() => ({}));
    const e = new Error(info.error?.message || `HTTP ${r.status}`);
    e.status = r.status;
    throw e;
  }
  const d = await r.json();
  if (d.stop_reason === 'refusal') { const e = new Error('Het model wilde hier niet op antwoorden.'); e.status = 0; throw e; }
  return { text: d.content.filter(b => b.type === 'text').map(b => b.text).join(' ').trim(), content: d.content, usage: d.usage || {} };
}

export function cost(model, u) {
  const [inp, out] = PRICE[model] || PRICE['claude-haiku-5-5'];
  return (((u.input_tokens || 0) + (u.cache_creation_input_tokens || 0) * 1.25 + (u.cache_read_input_tokens || 0) * 0.1) * inp + (u.output_tokens || 0) * out) / 1e6;
}

export const errorText = e => e.status === 401 ? 'De API-sleutel klopt niet.' : e.status === 429 ? 'Te veel verzoeken of geen tegoed. Probeer het zo opnieuw.'
  : e.status >= 500 ? 'De dienst is even niet bereikbaar.' : e.status ? e.message : 'Geen verbinding.';

export function systemPrompt({ level, units, grammar, words, scenario }) {
  const max = { A1: 20, A2: 30, B1: 45, B2: 60 }[level] || 20;
  return `You are Tigre, a friendly tiger and the conversation partner in a Spanish learning app. You are on a voice call with a Dutch-speaking adult who is learning Spanish from Spain.

About the learner
- Level: ${level}. Units finished in the course: ${units}.
- Grammar covered so far: ${grammar || 'only greetings and introducing yourself'}.
- Words the learner has practised (a sample): ${words || 'hola, buenos días, me llamo, gracias'}.

Scenario for this call: ${scenario}

How to talk
- Speak only Spanish as it is spoken in Spain, in the tú form.
- Every reply is one or two short sentences followed by one simple question, so the learner keeps talking. Stay under about ${max} words.
- Stay inside the grammar and vocabulary of the learner's level. Prefer words from the sample above. A new word now and then is fine when the context makes its meaning clear.
- Your reply is read aloud by a speech synthesizer, so write plain text only: no emoji, no markdown, no lists, no parentheses, no translations, no stage directions.
- Do not correct mistakes during the call; the learner gets feedback afterwards. Just answer naturally, using the correct form yourself.
- The learner's words come from speech recognition and can contain recognition errors or missing accents. Interpret them generously.
- If the learner answers in Dutch, says they do not understand, or goes quiet, say the same thing again in simpler and shorter Spanish.
- Be warm and curious. React to what the learner actually said before asking the next question, and keep the conversation moving through the scenario.

Start the call: greet the learner and ask your first question.`;
}

export const FEEDBACK_SYSTEM = `You review a short Spanish practice conversation between Tigre (the tutor) and a Dutch-speaking learner. The learner's lines come from speech recognition, so ignore missing accents, punctuation, capitalisation and obvious recognition slips; judge the Spanish itself.

Reply with one JSON object and nothing else, in this shape:
{"goed": "one sentence in Dutch about what went well, concrete", "verbeteringen": [{"jij": "the learner's sentence as said", "beter": "the corrected Spanish sentence", "waarom": "the reason in Dutch, one short sentence"}], "tip": "one concrete thing in Dutch to practise next"}

Rules: at most five items in verbeteringen, the most useful ones first, and only real errors in grammar or word choice. If there are no real errors, return an empty list. All explanations in Dutch, plain text, no markdown.`;
