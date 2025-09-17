import {
  findInitialDirection,
  addPositions,
  isValidPosition,
  getCharAt,
  isPathCharacter,
  determineNextDirection,
  findTurnDirection,
  createPathState,
  traversePath,
} from '../pathFollower';
import { CharacterMap, Position, Direction } from '../types';

describe('Path Follower Unit Tests', () => {
  const testMap: CharacterMap = [
    ['@', '-', '-', 'A', '-', '-', '+'],
    [' ', ' ', ' ', ' ', ' ', ' ', '|'],
    [' ', ' ', ' ', ' ', ' ', ' ', 'B'],
    [' ', ' ', ' ', ' ', ' ', ' ', '|'],
    [' ', ' ', ' ', ' ', ' ', ' ', 'x']
  ];

  describe('createPathState', () => {
    test('should create initial path state', () => {
      const map: CharacterMap = [['@', '-', 'x']];
      const state = createPathState(map);

      expect(state.map).toBe(map);
      expect(state.visited).toBeInstanceOf(Set);
      expect(state.visited.size).toBe(0);
      expect(state.collectedLetters).toEqual([]);
      expect(state.path).toEqual([]);
    });
  });

  describe('findInitialDirection', () => {
    test('should find initial direction', () => {
      const map: CharacterMap = [
        ['@', '-', 'A', '-', 'x']
      ];
      const startPos = { row: 0, col: 0 };
      const result = findInitialDirection(map, startPos);
      expect(result).toEqual({ row: 0, col: 1 });
    });

    test('should return null when no valid direction found', () => {
      const map: CharacterMap = [
        ['@', ' ', ' ', ' ', ' ']
      ];
      const startPos = { row: 0, col: 0 };
      const result = findInitialDirection(map, startPos);
      expect(result).toBeNull();
    });
  });

  describe('addPositions', () => {
    test('should add two positions correctly', () => {
      const pos1: Position = { row: 2, col: 3 };
      const pos2: Position = { row: 1, col: -2 };
      const result = addPositions(pos1, pos2);
      expect(result).toEqual({ row: 3, col: 1 });
    });

    test('should handle zero positions', () => {
      const pos1: Position = { row: 0, col: 0 };
      const pos2: Position = { row: 0, col: 0 };
      const result = addPositions(pos1, pos2);
      expect(result).toEqual({ row: 0, col: 0 });
    });
  });

  describe('isValidPosition', () => {
    test('should return true for valid positions', () => {
      expect(isValidPosition(testMap, { row: 0, col: 0 })).toBe(true);
      expect(isValidPosition(testMap, { row: 2, col: 6 })).toBe(true);
      expect(isValidPosition(testMap, { row: 4, col: 6 })).toBe(true);
    });

    test('should return false for positions outside map', () => {
      expect(isValidPosition(testMap, { row: -1, col: 0 })).toBe(false);
      expect(isValidPosition(testMap, { row: 0, col: -1 })).toBe(false);
      expect(isValidPosition(testMap, { row: 5, col: 0 })).toBe(false);
      expect(isValidPosition(testMap, { row: 0, col: 10 })).toBe(false);
    });

    test('should return false for positions beyond row length', () => {
      const irregularMap: CharacterMap = [
        ['@', '-', 'x'],
        ['|', 'A']
      ];
      expect(isValidPosition(irregularMap, { row: 0, col: 2 })).toBe(true);
      expect(isValidPosition(irregularMap, { row: 1, col: 2 })).toBe(false);
    });
  });

  describe('getCharAt', () => {
    test('should return correct character for valid position', () => {
      expect(getCharAt(testMap, { row: 0, col: 0 })).toBe('@');
      expect(getCharAt(testMap, { row: 0, col: 3 })).toBe('A');
      expect(getCharAt(testMap, { row: 4, col: 6 })).toBe('x');
    });

    test('should return space for invalid position', () => {
      expect(getCharAt(testMap, { row: -1, col: 0 })).toBe(' ');
      expect(getCharAt(testMap, { row: 0, col: -1 })).toBe(' ');
      expect(getCharAt(testMap, { row: 10, col: 10 })).toBe(' ');
    });
  });

  describe('isPathCharacter', () => {
    test('should return true for path characters', () => {
      expect(isPathCharacter('-')).toBe(true);
      expect(isPathCharacter('|')).toBe(true);
      expect(isPathCharacter('+')).toBe(true);
      expect(isPathCharacter('@')).toBe(true);
      expect(isPathCharacter('x')).toBe(true);
      expect(isPathCharacter('A')).toBe(true);
    });
  });

  describe('findTurnDirection', () => {
    test('should find valid turn direction', () => {
      const position: Position = { row: 0, col: 6 };
      const currentDirection: Direction = { row: 0, col: 1 };

      const result = findTurnDirection(testMap, position, currentDirection);
      expect(result).toEqual({ row: 1, col: 0 }); // Should turn down
    });

    test('should not return the direction we came from', () => {
      const position: Position = { row: 0, col: 6 };
      const currentDirection: Direction = { row: 0, col: -1 }; // Coming from right

      const result = findTurnDirection(testMap, position, currentDirection);
      expect(result).not.toEqual({ row: 0, col: 1 }); // Should not go back right
    });

    test('should return null when no valid turn found', () => {
      const isolatedMap: CharacterMap = [
        ['@', '-', '-', '+', ' ', ' ', ' ']
      ];
      const position: Position = { row: 0, col: 3 };
      const currentDirection: Direction = { row: 0, col: 1 };

      const result = findTurnDirection(isolatedMap, position, currentDirection);
      expect(result).toBeNull();
    });

    test('should find a fork in path', () => {
      const map: CharacterMap = [
        [' ', ' ', ' ', ' ', ' ', 'x', '-', 'B'],
        [' ', ' ', ' ', ' ', ' ', ' ', ' ', '|'],
        ['@', '-', '-', 'A', '-', '-', '-', '+'],
        [' ', ' ', ' ', ' ', ' ', ' ', ' ', '|'],
        [' ', ' ', 'x', '+', ' ', ' ', ' ', 'C'],
        [' ', ' ', ' ', '|', ' ', ' ', ' ', '|'],
        [' ', ' ', ' ', '+', '-', '-', '-', '+']
      ];

      const position: Position = { row: 2, col: 7 };
      const currentDirection: Direction = { row: 0, col: 1 };

      expect(() => findTurnDirection(map, position, currentDirection)).toThrow('Fork in path at position (2, 7)');
    });
  });

  describe('determineNextDirection', () => {
    test('should continue in same direction for letters', () => {
      const currentDir: Direction = { row: 0, col: 1 };
      const nextPos: Position = { row: 0, col: 3 };
      const nextChar = 'A';

      const result = determineNextDirection(testMap, currentDir, nextPos, nextChar);
      expect(result).toEqual(currentDir);
    });

    test('should continue in same direction for end character', () => {
      const currentDir: Direction = { row: 0, col: 1 };
      const nextPos: Position = { row: 4, col: 6 };
      const nextChar = 'x';

      const result = determineNextDirection(testMap, currentDir, nextPos, nextChar);
      expect(result).toEqual(currentDir);
    });

    test('should find turn direction for + character', () => {
      const currentDir: Direction = { row: 0, col: 1 };
      const nextPos: Position = { row: 0, col: 6 };
      const nextChar = '+';

      const result = determineNextDirection(testMap, currentDir, nextPos, nextChar);
      expect(result).toEqual({ row: 1, col: 0 }); // Should turn down
    });

    test('should continue in same direction for straight paths', () => {
      const currentDir: Direction = { row: 0, col: 1 };
      const nextPos: Position = { row: 0, col: 2 };
      const nextChar = '-';

      const result = determineNextDirection(testMap, currentDir, nextPos, nextChar);
      expect(result).toEqual(currentDir);
    });

    test('should find turn direction for letter', () => {
      const map: CharacterMap = [
        ['@', '-', '-', '-', 'A', '-', '-', '-', '+'],
        [' ', ' ', ' ', ' ', ' ', ' ', ' ', ' ', '|'],
        ['x', '-', 'B', '-', '+', ' ', ' ', ' ', '|'],
        [' ', ' ', ' ', ' ', '|', ' ', ' ', ' ', '|'],
        [' ', ' ', ' ', ' ', '+', '-', '-', '-', 'C'],
      ];

      const currentDir: Direction = { row: 1, col: 0 };
      const nextPos: Position = { row: 4, col: 8 };
      const nextChar = 'C';

      const result = determineNextDirection(map, currentDir, nextPos, nextChar);
      expect(result).toEqual({ row: 0, col: -1 }); // Should turn left
    });
  });

  describe('traversePath', () => {
    test('should traverse simple path and collect letters', () => {
      const map: CharacterMap = [
        ['@', '-', 'A', '-', 'x']
      ];
      const initialState = createPathState(map);
      const startPos: Position = { row: 0, col: 0 };
      const startDir: Direction = { row: 0, col: 1 };

      const result = traversePath(initialState, startPos, startDir);

      expect(result.collectedLetters).toEqual(['A']);
      expect(result.path).toEqual(['@', '-', 'A', '-', 'x']);
      expect(result.visited.has('0,2')).toBe(true); // Position of A
    });

    test('should collect same letter at different positions', () => {
      const map: CharacterMap = [
        ['@', '-', 'A', '-', '+'],
        [' ', ' ', ' ', ' ', '|'],
        [' ', ' ', ' ', ' ', 'A'],
        [' ', ' ', ' ', ' ', '|'],
        [' ', ' ', ' ', ' ', 'x']
      ];
      const initialState = createPathState(map);
      const startPos: Position = { row: 0, col: 0 };
      const startDir: Direction = { row: 0, col: 1 };

      const result = traversePath(initialState, startPos, startDir);

      expect(result.collectedLetters).toEqual(['A', 'A']); // Should collect A twice since it appears at different positions
      expect(result.path).toEqual(['@', '-', 'A', '-', '+', '|', 'A', '|', 'x']);
    });

    test('should stop at end character', () => {
      const map: CharacterMap = [
        ['@', '-', 'x', '-', 'A']
      ];
      const initialState = createPathState(map);
      const startPos: Position = { row: 0, col: 0 };
      const startDir: Direction = { row: 0, col: 1 };

      const result = traversePath(initialState, startPos, startDir);

      expect(result.path).toEqual(['@', '-', 'x']);
      expect(result.collectedLetters).toEqual([]);
    });

    test('should not collect same letter multiple times from same position', () => {
      // This test simulates the visited tracking working correctly
      const map: CharacterMap = [
        ['@', '-', 'A', '-', 'x']
      ];
      const initialState = createPathState(map);
      const startPos: Position = { row: 0, col: 0 };
      const startDir: Direction = { row: 0, col: 1 };

      const result = traversePath(initialState, startPos, startDir);

      expect(result.collectedLetters).toEqual(['A']); // Should only collect A once
      expect(result.visited.has('0,2')).toBe(true); // Position of A should be marked as visited
    });
  });
});
