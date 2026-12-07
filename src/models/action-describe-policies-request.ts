import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribePoliciesRequest = {
  /** @default "DescribePolicies" */
  action?: "DescribePolicies";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** The name of the Auto Scaling group. */
  autoScalingGroupName?: string;
  /**
   * The names of one or more policies. If you omit this property, all policies are described. If a
   * group name is provided, the results are limited to that group. If you specify an unknown policy
   * name, it is ignored with no error. Array Members: Maximum number of 50 items.
   */
  policyNames?: string[];
  /**
   * One or more policy types. The valid values are SimpleScaling, StepScaling,
   * TargetTrackingScaling, and PredictiveScaling.
   */
  policyTypes?: string[];
  /**
   * Specifies whether to include scaling policies for managed Auto Scaling groups in the response.
   * When set to true (default), the response includes scaling policies for managed Auto Scaling
   * groups.
   */
  includeManagedResources?: boolean;
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /**
   * The maximum number of items to be returned with each call. The default value is 50 and the
   * maximum value is 100. A response can contain fewer items than the value specified by
   * MaxRecords, even when more items are available. To retrieve the additional items, use the
   * NextToken value in a subsequent call rather than relying on the number of items in the
   * response.
   */
  maxRecords?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribePoliciesRequestSchema: Schema<ActionDescribePoliciesRequest> =
  s.object<ActionDescribePoliciesRequest>(
    {
      action: s.defaulted(s.literal("DescribePolicies"), "DescribePolicies"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      autoScalingGroupName: s.optional(s.string()),
      policyNames: s.optional(s.array(s.string())),
      policyTypes: s.optional(s.array(s.string())),
      includeManagedResources: s.optional(s.boolean()),
      nextToken: s.optional(s.string()),
      maxRecords: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        autoScalingGroupName: "AutoScalingGroupName",
        policyNames: "PolicyNames",
        policyTypes: "PolicyTypes",
        includeManagedResources: "IncludeManagedResources",
        nextToken: "NextToken",
        maxRecords: "MaxRecords",
      },
    },
    { additionalProperties: s.json() },
  );
