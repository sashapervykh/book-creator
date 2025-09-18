import { useState } from "react";
import style from "./style.module.css";

export default function ProcessingPage() {
  const [words, setWords] = useState<string[]>([]);

  function deleteRepeats() {
    const wordsWithoutRepeats = words.filter(
      (word, index) => words.indexOf(word) === index
    );
    setWords(wordsWithoutRepeats);
  }

  function mixWords() {
    const mixWords = words.concat([]);

    mixWords.forEach((word, index) => {
      const randomIndex = Math.floor(Math.random() * (mixWords.length + 1));
      [mixWords[index], mixWords[randomIndex]] = [
        mixWords[randomIndex],
        mixWords[index],
      ];
    });
    setWords(mixWords);
  }

  function saveWords() {
    localStorage.setItem("words", JSON.stringify(words));
  }

  function loadWords() {
    const savedWords = localStorage.getItem("words");
    if (!savedWords) return;
    setWords(JSON.parse(savedWords));
  }

  return (
    <div>
      <textarea
        onChange={(event) => {
          setWords(event.target.value.split(", "));
        }}
      ></textarea>
      <button onClick={deleteRepeats}>Delete repeats</button>
      <button onClick={mixWords}>Mix words</button>
      <button onClick={saveWords}>Save</button>
      <button onClick={loadWords}>Load</button>

      {words && (
        <div className={style["words-wrapper"]}>
          <div>Total: {words.length}</div>
          {words.map((word, index) => (
            <div className={style["word-box"]} key={word + index}>
              <div>{word}</div>
              <div
                className={style.delete}
                onClick={() => {
                  setWords((prev) => prev.filter((elem) => word !== elem));
                }}
              >
                X
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
