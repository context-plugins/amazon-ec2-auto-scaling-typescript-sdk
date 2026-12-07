import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scalingPolicySchema, type ScalingPolicy } from "./scaling-policy.js";

export type PoliciesType = {
  /** The scaling policies. */
  scalingPolicies?: ScalingPolicy[];
  /**
   * A string that indicates that the response contains more items than can be returned in a single
   * response. To receive additional items, specify this string for the NextToken value when
   * requesting the next set of items. This value is null when there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policiesTypeSchema: Schema<PoliciesType> = s.object<PoliciesType>(
  {
    scalingPolicies: s.optional(s.array(s.lazy(() => scalingPolicySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      scalingPolicies: "ScalingPolicies",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
