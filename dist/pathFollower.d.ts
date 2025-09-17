import { CharacterMap, Position, Direction, PathResult, PathState } from './types';
export declare const createPathState: (map: CharacterMap) => PathState;
export declare const findInitialDirection: (map: CharacterMap, startPosition: Position) => Direction | null;
export declare const addPositions: (pos1: Position, pos2: Position) => Position;
export declare const isValidPosition: (map: CharacterMap, position: Position) => boolean;
export declare const getCharAt: (map: CharacterMap, position: Position) => string;
export declare const isPathCharacter: (char: string) => boolean;
export declare const findTurnDirection: (map: CharacterMap, position: Position, currentDirection: Direction) => Direction | null;
export declare const determineNextDirection: (map: CharacterMap, currentDirection: Direction, nextPosition: Position, nextChar: string) => Direction | null;
export declare const traversePath: (state: PathState, currentPosition: Position, currentDirection: Direction) => PathState;
export declare const followPath: (map: CharacterMap) => PathResult;
//# sourceMappingURL=pathFollower.d.ts.map