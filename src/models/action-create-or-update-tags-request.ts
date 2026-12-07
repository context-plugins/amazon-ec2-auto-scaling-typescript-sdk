import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionCreateOrUpdateTagsRequest = {
  /** @default "CreateOrUpdateTags" */
  action?: "CreateOrUpdateTags";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** One or more tags. */
  tags: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateOrUpdateTagsRequestSchema: Schema<ActionCreateOrUpdateTagsRequest> =
  s.object<ActionCreateOrUpdateTagsRequest>(
    {
      action: s.defaulted(s.literal("CreateOrUpdateTags"), "CreateOrUpdateTags"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      tags: s.array(s.lazy(() => tagSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
