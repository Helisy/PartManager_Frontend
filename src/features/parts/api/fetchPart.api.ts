import { api } from "../../../shared/lib/axios";
import type { FilterType, ListPartsDTO, PartDTO } from "../model/fetchParts.types";

export const fetchParts = async (filter:FilterType):Promise<ListPartsDTO> => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const queryString = Object.entries(filter).filter(([_, value]) => value !== null && value !== undefined && value !== "")
    .map(([key, value]) => `${key}=${value}`)
    .join("&");
    
    const response = await api.get(`/api/v1/parts?${queryString}`);

    return response.data.data;
}

export const fetchPartId = async (id:number):Promise<PartDTO> => {
    const response = await api.get(`/api/v1/parts/${id}`);

    return response.data.data;
}
