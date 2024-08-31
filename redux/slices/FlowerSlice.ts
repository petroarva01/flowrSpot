import { createSlice } from "@reduxjs/toolkit";
import { Flower } from "@/models/Flower";
import { getFlowers } from "../actions/FlowerActions";

export interface FlowerState {
  flowers: Flower[] | undefined;
  loading: boolean;
  error?: string;
}

export const initialState: FlowerState = {
  flowers: [],
  loading: false,
  error: "",
};

export const FlowerSlice = createSlice({
  name: "flower",
  initialState,
  reducers: {},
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

export default FlowerSlice.reducer;
