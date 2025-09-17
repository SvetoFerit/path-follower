import {
  validateMap,
  findStartPositions,
  findEndPositions,
} from '../validation';
import { CharacterMap } from '../types';

describe('Validation Unit Tests', () => {
  describe('findStartPositions', () => {
    test('should find single start position', () => {
      const map: CharacterMap = [
        ['@', '-', 'A', '-', 'x']
      ];
      const result = findStartPositions(map);
      expect(result).toEqual([{ row: 0, col: 0 }]);
    });

    test('should find multiple start positions', () => {
      const map: CharacterMap = [
        ['@', '-', 'A', '-', '@', '-', 'x']
      ];
      const result = findStartPositions(map);
      expect(result).toEqual([{ row: 0, col: 0 }, { row: 0, col: 4 }]);
    });

    test('should return empty array when no start positions', () => {
      const map: CharacterMap = [
        ['-', '-', 'A', '-', 'x']
      ];
      const result = findStartPositions(map);
      expect(result).toEqual([]);
    });

    test('should find start positions in different rows', () => {
      const map: CharacterMap = [
        ['@', '-', 'A', '-', 'x'],
        [' ', ' ', ' ', ' ', ' '],
        ['@', '-', 'B', '-', 'x']
      ];
      const result = findStartPositions(map);
      expect(result).toEqual([{ row: 0, col: 0 }, { row: 2, col: 0 }]);
    });
  });

  describe('findEndPositions', () => {
    test('should find single end position', () => {
      const map: CharacterMap = [
        ['@', '-', 'A', '-', 'x']
      ];
      const result = findEndPositions(map);
      expect(result).toEqual([{ row: 0, col: 4 }]);
    });

    test('should find multiple end positions', () => {
      const map: CharacterMap = [
        ['@', '-', 'A', '-', 'x', '-', 'x']
      ];
      const result = findEndPositions(map);
      expect(result).toEqual([{ row: 0, col: 4 }, { row: 0, col: 6 }]);
    });

    test('should return empty array when no end positions', () => {
      const map: CharacterMap = [
        ['@', '-', 'A', '-', '-']
      ];
      const result = findEndPositions(map);
      expect(result).toEqual([]);
    });
  });

  describe('validateMap', () => {
    test('should validate correct map', () => {
      const map: CharacterMap = [
        ['@', '-', '-', 'A', '-', '-', 'x']
      ];
      const result = validateMap(map);
      expect(result.isValid).toBe(true);
      expect(result.error).toBeUndefined();
    });

    test('should reject empty map', () => {
      const map: CharacterMap = [];
      const result = validateMap(map);
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Map is empty');
    });

    test('should ignore invalid characters after end character', () => {
      const map: CharacterMap = [
        ['@', '-', '-', 'A', '-', '-', 'x', '#']
      ];
      const result = validateMap(map);
      expect(result.isValid).toBe(true); // Should be valid since invalid char is after 'x'
    });

    test('should reject map without start position', () => {
      const map: CharacterMap = [
        ['-', '-', 'A', '-', 'x']
      ];
      const result = validateMap(map);
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Missing start character (@)');
    });

    test('should reject map with multiple start positions', () => {
      const map: CharacterMap = [
        ['@', '-', 'A', '-', '@', '-', 'x']
      ];
      const result = validateMap(map);
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Multiple start characters (@) found');
    });

    test('should reject map without end position', () => {
      const map: CharacterMap = [
        ['@', '-', '-', 'A', '-', '-']
      ];
      const result = validateMap(map);
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Missing end character (x)');
    });

    test('should reject map with broken paths', () => {
      const map: CharacterMap = [
        ['@', '-', '-', '+', ' ', ' ', ' ']
      ];
      const result = validateMap(map);
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Missing end character (x)');
    });
  });
});
