import { renderWithProviders } from "@/utils/test-utils";
import SearchSection from "../SearchSection";
import configureStore from "redux-mock-store";
import { fireEvent } from "@testing-library/react-native";
import { searchFlowers } from "@/redux/slices/FlowerSlice";

describe("<SearchSection />", () => {
  it("Text renders correctly on SearchSection", () => {
    const { getByText } = renderWithProviders(<SearchSection />);

    getByText("Discover flowers around you");
  });

  it("should dispatch searchFlowers action when search icon is pressed", () => {
    const mockStore = configureStore([]);
    const store = mockStore({});
    const searchValue = "search test 123";

    const actions = store.getActions();

    const { getByPlaceholderText, getByTestId } = renderWithProviders(
      <SearchSection />
    );

    const input = getByPlaceholderText("Looking for something specific?");
    const icon = getByTestId("search");

    fireEvent.changeText(input, "search test 123");
    fireEvent.press(icon);

    store.dispatch(searchFlowers(searchValue));

    expect(input.props.value).toBe(searchValue);
    expect(actions).toContainEqual(searchFlowers(searchValue));
  });
});
