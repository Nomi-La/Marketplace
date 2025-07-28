import { configureStore } from '@reduxjs/toolkit';

// reducers
import authReducer from "./slices/authSlice"
import receiptsReducer from "./slices/receiptsSlice";
import productsReducer from "./slices/productsSlice"
import receiptProductReducer from "./slices/receiptProductsSlice"
import supermarketsReducer from "./slices/supermarketsSlice"


export const store = configureStore({
  reducer: {
    auth: authReducer,
    receipts: receiptsReducer,
    products: productsReducer,
    receiptProducts: receiptProductReducer,
    supermarket: supermarketsReducer,

  },
});
