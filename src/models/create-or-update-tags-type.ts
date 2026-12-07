import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateOrUpdateTagsType = {
  /** One or more tags. */
  tags: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createOrUpdateTagsTypeSchema: Schema<CreateOrUpdateTagsType> = s.object<CreateOrUpdateTagsType>(
  {
    tags: s.array(s.lazy(() => tagSchema)),
    _keysMap: {
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
