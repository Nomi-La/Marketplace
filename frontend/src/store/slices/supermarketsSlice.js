import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axiosRequest/axiosInstance";

/* GET all the supermarkets */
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

/* GET one specific supermarket through the ID */
export const fetchSupermarketById = createAsyncThunk(
  "supermarkets/fetchById",
  async (id, thunkAPI) => {
    try {
      const res = await axiosInstance.get(`/supermarkets/${id}`);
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
    selectedSupermarket: null,
    status: "idle",
    error: null,
  },
  reducers: {},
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
      })

      // === FETCH SINGLE Supermarket ===

      .addCase(fetchSupermarketById.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchSupermarketById.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.selectedSupermarket = action.payload;
      })
      .addCase(fetchSupermarketById.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Failed to fetch supermarket by ID.";
      });
  },
});

export default supermarketsSlice.reducer;
