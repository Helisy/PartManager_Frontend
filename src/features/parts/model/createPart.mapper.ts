import type { CreatePart, CreatePartDTO } from "./createPart.types";

export function formToDTO(payload: CreatePart): CreatePartDTO {
  return {
    ...payload,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    components: payload.components.map(({ tempId, ...component }) => component)
  };
}