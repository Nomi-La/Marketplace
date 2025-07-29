import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../axiosRequest/axiosInstance";

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async ({ page = 1, append = false }, thunkAPI) => {
    const limit = 10;
    const offset = (page - 1) * limit;

    try {
      const res = await axiosInstance.get(`/products/?limit=${limit}&offset=${offset}`);
      return { data: res.data, currentPage: page, append };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

/* GET one specific product through the ID */
export const fetchProductById = createAsyncThunk(
  "products/fetchById",
  async (id, thunkAPI) => {
    try {
      const res = await axiosInstance.get(`/products/${id}`);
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
    selectedProduct:null,
    status: "idle", 
    error: null,
  },
  reducers: {
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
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