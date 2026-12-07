import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TagDescription = {
  /** The name of the group. */
  resourceId?: string;
  /** The type of resource. The only supported value is auto-scaling-group. */
  resourceType?: string;
  /** The tag key. */
  key?: string;
  /** The tag value. */
  value?: string;
  /** Determines whether the tag is added to new instances as they are launched in the group. */
  propagateAtLaunch?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagDescriptionSchema: Schema<TagDescription> = s.object<TagDescription>(
  {
    resourceId: s.optional(s.string()),
    resourceType: s.optional(s.string()),
    key: s.optional(s.string()),
    value: s.optional(s.string()),
    propagateAtLaunch: s.optional(s.boolean()),
    _keysMap: {
      resourceId: "ResourceId",
      resourceType: "ResourceType",
      key: "Key",
      value: "Value",
      propagateAtLaunch: "PropagateAtLaunch",
    },
  },
  { additionalProperties: s.json() },
);
