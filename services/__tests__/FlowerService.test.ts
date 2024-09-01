import { Flower } from "@/models/Flower";
import FlowerService, { FlowerResponse } from "../FlowersService";
import ApiService from "../HttpService";
import { Endpoints } from "@/constants/Endpoints";

jest.mock("../HttpService.ts");

describe("FlowerService", () => {
  it("should fetch flowers correctly", async () => {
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

    (ApiService.get as jest.Mock).mockResolvedValue({ data: mockResponse });

    const result = await FlowerService.getAll(1);

    expect(ApiService.get).toHaveBeenCalledWith(Endpoints.FLOWERS, {
      params: { page: 1 },
    });
    expect(result).toEqual(mockResponse);
  });

  it("should handle errors when fetching flowers", async () => {
    const mockError = new Error("Network Error");
    (ApiService.get as jest.Mock).mockRejectedValue(mockError);

    try {
      await FlowerService.getAll(1);
    } catch (error) {
      expect(error).toBe(mockError);
    }

    expect(ApiService.get).toHaveBeenCalledWith(Endpoints.FLOWERS, {
      params: { page: 1 },
    });
  });
});
