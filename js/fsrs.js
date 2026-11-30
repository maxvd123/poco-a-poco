// FSRS-6 herhaalplanner met de gepubliceerde standaardwaarden.
const W = [0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194, 0.001, 1.8722, 0.1666, 0.796,
  1.4835, 0.0614, 0.2629, 1.6483, 0.6014, 1.8729, 0.5425, 0.0912, 0.0658, 0.1542];
const DECAY = W[20], FACTOR = Math.pow(0.9, -1 / DECAY) - 1;
export const RETENTION = 0.9, DAY = 86400000;
const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));

// De nacht tot 06:00 hoort bij de vorige dag.
const SHIFT = 6 * 3600000;
export function dayStart(ts) {
  const d = new Date(ts - SHIFT);
  d.setHours(0, 0, 0, 0);
  return d.getTime() + SHIFT;
}
export function dayKey(ts) {
  const d = new Date(ts - SHIFT);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export const recall = (S, days) => Math.pow(1 + FACTOR * Math.max(0, days) / S, -DECAY);
export const interval = (S, r = RETENTION) =>
  clamp(Math.round(S / FACTOR * (Math.pow(r, -1 / DECAY) - 1)), 1, 36500);
const initD = g => W[4] - Math.exp(W[5] * (g - 1)) + 1;

function nextD(D, g) {
  const damped = D + (-W[6] * (g - 3)) * (10 - D) / 9;
  return clamp(W[7] * initD(4) + (1 - W[7]) * damped, 1, 10);
}
function sameDayS(S, g) {
  let inc = Math.exp(W[17] * (g - 3 + W[18])) * Math.pow(S, -W[19]);
  if (g >= 2) inc = Math.max(inc, 1);
  return Math.max(S * inc, 0.001);
}
function nextS(S, D, R, g) {
  if (g === 1) {
    const f = W[11] * Math.pow(D, -W[12]) * (Math.pow(S + 1, W[13]) - 1) * Math.exp((1 - R) * W[14]);
    return Math.max(Math.min(f, S / Math.exp(W[17] * W[18])), 0.001);
  }
  const bonus = g === 2 ? W[15] : g === 4 ? W[16] : 1;
  return S * (1 + Math.exp(W[8]) * (11 - D) * Math.pow(S, -W[9]) *
    (Math.exp((1 - R) * W[10]) - 1) * bonus);
}

export const newCard = () => ({ S: 0, D: 0, last: 0, due: 0, reps: 0, lapses: 0, step: 0 });

// g: 1 = fout, 2 = moeizaam, 3 = goed, 4 = makkelijk
export function review(card, g, now) {
  if (card.reps === 0) {
    card.S = W[g - 1];
    card.D = clamp(initD(g), 1, 10);
  } else if (dayStart(now) === dayStart(card.last)) {
    card.S = sameDayS(card.S, g);
  } else {
    const days = Math.round((dayStart(now) - dayStart(card.last)) / DAY);
    card.S = nextS(card.S, card.D, recall(card.S, days), g);
    card.D = nextD(card.D, g);
  }
  card.last = now;
  card.reps++;
  if (g === 1) card.lapses++;
  card.due = g === 1 ? now : dayStart(now) + interval(card.S) * DAY;
  return card;
}
