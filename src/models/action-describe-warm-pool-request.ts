import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeWarmPoolRequest = {
  /** @default "DescribeWarmPool" */
  action?: "DescribeWarmPool";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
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

export const actionDescribeWarmPoolRequestSchema: Schema<ActionDescribeWarmPoolRequest> =
  s.object<ActionDescribeWarmPoolRequest>(
    {
      action: s.defaulted(s.literal("DescribeWarmPool"), "DescribeWarmPool"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      autoScalingGroupName: s.string(),
      maxRecords: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        autoScalingGroupName: "AutoScalingGroupName",
        maxRecords: "MaxRecords",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
