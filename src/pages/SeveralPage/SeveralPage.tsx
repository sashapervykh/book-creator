import { useState } from "react";
import { Word } from "../../components/Word/Word";
import style from "./style.module.css";

export function SeveralPage() {
  const [words, setWords] = useState<string>("");
  const [processedWords, setProcessedWords] = useState<
    {
      puzzleName: string;
      wordsList: string[];
    }[]
  >([]);

  function saveToLS() {
    let wordsToSave = [];
    const savedWords = localStorage.getItem("words");
    if (!savedWords) {
      localStorage.setItem("words", JSON.stringify(processedWords));
      return;
    }
  }

  function processWords() {
    const separateList = words.split("\n").filter((elem) => elem !== "");
    console.log(separateList);
    const finalList: {
      puzzleName: string;
      wordsList: string[];
    }[] = [];
    for (let i = 0; i < separateList.length; i += 2) {
      const puzzleName = separateList[i].slice(
        separateList[i].indexOf(".") + 1
      );
      finalList.push({
        puzzleName,
        wordsList: separateList[i + 1].split(", "),
      });
    }
    setProcessedWords(finalList);
  }
  return (
    <div>
      <textarea
        name=""
        id=""
        onChange={(event) => {
          setWords(event.target.value);
        }}
      ></textarea>
      <button
        onClick={() => {
          processWords();
        }}
      >
        Process GPT words
      </button>
      <button
        onClick={() => {
          processWords();
        }}
      >
        Process Grok words
      </button>
      <button
        onClick={() => {
          saveToLS();
        }}
      >
        Save words to LS
      </button>
      <button>Get words from LS</button>
      <div>
        {processedWords.map((elem, index) => (
          <div key={index} className={style["puzzle-wrapper"]}>
            <div className={style["puzzle-name"]}>{elem.puzzleName}</div>{" "}
            <div className={style["words-wrapper"]}>
              {elem.wordsList.map((elem, index) => (
                <Word key={index} word={elem} />
              ))}{" "}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
