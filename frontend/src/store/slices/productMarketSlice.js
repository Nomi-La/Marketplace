import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axiosRequest/axiosInstance";

export const fetchProductMarketsByProductId = createAsyncThunk(
  "productMarkets/fetchByProductId",
  async (productId, thunkAPI) => {
    try {
      const res = await axiosInstance.get(
        `/products/market/?product=${productId}`
      );
      return res.data.results;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const searchProductMarketsBySupermarket = createAsyncThunk(
  "productMarkets/searchBySupermarket",
  async ({ productId, query }, thunkAPI) => {
    try {
      const [res1, res2] = await Promise.all([
        axiosInstance.get(
          `/products/market/?product=${productId}&supermarket_address=${query}`
        ),
        axiosInstance.get(
          `/products/market/?product=${productId}&supermarket=${query}`
        ),
      ]);

      const merged = [...res1.data.results, ...res2.data.results];
      const unique = Array.from(
        new Map(merged.map((item) => [item.id, item])).values()
      );

      return unique;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

const productMarketsSlice = createSlice({
  name: "productMarkets",
  initialState: {
    list: [],
    searchResults: [],
    status: "idle",
    searchStatus: "idle",
    error: null,
  },
  reducers: {
    resetSearch: (state) => {
      state.searchResults = [];
      state.searchStatus = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductMarketsByProductId.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchProductMarketsByProductId.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.list = action.payload;
      })
      .addCase(fetchProductMarketsByProductId.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })

      .addCase(searchProductMarketsBySupermarket.pending, (state) => {
        state.searchStatus = "loading";
      })
      .addCase(searchProductMarketsBySupermarket.fulfilled, (state, action) => {
        state.searchStatus = "succeeded";
        state.searchResults = action.payload;
      })
      .addCase(searchProductMarketsBySupermarket.rejected, (state, action) => {
        state.searchStatus = "failed";
        state.error = action.payload;
      });
  },
});
export const { resetSearch } = productMarketsSlice.actions;
export default productMarketsSlice.reducer;
