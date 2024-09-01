import React, { PropsWithChildren } from "react";
import { render } from "@testing-library/react-native";
import { store } from "../redux/store";
import { Provider } from "react-redux";

export function renderWithProviders(
  ui: React.ReactElement,
  { ...renderOptions } = {}
) {
  function Wrapper({ children }: PropsWithChildren<{}>): JSX.Element {
    return <Provider store={store}>{children}</Provider>;
  }

  return { store, ...render(ui, { wrapper: Wrapper, ...renderOptions }) };
}
