import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeScalingActivitiesRequest = {
  /** @default "DescribeScalingActivities" */
  action?: "DescribeScalingActivities";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /**
   * The activity IDs of the desired scaling activities. If unknown activity IDs are requested, they
   * are ignored with no error. Only activities started within the last six weeks can be returned
   * regardless of the activity IDs specified. If other filters are specified with the request, only
   * results matching all filter criteria can be returned. Array Members: Maximum number of 50 IDs.
   */
  activityIds?: string[];
  /**
   * The name of the Auto Scaling group. Omitting this property performs an account-wide operation,
   * which can result in slower or timed-out requests.
   */
  autoScalingGroupName?: string;
  /** Indicates whether to include scaling activity from deleted Auto Scaling groups. */
  includeDeletedGroups?: boolean;
  /**
   * Specifies whether to include scaling activities for managed Auto Scaling groups in the
   * response. When set to true (default), the response includes scaling activities for managed Auto
   * Scaling groups.
   */
  includeManagedResources?: boolean;
  /**
   * The maximum number of items to return with this call. The default value is 100 and the maximum
   * value is 100. A response can contain fewer items than the value specified by MaxRecords, even
   * when more items are available. To retrieve the additional items, use the NextToken value in a
   * subsequent call rather than relying on the number of items in the response.
   */
  maxRecords?: number;
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /**
   * One or more filters to limit the results based on specific criteria. The following filters are
   * supported: StartTimeLowerBound - The earliest scaling activities to return based on the
   * activity start time. Scaling activities with a start time earlier than this value are not
   * included in the results. Only activities started within the last six weeks can be returned
   * regardless of the value specified. StartTimeUpperBound - The latest scaling activities to
   * return based on the activity start time. Scaling activities with a start time later than this
   * value are not included in the results. Only activiti
   */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeScalingActivitiesRequestSchema: Schema<ActionDescribeScalingActivitiesRequest> =
  s.object<ActionDescribeScalingActivitiesRequest>(
    {
      action: s.defaulted(s.literal("DescribeScalingActivities"), "DescribeScalingActivities"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      activityIds: s.optional(s.array(s.string())),
      autoScalingGroupName: s.optional(s.string()),
      includeDeletedGroups: s.optional(s.boolean()),
      includeManagedResources: s.optional(s.boolean()),
      maxRecords: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        activityIds: "ActivityIds",
        autoScalingGroupName: "AutoScalingGroupName",
        includeDeletedGroups: "IncludeDeletedGroups",
        includeManagedResources: "IncludeManagedResources",
        maxRecords: "MaxRecords",
        nextToken: "NextToken",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
