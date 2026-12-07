import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  predictiveScalingConfigurationSchema,
  type PredictiveScalingConfiguration,
} from "./predictive-scaling-configuration.js";
import { stepAdjustmentSchema, type StepAdjustment } from "./step-adjustment.js";
import {
  targetTrackingConfigurationSchema,
  type TargetTrackingConfiguration,
} from "./target-tracking-configuration.js";

export type ActionPutScalingPolicyRequest = {
  /** @default "PutScalingPolicy" */
  action?: "PutScalingPolicy";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /** The name of the policy. */
  policyName: string;
  /**
   * One of the following policy types: TargetTrackingScaling StepScaling SimpleScaling (default)
   * PredictiveScaling
   */
  policyType?: string;
  /**
   * Specifies how the scaling adjustment is interpreted (for example, an absolute number or a
   * percentage). The valid values are ChangeInCapacity, ExactCapacity, and PercentChangeInCapacity.
   * Required if the policy type is StepScaling or SimpleScaling. For more information, see Scaling
   * adjustment types in the Amazon EC2 Auto Scaling User Guide.
   */
  adjustmentType?: string;
  /** Available for backward compatibility. Use MinAdjustmentMagnitude instead. */
  minAdjustmentStep?: number;
  /**
   * The minimum value to scale by when the adjustment type is PercentChangeInCapacity. For example,
   * suppose that you create a step scaling policy to scale out an Auto Scaling group by 25 percent
   * and you specify a MinAdjustmentMagnitude of 2. If the group has 4 instances and the scaling
   * policy is performed, 25 percent of 4 is 1. However, because you specified a
   * MinAdjustmentMagnitude of 2, Amazon EC2 Auto Scaling scales out the group by 2 instances. Valid
   * only if the policy type is StepScaling or SimpleScaling. For more information, see Scaling
   * adjustment types in the Amazon EC2 Auto Scaling User G
   */
  minAdjustmentMagnitude?: number;
  /**
   * The amount by which to scale, based on the specified adjustment type. A positive value adds to
   * the current capacity while a negative number removes from the current capacity. For exact
   * capacity, you must specify a non-negative value. Required if the policy type is SimpleScaling.
   * (Not used with any other policy type.)
   */
  scalingAdjustment?: number;
  /**
   * A cooldown period, in seconds, that applies to a specific simple scaling policy. When a
   * cooldown period is specified here, it overrides the default cooldown. Valid only if the policy
   * type is SimpleScaling. For more information, see Scaling cooldowns for Amazon EC2 Auto Scaling
   * in the Amazon EC2 Auto Scaling User Guide. Default: None
   */
  cooldown?: number;
  /**
   * The aggregation type for the CloudWatch metrics. The valid values are Minimum, Maximum, and
   * Average. If the aggregation type is null, the value is treated as Average. Valid only if the
   * policy type is StepScaling.
   */
  metricAggregationType?: string;
  /**
   * A set of adjustments that enable you to scale based on the size of the alarm breach. Required
   * if the policy type is StepScaling. (Not used with any other policy type.)
   */
  stepAdjustments?: StepAdjustment[];
  /**
   * Not needed if the default instance warmup is defined for the group. The estimated time, in
   * seconds, until a newly launched instance can contribute to the CloudWatch metrics. This warm-up
   * period applies to instances launched due to a specific target tracking or step scaling policy.
   * When a warm-up period is specified here, it overrides the default instance warmup. Valid only
   * if the policy type is TargetTrackingScaling or StepScaling. The default is to use the value for
   * the default instance warmup defined for the group. If default instance warmup is null, then
   * EstimatedInstanceWarmup falls back t
   */
  estimatedInstanceWarmup?: number;
  targetTrackingConfiguration?: TargetTrackingConfiguration;
  /**
   * Indicates whether the scaling policy is enabled or disabled. The default is enabled. For more
   * information, see Disable a scaling policy for an Auto Scaling group in the Amazon EC2 Auto
   * Scaling User Guide.
   */
  enabled?: boolean;
  predictiveScalingConfiguration?: PredictiveScalingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionPutScalingPolicyRequestSchema: Schema<ActionPutScalingPolicyRequest> =
  s.object<ActionPutScalingPolicyRequest>(
    {
      action: s.defaulted(s.literal("PutScalingPolicy"), "PutScalingPolicy"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      autoScalingGroupName: s.string(),
      policyName: s.string(),
      policyType: s.optional(s.string()),
      adjustmentType: s.optional(s.string()),
      minAdjustmentStep: s.optional(s.int()),
      minAdjustmentMagnitude: s.optional(s.int()),
      scalingAdjustment: s.optional(s.int()),
      cooldown: s.optional(s.int()),
      metricAggregationType: s.optional(s.string()),
      stepAdjustments: s.optional(s.array(s.lazy(() => stepAdjustmentSchema))),
      estimatedInstanceWarmup: s.optional(s.int()),
      targetTrackingConfiguration: s.optional(s.lazy(() => targetTrackingConfigurationSchema)),
      enabled: s.optional(s.boolean()),
      predictiveScalingConfiguration: s.optional(s.lazy(() => predictiveScalingConfigurationSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        autoScalingGroupName: "AutoScalingGroupName",
        policyName: "PolicyName",
        policyType: "PolicyType",
        adjustmentType: "AdjustmentType",
        minAdjustmentStep: "MinAdjustmentStep",
        minAdjustmentMagnitude: "MinAdjustmentMagnitude",
        scalingAdjustment: "ScalingAdjustment",
        cooldown: "Cooldown",
        metricAggregationType: "MetricAggregationType",
        stepAdjustments: "StepAdjustments",
        estimatedInstanceWarmup: "EstimatedInstanceWarmup",
        targetTrackingConfiguration: "TargetTrackingConfiguration",
        enabled: "Enabled",
        predictiveScalingConfiguration: "PredictiveScalingConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
