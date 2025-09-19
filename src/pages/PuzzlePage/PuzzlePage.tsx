import { useState } from "react";
import { createWordSearch } from "../../utilities/createHardWordSearch";
import style from "./style.module.css";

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

export function PuzzlePage() {
  const [words, setWords] = useState<string[]>([]);
  const [field, setField] = useState<Field>({ cols: 6, rows: 9 });
  const [puzzles, setPuzzles] = useState<PuzzlesType[]>([]);

  function createPuzzles() {
    const puzzlesInfo = words.map((elem) =>
      createWordSearch(field.rows, field.cols, elem)
    );
    setPuzzles(puzzlesInfo);
  }

  function updateThePuzzle(index: number) {
    console.log(words[index]);
    const newPuzzle = createWordSearch(field.rows, field.cols, words[index]);

    const newPuzzleArray = puzzles;
    newPuzzleArray[index] = newPuzzle;

    setPuzzles(() => newPuzzleArray);
  }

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
        <button onClick={createPuzzles}>Create puzzles</button>
      </div>

      {puzzles && (
        <div style={{ display: "flex", overflowX: "scroll" }}>
          {puzzles.map((puzzle, index) => (
            <div>
              <h4>Direction: {puzzle.dir?.direction}</h4>
              <h4>Row: {puzzle.startRow + 1}</h4>
              <h4>Col: {puzzle.startCol + 1}</h4>
              <h4>Word: {puzzle.word}</h4>
              <table style={{ marginRight: "20px" }}>
                {puzzle.grid.map((line) => (
                  <tr>
                    {line.map((cell) => (
                      <td className={cell.isWord ? style.word : ""}>
                        {cell.letter}
                      </td>
                    ))}
                  </tr>
                ))}
              </table>
              <button
                onClick={() => {
                  updateThePuzzle(index);
                }}
              >
                update
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
