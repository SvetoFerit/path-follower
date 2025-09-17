/******/ var __webpack_modules__ = ({

/***/ "./src/mapLoader.ts":
/*!**************************!*\
  !*** ./src/mapLoader.ts ***!
  \**************************/
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.loadMapFromString = void 0;
const loadMapFromString = (mapString) => {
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
    return charArrays.map(charArray => charArray.slice(leftmostPosition));
};
exports.loadMapFromString = loadMapFromString;


/***/ }),

/***/ "./src/pathFollower.ts":
/*!*****************************!*\
  !*** ./src/pathFollower.ts ***!
  \*****************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.followPath = exports.traversePath = exports.determineNextDirection = exports.findTurnDirection = exports.isPathCharacter = exports.getCharAt = exports.isValidPosition = exports.addPositions = exports.findInitialDirection = exports.createPathState = void 0;
const types_1 = __webpack_require__(/*! ./types */ "./src/types.ts");
const types_2 = __webpack_require__(/*! ./types */ "./src/types.ts");
const validation_1 = __webpack_require__(/*! ./validation */ "./src/validation.ts");
const createPathState = (map) => ({
    map,
    visited: new Set(),
    collectedLetters: [],
    path: []
});
exports.createPathState = createPathState;
const findInitialDirection = (map, startPosition) => {
    const possibleDirections = findPossibleDirections(map, startPosition);
    if (possibleDirections.length === 1) {
        return possibleDirections[0];
    }
    if (possibleDirections.length > 1) {
        throw new Error('Multiple possible directions from start position');
    }
    return null;
};
exports.findInitialDirection = findInitialDirection;
const addPositions = (pos1, pos2) => {
    return {
        row: pos1.row + pos2.row,
        col: pos1.col + pos2.col
    };
};
exports.addPositions = addPositions;
const isValidPosition = (map, position) => {
    return position.row >= 0 &&
        position.row < map.length &&
        position.col >= 0 &&
        position.col < map[position.row].length;
};
exports.isValidPosition = isValidPosition;
const getCharAt = (map, position) => {
    if (!(0, exports.isValidPosition)(map, position)) {
        return ' ';
    }
    return map[position.row][position.col] || ' ';
};
exports.getCharAt = getCharAt;
const isPathCharacter = (char) => {
    return new Set([...types_2.VALID_CHARS].filter(c => c !== ' ')).has(char);
};
exports.isPathCharacter = isPathCharacter;
const validateNextPosition = (map, position, direction) => {
    const nextPosition = (0, exports.addPositions)(position, direction);
    return (0, exports.isPathCharacter)((0, exports.getCharAt)(map, nextPosition));
};
const findPossibleDirections = (map, position, validDirections) => {
    const directions = validDirections ? validDirections : Object.values(types_1.DIRECTIONS);
    const possibleDirections = [];
    for (const direction of directions) {
        if (validateNextPosition(map, position, direction)) {
            possibleDirections.push(direction);
        }
    }
    return possibleDirections;
};
const findTurnDirection = (map, position, currentDirection) => {
    const directions = Object.values(types_1.DIRECTIONS);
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
exports.findTurnDirection = findTurnDirection;
const determineNextDirection = (map, currentDirection, nextPosition, nextChar) => {
    // If next character is a letter, try to continue in the same direction
    if (types_1.LETTER_CHARS.has(nextChar)) {
        // Try to continue in the same direction
        if (validateNextPosition(map, nextPosition, currentDirection)) {
            return currentDirection;
        }
        // If we can't continue straight, find a turn direction
        return (0, exports.findTurnDirection)(map, nextPosition, currentDirection);
    }
    // If next character is end marker, continue in same direction
    if (nextChar === 'x') {
        return currentDirection;
    }
    // If next character is a turn (+), find the turn direction
    if (nextChar === '+') {
        return (0, exports.findTurnDirection)(map, nextPosition, currentDirection);
    }
    // For straight paths (- or |), continue in same direction
    return currentDirection;
};
exports.determineNextDirection = determineNextDirection;
const traversePath = (state, currentPosition, currentDirection) => {
    let currentState = { ...state };
    let currentPos = currentPosition;
    let currentDir = currentDirection;
    while (true) {
        const currentChar = (0, exports.getCharAt)(currentState.map, currentPos);
        // Check if we're on a space character (broken path)
        if (currentChar === ' ') {
            throw new Error(`Broken path at position (${currentPos.row}, ${currentPos.col})`);
        }
        // Check for invalid characters
        if (!types_2.VALID_CHARS.has(currentChar)) {
            throw new Error(`Invalid character '${currentChar}' at position (${currentPos.row}, ${currentPos.col})`);
        }
        // Add current character to path
        currentState.path.push(currentChar);
        // Collect letter if it's a letter and we haven't visited this position before
        const positionKey = `${currentPos.row},${currentPos.col}`;
        if (types_1.LETTER_CHARS.has(currentChar) && !currentState.visited.has(positionKey)) {
            currentState.collectedLetters.push(currentChar);
        }
        // Track visited positions to prevent collecting same letter at same position
        currentState.visited.add(positionKey);
        // Stop if we reached the end
        if (currentChar === 'x') {
            break;
        }
        // Move to next position
        const nextPosition = (0, exports.addPositions)(currentPos, currentDir);
        const nextChar = (0, exports.getCharAt)(currentState.map, nextPosition);
        // Determine next direction
        const nextDirection = (0, exports.determineNextDirection)(currentState.map, currentDir, nextPosition, nextChar);
        if (!nextDirection) {
            throw new Error('Map has an invalid path');
        }
        currentPos = nextPosition;
        currentDir = nextDirection;
    }
    return currentState;
};
exports.traversePath = traversePath;
const followPath = (map) => {
    const startPositions = (0, validation_1.findStartPositions)(map);
    const initialDirection = (0, exports.findInitialDirection)(map, startPositions[0]);
    if (!initialDirection) {
        throw new Error('Cannot determine initial direction from start position');
    }
    const initialState = (0, exports.createPathState)(map);
    const finalState = (0, exports.traversePath)(initialState, startPositions[0], initialDirection);
    return {
        letters: finalState.collectedLetters.join(''),
        path: finalState.path.join('')
    };
};
exports.followPath = followPath;


/***/ }),

