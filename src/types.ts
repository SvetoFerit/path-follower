export interface Vector2D {
  row: number;
  col: number;
}

export type Position = Vector2D;
export type Direction = Vector2D;

export interface PathResult {
  letters: string;
  path: string;
}

export interface PathState {
  map: CharacterMap;
  visited: Set<string>;
  collectedLetters: string[];
  path: string[];
}

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

export type CharacterMap = string[][];

export const DIRECTIONS = {
  UP: { row: -1, col: 0 },
  DOWN: { row: 1, col: 0 },
  LEFT: { row: 0, col: -1 },
  RIGHT: { row: 0, col: 1 }
} as const;

export const LETTER_CHARS = new Set(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z']);

export const PATH_CHARS = new Set(['-', '|', '+']);

export const VALID_CHARS = new Set([
  ...LETTER_CHARS,
  ...PATH_CHARS,
  '@', 'x', ' '
]);
