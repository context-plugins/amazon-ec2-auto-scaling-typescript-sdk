import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagDescriptionSchema, type TagDescription } from "./tag-description.js";

export type TagsType = {
  /** One or more tags. */
  tags?: TagDescription[];
  /**
   * A string that indicates that the response contains more items than can be returned in a single
   * response. To receive additional items, specify this string for the NextToken value when
   * requesting the next set of items. This value is null when there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagsTypeSchema: Schema<TagsType> = s.object<TagsType>(
  {
    tags: s.optional(s.array(s.lazy(() => tagDescriptionSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      tags: "Tags",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
