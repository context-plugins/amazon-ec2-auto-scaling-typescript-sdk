import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeScheduledActionsRequest = {
  /** @default "DescribeScheduledActions" */
  action?: "DescribeScheduledActions";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** The name of the Auto Scaling group. */
  autoScalingGroupName?: string;
  /**
   * The names of one or more scheduled actions. If you omit this property, all scheduled actions
   * are described. If you specify an unknown scheduled action, it is ignored with no error. Array
   * Members: Maximum number of 50 actions.
   */
  scheduledActionNames?: string[];
  /**
   * The earliest scheduled start time to return. If scheduled action names are provided, this
   * property is ignored.
   */
  startTime?: Date;
  /**
   * The latest scheduled start time to return. If scheduled action names are provided, this
   * property is ignored.
   */
  endTime?: Date;
  /**
   * Specifies whether to include scheduled actions for managed Auto Scaling groups in the response.
   * When set to true (default), the response includes scheduled actions for managed Auto Scaling
   * groups.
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

export const actionDescribeScheduledActionsRequestSchema: Schema<ActionDescribeScheduledActionsRequest> =
  s.object<ActionDescribeScheduledActionsRequest>(
    {
      action: s.defaulted(s.literal("DescribeScheduledActions"), "DescribeScheduledActions"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      autoScalingGroupName: s.optional(s.string()),
      scheduledActionNames: s.optional(s.array(s.string())),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      includeManagedResources: s.optional(s.boolean()),
      nextToken: s.optional(s.string()),
      maxRecords: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        autoScalingGroupName: "AutoScalingGroupName",
        scheduledActionNames: "ScheduledActionNames",
        startTime: "StartTime",
        endTime: "EndTime",
        includeManagedResources: "IncludeManagedResources",
        nextToken: "NextToken",
        maxRecords: "MaxRecords",
      },
    },
    { additionalProperties: s.json() },
  );