/***/ "./src/pathSolver.ts":
/*!***************************!*\
  !*** ./src/pathSolver.ts ***!
  \***************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.solve = void 0;
const validation_1 = __webpack_require__(/*! ./validation */ "./src/validation.ts");
const pathFollower_1 = __webpack_require__(/*! ./pathFollower */ "./src/pathFollower.ts");
const solve = (map) => {
    // First validate the map
    const validationResult = (0, validation_1.validateMap)(map);
    if (!validationResult.isValid) {
        throw new Error(validationResult.error);
    }
    // Then follow the path
    return (0, pathFollower_1.followPath)(map);
};
exports.solve = solve;


/***/ }),

/***/ "./src/types.ts":
/*!**********************!*\
  !*** ./src/types.ts ***!
  \**********************/
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.VALID_CHARS = exports.PATH_CHARS = exports.LETTER_CHARS = exports.DIRECTIONS = void 0;
exports.DIRECTIONS = {
    UP: { row: -1, col: 0 },
    DOWN: { row: 1, col: 0 },
    LEFT: { row: 0, col: -1 },
    RIGHT: { row: 0, col: 1 }
};
exports.LETTER_CHARS = new Set(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z']);
exports.PATH_CHARS = new Set(['-', '|', '+']);
exports.VALID_CHARS = new Set([
    ...exports.LETTER_CHARS,
    ...exports.PATH_CHARS,
    '@', 'x', ' '
]);


/***/ }),

/***/ "./src/validation.ts":
/*!***************************!*\
  !*** ./src/validation.ts ***!
  \***************************/
/***/ ((__unused_webpack_module, exports) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.findEndPositions = exports.findStartPositions = exports.validateMap = void 0;
const validateMap = (map) => {
    if (!map || map.length === 0) {
        return { isValid: false, error: 'Map is empty' };
    }
    // Find start and end positions
    const startPositions = (0, exports.findStartPositions)(map);
    const endPositions = (0, exports.findEndPositions)(map);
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
exports.validateMap = validateMap;
const findStartPositions = (map) => {
    const positions = [];
    for (let row = 0; row < map.length; row++) {
        for (let col = 0; col < map[row].length; col++) {
            if (map[row][col] === '@') {
                positions.push({ row, col });
            }
        }
    }
    return positions;
};
exports.findStartPositions = findStartPositions;
const findEndPositions = (map) => {
    const positions = [];
    for (let row = 0; row < map.length; row++) {
        for (let col = 0; col < map[row].length; col++) {
            if (map[row][col] === 'x') {
                positions.push({ row, col });
            }
        }
    }
    return positions;
};
exports.findEndPositions = findEndPositions;


/***/ })

/******/ });
/************************************************************************/
/******/ // The module cache
/******/ var __webpack_module_cache__ = {};
/******/ 
/******/ // The require function
/******/ function __webpack_require__(moduleId) {
/******/ 	// Check if module is in cache
/******/ 	var cachedModule = __webpack_module_cache__[moduleId];
/******/ 	if (cachedModule !== undefined) {
/******/ 		return cachedModule.exports;
/******/ 	}
/******/ 	// Create a new module (and put it into the cache)
/******/ 	var module = __webpack_module_cache__[moduleId] = {
/******/ 		// no module.id needed
/******/ 		// no module.loaded needed
/******/ 		exports: {}
/******/ 	};
/******/ 
/******/ 	// Execute the module function
/******/ 	__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 
/******/ 	// Return the exports of the module
/******/ 	return module.exports;
/******/ }
/******/ 
/************************************************************************/
/******/ /* webpack/runtime/define property getters */
/******/ (() => {
/******/ 	// define getter functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ })();
/******/ 
/******/ /* webpack/runtime/hasOwnProperty shorthand */
/******/ (() => {
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ })();
/******/ 
/******/ /* webpack/runtime/make namespace object */
/******/ (() => {
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/ })();
/******/ 
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   loadMapFromString: () => (/* reexport safe */ _mapLoader__WEBPACK_IMPORTED_MODULE_1__.loadMapFromString),
/* harmony export */   solve: () => (/* reexport safe */ _pathSolver__WEBPACK_IMPORTED_MODULE_0__.solve)
/* harmony export */ });
/* harmony import */ var _pathSolver__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./pathSolver */ "./src/pathSolver.ts");
/* harmony import */ var _mapLoader__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./mapLoader */ "./src/mapLoader.ts");
// Export the functions for use in the browser



})();

const __webpack_exports__loadMapFromString = __webpack_exports__.loadMapFromString;
const __webpack_exports__solve = __webpack_exports__.solve;
export { __webpack_exports__loadMapFromString as loadMapFromString, __webpack_exports__solve as solve };

//# sourceMappingURL=bundle.js.map