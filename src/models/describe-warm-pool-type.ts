import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeWarmPoolType = {
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /** The maximum number of instances to return with this call. The maximum value is 50. */
  maxRecords?: number;
  /**
   * The token for the next set of instances to return. (You received this token from a previous
   * call.)
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeWarmPoolTypeSchema: Schema<DescribeWarmPoolType> = s.object<DescribeWarmPoolType>(
  {
    autoScalingGroupName: s.string(),
    maxRecords: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    _keysMap: {
      autoScalingGroupName: "AutoScalingGroupName",
      maxRecords: "MaxRecords",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
