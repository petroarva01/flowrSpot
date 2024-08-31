import { Flower } from "@/models/Flower";
import ApiService from "./HttpService";
import { Endpoints } from "@/constants/Endpoints";

const FlowerService = {
  getAll: async () => {
    const res = await ApiService.get<Flower[]>(Endpoints.FLOWERS);
    return res.data;
  },
};

export default FlowerService;
