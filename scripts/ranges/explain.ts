// Explanation text generated from the graded ranges themselves (spec 007).
// The ranges in completeRanges.json pass scripts/audit-ranges.py; explanations written by hand drifted
// from them. Everything here is derived from the actions, and parseRange() reads the text back so a
// test can prove every explanation agrees with its action.

export interface Spot {
  id: string;
  spot_type: "OPEN" | "SHOVE" | "DEFEND_VS_OPEN";
  hand_notation: string;
  hero_position: string;
  villain_position: string;
  stack_bb: number;
  correct_action: string;
  card_type: string;
  difficulty: number;
  explanation: string;
  detailed_explanation?: { decision: string; boundary: string; variations: string };
}

const RANKS = "AKQJT98765432";
const rank = (c: string) => 14 - RANKS.indexOf(c);

export const CATEGORY: Record<string, string> = {
  POCKET_PAIR: "pocket pairs",
  AX_SUITED: "suited aces",
  AX_OFFSUIT: "offsuit aces",
  KX_SUITED: "suited kings",
  KX_OFFSUIT: "offsuit kings",
  BROADWAY_SUITED: "suited broadways",
  BROADWAY_OFFSUIT: "offsuit broadways",
  SUITED_CONNECTOR: "suited connectors",
  OFFSUIT_CONNECTOR: "offsuit connectors",
  SUITED_GAPPER: "suited gappers",
  OFFSUIT_GAPPER: "offsuit gappers",
  SUITED_TRASH: "weak suited hands",
  OFFSUIT_TRASH: "weak offsuit hands",
};

const VERB: Record<string, string> = { open: "open", fold: "fold", call: "call", "3bet": "3-bet", shove: "shove" };
const POSITIONS = ["UTG", "HJ", "CO", "BTN", "SB", "BB"];

/** Hands are ordered strongest first: by high card, then kicker. */
const byStrength = (a: string, b: string) => rank(b[0]) - rank(a[0]) || rank(b[1]) - rank(a[1]);
const gap = (h: string) => rank(h[0]) - rank(h[1]);

/** How hands are grouped for runs: pairs together; connectors and gappers by gap ("54s–T9s"); others by high card ("A2s–A5s"). */
function grouper(universe: string[]): (h: string) => string {
  const nonPairs = universe.filter((h) => h[0] !== h[1]);
  const sameGap = nonPairs.length > 1 && nonPairs.every((h) => gap(h) === gap(nonPairs[0]));
  return (h) => (h[0] === h[1] ? "pair" : sameGap ? `gap${gap(h)}` : h[0]);
}

/**
 * Compact notation for a set of hands inside one category ("universe"), in standard poker notation:
 * "77+" (77 up to AA), "ATs+" (ATs up to AKs), "A2s–A5s" (same high card, kicker run), "54s–87s"
 * (connectors or gappers with the same gap), or a single hand. "+" is only written when the run really
 * reaches the top (AA, or the kicker just below the high card); otherwise the run is spelled out.
 */
export function formatRange(hands: string[], universe: string[]): string {
  const inSet = new Set(hands);
  const groups = new Map<string, string[]>();
  const keyOf = grouper(universe);
  for (const h of [...universe].sort(byStrength)) {
    const key = keyOf(h);
    groups.set(key, [...(groups.get(key) ?? []), h]);
  }
  const reachesTop = (h: string) => (h[0] === h[1] ? h === "AA" : rank(h[1]) === rank(h[0]) - 1);
  const parts: string[] = [];
  for (const [key, members] of groups) {
    let run: string[] = [];
    const flush = () => {
      if (!run.length) return;
      const strongest = run[0], weakest = run[run.length - 1];
      if (run.length === 1) parts.push(strongest);
      else if (!key.startsWith("gap") && reachesTop(strongest)) parts.push(`${weakest}+`);
      else parts.push(`${weakest}–${strongest}`);
      run = [];
    };
    for (const h of members) {
      if (inSet.has(h)) run.push(h);
      else flush();
    }
    flush();
  }
  return parts.join(", ");
}

/** Inverse of formatRange, within the same universe. */
export function parseRange(text: string, universe: string[]): Set<string> {
  const out = new Set<string>();
  if (!text.trim()) return out;
  const sorted = [...universe].sort(byStrength);
  const keyOf = grouper(universe);
  const group = (h: string) => sorted.filter((x) => keyOf(x) === keyOf(h));
  for (const token of text.split(", ")) {
    if (token.endsWith("+")) {
      const low = token.slice(0, -1);
      const g = group(low);
      g.slice(0, g.indexOf(low) + 1).forEach((h) => out.add(h));
    } else if (token.includes("–")) {
      const [low, high] = token.split("–");
      const g = group(low);
      g.slice(g.indexOf(high), g.indexOf(low) + 1).forEach((h) => out.add(h));
    } else out.add(token);
  }
  return out;
}

