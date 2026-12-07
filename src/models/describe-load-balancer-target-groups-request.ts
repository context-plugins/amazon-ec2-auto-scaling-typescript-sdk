import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeLoadBalancerTargetGroupsRequest = {
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /**
   * The maximum number of items to return with this call. The default value is 100 and the maximum
   * value is 100.
   */
  maxRecords?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLoadBalancerTargetGroupsRequestSchema: Schema<DescribeLoadBalancerTargetGroupsRequest> =
  s.object<DescribeLoadBalancerTargetGroupsRequest>(
    {
      autoScalingGroupName: s.string(),
      nextToken: s.optional(s.string()),
      maxRecords: s.optional(s.int()),
      _keysMap: {
        autoScalingGroupName: "AutoScalingGroupName",
        nextToken: "NextToken",
        maxRecords: "MaxRecords",
      },
    },
    { additionalProperties: s.json() },
  );
