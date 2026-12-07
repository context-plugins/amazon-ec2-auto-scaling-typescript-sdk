import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionExecutePolicyRequest = {
  /** @default "ExecutePolicy" */
  action?: "ExecutePolicy";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** The name of the Auto Scaling group. */
  autoScalingGroupName?: string;
  /** The name or ARN of the policy. */
  policyName: string;
  /**
   * Indicates whether Amazon EC2 Auto Scaling waits for the cooldown period to complete before
   * executing the policy. Valid only if the policy type is SimpleScaling. For more information, see
   * Scaling cooldowns for Amazon EC2 Auto Scaling in the Amazon EC2 Auto Scaling User Guide.
   */
  honorCooldown?: boolean;
  /**
   * The metric value to compare to BreachThreshold. This enables you to execute a policy of type
   * StepScaling and determine which step adjustment to use. For example, if the breach threshold is
   * 50 and you want to use a step adjustment with a lower bound of 0 and an upper bound of 10, you
   * can set the metric value to 59. If you specify a metric value that doesn't correspond to a step
   * adjustment for the policy, the call returns an error. Required if the policy type is
   * StepScaling and not supported otherwise.
   */
  metricValue?: number;
  /**
   * The breach threshold for the alarm. Required if the policy type is StepScaling and not
   * supported otherwise.
   */
  breachThreshold?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionExecutePolicyRequestSchema: Schema<ActionExecutePolicyRequest> =
  s.object<ActionExecutePolicyRequest>(
    {
      action: s.defaulted(s.literal("ExecutePolicy"), "ExecutePolicy"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      autoScalingGroupName: s.optional(s.string()),
      policyName: s.string(),
      honorCooldown: s.optional(s.boolean()),
      metricValue: s.optional(s.float64()),
      breachThreshold: s.optional(s.float64()),
      _keysMap: {
        action: "Action",
        version: "Version",
        autoScalingGroupName: "AutoScalingGroupName",
        policyName: "PolicyName",
        honorCooldown: "HonorCooldown",
        metricValue: "MetricValue",
        breachThreshold: "BreachThreshold",
      },
    },
    { additionalProperties: s.json() },
  );
