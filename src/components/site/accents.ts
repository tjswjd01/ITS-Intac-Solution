/**
 * Site-wide accent tints for icon tiles, chips and category visuals.
 * Each pairs a pale tile background with a darker icon colour (all fg
 * colours pass 4.5:1 on their bg). Used on small tiles only, never on
 * buttons or large surfaces. Roles:
 *   dusty — technology, engineering, equipment
 *   steel — quality, verification, process
 *   slate — operations, management, logistics
 *   accent — people, talent, the one highlight
 */
export const accents = {
  dusty: { bg: "#E9EFF5", fg: "#4F6883" },
  teal: { bg: "#E3E9EE", fg: "#3F5E70" },
  slate: { bg: "#E9ECF5", fg: "#4E5F88" },
  accent: { bg: "#E8EFFA", fg: "#2555A6" },
} as const;

export type AccentName = keyof typeof accents;

/** Cycle through the four accents for a list of items. */
export const accentAt = (index: number): AccentName =>
  (["dusty", "teal", "slate", "accent"] as const)[index % 4];
