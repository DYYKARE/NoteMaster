// Readable-text extraction for link sources. Pure string work: no DOM, runs on the worker.
const NOISE_TAGS = [
  "script", "style", "noscript", "svg", "iframe", "form", "nav", "header", "footer",
  "aside", "button", "select", "template", "dialog", "canvas", "figure",
];

const ENTITIES = {
  nbsp: " ", amp: "&", lt: "<", gt: ">", quot: '"', apos: "'",
  mdash: "—", ndash: "–", hellip: "…", rsquo: "’", lsquo: "‘",
  ldquo: "“", rdquo: "”", middot: "·", deg: "°", times: "×",
};

const NOISE_LINES = [
  /^(accept|reject|allow|manage) (all )?cookies?/i,
  /^we use cookies/i,
  /cookies? (policy|settings|preferences|notice)/i,
  /^(subscribe|sign ?up) (to|for) (our|the|this)/i,
  /newsletter/i,
  /^(advertisement|advertising|sponsored|promoted)$/i,
  /^(share|tweet|pin|email) (this|on|via)/i,
  /^skip to (main )?content$/i,
  /^jump to (content|navigation|main)/i,
  /^(menu|search|close|back|next|previous)$/i,
  /^(all rights reserved|©|copyright)/i,
  /^(follow us|read more|related (articles|posts|stories))$/i,
  /^(home|about|contact|privacy|terms)( \/ | \| )/i,
  /^(loading|please enable javascript)/i,
];

function safeChar(code) {
  try {
    return String.fromCodePoint(code);
  } catch {
    return "";
  }
}

export function decodeEntities(text) {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => safeChar(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => safeChar(Number(dec)))
    .replace(/&([a-z][a-z0-9]*);/gi, (match, name) => ENTITIES[name.toLowerCase()] ?? match);
}

export function inlineText(html) {
  return decodeEntities(String(html).replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

export function stripNoiseBlocks(html) {
  let out = html.replace(/<!--[\s\S]*?-->/g, "\n");
  for (const tag of NOISE_TAGS) {
    out = out.replace(new RegExp(`<${tag}\\b[^>]*>[\\s\\S]*?<\\/${tag}>`, "gi"), "\n");
    out = out.replace(new RegExp(`<${tag}\\b[^>]*\\/?>`, "gi"), "\n");
  }
  return out;
}

function biggestBlock(html, tag) {
  const re = new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)<\\/${tag}>`, "gi");
  let best = "";
  let match;
  while ((match = re.exec(html))) if (match[1].length > best.length) best = match[1];
  return best;
}

function mainContent(html) {
  const best = [biggestBlock(html, "article"), biggestBlock(html, "main")]
    .sort((a, b) => b.length - a.length)[0] || "";
  return inlineText(best).length >= 500 ? best : html;
}

function isNoise(text) {
  if (text.length < 3) return true;
  if (text.length > 220) return false;
  return NOISE_LINES.some((pattern) => pattern.test(text));
}

export function countWords(text) {
  const trimmed = String(text || "").trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

function capWords(blocks, maxWords) {
  const kept = [];
  let words = 0;
  for (const block of blocks) {
    const size = countWords(block);
    if (words + size > maxWords) {
      const remaining = maxWords - words;
      if (remaining > 25) {
        const clipped = block.split(/\s+/).slice(0, remaining).join(" ");
        kept.push(clipped);
        words += remaining;
      }
      break;
    }
    kept.push(block);
    words += size;
  }
  return { text: kept.join("\n\n"), words };
}

export function extractArticle(html, maxWords = 20000) {
  const container = mainContent(stripNoiseBlocks(html));
  const re = /<(h[1-6]|p|li|blockquote|figcaption|dd)\b[^>]*>([\s\S]*?)<\/\1>/gi;
  const blocks = [];
  const seen = new Set();
  let last = "";
  let match;

  while ((match = re.exec(container))) {
    const tag = match[1].toLowerCase();
    const text = inlineText(match[2]);
    if (isNoise(text) || text === last) continue;
    if (text.length > 80) {
      if (seen.has(text)) continue;
      seen.add(text);
    }
    last = text;
    if (tag[0] === "h") {
      const level = Math.min(3, Math.max(2, Number(tag[1])));
      blocks.push(`${"#".repeat(level)} ${text}`);
    } else {
      blocks.push(text);
    }
  }

  return capWords(blocks, maxWords);
}

export function canonicalUrl(html, base) {
  const tag = html.match(/<link[^>]+rel=["']?canonical["']?[^>]*>/i);
  const href = tag && tag[0].match(/href=["']([^"']+)["']/i);
  if (!href) return base;
  try {
    return new URL(decodeEntities(href[1]), base).toString();
  } catch {
    return base;
  }
}

export function pageTitle(html, fallback) {
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const og = html.match(/<meta[^>]+property=["']og:title["'][^>]*>/i);
  const ogContent = og && og[0].match(/content=["']([^"']*)["']/i);
  const raw = (title && title[1]) || (ogContent && ogContent[1]) || "";
  const clean = inlineText(raw).replace(/\s+[|·—-]\s+[^|·—-]{0,40}$/, "").trim();
  return (clean || fallback).slice(0, 140);
}