import FlowerService from "@/services/FlowersService";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const getFlowers = createAsyncThunk(
  "flowers",
  async (page: number, { rejectWithValue }) => {
    try {
      return await FlowerService.getAll(page);
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);
