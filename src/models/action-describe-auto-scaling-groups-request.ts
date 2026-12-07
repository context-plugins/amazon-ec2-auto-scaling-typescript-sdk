import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeAutoScalingGroupsRequest = {
  /** @default "DescribeAutoScalingGroups" */
  action?: "DescribeAutoScalingGroups";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /**
   * The names of the Auto Scaling groups. By default, you can only specify up to 50 names. You can
   * optionally increase this limit using the MaxRecords property. If you omit this property, all
   * Auto Scaling groups are described.
   */
  autoScalingGroupNames?: string[];
  /**
   * Specifies whether to include information about Amazon EC2 instances in the response. When set
   * to true (default), the response includes instance details.
   */
  includeInstances?: boolean;
  /**
   * Specifies whether to include managed Auto Scaling groups in the response. When set to true
   * (default), the response includes managed Auto Scaling groups.
   */
  includeManagedResources?: boolean;
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /**
   * The maximum number of items to return with this call. The default value is 50 and the maximum
   * value is 100. A response can contain fewer items than the value specified by MaxRecords, even
   * when more items are available. To retrieve the additional items, use the NextToken value in a
   * subsequent call rather than relying on the number of items in the response.
   */
  maxRecords?: number;
  /** One or more filters to limit the results based on specific tags. */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeAutoScalingGroupsRequestSchema: Schema<ActionDescribeAutoScalingGroupsRequest> =
  s.object<ActionDescribeAutoScalingGroupsRequest>(
    {
      action: s.defaulted(s.literal("DescribeAutoScalingGroups"), "DescribeAutoScalingGroups"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      autoScalingGroupNames: s.optional(s.array(s.string())),
      includeInstances: s.optional(s.boolean()),
      includeManagedResources: s.optional(s.boolean()),
      nextToken: s.optional(s.string()),
      maxRecords: s.optional(s.int()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        autoScalingGroupNames: "AutoScalingGroupNames",
        includeInstances: "IncludeInstances",
        includeManagedResources: "IncludeManagedResources",
        nextToken: "NextToken",
        maxRecords: "MaxRecords",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
