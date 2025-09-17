# Path Follower - Functional TypeScript Implementation

A functional programming approach to following character paths and collecting letters in ASCII maps, with a web-based interface for easy testing.

## Features

- **Functional Programming**: No classes, just pure functions with immutable state
- **Type Safety**: Full TypeScript support with comprehensive type definitions
- **Comprehensive Validation**: Built-in map validation to catch forks, broken paths, fake turns, and invalid characters
- **Web Interface**: Browser-based UI for easy map testing and visualization
- **Extensive Testing**: Complete test suite with acceptance tests, unit tests, and edge cases
- **Path-Aware Validation**: Only validates characters on the actual path, ignoring irrelevant map areas

## Quick Start

### Web Interface (Recommended)

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Build the project:**
   ```bash
   npm run build
   ```

3. **Start the development server:**
   ```bash
   npm run serve
   ```

4. **Open your browser** to `http://localhost:8080`

5. **Enter a map** in the textarea and click "Solve Map" to see results!

### Example Maps to Try

**Simple path:**
```
@-A-x
```

**Path with turns:**
```
@---A---+
         |
x-B-+   C
     |   |
     +---+
```

**Complex intersection:**
```
@
| +-C--+
A |    |
+---B--+
  |      x
  |      |
  +---D--+
```

## Installation & Development

```bash
# Install dependencies
npm install

# Build TypeScript to JavaScript
npm run build

# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Start development server
npm run serve

# Build in watch mode (for development)
npm run dev
```

## Programmatic Usage

### Basic Usage

```typescript
import { solve, loadMapFromString } from './src';

// From string
const mapString = `@-A-+
    |
    B-x`;
const map = loadMapFromString(mapString);
const result = solve(map);

console.log(`Letters: ${result.letters}`); // "AB"
console.log(`Path: ${result.path}`);       // "@-A-+|B|x"
```

### Advanced Usage

```typescript
import { solve, loadMapFromString } from './src';

// Load map from string
const mapString = `@-A-+
    |
    B-x`;
const map = loadMapFromString(mapString);

// Solve with error handling
try {
  const result = solve(map);
  console.log(`Letters: ${result.letters}`);
  console.log(`Path: ${result.path}`);
} catch (error) {
  console.log(`Error: ${error.message}`);
}
```

## API Reference

### Main Functions

- `solve(map: CharacterMap): PathResult` - Solve the path, throws on error
- `loadMapFromString(mapString: string): CharacterMap` - Load map from text

### Internal Functions (for advanced usage)

- `followPath(map: CharacterMap): PathResult` - Follow path without validation
- `validateMap(map: CharacterMap): ValidationResult` - Basic map validation
- `findStartPositions(map: CharacterMap): Position[]` - Find all start positions
- `findEndPositions(map: CharacterMap): Position[]` - Find all end positions
- `createPathState(map: CharacterMap): PathState` - Create initial path state
- `findInitialDirection(map: CharacterMap, position: Position): Direction | null` - Find initial direction
- `traversePath(state: PathState, position: Position, direction: Direction): PathState` - Traverse path
- `determineNextDirection(...): Direction | null` - Determine next direction
- `findTurnDirection(...): Direction | null` - Find turn direction at + or when needed
- `addPositions(pos1: Position, pos2: Position): Position` - Add two positions
- `isValidPosition(map: CharacterMap, position: Position): boolean` - Check if position is valid
- `getCharAt(map: CharacterMap, position: Position): string` - Get character at position
- `isPathCharacter(char: string): boolean` - Check if character is part of path

## Types

```typescript
interface Vector2D {
  row: number;
  col: number;
}

type Position = Vector2D;
type Direction = Vector2D;

interface PathResult {
  letters: string;
  path: string;
}

interface PathState {
  map: CharacterMap;
  visited: Set<string>;
  collectedLetters: string[];
  path: string[];
}

interface ValidationResult {
  isValid: boolean;
  error?: string;
}

type CharacterMap = string[][];
type MapChar = string;
```

## Map Rules

- `@` - Start position (exactly one required)
- `x` - End position (exactly one required)
- `-` - Horizontal path
- `|` - Vertical path
- `+` - Turn/corner (always changes direction)
- `A-Z` - Letters to collect (can be on turns)
- ` ` - Empty space

## Validation Features

The system validates maps for:

- **Missing start/end**: No `@` or `x` characters
- **Multiple start/end**: More than one `@` or `x` character
- **Forks**: Multiple possible directions at intersections (detected during path traversal)
- **Broken paths**: Disconnected path segments (detected during path traversal)
- **Fake turns**: Two connections in the same direction (detected during path traversal)
- **Invalid characters**: Characters not in the valid set (detected during path traversal)
- **Path boundaries**: Path leading outside map boundaries (detected during path traversal)

Note: Complex validation (forks, broken paths, fake turns, invalid characters) is performed during path traversal, not during initial map validation.

## Testing

The project includes comprehensive tests:

- **Acceptance Tests**: High-level integration tests
- **Unit Tests**: Individual function testing
- **Edge Cases**: Boundary conditions and error scenarios
- **Validation Tests**: Map validation logic

Run tests with:
```bash
npm test                    # Run all tests
npm run test:watch         # Run tests in watch mode
```

## Project Structure

```
src/
├── pathFollower.ts    # Core path following logic
├── validation.ts      # Map validation functions
├── pathSolver.ts      # Main solver orchestration
├── mapLoader.ts       # Map loading utilities
├── types.ts          # Type definitions
└── __tests__/        # Test files
    ├── acceptance.test.ts
    ├── pathFollower.test.ts
    ├── validation.test.ts
    └── edgeCases.test.ts

index.html             # Web interface
webpack.config.js      # Build configuration
```

## Browser Interface

The web interface provides:

- **Map Input**: Textarea for entering ASCII maps
- **Real-time Processing**: Uses your actual TypeScript functions
- **Error Handling**: Displays validation errors clearly
- **Result Display**: Shows collected letters and path
- **Responsive Design**: Works on desktop and mobile

## Contributing

1. Fork the repository
2. Create a feature branch
3. Add tests for new functionality
4. Ensure all tests pass
5. Submit a pull request

## License

MIT License - see LICENSE file for details.