import { useState } from "react";
import style from "./style.module.css";
import { useAppDispatch, useAppSelector } from "../../hooks/reduxHooks";
import { puzzleSlice } from "../../store/reducers/PuzzleSlice";
import { checkWordExists } from "../../utilities/createHardWordSearch";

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

interface Props {
  index: number;
  word: string;
  rows: number;
  cols: number;
}

export function Puzzle(props: Props) {
  const { index, rows, cols } = props;
  const { puzzles } = useAppSelector((state) => state.puzzleReducer);
  const { changeOnePuzzle } = puzzleSlice.actions;
  const dispatch = useAppDispatch();

  return (
    <div
      style={{
        display: "flex",
        overflowX: "scroll",
        backgroundColor:
          checkWordExists(puzzles[index].grid, puzzles[index].word) === 1
            ? "white"
            : "red",
      }}
    >
      <div>
        <p>Direction: {puzzles[index].dir?.direction}</p>
        <p>Row: {puzzles[index].startRow + 1}</p>
        <p>Col: {puzzles[index].startCol + 1}</p>
        <p>Word: {puzzles[index].word}</p>
        <table style={{ marginRight: "20px" }}>
          {puzzles[index].grid.map((line) => (
            <tr>
              {line.map((cell) => (
                <td className={cell.isWord ? style.word : ""}>{cell.letter}</td>
              ))}
            </tr>
          ))}
        </table>
        <button
          onClick={() => {
            dispatch(
              changeOnePuzzle({
                word: puzzles[index].word,
                index: index,
                rows,
                cols,
              })
            );
          }}
        >
          update
        </button>
      </div>
    </div>
  );
}
