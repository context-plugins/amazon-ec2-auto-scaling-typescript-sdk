import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagFilterSchema, type TagFilter } from "./tag-filter.js";

export type ApplicationSource = {
  /** The Amazon Resource Name (ARN) of a AWS CloudFormation stack. */
  cloudFormationStackArn?: string;
  /** A set of tags (up to 50). */
  tagFilters?: TagFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationSourceSchema: Schema<ApplicationSource> = s.object<ApplicationSource>(
  {
    cloudFormationStackArn: s.optional(s.string()),
    tagFilters: s.optional(s.array(s.lazy(() => tagFilterSchema))),
    _keysMap: {
      cloudFormationStackArn: "CloudFormationStackARN",
      tagFilters: "TagFilters",
    },
  },
  { additionalProperties: s.json() },
);
