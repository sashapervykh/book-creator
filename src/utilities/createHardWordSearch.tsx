interface Cell {
  letter: string;
  isWord: boolean;
}

export function createWordSearch(
  rows: number,
  cols: number,
  word: string,
  times = 1
) {
  const grid: Cell[][] = Array.from({ length: rows }, () =>
    Array(cols)
      .fill("")
      .map(() => {
        return { letter: "", isWord: false };
      })
  );

  const directions = [
    { r: 0, c: -1, direction: "Left" }, // Left
    { r: -1, c: -1, direction: "Up-left (diagonal)" }, // Up-left
    { r: -1, c: 0, direction: "Up" }, // Up
    { r: -1, c: 1, direction: "Up-right (diagonal)" }, // Up-right
    { r: 0, c: 1, direction: "Right" }, // Right
    { r: 1, c: 1, direction: "Down-right (diagonal)" }, // Down-right
    { r: 1, c: 0, direction: "Down" }, // Down
    { r: 1, c: -1, direction: "Down-Left (diagonal)" }, // Down-left
  ];

  // Place the word N times
  let placedCount = 0;
  let dir;
  let startCol;
  let startRow;
  while (placedCount < times) {
    dir = directions[Math.floor(Math.random() * directions.length)];
    const maxRow =
      dir.r === 0 ? rows : dir.r > 0 ? rows - word.length : rows - 1;
    const maxCol =
      dir.c === 0 ? cols : dir.c > 0 ? cols - word.length : cols - 1;
    startRow = Math.floor(Math.random() * (maxRow + 1));
    startCol = Math.floor(Math.random() * (maxCol + 1));

    // Check if word fits
    let fits = true;
    for (let i = 0; i < word.length; i++) {
      const r = startRow + dir.r * i;
      const c = startCol + dir.c * i;
      if (r >= rows || c >= cols || c < 0 || r < 0) {
        fits = false;
        break;
      }
      console.log(r, c);
      const existing = grid[r][c].letter;
      if (existing !== "" && existing !== word[i]) {
        fits = false;
        break;
      }
    }

    // Place if fits
    if (fits) {
      for (let i = 0; i < word.length; i++) {
        const r = startRow + dir.r * i;
        const c = startCol + dir.c * i;
        grid[r][c].letter = word[i];
        grid[r][c].isWord = true;
      }
      placedCount++;
    }
  }

  // Fill empty cells with random letters from the word
  const wordLetters = word.split("");
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c].letter === "") {
        let letter;
        let attempts = 0;
        do {
          letter = wordLetters[Math.floor(Math.random() * wordLetters.length)];
          grid[r][c].letter = letter;
          attempts++;
        } while (
          checkWordExists(grid, word, directions) > times &&
          attempts < 100
        );
      }
    }
  }

  while (checkWordExists(grid, word, directions) !== times) {
    checkWordExistsWithReplace(grid, word, directions);
  }

  return { grid, dir, startRow, startCol, word };
}

// Count how many times the word appears in the grid
export function checkWordExists(grid, word) {
  const directions = [
    { r: 0, c: -1, direction: "Left" }, // Left
    { r: -1, c: -1, direction: "Up-left (diagonal)" }, // Up-left
    { r: -1, c: 0, direction: "Up" }, // Up
    { r: -1, c: 1, direction: "Up-right (diagonal)" }, // Up-right
    { r: 0, c: 1, direction: "Right" }, // Right
    { r: 1, c: 1, direction: "Down-right (diagonal)" }, // Down-right
    { r: 1, c: 0, direction: "Down" }, // Down
    { r: 1, c: -1, direction: "Down-Left (diagonal)" }, // Down-left
  ];
  const rows = grid.length;
  const cols = grid[0].length;
  let count = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      for (const dir of directions) {
        let match = true;
        for (let i = 0; i < word.length; i++) {
          const nr = r + dir.r * i;
          const nc = c + dir.c * i;
          if (
            nr < 0 ||
            nc < 0 ||
            nr >= rows ||
            nc >= cols ||
            grid[nr][nc].letter !== word[i]
          ) {
            match = false;
            break;
          }
        }
        if (match) count++;
      }
    }
  }
  return count;
}

function checkWordExistsWithReplace(grid, word, directions) {
  const height = grid.length - 1;
  const width = grid[0].length - 1;

  const prevValues = {};

  for (let row = 0; row <= height; row++) {
    for (let col = 0; col <= width; col++) {
      for (const dir of directions) {
        if (isWrongDirection(word, dir, height, width, col, row)) continue;
        if (isNotRepeat(grid, word, dir, col, row)) continue;
        // console.log("not aborted");

        // if (prevValues[row.toString() + col.toString()]) {
        //   prevValues[row.toString() + col.toString()].push(
        //     grid[row][col].letter
        //   );
        // } else {
        //   prevValues[row.toString() + col.toString()] = [grid[row][col].letter];
        // }

        changeLetter(grid, word, row, col, prevValues, dir);
      }
    }
  }
}

function isWrongDirection(word, dir, width, height, currCol, currRow) {
  const maxRow = currRow + (word.length - 1) * dir.r;
  const maxCol = currCol + (word.length - 1) * dir.c;
  if (width < maxCol || maxCol < 0 || height < maxRow || maxRow < 0) {
    return true;
  }
  return false;
}

function isNotRepeat(grid, word, dir, currCol, currRow) {
  const result = [];
  let counter = 0;
  for (let i = 0; i < word.length; i++) {
    const nextCol = currCol + i * dir.c;
    const nextRow = currRow + i * dir.r;
    if (grid[nextRow][nextCol].isWord) counter++;
    result.push(grid[nextRow][nextCol].letter);
  }
  if (counter === word.length) {
    return true;
  }
  if (
    word.toUpperCase() === result.join("").toUpperCase() ||
    word.toUpperCase() === result.reverse().join("").toUpperCase()
  ) {
    console.log(word, result, currCol, currRow, false, dir);
    return false;
  }
  return true;
}

function changeLetter(grid, word, currRow, currCol, prevValues, dir) {
  const dataToChange = findLetterToChange(grid, word, currRow, currCol, dir);
  if (!dataToChange) return;
  const [changeRow, changeCol] = dataToChange;
  const currLetter = grid[changeRow][changeCol].letter;
  let letters = Array.from(new Set(word.toUpperCase().split("")));
  let currPrevValues = prevValues[changeRow.toString() + changeCol.toString()];
  if (currPrevValues && currPrevValues.length > 0) {
    currPrevValues.push(currLetter);
    currPrevValues = Array.from(new Set(currPrevValues));
    if (currPrevValues.length === word.length) {
      grid[changeRow][changeCol].problem = true;
    }
    letters = letters.filter((elem) => !currPrevValues.includes(elem));
    const newLetter = letters[Math.floor(Math.random() * letters.length)];
    grid[changeRow][changeCol].letter = newLetter;
    return;
  }
  const sameLetterIndex = letters.indexOf(currLetter);
  letters = letters.filter((elem, index) => index !== sameLetterIndex);
  const newLetter = letters[Math.floor(Math.random() * letters.length)];
  grid[changeRow][changeCol].letter = newLetter;
}

function findLetterToChange(grid, word, currRow, currCol, dir) {
  if (currRow > grid.length && currCol > grid[0].length) return;
  if (grid[currRow][currCol].isWord) {
    return findLetterToChange(
      grid,
      word,
      currRow + dir.r,
      currCol + dir.c,
      dir
    );
  }
  return [currRow, currCol];
}
