import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axiosRequest/axiosInstance";

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (args = {}, thunkAPI) => {
    const { page = 1, append = false, searchTerm = "", category = "" } = args;

    try {
      const offset = (page - 1) * 10;
      const params = new URLSearchParams({ limit: 10, offset });

      if (searchTerm) params.append("name", searchTerm);
      if (category) params.append("category", category); // ✅ aggiunto

      const res = await axiosInstance.get(`/products/?${params.toString()}`);
      return {
        results: res.data.results,
        count: res.data.count,
        currentPage: page,
        hasMore: Boolean(res.data.next),
        append,
        searchTerm,
        category,
      };
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data || error.message || "Unknown error"
      );
    }
  }
);

/* GET one specific product through the ID */
export const fetchProductById = createAsyncThunk(
  "products/fetchById",
  async (id, thunkAPI) => {
    try {
      const res = await axiosInstance.get(`/products/${id}/`);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

const productsSlice = createSlice({
  name: "products",
  initialState: {
    data: { count: 0, results: [] },
    currentPage: 1,
    hasMore: true,
    selectedProduct: null,
    status: "idle",
    error: null,
    searchTerm: "",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.currentPage = action.payload.currentPage;

        if (action.payload.append) {
          const incomingIds = new Set(action.payload.results.map((p) => p.id));
          const filteredOld = state.data.results.filter(
            (p) => !incomingIds.has(p.id)
          );
          state.data.results = [...filteredOld, ...action.payload.results];
        } else {
          state.data.results = action.payload.results;
        }
        state.data.count = action.payload.count;
        state.currentPage = action.payload.currentPage;
        state.hasMore = action.payload.hasMore;
        state.searchTerm = action.payload.searchTerm;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Failed to fetch products.";
      })

      // === FETCH SINGLE RECEIPT ===
      .addCase(fetchProductById.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.selectedProduct = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Failed to fetch product by ID.";
      });
  },
});

export default productsSlice.reducer;
