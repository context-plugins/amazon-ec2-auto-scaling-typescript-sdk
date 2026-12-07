import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoScalingGroupSchema, type AutoScalingGroup } from "./auto-scaling-group.js";

export type AutoScalingGroupsType = {
  /** The groups. */
  autoScalingGroups: AutoScalingGroup[];
  /**
   * A string that indicates that the response contains more items than can be returned in a single
   * response. To receive additional items, specify this string for the NextToken value when
   * requesting the next set of items. This value is null when there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoScalingGroupsTypeSchema: Schema<AutoScalingGroupsType> = s.object<AutoScalingGroupsType>(
  {
    autoScalingGroups: s.array(s.lazy(() => autoScalingGroupSchema)),
    nextToken: s.optional(s.string()),
    _keysMap: {
      autoScalingGroups: "AutoScalingGroups",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
