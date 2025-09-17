import { solve } from '../pathSolver';
import { CharacterMap } from '../types';

describe('Edge Cases', () => {
  describe('Minimal Maps', () => {
    test('should handle minimal valid map', () => {
      const map: CharacterMap = [
        ['@', 'x']
      ];

      const result = solve(map);
      expect(result.letters).toBe('');
      expect(result.path).toBe('@x');
    });

    test('should handle single character map', () => {
      const map: CharacterMap = [
        ['@']
      ];

      expect(() => solve(map)).toThrow('Missing end character (x)');
    });

    test('should handle empty row map', () => {
      const map: CharacterMap = [
        []
      ];

      expect(() => solve(map)).toThrow('Missing start character (@)');
    });
  });
});
