/** Player rows sent to the ID lookup page. Tuples, because there are about 11,000 of them. */
export type PlayerRow = [
  id: number,
  name: string,
  position: string,
  /** Current team, or null when the player isn't active. */
  team: string | null,
  sweater: number | null,
  lastTeam: string | null,
  /** Last NHL season, e.g. "19981999". */
  lastSeason: string | null,
];

/** Lowercase without accents, so "slafkovsky" finds "Slafkovský". */
export const fold = (s: string) =>
  s
    .normalize("NFD")
    .replaceAll(/\p{Diacritic}/gu, "")
    .toLowerCase();

/** True when every word of the query starts a word of the text (both already folded). */
export function matches(text: string, query: string): boolean {
  const words = text.split(/[\s.'-]+/);
  return query
    .split(/[\s.'-]+/)
    .filter(Boolean)
    .every((q) => words.some((w) => w.startsWith(q)));
}
