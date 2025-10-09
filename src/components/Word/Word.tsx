import style from "./style.module.css";

export function Word({ word }: { word: string }) {
  return (
    <div className={style["word-wrapper"]}>
      <div>{word}</div> <div>X</div>
    </div>
  );
}
