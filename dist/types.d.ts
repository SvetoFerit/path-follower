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
export declare const DIRECTIONS: {
    readonly UP: {
        readonly row: -1;
        readonly col: 0;
    };
    readonly DOWN: {
        readonly row: 1;
        readonly col: 0;
    };
    readonly LEFT: {
        readonly row: 0;
        readonly col: -1;
    };
    readonly RIGHT: {
        readonly row: 0;
        readonly col: 1;
    };
};
export declare const LETTER_CHARS: Set<string>;
export declare const PATH_CHARS: Set<string>;
export declare const VALID_CHARS: Set<string>;
//# sourceMappingURL=types.d.ts.map