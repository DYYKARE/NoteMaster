// Picks the passages an artifact actually needs, so a long notebook is not
// resent in full on every generation.

const STOPWORDS = new Set(
  `a an and are as at be been being but by can could did do does doing for from had has have
   having he her here hers him his how i if in into is it its itself just may me might more most
   much must my no nor not of off on once only or other our ours out over own same she should so
   some such than that the their theirs them then there these they this those through to too
   under until up very was we were what when where which while who whom why will with within
   would you your yours also about above after again against all any because before below
   between both during each few further more other shall than these`
    .split(/\s+/)
    .filter(Boolean),
);

function paragraphs(text) {
  return String(text || "")
    .split(/\n\s*\n+/)
    .map((part) => part.replace(/[ \t]+/g, " ").trim())
    .filter(Boolean);
}

function tokens(text) {
  return String(text || "")
    .toLowerCase()
    .match(/[a-z][a-z'-]{3,}/g) || [];
}

// The terms that recur across the material are the ones worth spending input on.
function keyTerms(sources) {
  const seen = new Map();
  for (const source of sources) {
    for (const paragraph of paragraphs(source.content)) {
      for (const term of new Set(tokens(paragraph))) {
        if (STOPWORDS.has(term)) continue;
        seen.set(term, (seen.get(term) || 0) + 1);
      }
    }
  }
  return new Set(
    [...seen.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 16)
      .map(([term]) => term),
  );
}

function score(paragraph, terms) {
  let hits = 0;
  for (const term of new Set(tokens(paragraph))) if (terms.has(term)) hits += 1;
  return hits;
}

export function selectPassages(sources, { total = 7000, perSource = 3000 } = {}) {
  const terms = keyTerms(sources);
  let budget = total;
  const blocks = [];

  sources.forEach((source, index) => {
    if (budget < 400) return;
    const parts = paragraphs(source.content);
    if (!parts.length) return;

    const cap = Math.min(perSource, budget);
    // Opening paragraphs and headings carry the framing; the rest is ranked.
    const always = new Set();
    parts.slice(0, 2).forEach((_, i) => always.add(i));
    parts.forEach((part, i) => {
      if (part.startsWith("#")) always.add(i);
      else if (part.length < 90 && !/[.!?]$/.test(part)) always.add(i);
    });

    const chosen = new Set(always);
    let size = [...always].reduce((sum, i) => sum + parts[i].length + 2, 0);

    parts
      .map((part, i) => ({ i, score: score(part, terms) }))
      .filter((item) => !always.has(item.i))
      .sort((a, b) => b.score - a.score || a.i - b.i)
      .forEach(({ i, score: hits }) => {
        const length = parts[i].length + 2;
        if (hits === 0 && size > cap * 0.6) return;
        if (size + length > cap) return;
        chosen.add(i);
        size += length;
      });

    const body = [...chosen]
      .sort((a, b) => a - b)
      .map((i) => parts[i])
      .join("\n\n")
      .slice(0, cap);

    budget -= body.length;
    blocks.push(`[S${index + 1}] ${source.title} (${source.kind})\n${body}`);
  });

  return blocks.join("\n\n---\n\n");
}