import { CharacterMap } from './types';

export const loadMapFromString = (mapString: string): CharacterMap => {
  const lines = mapString.split('\n');
  
  // Convert each line to an array of characters, removing trailing spaces
  const charArrays = lines.map(line => {
    const trimmedLine = line.replace(/\s+$/, ''); // Remove trailing spaces
    return trimmedLine.split('');
  });

  // Find the leftmost non-space character position across all rows
  let leftmostPosition = Infinity;
  
  for (const charArray of charArrays) {
    for (let i = 0; i < charArray.length; i++) {
      if (charArray[i] !== ' ') {
        leftmostPosition = Math.min(leftmostPosition, i);
        break; // Found first non-space in this row, move to next row
      }
    }
  }
  
  // If no non-space characters found, return empty arrays
  if (leftmostPosition === Infinity) {
    return charArrays;
  }
  
  // Remove all columns before the leftmost position from all rows
  return charArrays.map(charArray => 
    charArray.slice(leftmostPosition)
  );
};