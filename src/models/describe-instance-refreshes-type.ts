import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeInstanceRefreshesType = {
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /** One or more instance refresh IDs. */
  instanceRefreshIds?: string[];
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /**
   * The maximum number of items to return with this call. The default value is 50 and the maximum
   * value is 100.
   */
  maxRecords?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeInstanceRefreshesTypeSchema: Schema<DescribeInstanceRefreshesType> =
  s.object<DescribeInstanceRefreshesType>(
    {
      autoScalingGroupName: s.string(),
      instanceRefreshIds: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      maxRecords: s.optional(s.int()),
      _keysMap: {
        autoScalingGroupName: "AutoScalingGroupName",
        instanceRefreshIds: "InstanceRefreshIds",
        nextToken: "NextToken",
        maxRecords: "MaxRecords",
      },
    },
    { additionalProperties: s.json() },
  );
