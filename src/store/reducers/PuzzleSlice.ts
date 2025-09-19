import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { createWordSearch } from "../../utilities/createHardWordSearch";

interface Field {
  cols: number;
  rows: number;
}

interface Cell {
  letter: string;
  isWord: boolean;
}

interface PuzzlesType {
  dir?: { r: number; c: number; direction: string };
  startRow?: number;
  startCol?: number;
  grid: Cell[][];
  word: string;
}

interface AllPuzzles {
  puzzles: PuzzlesType[];
}

const initialState: AllPuzzles = {
  puzzles: [],
};

export const puzzleSlice = createSlice({
  name: "puzzles",
  initialState,
  reducers: {
    setPuzzles(
      state,
      action: PayloadAction<{ words: string[]; rows: number; cols: number }>
    ) {
      state.puzzles = action.payload.words.map((elem) =>
        createWordSearch(action.payload.rows, action.payload.cols, elem)
      );
    },
    changeOnePuzzle(
      state,
      action: PayloadAction<{
        word: string;
        index: number;
        rows: number;
        cols: number;
      }>
    ) {
      const newPuzzle = createWordSearch(
        action.payload.rows,
        action.payload.cols,
        action.payload.word
      );
      state.puzzles[action.payload.index] = newPuzzle;
    },
  },
});

export default puzzleSlice.reducer;
