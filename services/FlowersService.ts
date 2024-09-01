import { Flower, FlowerPagination } from "@/models/Flower";
import ApiService from "./HttpService";
import { Endpoints } from "@/constants/Endpoints";

export interface FlowerResponse {
  flowers: Flower[];
  meta: FlowerPagination;
}

const FlowerService = {
  getAll: async (page: number) => {
    const res = await ApiService.get<FlowerResponse>(Endpoints.FLOWERS, {
      params: {
        page,
      },
    });
    return res.data;
  },
};

export default FlowerService;
