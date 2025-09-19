import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import "./index.css";
import App from "./App.tsx";
import ProcessingPage from "./pages/ProcessingPage/ProcessingPage.tsx";
import { PuzzlePage } from "./pages/PuzzlePage/PuzzlePage.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}></Route>
        <Route path="/processing" element={<ProcessingPage />}></Route>
        <Route path="/creating" element={<PuzzlePage />}></Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
