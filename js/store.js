// Voortgang staat lokaal in de browser.
const KEY = 'pocoapoco.v1';
export const blank = () => ({
  v: 1, cards: {}, concepts: {}, done: [], dialogs: [], days: {}, rt: {}, errs: {}, log: [],
  settings: { goalMin: 10, voice: '', rate: 0.9, sound: true },
});
export function load() {
  try { return Object.assign(blank(), JSON.parse(localStorage.getItem(KEY))); } catch { return blank(); }
}
export function save(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); }
  catch {
    // Opslag vol: houd de laatste 5000 antwoorden van het logboek en probeer opnieuw.
    state.log = state.log.slice(-5000);
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* opslag niet beschikbaar */ }
  }
}
