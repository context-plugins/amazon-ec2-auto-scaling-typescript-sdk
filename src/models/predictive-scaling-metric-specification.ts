import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  predictiveScalingCustomizedCapacityMetricSchema,
  type PredictiveScalingCustomizedCapacityMetric,
} from "./predictive-scaling-customized-capacity-metric.js";
import {
  predictiveScalingCustomizedLoadMetricSchema,
  type PredictiveScalingCustomizedLoadMetric,
} from "./predictive-scaling-customized-load-metric.js";
import {
  predictiveScalingCustomizedScalingMetricSchema,
  type PredictiveScalingCustomizedScalingMetric,
} from "./predictive-scaling-customized-scaling-metric.js";
import {
  predictiveScalingPredefinedLoadMetricSchema,
  type PredictiveScalingPredefinedLoadMetric,
} from "./predictive-scaling-predefined-load-metric.js";
import {
  predictiveScalingPredefinedMetricPairSchema,
  type PredictiveScalingPredefinedMetricPair,
} from "./predictive-scaling-predefined-metric-pair.js";
import {
  predictiveScalingPredefinedScalingMetricSchema,
  type PredictiveScalingPredefinedScalingMetric,
} from "./predictive-scaling-predefined-scaling-metric.js";

export type PredictiveScalingMetricSpecification = {
  /**
   * Specifies the target utilization. Some metrics are based on a count instead of a percentage,
   * such as the request count for an Application Load Balancer or the number of messages in an SQS
   * queue. If the scaling policy specifies one of these metrics, specify the target utilization as
   * the optimal average request or message count per instance during any one-minute interval.
   */
  targetValue: number;
  predefinedMetricPairSpecification?: PredictiveScalingPredefinedMetricPair;
  predefinedScalingMetricSpecification?: PredictiveScalingPredefinedScalingMetric;
  predefinedLoadMetricSpecification?: PredictiveScalingPredefinedLoadMetric;
  customizedScalingMetricSpecification?: PredictiveScalingCustomizedScalingMetric;
  customizedLoadMetricSpecification?: PredictiveScalingCustomizedLoadMetric;
  customizedCapacityMetricSpecification?: PredictiveScalingCustomizedCapacityMetric;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const predictiveScalingMetricSpecificationSchema: Schema<PredictiveScalingMetricSpecification> =
  s.object<PredictiveScalingMetricSpecification>(
    {
      targetValue: s.float64(),
      predefinedMetricPairSpecification: s.optional(
        s.lazy(() => predictiveScalingPredefinedMetricPairSchema),
      ),
      predefinedScalingMetricSpecification: s.optional(
        s.lazy(() => predictiveScalingPredefinedScalingMetricSchema),
      ),
      predefinedLoadMetricSpecification: s.optional(
        s.lazy(() => predictiveScalingPredefinedLoadMetricSchema),
      ),
      customizedScalingMetricSpecification: s.optional(
        s.lazy(() => predictiveScalingCustomizedScalingMetricSchema),
      ),
      customizedLoadMetricSpecification: s.optional(
        s.lazy(() => predictiveScalingCustomizedLoadMetricSchema),
      ),
      customizedCapacityMetricSpecification: s.optional(
        s.lazy(() => predictiveScalingCustomizedCapacityMetricSchema),
      ),
      _keysMap: {
        targetValue: "TargetValue",
        predefinedMetricPairSpecification: "PredefinedMetricPairSpecification",
        predefinedScalingMetricSpecification: "PredefinedScalingMetricSpecification",
        predefinedLoadMetricSpecification: "PredefinedLoadMetricSpecification",
        customizedScalingMetricSpecification: "CustomizedScalingMetricSpecification",
        customizedLoadMetricSpecification: "CustomizedLoadMetricSpecification",
        customizedCapacityMetricSpecification: "CustomizedCapacityMetricSpecification",
      },
    },
    { additionalProperties: s.json() },
  );
