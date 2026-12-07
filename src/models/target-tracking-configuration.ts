import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customizedMetricSpecificationSchema,
  type CustomizedMetricSpecification,
} from "./customized-metric-specification.js";
import {
  predefinedMetricSpecificationSchema,
  type PredefinedMetricSpecification,
} from "./predefined-metric-specification.js";

export type TargetTrackingConfiguration = {
  predefinedMetricSpecification?: PredefinedMetricSpecification;
  customizedMetricSpecification?: CustomizedMetricSpecification;
  /**
   * The target value for the metric. Some metrics are based on a count instead of a percentage,
   * such as the request count for an Application Load Balancer or the number of messages in an SQS
   * queue. If the scaling policy specifies one of these metrics, specify the target utilization as
   * the optimal average request or message count per instance during any one-minute interval.
   */
  targetValue: number;
  /**
   * Indicates whether scaling in by the target tracking scaling policy is disabled. If scaling in
   * is disabled, the target tracking scaling policy doesn't remove instances from the Auto Scaling
   * group. Otherwise, the target tracking scaling policy can remove instances from the Auto Scaling
   * group. The default is false.
   */
  disableScaleIn?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetTrackingConfigurationSchema: Schema<TargetTrackingConfiguration> =
  s.object<TargetTrackingConfiguration>(
    {
      predefinedMetricSpecification: s.optional(s.lazy(() => predefinedMetricSpecificationSchema)),
      customizedMetricSpecification: s.optional(s.lazy(() => customizedMetricSpecificationSchema)),
      targetValue: s.float64(),
      disableScaleIn: s.optional(s.boolean()),
      _keysMap: {
        predefinedMetricSpecification: "PredefinedMetricSpecification",
        customizedMetricSpecification: "CustomizedMetricSpecification",
        targetValue: "TargetValue",
        disableScaleIn: "DisableScaleIn",
      },
    },
    { additionalProperties: s.json() },
  );
