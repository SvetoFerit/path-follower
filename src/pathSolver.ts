import { CharacterMap, PathResult } from './types';
import { validateMap } from './validation';
import { followPath } from './pathFollower';

export const solve = (map: CharacterMap): PathResult => {
  // First validate the map
  const validationResult = validateMap(map);
  if (!validationResult.isValid) {
    throw new Error(validationResult.error);
  }

  // Then follow the path
  return followPath(map);
};