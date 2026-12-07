import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { alarmSchema, type Alarm } from "./alarm.js";
import {
  predictiveScalingConfigurationSchema,
  type PredictiveScalingConfiguration,
} from "./predictive-scaling-configuration.js";
import { stepAdjustmentSchema, type StepAdjustment } from "./step-adjustment.js";
import {
  targetTrackingConfigurationSchema,
  type TargetTrackingConfiguration,
} from "./target-tracking-configuration.js";

export type ScalingPolicy = {
  /** The name of the Auto Scaling group. */
  autoScalingGroupName?: string;
  /** The name of the scaling policy. */
  policyName?: string;
  /** The Amazon Resource Name (ARN) of the policy. */
  policyArn?: string;
  /**
   * One of the following policy types: TargetTrackingScaling StepScaling SimpleScaling (default)
   * PredictiveScaling For more information, see Target tracking scaling policies and Step and
   * simple scaling policies in the Amazon EC2 Auto Scaling User Guide.
   */
  policyType?: string;
  /**
   * Specifies how the scaling adjustment is interpreted (for example, an absolute number or a
   * percentage). The valid values are ChangeInCapacity, ExactCapacity, and PercentChangeInCapacity.
   */
  adjustmentType?: string;
  /** Available for backward compatibility. Use MinAdjustmentMagnitude instead. */
  minAdjustmentStep?: number;
  /** The minimum value to scale by when the adjustment type is PercentChangeInCapacity. */
  minAdjustmentMagnitude?: number;
  /**
   * The amount by which to scale, based on the specified adjustment type. A positive value adds to
   * the current capacity while a negative number removes from the current capacity.
   */
  scalingAdjustment?: number;
  /** The duration of the policy's cooldown period, in seconds. */
  cooldown?: number;
  /** A set of adjustments that enable you to scale based on the size of the alarm breach. */
  stepAdjustments?: StepAdjustment[];
  /**
   * The aggregation type for the CloudWatch metrics. The valid values are Minimum, Maximum, and
   * Average.
   */
  metricAggregationType?: string;
  /**
   * The estimated time, in seconds, until a newly launched instance can contribute to the
   * CloudWatch metrics.
   */
  estimatedInstanceWarmup?: number;
  /** The CloudWatch alarms related to the policy. */
  alarms?: Alarm[];
  targetTrackingConfiguration?: TargetTrackingConfiguration;
  /** Indicates whether the policy is enabled (true) or disabled (false). */
  enabled?: boolean;
  predictiveScalingConfiguration?: PredictiveScalingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scalingPolicySchema: Schema<ScalingPolicy> = s.object<ScalingPolicy>(
  {
    autoScalingGroupName: s.optional(s.string()),
    policyName: s.optional(s.string()),
    policyArn: s.optional(s.string()),
    policyType: s.optional(s.string()),
    adjustmentType: s.optional(s.string()),
    minAdjustmentStep: s.optional(s.int()),
    minAdjustmentMagnitude: s.optional(s.int()),
    scalingAdjustment: s.optional(s.int()),
    cooldown: s.optional(s.int()),
    stepAdjustments: s.optional(s.array(s.lazy(() => stepAdjustmentSchema))),
    metricAggregationType: s.optional(s.string()),
    estimatedInstanceWarmup: s.optional(s.int()),
    alarms: s.optional(s.array(s.lazy(() => alarmSchema))),
    targetTrackingConfiguration: s.optional(s.lazy(() => targetTrackingConfigurationSchema)),
    enabled: s.optional(s.boolean()),
    predictiveScalingConfiguration: s.optional(s.lazy(() => predictiveScalingConfigurationSchema)),
    _keysMap: {
      autoScalingGroupName: "AutoScalingGroupName",
      policyName: "PolicyName",
      policyArn: "PolicyARN",
      policyType: "PolicyType",
      adjustmentType: "AdjustmentType",
      minAdjustmentStep: "MinAdjustmentStep",
      minAdjustmentMagnitude: "MinAdjustmentMagnitude",
      scalingAdjustment: "ScalingAdjustment",
      cooldown: "Cooldown",
      stepAdjustments: "StepAdjustments",
      metricAggregationType: "MetricAggregationType",
      estimatedInstanceWarmup: "EstimatedInstanceWarmup",
      alarms: "Alarms",
      targetTrackingConfiguration: "TargetTrackingConfiguration",
      enabled: "Enabled",
      predictiveScalingConfiguration: "PredictiveScalingConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
