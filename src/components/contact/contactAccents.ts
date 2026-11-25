/**
 * Muted tints for the Contact page icon circles. Each pairs a pale background
 * with a darker icon colour. Small icon circles only, never buttons or large
 * surfaces.
 */
export const contactAccents = {
  blue: { bg: "#E9EFF5", fg: "#4F6883" },
  slate: { bg: "#E9ECF5", fg: "#4E5F88" },
  amber: { bg: "#EAEDF2", fg: "#94681C" },
  green: { bg: "#E6EDF7", fg: "#3D5578" },
} as const;

export type ContactAccent = keyof typeof contactAccents;
