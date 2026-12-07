import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TagFilter = {
  /** The tag key. */
  key?: string;
  /** The tag values (0 to 20). */
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagFilterSchema: Schema<TagFilter> = s.object<TagFilter>(
  {
    key: s.optional(s.string()),
    values: s.optional(s.array(s.string())),
    _keysMap: {
      key: "Key",
      values: "Values",
    },
  },
  { additionalProperties: s.json() },
);
