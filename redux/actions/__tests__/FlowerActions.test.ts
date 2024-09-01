import { Flower } from "@/models/Flower";
import { searchFlowers } from "@/redux/slices/FlowerSlice";
import FlowerService, { FlowerResponse } from "@/services/FlowersService";
import configureStore from "redux-mock-store";
import { getFlowers } from "../FlowerActions";
import { thunk } from "redux-thunk";

jest.mock("@/services/FlowersService");

const middlewares: any = [thunk];
const mockStore = configureStore(middlewares);

describe("FlowerActions", () => {
  it("dispatch searchFlowers action", () => {
    const mockStore = configureStore([]);
    const store = mockStore({});
    const searchValue = "test123";

    store.dispatch(searchFlowers(searchValue));

    const actions = store.getActions();

    const expectedPayload = {
      type: "flower/searchFlowers",
      payload: "test123",
    };
    expect(actions).toEqual([expectedPayload]);
  });

  it("should dispatch getFlowers fulfilled action", async () => {
    const store = mockStore({});
    const page = 1;
    const mockFlowers: Flower[] = [
      {
        id: 1,
        name: "test1",
        favorite: false,
        latin_name: "test1",
        profile_picture:
          "https://flowrspot-api.herokuapp.com/images/medium/missing.jpg",
        sightings: 0,
      },
      {
        id: 2,
        name: "test2",
        favorite: false,
        latin_name: "test2",
        profile_picture:
          "https://flowrspot-api.herokuapp.com/images/medium/missing.jpg",
        sightings: 3,
      },
    ];

    const mockResponse: FlowerResponse = {
      flowers: mockFlowers,
      meta: {
        pagination: {
          current_page: 1,
          prev_page: null,
          next_page: 2,
          total_pages: 18,
        },
      },
    };

    (FlowerService.getAll as jest.Mock).mockResolvedValueOnce(mockResponse);
    await store.dispatch<any>(getFlowers(page));

    const actions = store.getActions() as Array<
      | ReturnType<typeof getFlowers.rejected>
      | ReturnType<typeof getFlowers.pending>
    >;
    expect(actions[0].type).toEqual(getFlowers.pending.type);
    expect(actions[1].type).toEqual(getFlowers.fulfilled.type);
    expect(actions[1].payload).toEqual(mockResponse);
  });

  it("should dispatch rejected action when API call fails", async () => {
    const store = mockStore({});

    const page = 1;
    const mockError = new Error("Failed to fetch flowers");
    (FlowerService.getAll as jest.Mock).mockRejectedValueOnce(mockError);

    await store.dispatch<any>(getFlowers(page));

    const actions = store.getActions() as Array<
      | ReturnType<typeof getFlowers.rejected>
      | ReturnType<typeof getFlowers.pending>
    >;

    expect(actions[0].type).toEqual(getFlowers.pending.type);
    expect(actions[1].type).toEqual(getFlowers.rejected.type);
    expect(actions[1].payload).toEqual(mockError);
  });
});
