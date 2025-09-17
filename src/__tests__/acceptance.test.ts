import { solve } from '../pathSolver';
import { CharacterMap } from '../types';

describe('Acceptance Tests - High Level Integration', () => {
  describe('Valid maps cases', () => {
    test('should follow a path with turns', () => {
      const map: CharacterMap = [
        ['@', '-', '-', '-', 'A', '-', '-', '-', '+'],
        [' ', ' ', ' ', ' ', ' ', ' ', ' ', ' ', '|'],
        ['x', '-', 'B', '-', '+', ' ', ' ', ' ', 'C'],
        [' ', ' ', ' ', ' ', '|', ' ', ' ', ' ', '|'],
        [' ', ' ', ' ', ' ', '+', '-', '-', '-', '+']
      ];

      const result = solve(map);
      expect(result.letters).toBe('ACB');
      expect(result.path).toBe('@---A---+|C|+---+|+-B-x');
    });

    test('should go straight through intersections', () => {
      const map: CharacterMap = [
        ['@'],
        ['|', ' ', '+', '-', 'C', '-', '-', '+'],
        ['A', ' ', '|', ' ', ' ', ' ', ' ', '|'],
        ['+', '-', '-', '-', 'B', '-', '-', '+'],
        [' ', ' ', '|', ' ', ' ', ' ', ' ', ' ', ' ', 'x'],
        [' ', ' ', '|', ' ', ' ', ' ', ' ', ' ', ' ', '|'],
        [' ', ' ', '+', '-', '-', '-', 'D', '-', '-', '+']
      ];

      const result = solve(map);
      expect(result.letters).toBe('ABCD');
      expect(result.path).toBe('@|A+---B--+|+--C-+|-||+---D--+|x');
    });

    test('Letters may be found on turns', () => {
      const map: CharacterMap = [
        ['@', '-', '-', '-', 'A', '-', '-', '-', '+'],
        [' ', ' ', ' ', ' ', ' ', ' ', ' ', ' ', '|'],
        ['x', '-', 'B', '-', '+', ' ', ' ', ' ', '|'],
        [' ', ' ', ' ', ' ', '|', ' ', ' ', ' ', '|'],
        [' ', ' ', ' ', ' ', '+', '-', '-', '-', 'C'],
      ];

      const result = solve(map);
      expect(result.letters).toBe('ACB');
      expect(result.path).toBe('@---A---+|||C---+|+-B-x');
    });

    test('Do not collect a letter from the same location twice', () => {
      const map: CharacterMap = [
        [' ', ' ', ' ', ' ', '+', '-', 'O', '-', 'N', '-', '+'],
        [' ', ' ', ' ', ' ', '|', ' ', ' ', ' ', ' ', ' ', '|'],
        [' ', ' ', ' ', ' ', '|', ' ', ' ', ' ', '+', '-', 'I', '-', '+'],
        ['@', '-', 'G', '-', 'O', '-', '+', ' ', '|', ' ', '|', ' ', '|'],
        [' ', ' ', ' ', ' ', '|', ' ', '|', ' ', '+', '-', '+', ' ', 'E'],
        [' ', ' ', ' ', ' ', '+', '-', '+', ' ', ' ', ' ', ' ', ' ', 'S'],
        [' ', ' ', ' ', ' ', ' ', ' ', ' ', ' ', ' ', ' ', ' ', ' ', '|'],
        [' ', ' ', ' ', ' ', ' ', ' ', ' ', ' ', ' ', ' ', ' ', ' ', 'x']
      ];

      const result = solve(map);
      expect(result.letters).toBe('GOONIES');
      expect(result.path).toBe('@-G-O-+|+-+|O||+-O-N-+|I|+-+|+-I-+|ES|x');
    });

    test('Keep direction, even in a compact space', () => {
      const map: CharacterMap = [
        [' ', '+', '-', 'L', '-', '+'],
        [' ', '|', ' ', ' ', '+', 'A', '-', '+'],
        ['@', 'B', '+', ' ', '+', '+', ' ', 'H'],
        [' ', '+', '+', ' ', ' ', ' ', ' ', 'x']
      ];

      const result = solve(map);
      expect(result.letters).toBe('BLAH');
      expect(result.path).toBe('@B+++B|+-L-+A+++A-+Hx');
    });
    
    test('Ignore stuff after end of path', () => {
      const map: CharacterMap = [
        ['@', '-', 'A', '-', '-', '+'],
        [' ', ' ', ' ', ' ', ' ', '|'],
        [' ', ' ', ' ', ' ', ' ', '+', '-', 'B', '-', '-','x', '-', 'C', '-', '-', 'D'],
      ];

      const result = solve(map);
      expect(result.letters).toBe('AB');
      expect(result.path).toBe('@-A--+|+-B--x');
    });
  });

  describe('Invalid maps cases', () => {
    test('Missing start character', () => {
      const map: CharacterMap = [
        [' ', ' ', ' ', '-', 'A', '-', '-', '-', '+'],
        [' ', ' ', ' ', ' ', ' ', ' ', ' ', ' ', '|'],
        ['x', '-', 'B', '-', '+', ' ', ' ', ' ', 'C'],
        [' ', ' ', ' ', ' ', '|', ' ', ' ', ' ', '|'],
        [' ', ' ', ' ', ' ', '+', '-', '-', '-', '+']
      ];

      expect(() => solve(map)).toThrow('Missing start character (@)');
    });

    test('Missing end character', () => {
      const map: CharacterMap = [
        ['@', '-', '-', 'A', '-', '-', '-', '+'],
        [' ', ' ', ' ', ' ', ' ', ' ', ' ', '|'],
        [' ', 'B', '-', '+', ' ', ' ', ' ', 'C'],
        [' ', ' ', ' ', '|', ' ', ' ', ' ', '|'],
        [' ', ' ', ' ', '+', '-', '-', '-', '+']
      ];

      expect(() => solve(map)).toThrow('Missing end character (x)');
    });

    test('Multiple start characters - case 1', () => {
      const map: CharacterMap = [
        [' ', '@', '-', '-', 'A', '-', '@', '-', '+'],
        [' ', ' ', ' ', ' ', ' ', ' ', ' ', ' ', '|'],
        ['x', '-', 'B', '-', '+', ' ', ' ', ' ', 'C'],
        [' ', ' ', ' ', ' ', '|', ' ', ' ', ' ', '|'],
        [' ', ' ', ' ', ' ', '+', '-', '-', '-', '+']
      ];

      expect(() => solve(map)).toThrow('Multiple start characters (@) found');
    });

    test('Multiple start characters - case 2', () => {
      const map: CharacterMap = [
        ['@', '-', '-', 'A', '-', '-', '-', '+'],
        [' ', ' ', ' ', ' ', ' ', ' ', ' ', '|'],
        [' ', ' ', ' ', ' ', ' ', ' ', ' ', 'C'],
        [' ', ' ', ' ', ' ', ' ', ' ', ' ', 'x'],
        [' ', ' ', ' ', '@', '-', 'B', '-', '+']
      ];

      expect(() => solve(map)).toThrow('Multiple start characters (@) found');
    });

    test('Multiple start characters - case 3', () => {
      const map: CharacterMap = [
        [' ', '@', '-', '-', 'A', '-', '-', 'x'],
        [' ', ' ', ' ', ' ', ' ', ' ', ' ', ' '],
        ['x', '-', 'B', '-', '+', ' ', ' ', ' '],
        [' ', ' ', ' ', ' ', ' ', '|', ' ', ' '],
        [' ', ' ', ' ', ' ', ' ', '@', ' ', ' ']
      ];

      expect(() => solve(map)).toThrow('Multiple start characters (@) found');
    });

    test('Fork in path', () => {
      const map: CharacterMap = [
        [' ', ' ', ' ', ' ', ' ', 'x', '-', 'B'],
        [' ', ' ', ' ', ' ', ' ', ' ', ' ', '|'],
        ['@', '-', '-', 'A', '-', '-', '-', '+'],
        [' ', ' ', ' ', ' ', ' ', ' ', ' ', '|'],
        [' ', ' ', 'x', '+', ' ', ' ', ' ', 'C'],
        [' ', ' ', ' ', '|', ' ', ' ', ' ', '|'],
        [' ', ' ', ' ', '+', '-', '-', '-', '+']
      ];

      expect(() => solve(map)).toThrow('Fork in path at position (2, 7)');
    });

    test('Broken path', () => {
      const map: CharacterMap = [
        ['@', '-', '-', 'A', '-', '+'],
        [' ', ' ', ' ', ' ', ' ', '|'],
        [' ', ' ', ' ', ' ', ' ', ' '],
        [' ', ' ', ' ', ' ', ' ', 'B', '-', 'x']
      ];

      expect(() => solve(map)).toThrow('Broken path at position (2, 5)');
    });

    test('Multiple starting paths', () => {
      const map: CharacterMap = [
        ['x', '-', 'B', '-', '@', '-', 'A', '-', 'x'],
      ];

      expect(() => solve(map)).toThrow('Multiple possible directions from start position');
    });

    test('Fake turn', () => {
      const map: CharacterMap = [
        ['@', '-', 'A', '-', '+', '-', 'B', '-', 'x'],
      ];

      expect(() => solve(map)).toThrow('Map has an invalid path');
    });

    test('Return error for invalid path', () => {
      const map: CharacterMap = [
        ['@', '-', '-', 'A', '-', '-', '+'],
        [' ', ' ', ' ', ' ', ' ', ' ', '|'],
        [' ', ' ', ' ', ' ', ' ', ' ', 'B'],
        [' ', ' ', ' ', ' ', ' ', ' ', '+', '-', 'D'], // Invalid path
        [' ', ' ', ' ', ' ', ' ', ' ', '|'],
        [' ', ' ', ' ', ' ', ' ', ' ', 'x']
      ];

      expect(() => solve(map)).toThrow('Map has an invalid path');
    });


    test('Return error for the lowercase letter', () => {
      const map: CharacterMap = [
        ['@', '-', 'A', '-', 'a', '-', 'x'] // lowercase 'a' should be invalid
      ];

      expect(() => solve(map)).toThrow('Invalid character');
    });

    test('Return error for the number', () => {
      const map: CharacterMap = [
        ['@', '-', 'A', '-', '1', '-', 'x']
      ];

      expect(() => solve(map)).toThrow('Invalid character');
    });
  });
});
