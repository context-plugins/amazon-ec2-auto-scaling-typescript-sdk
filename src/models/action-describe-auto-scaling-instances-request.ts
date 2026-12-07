import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeAutoScalingInstancesRequest = {
  /** @default "DescribeAutoScalingInstances" */
  action?: "DescribeAutoScalingInstances";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /**
   * The IDs of the instances. If you omit this property, all Auto Scaling instances are described.
   * If you specify an ID that does not exist, it is ignored with no error. Array Members: Maximum
   * number of 50 items.
   */
  instanceIds?: string[];
  /**
   * Specifies whether to include managed Auto Scaling instances in the response. When set to true
   * (default), the response includes managed Auto Scaling instances.
   */
  includeManagedResources?: boolean;
  /**
   * The maximum number of items to return with this call. The default value is 50 and the maximum
   * value is 50. A response can contain fewer items than the value specified by MaxRecords, even
   * when more items are available. To retrieve the additional items, use the NextToken value in a
   * subsequent call rather than relying on the number of items in the response.
   */
  maxRecords?: number;
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeAutoScalingInstancesRequestSchema: Schema<ActionDescribeAutoScalingInstancesRequest> =
  s.object<ActionDescribeAutoScalingInstancesRequest>(
    {
      action: s.defaulted(s.literal("DescribeAutoScalingInstances"), "DescribeAutoScalingInstances"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      instanceIds: s.optional(s.array(s.string())),
      includeManagedResources: s.optional(s.boolean()),
      maxRecords: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        instanceIds: "InstanceIds",
        includeManagedResources: "IncludeManagedResources",
        maxRecords: "MaxRecords",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
