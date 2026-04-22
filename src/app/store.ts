import { configureStore } from "@reduxjs/toolkit";
import productAdvisorReducer from "../features/products/productAdvisorSlice";
import { aiMiddleware } from "../middlewares/aiMiddleware";

export const store = configureStore({
  reducer: {
    productAdvisor: productAdvisorReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(aiMiddleware),
  devTools: process.env.NODE_ENV !== "production",
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
