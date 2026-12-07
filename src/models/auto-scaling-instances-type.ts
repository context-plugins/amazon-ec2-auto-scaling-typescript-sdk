import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoScalingInstanceDetailsSchema,
  type AutoScalingInstanceDetails,
} from "./auto-scaling-instance-details.js";

export type AutoScalingInstancesType = {
  /** The instances. */
  autoScalingInstances?: AutoScalingInstanceDetails[];
  /**
   * A string that indicates that the response contains more items than can be returned in a single
   * response. To receive additional items, specify this string for the NextToken value when
   * requesting the next set of items. This value is null when there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoScalingInstancesTypeSchema: Schema<AutoScalingInstancesType> =
  s.object<AutoScalingInstancesType>(
    {
      autoScalingInstances: s.optional(s.array(s.lazy(() => autoScalingInstanceDetailsSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        autoScalingInstances: "AutoScalingInstances",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
