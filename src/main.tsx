import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import "./index.css";
import App from "./App.tsx";
import ProcessingPage from "./pages/ProcessingPage/ProcessingPage.tsx";
import { PuzzlePage } from "./pages/PuzzlePage/PuzzlePage.tsx";
import { Provider } from "react-redux";
import { setupStore } from "./store/store.ts";
import { SeveralPage } from "./pages/SeveralPage/SeveralPage.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={setupStore()}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />}></Route>
          <Route path="/processing" element={<ProcessingPage />}></Route>
          <Route path="/creating" element={<PuzzlePage />}></Route>
          <Route path="/several" element={<SeveralPage />}></Route>
        </Routes>
      </BrowserRouter>
    </Provider>
  </StrictMode>
);
