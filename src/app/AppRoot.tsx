import React from "react";
import { Provider as StoreProvider } from "react-redux";
import { Provider as PaperProvider } from "react-native-paper";
import { store } from "./store";
import { theme } from "../theme/paperTheme";
import ProductAdvisorScreen from "../features/products/ProductAdvisorScreen";

export default function AppRoot() {
  return (
    <StoreProvider store={store}>
      <PaperProvider theme={theme}>
        <ProductAdvisorScreen />
      </PaperProvider>
    </StoreProvider>
  );
}
