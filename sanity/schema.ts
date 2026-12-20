import { type SchemaTypeDefinition } from "sanity"
import { pressType, publicationType, exhibitionType } from "./schemaType"

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    pressType, publicationType, exhibitionType
],
}