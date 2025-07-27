import { configureStore } from '@reduxjs/toolkit';

// reducers
import receiptsReducer from "./slices/receiptsSlice";
import productsReducer from "./slices/productsSlice"
import receiptProductReducer from "./slices/receiptProductsSlice"
import supermarketsReducer from "./slices/supermarketsSlice"


export const store = configureStore({
  reducer: {
    receipts: receiptsReducer,
    products: productsReducer,
    receiptProducts: receiptProductReducer,
    supermarket: supermarketsReducer,

  },
});
