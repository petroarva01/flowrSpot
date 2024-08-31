import { combineReducers } from "@reduxjs/toolkit";
import FlowerReducer from "./FlowerSlice";

export const rootReducer = combineReducers({
  flower: FlowerReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
