const STORAGE_KEY = "userSubjects";

/**
 * Safely reads and validates pinned subjects from localStorage.
 * Clears corrupted or non-string-array entries instead of throwing.
 */
export function readPinnedSubjects(): string[] {
  if (typeof window === "undefined") {
    return [];
  }

  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return [];
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return [];
  }

  if (
    Array.isArray(parsed) &&
    parsed.every((item): item is string => typeof item === "string")
  ) {
    return parsed;
  }

  localStorage.removeItem(STORAGE_KEY);
  return [];
}
