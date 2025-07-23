import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axiosRequest/axiosInstance";

export const fetchSupermarkets = createAsyncThunk(
  "supermarkets/fetchProdcts",
  async (_, thunkAPI) => {
    try {
      const res = await axiosInstance.get("/supermarkets");
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

const supermarketsSlice = createSlice({
  name: "supermarket",
  initialState: {
    data: [],
    status: "idle", 
    error: null,
  },
  reducers: {
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSupermarkets.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchSupermarkets.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.data = action.payload;
      })
      .addCase(fetchSupermarkets.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Failed to fetch supermarket.";
      });
  },
});

export default supermarketsSlice.reducer;