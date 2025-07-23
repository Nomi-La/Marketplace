import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axiosRequest/axiosInstance";

/* GET all the receipts from a user */
export const fetchReceipts = createAsyncThunk(
  "receipts/fetchReceipts",
  async (_, thunkAPI) => {
    try {
      const res = await axiosInstance.get("/receipts");
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

/* GET one specific receipt through the ID */
export const fetchReceiptById = createAsyncThunk(
  "receipts/fetchById",
  async (id, thunkAPI) => {
    try {
      const res = await axiosInstance.get(`/receipts/${id}`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

const receiptsSlice = createSlice({
  name: "receipts",
  initialState: {
    data: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchReceipts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchReceipts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.data = action.payload;
      })
      .addCase(fetchReceipts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Failed to fetch receipts.";
      });
  },
});

export default receiptsSlice.reducer;
