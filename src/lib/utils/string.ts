export function toSentenceCase(input: string): string {
  const trimmedInput = input.trim();
  if (trimmedInput.length === 0) {
    return "";
  }

  const sentences = trimmedInput.split(/(?<=[.!?])\s+/);

  const sentenceCased = sentences.map((sentence) => {
    return sentence.charAt(0).toUpperCase() + sentence.slice(1);
  });

  return sentenceCased.join(" ");
}

export function extractBracketContent(subject: string): string | null {
  const regex = /\[(.*?)\]/;
  const match = regex.exec(subject);
  return match?.[1] ?? null;
}

export function extractWithoutBracketContent(subject: string): string {
  return subject.replace(/\s*\[.*?\]\s*/g, "").trim();
}

/**
 * Returns the bracketed course code when present, falling back to the
 * cleaned subject name without brackets rather than a hardcoded course code.
 */
export function courseCodeOrName(subject: string): string {
  return extractBracketContent(subject) ?? extractWithoutBracketContent(subject);
}

export function formatSlotDisplay(slot: string | null | undefined): string {
  if (!slot) return "";
  const trimmed = slot.trim();
  if (/^\(?Set\s+[^)]+\)?$/i.test(trimmed)) {
    return trimmed;
  }
  const cleaned = trimmed.replace(/\s*\(Set\s*[^)]*\)/i, "").trim();
  return cleaned || trimmed;
}