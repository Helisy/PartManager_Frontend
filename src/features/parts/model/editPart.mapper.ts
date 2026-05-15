import type { EditPart, EditPartDTO } from "./editParts.types";

export function formToDTO(payload: EditPart): EditPartDTO {
  return {
    ...payload,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    components: payload.components.map(({ tempId, ...component }) => component)
  };
}