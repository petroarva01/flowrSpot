import { createAsyncThunk } from "@reduxjs/toolkit";

export const getFlowers = createAsyncThunk(
  "flowers",
  async (_, { rejectWithValue }) => {
    try {
      //Here we call service
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);
