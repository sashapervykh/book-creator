import { useState } from "react";

import "./App.css";
import { Link } from "react-router";

function App() {
  const [words, setWords] = useState<string[]>([]);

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

  return (
    <div>
      <h4>What do you want to do?</h4>
      <ul>
        <li>
          <Link to="/processing">Process Your Lists</Link>
        </li>
        <li>
          <Link to="/creating">Create Your Puzzles</Link>
        </li>
        <li>
          <Link to="/several">Create Puzzles With Several Words</Link>
        </li>
      </ul>
    </div>
  );
}

export default App;
