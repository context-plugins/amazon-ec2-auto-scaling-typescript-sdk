import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeNotificationConfigurationsRequest = {
  /** @default "DescribeNotificationConfigurations" */
  action?: "DescribeNotificationConfigurations";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** The name of the Auto Scaling group. */
  autoScalingGroupNames?: string[];
  /**
   * Specifies whether to include notification configurations for managed Auto Scaling groups in the
   * response. When set to true (default), the response includes notification configurations for
   * managed Auto Scaling groups.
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeNotificationConfigurationsRequestSchema: Schema<ActionDescribeNotificationConfigurationsRequest> =
  s.object<ActionDescribeNotificationConfigurationsRequest>(
    {
      action: s.defaulted(
        s.literal("DescribeNotificationConfigurations"),
        "DescribeNotificationConfigurations",
      ),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      autoScalingGroupNames: s.optional(s.array(s.string())),
      includeManagedResources: s.optional(s.boolean()),
      nextToken: s.optional(s.string()),
      maxRecords: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        autoScalingGroupNames: "AutoScalingGroupNames",
        includeManagedResources: "IncludeManagedResources",
        nextToken: "NextToken",
        maxRecords: "MaxRecords",
      },
    },
    { additionalProperties: s.json() },
  );
