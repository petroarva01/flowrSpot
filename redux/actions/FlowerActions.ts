import FlowerService from "@/services/FlowersService";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const getFlowers = createAsyncThunk(
  "flowers",
  async (_, { rejectWithValue }) => {
    try {
      return await FlowerService.getAll();
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);
