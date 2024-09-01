import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Flower, FlowerPagination } from "@/models/Flower";
import { getFlowers } from "../actions/FlowerActions";
import { flowersInitialState } from "@/constants/InitialStates";

export interface FlowerState {
  data: {
    flowers: Flower[];
    meta: FlowerPagination;
  };
  loading: boolean;
  error?: string;
  searchValue: string;
}

export const initialState: FlowerState = {
  data: flowersInitialState,
  loading: false,
  error: "",
  searchValue: "",
};

export const FlowerSlice = createSlice({
  name: "flower",
  initialState,
  reducers: {
    searchFlowers(state, action: PayloadAction<string>) {
      state.searchValue = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getFlowers.fulfilled, (state, action) => {
      state.data = {
        flowers: [...state.data.flowers, ...action.payload.flowers],
        meta: action.payload.meta,
      };
      state.loading = false;
    });
    builder.addCase(getFlowers.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getFlowers.rejected, (state, action) => {
      state.error = action.error.message;
      state.loading = false;
    });
  },
});

export const { searchFlowers } = FlowerSlice.actions;
export default FlowerSlice.reducer;
