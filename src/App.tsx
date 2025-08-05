import { useState } from "react";

import "./App.css";
import { createWordSearch } from "./utilities/createHardWordSearch";

interface Field {
  cols: number;
  rows: number;
}

interface Cell {
  letter: string;
  isWord: boolean;
}

function App() {
  const [words, setWords] = useState<string[]>([]);
  const [puzzleWords, setPuzzleWords] = useState<string[]>([]);
  const [field, setField] = useState<Field>({ cols: 6, rows: 9 });
  const [puzzles, setPuzzles] = useState<Cell[][][]>([[[]]]);

  function deleteRepeats() {
    const wordsWithoutRepeats = words.filter(
      (word, index) => words.indexOf(word) === index
    );
    setWords(wordsWithoutRepeats);
  }

  function mixWords() {
    const mixWords = [...words];

    mixWords.forEach((word, index) => {
      const randomIndex = Math.floor(Math.random() * (mixWords.length + 1));
      [mixWords[index], mixWords[randomIndex]] = [
        mixWords[randomIndex],
        mixWords[index],
      ];
    });
    setWords(mixWords);
  }

  function createPuzzles() {
    const puzzlesArray = puzzleWords.map((elem) =>
      createWordSearch(field.rows, field.cols, elem)
    );
    setPuzzles(puzzlesArray);
  }

  function updateThePuzzle(index: number) {
    console.log(puzzleWords[index]);
    const newPuzzle = createWordSearch(
      field.rows,
      field.cols,
      puzzleWords[index]
    );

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
        <button onClick={deleteRepeats}>Delete repeats</button>
        <button onClick={mixWords}>Mix words</button>
      </div>
      <div>
        <textarea
          onChange={(event) => {
            setPuzzleWords(event.target.value.split("\n"));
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
      {words && <pre>{words.join("\n")}</pre>}
      {puzzles && (
        <div style={{ display: "flex", overflowX: "scroll" }}>
          {puzzles.map((puzzle, index) => (
            <div>
              <table style={{ marginRight: "20px" }}>
                {puzzle.map((line) => (
                  <tr>
                    {line.map((cell) => (
                      <td className={cell.isWord ? "word" : ""}>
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

export default App;
