import { CharacterMap, Position, Direction, PathResult, PathState, DIRECTIONS, LETTER_CHARS } from './types';
import { VALID_CHARS } from './types';
import { findStartPositions } from './validation';

export const createPathState = (map: CharacterMap): PathState => ({
  map,
  visited: new Set(),
  collectedLetters: [],
  path: []
});

export const findInitialDirection = (map: CharacterMap, startPosition: Position): Direction | null => {
  const possibleDirections = findPossibleDirections(map, startPosition);

  if (possibleDirections.length === 1) {
    return possibleDirections[0];
  }

  if (possibleDirections.length > 1) {
    throw new Error('Multiple possible directions from start position');
  }

  return null;
};

export const addPositions = (pos1: Position, pos2: Position): Position => {
  return {
    row: pos1.row + pos2.row,
    col: pos1.col + pos2.col
  };
};

export const isValidPosition = (map: CharacterMap, position: Position): boolean => {
  return position.row >= 0 && 
         position.row < map.length && 
         position.col >= 0 && 
         position.col < map[position.row].length;
};

export const getCharAt = (map: CharacterMap, position: Position): string => {
  if (!isValidPosition(map, position)) {
    return ' ';
  }

  return map[position.row][position.col] || ' ';
};

export const isPathCharacter = (char: string): boolean => {
  return new Set([...VALID_CHARS].filter(c => c !== ' ')).has(char);
};

const validateNextPosition = (map: CharacterMap, position: Position, direction: Direction): boolean => {
  const nextPosition = addPositions(position, direction);

  return isPathCharacter(getCharAt(map, nextPosition));
};

const findPossibleDirections = (map: CharacterMap, position: Position, validDirections?: Direction[]): Direction[] => {
  const directions = validDirections ? validDirections : Object.values(DIRECTIONS);
  const possibleDirections: Direction[] = [];

  for (const direction of directions) {
    if (validateNextPosition(map, position, direction)) {
      possibleDirections.push(direction);
    }
  }

  return possibleDirections;
};

export const findTurnDirection = (map: CharacterMap, position: Position, currentDirection: Direction): Direction | null => {
  const directions = Object.values(DIRECTIONS);
  
  // Find perpendicular directions only (exclude the direction we came from and the same direction)
  const perpendicularDirections = directions.filter(dir => {
    // Skip the direction we came from
    if (dir.row === -currentDirection.row && dir.col === -currentDirection.col) {
      return false;
    }
    // Skip the same direction (no turn)
    if (dir.row === currentDirection.row && dir.col === currentDirection.col) {
      return false;
    }
    return true;
  });
  
  // Find the first valid perpendicular direction for the actual turn
 // Check all valid directions and collect possible ones
 const possibleDirections = findPossibleDirections(map, position, perpendicularDirections);
 
 // Check for forks - if there are multiple possible directions, it's a fork
 if (possibleDirections.length > 1) {
   throw new Error(`Fork in path at position (${position.row}, ${position.col})`);
 }

 if (possibleDirections.length === 1) {
  return possibleDirections[0];
 }
  
 return null;
};

export const determineNextDirection = (
  map: CharacterMap,
  currentDirection: Direction, 
  nextPosition: Position, 
  nextChar: string
): Direction | null => {
  // If next character is a letter, try to continue in the same direction
  if (LETTER_CHARS.has(nextChar)) {    
    // Try to continue in the same direction
    if (validateNextPosition(map, nextPosition, currentDirection)) {
      return currentDirection;
    }
    
    // If we can't continue straight, find a turn direction
    return findTurnDirection(map, nextPosition, currentDirection);
  }
  
  // If next character is end marker, continue in same direction
  if (nextChar === 'x') {
    return currentDirection;
  }
  
  // If next character is a turn (+), find the turn direction
  if (nextChar === '+') {
    return findTurnDirection(map, nextPosition, currentDirection);
  }
  
  // For straight paths (- or |), continue in same direction
  return currentDirection;
};

export const traversePath = (state: PathState, currentPosition: Position, currentDirection: Direction): PathState => {
  let currentState = { ...state };
  let currentPos = currentPosition;
  let currentDir = currentDirection;

  while (true) {
    const currentChar = getCharAt(currentState.map, currentPos);

    // Check if we're on a space character (broken path)
    if (currentChar === ' ') {
      throw new Error(`Broken path at position (${currentPos.row}, ${currentPos.col})`);
    }
  
    // Check for invalid characters
    if (!VALID_CHARS.has(currentChar)) {
      throw new Error(`Invalid character '${currentChar}' at position (${currentPos.row}, ${currentPos.col})`);
    }
    
    // Add current character to path
    currentState.path.push(currentChar);
    
    // Collect letter if it's a letter and we haven't visited this position before
    const positionKey = `${currentPos.row},${currentPos.col}`;
    if (LETTER_CHARS.has(currentChar) && !currentState.visited.has(positionKey)) {
      currentState.collectedLetters.push(currentChar);
    }
    
    // Track visited positions to prevent collecting same letter at same position
    currentState.visited.add(positionKey);
    
    // Stop if we reached the end
    if (currentChar === 'x') {
      break;
    }
    
    // Move to next position
    const nextPosition = addPositions(currentPos, currentDir);
    
    const nextChar = getCharAt(currentState.map, nextPosition);
    
    // Determine next direction
    const nextDirection = determineNextDirection(currentState.map, currentDir, nextPosition, nextChar);
    
    if (!nextDirection) {
      throw new Error('Map has an invalid path');
    }
    

    currentPos = nextPosition;
    currentDir = nextDirection;
  }

  return currentState;
};

export const followPath = (map: CharacterMap): PathResult => {
  const startPositions = findStartPositions(map);

  const initialDirection = findInitialDirection(map, startPositions[0]);
  if (!initialDirection) {
    throw new Error('Cannot determine initial direction from start position');
  }

  const initialState = createPathState(map);
  const finalState = traversePath(initialState, startPositions[0], initialDirection);

  return {
    letters: finalState.collectedLetters.join(''),
    path: finalState.path.join('')
  };
};
