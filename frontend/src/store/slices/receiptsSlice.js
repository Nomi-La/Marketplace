import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axiosRequest/axiosInstance";

/* GET all the receipts from a user */
export const fetchReceipts = createAsyncThunk(
  "receipts/fetchReceipts",
  async ({ page = 1, append = false }, thunkAPI) => {
    const limit = 10;
    const offset = (page - 1) * limit;

    try {
      const res = await axiosInstance.get(
        `/receipts/?limit=${limit}&offset=${offset}`
      );
      return { data: res.data, currentPage: page, append };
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
    data: { count: 0, results: [] },
    currentPage: 1,
    hasMore: true,
    selectedReceipt: null,
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder

      // === FETCH ALL the RECEIPTS ===

      .addCase(fetchReceipts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchReceipts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.currentPage = action.payload.currentPage;

        const newResults = action.payload.data.results;
        if (action.payload.append) {
          state.data.results = [...state.data.results, ...newResults];
        } else {
          state.data.results = newResults;
        }

        state.data.count = action.payload.data.count;
        state.hasMore = Boolean(action.payload.data.next);
      })
      .addCase(fetchReceipts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Failed to fetch receipts.";
      })

      // === FETCH SINGLE RECEIPT ===

      .addCase(fetchReceiptById.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchReceiptById.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.selectedReceipt = action.payload;
      })
      .addCase(fetchReceiptById.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Failed to fetch receipt by ID.";
      });
  },
});

export default receiptsSlice.reducer;
