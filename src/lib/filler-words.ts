export const FILLER_PATTERNS: Array<[RegExp, string]> = [
  [/\bum+\b/gi, "um"],
  [/\buh+\b/gi, "uh"],
  [/\bah+\b/gi, "ah"],
  [/\blike\b/gi, "like"],
  [/\bbasically\b/gi, "basically"],
  [/\byou know\b/gi, "you know"],
  [/\bkind of\b/gi, "kind of"],
  [/\bsort of\b/gi, "sort of"],
  [/\bactually\b/gi, "actually"],
  [/\bi mean\b/gi, "i mean"],
];

export function detectFillerWords(text: string) {
  const words: Record<string, number> = {};
  let total = 0;

  for (const [pattern, label] of FILLER_PATTERNS) {
    const matches = text.match(pattern);
    if (matches?.length) {
      words[label] = (words[label] ?? 0) + matches.length;
      total += matches.length;
    }
  }

  return { total, words };
}
