import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type DeleteTagsType = {
  /** One or more tags. */
  tags: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTagsTypeSchema: Schema<DeleteTagsType> = s.object<DeleteTagsType>(
  {
    tags: s.array(s.lazy(() => tagSchema)),
    _keysMap: {
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
