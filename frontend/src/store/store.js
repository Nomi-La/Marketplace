import { configureStore } from '@reduxjs/toolkit';

// reducers
import receiptsReducer from "./slices/receiptsSlice";


export const store = configureStore({
  reducer: {
    receipts: receiptsReducer,
  },
});
