import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customizedScalingMetricSpecificationSchema,
  type CustomizedScalingMetricSpecification,
} from "./customized-scaling-metric-specification.js";
import {
  predefinedScalingMetricSpecificationSchema,
  type PredefinedScalingMetricSpecification,
} from "./predefined-scaling-metric-specification.js";

export type AutoscalingPlansTargetTrackingConfiguration = {
  predefinedScalingMetricSpecification?: PredefinedScalingMetricSpecification;
  customizedScalingMetricSpecification?: CustomizedScalingMetricSpecification;
  /**
   * The target value for the metric. Although this property accepts numbers of type Double, it
   * won't accept values that are either too small or too large. Values must be in the range of
   * -2^360 to 2^360.
   */
  targetValue: number;
  /**
   * Indicates whether scale in by the target tracking scaling policy is disabled. If the value is
   * true, scale in is disabled and the target tracking scaling policy doesn't remove capacity from
   * the scalable resource. Otherwise, scale in is enabled and the target tracking scaling policy
   * can remove capacity from the scalable resource. The default value is false.
   */
  disableScaleIn?: boolean;
  /**
   * The amount of time, in seconds, to wait for a previous scale-out activity to take effect. This
   * property is not used if the scalable resource is an Auto Scaling group. With the scale-out
   * cooldown period, the intention is to continuously (but not excessively) scale out. After Auto
   * Scaling successfully scales out using a target tracking scaling policy, it starts to calculate
   * the cooldown time. The scaling policy won't increase the desired capacity again unless either a
   * larger scale out is triggered or the cooldown period ends.
   */
  scaleOutCooldown?: number;
  /**
   * The amount of time, in seconds, after a scale-in activity completes before another scale-in
   * activity can start. This property is not used if the scalable resource is an Auto Scaling
   * group. With the scale-in cooldown period, the intention is to scale in conservatively to
   * protect your application’s availability, so scale-in activities are blocked until the cooldown
   * period has expired. However, if another alarm triggers a scale-out activity during the scale-in
   * cooldown period, Auto Scaling scales out the target immediately. In this case, the scale-in
   * cooldown period stops and doesn't complete.
   */
  scaleInCooldown?: number;
  /**
   * The estimated time, in seconds, until a newly launched instance can contribute to the
   * CloudWatch metrics. This value is used only if the resource is an Auto Scaling group.
   */
  estimatedInstanceWarmup?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoscalingPlansTargetTrackingConfigurationSchema: Schema<AutoscalingPlansTargetTrackingConfiguration> =
  s.object<AutoscalingPlansTargetTrackingConfiguration>(
    {
      predefinedScalingMetricSpecification: s.optional(
        s.lazy(() => predefinedScalingMetricSpecificationSchema),
      ),
      customizedScalingMetricSpecification: s.optional(
        s.lazy(() => customizedScalingMetricSpecificationSchema),
      ),
      targetValue: s.float64(),
      disableScaleIn: s.optional(s.boolean()),
      scaleOutCooldown: s.optional(s.int()),
      scaleInCooldown: s.optional(s.int()),
      estimatedInstanceWarmup: s.optional(s.int()),
      _keysMap: {
        predefinedScalingMetricSpecification: "PredefinedScalingMetricSpecification",
        customizedScalingMetricSpecification: "CustomizedScalingMetricSpecification",
        targetValue: "TargetValue",
        disableScaleIn: "DisableScaleIn",
        scaleOutCooldown: "ScaleOutCooldown",
        scaleInCooldown: "ScaleInCooldown",
        estimatedInstanceWarmup: "EstimatedInstanceWarmup",
      },
    },
    { additionalProperties: s.json() },
  );