const groupKey = (s: Spot) => `${s.spot_type}|${s.hero_position}|${s.villain_position}|${s.stack_bb}|${s.card_type}`;
const situation = (s: Spot) =>
  s.spot_type === "DEFEND_VS_OPEN" ? `${s.hero_position} vs ${s.villain_position} open at ${s.stack_bb}bb` : `${s.hero_position} at ${s.stack_bb}bb`;
const cap = (t: string) => t[0].toUpperCase() + t.slice(1);

/** The ranges sentence for one group: "Suited aces here: 3-bet AQs+; call A2s–AJs; fold the rest." */
export function groupSentence(spots: Spot[]): string {
  const s0 = spots[0];
  const universe = spots.map((s) => s.hand_notation);
  const cat = CATEGORY[s0.card_type] ?? s0.card_type.toLowerCase();
  const actions = s0.spot_type === "DEFEND_VS_OPEN" ? ["3bet", "call"] : [s0.spot_type === "OPEN" ? "open" : "shove"];
  const parts = actions
    .map((a) => ({ a, hands: spots.filter((s) => s.correct_action === a).map((s) => s.hand_notation) }))
    .filter((p) => p.hands.length)
    .map((p) => `${VERB[p.a]} ${formatRange(p.hands, universe)}`);
  if (!parts.length) return `No ${cat} ${s0.spot_type === "DEFEND_VS_OPEN" ? "defend" : VERB[actions[0]]} here.`;
  const all = spots.every((s) => s.correct_action !== "fold");
  return `${cap(cat)} here: ${parts.join("; ")}${all ? "" : "; fold the rest"}.`;
}

export function shortExplanation(s: Spot, group: Spot[]): string {
  return `${situation(s)}: ${VERB[s.correct_action]}. ${groupSentence(group)}`;
}

/** Same hand elsewhere: other positions (open/shove) or other openers (defend), grouped by action. */
export function variations(s: Spot, all: Map<string, Spot>): string {
  const others: { where: string; action: string }[] = [];
  for (const p of POSITIONS) {
    const key = s.spot_type === "DEFEND_VS_OPEN"
      ? `${s.spot_type}|${s.hero_position}|${p}|${s.stack_bb}|${s.hand_notation}`
      : `${s.spot_type}|${p}||${s.stack_bb}|${s.hand_notation}`;
    const o = all.get(key);
    if (o && o.id !== s.id) others.push({ where: p, action: o.correct_action });
  }
  if (!others.length) return s.spot_type === "DEFEND_VS_OPEN" ? `${s.villain_position} is the only seat that opens before ${s.hero_position} in these drills.` : "";
  const byAction = new Map<string, string[]>();
  for (const o of others) byAction.set(o.action, [...(byAction.get(o.action) ?? []), o.where]);
  const prefix = s.spot_type === "DEFEND_VS_OPEN" ? `${s.hero_position} against other openers` : `From other seats at ${s.stack_bb}bb`;
  const joiner = s.spot_type === "DEFEND_VS_OPEN" ? "vs" : "from";
  const parts = [...byAction].map(([a, where]) => `${VERB[a]} ${joiner} ${where.join(", ")}`);
  return `${prefix}, ${s.hand_notation} is a ${parts.join("; ")}.`.replace(/is a open/, "is an open");
}

export function boundary(s: Spot, group: Spot[]): string {
  const inRange = s.correct_action !== "fold";
  return `${groupSentence(group)} ${s.hand_notation} is ${inRange ? "inside" : "outside"} that range.`;
}

export function indexSpots(spots: Spot[]): { groups: Map<string, Spot[]>; byHand: Map<string, Spot> } {
  const groups = new Map<string, Spot[]>();
  const byHand = new Map<string, Spot>();
  for (const s of spots) {
    groups.set(groupKey(s), [...(groups.get(groupKey(s)) ?? []), s]);
    byHand.set(`${s.spot_type}|${s.hero_position}|${s.villain_position}|${s.stack_bb}|${s.hand_notation}`, s);
  }
  return { groups, byHand };
}

/** Rewrites explanation, boundary and variations; keeps every action and the hand-written decision text. */
export function regenerate(spots: Spot[]): Spot[] {
  const { groups, byHand } = indexSpots(spots);
  return spots.map((s) => {
    const group = groups.get(groupKey(s))!;
    const next: Spot = { ...s, explanation: shortExplanation(s, group) };
    if (s.detailed_explanation) {
      next.detailed_explanation = { ...s.detailed_explanation, boundary: boundary(s, group), variations: variations(s, byHand) };
    }
    return next;
  });
}

export { groupKey, VERB };
