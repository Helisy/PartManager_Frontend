import { api } from "../../../shared/lib/axios";
import type { EditPartDTO } from "../model/editParts.types";

export const editPart = async (payload: EditPartDTO) => {
    await api.put('/api/v1/parts', payload);
}