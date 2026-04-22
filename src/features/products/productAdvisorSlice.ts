import { createSlice, PayloadAction, createAction } from "@reduxjs/toolkit";
import { Product } from "../../types";

type State = {
  query: string;
  recommendations: Product[];
  loading: boolean;
  error: string | null;
};

const initialState: State = {
  query: "",
  recommendations: [],
  loading: false,
  error: null,
};

export const requestRecommendations = createAction(
  "productAdvisor/requestRecommendations"
);

const slice = createSlice({
  name: "productAdvisor",
  initialState,
  reducers: {
    setQuery(state, action: PayloadAction<string>) {
      state.query = action.payload;
    },
    recommendationsSuccess(state, action: PayloadAction<Product[]>) {
      state.recommendations = action.payload;
      state.loading = false;
      state.error = null;
    },
    recommendationsFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
      state.recommendations = [];
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    clearResults(state) {
      state.recommendations = [];
      state.error = null;
    },
  },
  extraReducers(builder) {
    builder.addCase(requestRecommendations, (state) => {
      state.loading = true;
      state.error = null;
      state.recommendations = [];
    });
  },
});

export const {
  setQuery,
  recommendationsSuccess,
  recommendationsFailure,
  setLoading,
  clearResults,
} = slice.actions;

export default slice.reducer;
