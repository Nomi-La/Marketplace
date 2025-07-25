import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axiosRequest/axiosInstance";

/* GET all the products from a specific receipt */
export const fetchReceiptProductById = createAsyncThunk(
  "receipts/fetchReceiptProductById",
  async (searchParamId, thunkAPI) => {
    try {
      const res = await axiosInstance.get(`/receipts/receipt_products/${searchParamId}`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

const receiptProductsSlice = createSlice({
  name: "receiptProducts",
  initialState: {
    data: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder

      // === FETCH ALL the PRODUCTS from a receipt ===

      .addCase(fetchReceiptProductById.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchReceiptProductById.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.data = action.payload;
      })
      .addCase(fetchReceiptProductById.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Failed to fetch receipts.";
      })
  },
});

export default receiptProductsSlice.reducer;
