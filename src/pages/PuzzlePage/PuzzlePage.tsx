import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../hooks/reduxHooks";
import { puzzleSlice } from "../../store/reducers/PuzzleSlice";
import { Puzzle } from "../../components/Puzzle/Puzzle";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { MyBook } from "../../components/MyBook/MyBook";
import { DownloadButton } from "../../components/DownloadButton/DownloadButton";

interface Field {
  cols: number;
  rows: number;
}

interface Cell {
  letter: string;
  isWord: boolean;
}

export interface PuzzlesType {
  dir?: { r: number; c: number; direction: string };
  startRow?: number;
  startCol?: number;
  grid: Cell[][];
  word: string;
}

export function PuzzlePage() {
  const { puzzles } = useAppSelector((state) => state.puzzleReducer);
  const { setPuzzles } = puzzleSlice.actions;
  const dispatch = useAppDispatch();
  const [words, setWords] = useState<string[]>([]);
  const [field, setField] = useState<Field>({ cols: 21, rows: 27 });

  return (
    <div>
      <div>
        <textarea
          onChange={(event) => {
            setWords(event.target.value.split("\n"));
          }}
        ></textarea>
        <label>
          <input
            placeholder="cols"
            onChange={(event) => {
              setField((prev) => ({
                ...prev,
                cols: Number(event.target.value),
              }));
            }}
          />
        </label>
        <label>
          <input
            placeholder="rows"
            onChange={(event) => {
              setField((prev) => ({
                ...prev,
                rows: Number(event.target.value),
              }));
            }}
          />
        </label>
        <button onClick={() => dispatch(setPuzzles({ words, ...field }))}>
          Create puzzles
        </button>
        {puzzles.length !== 0 && <DownloadButton />}
      </div>

      {puzzles && (
        <div style={{ display: "flex", overflowX: "scroll" }}>
          {puzzles.map((puzzle, index) => (
            <Puzzle
              index={index}
              word={puzzle.word}
              rows={field.rows}
              cols={field.cols}
            />
          ))}
        </div>
      )}
    </div>
  );
}
