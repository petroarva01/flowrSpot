import { Flower } from "@/models/Flower";
import ApiService from "./HttpService";
import { Endpoints } from "@/constants/Endpoints";

interface GetResponse {
  flowers: Flower[];
}

const FlowerService = {
  getAll: async () => {
    const res = await ApiService.get<GetResponse>(Endpoints.FLOWERS);
    return res.data.flowers;
  },
};

export default FlowerService;
