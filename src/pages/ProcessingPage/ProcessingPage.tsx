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

  return (
    <div>
      <textarea
        onChange={(event) => {
          setWords(event.target.value.split(", "));
        }}
      ></textarea>
      <button onClick={deleteRepeats}>Delete repeats</button>
      <button onClick={mixWords}>Mix words</button>

      {words && (
        <div className={style["words-wrapper"]}>
          {words.map((elem, index) => (
            <div className={style["word-box"]} key={elem + index}>
              <div>{elem}</div>
              <div>X</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
