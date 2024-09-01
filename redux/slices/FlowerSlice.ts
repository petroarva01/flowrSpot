import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Flower } from "@/models/Flower";
import { getFlowers } from "../actions/FlowerActions";

export interface FlowerState {
  flowers: Flower[] | undefined;
  loading: boolean;
  error?: string;
  searchValue: string;
}

export const initialState: FlowerState = {
  flowers: [],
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
      state.flowers = action.payload;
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
