import { combineReducers, configureStore } from "@reduxjs/toolkit";
import puzzleReducer from "./reducers/PuzzleSlice";

const rootReducer = combineReducers({
  puzzleReducer,
});

export const setupStore = () => {
  return configureStore({ reducer: rootReducer });
};

export type RootState = ReturnType<typeof rootReducer>;
export type AppStore = ReturnType<typeof setupStore>;
export type AppDispatch = AppStore["dispatch"];
