import { CharacterMap, ValidationResult, Position } from './types';

export const validateMap = (map: CharacterMap): ValidationResult => {
  if (!map || map.length === 0) {
    return { isValid: false, error: 'Map is empty' };
  }

  // Find start and end positions
  const startPositions = findStartPositions(map);
  const endPositions = findEndPositions(map);

  if (startPositions.length === 0) {
    return { isValid: false, error: 'Missing start character (@)' };
  }

  if (startPositions.length > 1) {
    return { isValid: false, error: 'Multiple start characters (@) found' };
  }

  if (endPositions.length === 0) {
    return { isValid: false, error: 'Missing end character (x)' };
  }

  return { isValid: true };
};

export const findStartPositions = (map: CharacterMap): Position[] => {
  const positions: Position[] = [];

  for (let row = 0; row < map.length; row++) {
    for (let col = 0; col < map[row].length; col++) {
      if (map[row][col] === '@') {
        positions.push({ row, col });
      }
    }
  }

  return positions;
};

export const findEndPositions = (map: CharacterMap): Position[] => {
  const positions: Position[] = [];

  for (let row = 0; row < map.length; row++) {
    for (let col = 0; col < map[row].length; col++) {
      if (map[row][col] === 'x') {
        positions.push({ row, col });
      }
    }
  }

  return positions;
};
