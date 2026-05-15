import type { CreatePartDTO } from "../model/createPart.types";
import { api } from "../../../shared/lib/axios";

export const createPart = async (payload: CreatePartDTO) => {
    await api.post('/api/v1/parts', payload);
}


// async function fetchProducts(query: string):Promise<Product[]> {
//     await sleep(1000);
//     const res = await axios.get<ApiResponse<ApiProduct[]>>(`http://192.168.1.180:4900/api/v1/products?limit=12&page=1&query=${query}`);
//     const arr = Array.isArray(res.data?.data) ? res.data.data : [];

//     return arr.map(p => {
//         const imgPath = pickImagePathMain(p.images);

//         return {
//             id: p.id,
//             sku: p.sku,
//             oldSku: p.old_sku,
//             description: p.description,
//             imagePath: imgPath
//         };
//     })
// }
