import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axiosRequest/axiosInstance";

/* GET all the products from a specific receipt */
export const fetchReceiptProductById = createAsyncThunk(
  "receipts/fetchReceiptProductById",
  async ({ receiptId, page = 1, limit = 10 }, thunkAPI) => {
    const offset = (page - 1) * limit;

    try {
      const res = await axiosInstance.get(
        `/receipts/receipt-products/?id=${receiptId}&limit=${limit}&offset=${offset}`
      );
      return {
        results: res.data.results,
        count: res.data.count,
        currentPage: page,
        hasMore: Boolean(res.data.next),
      };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

const receiptProductsSlice = createSlice({
  name: "receiptProducts",
  initialState: {
    data: {
      results: [],
      count: 0,
    },
    currentPage: 1,
    hasMore: true,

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
        state.currentPage = action.payload.currentPage;
        state.hasMore = action.payload.hasMore;

        if (action.payload.currentPage === 1) {
          state.data.results = action.payload.results;
        } else {
          state.data.results = [
            ...state.data.results,
            ...action.payload.results,
          ];
        }

        state.data.count = action.payload.count;
      })
      .addCase(fetchReceiptProductById.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Failed to fetch receipts.";
      });
  },
});

export default receiptProductsSlice.reducer;
