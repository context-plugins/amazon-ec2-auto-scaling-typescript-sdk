import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The metric type. */
export const PredefinedMetricTypePredictiveScalingPredefinedLoadMetric = {
  AsgTotalCpuUtilization: "ASGTotalCPUUtilization",
  AsgTotalNetworkIn: "ASGTotalNetworkIn",
  AsgTotalNetworkOut: "ASGTotalNetworkOut",
  AlbTargetGroupRequestCount: "ALBTargetGroupRequestCount",
} as const;
export type PredefinedMetricTypePredictiveScalingPredefinedLoadMetric =
  | (typeof PredefinedMetricTypePredictiveScalingPredefinedLoadMetric)[keyof typeof PredefinedMetricTypePredictiveScalingPredefinedLoadMetric]
  | (string & {});

export const predefinedMetricTypePredictiveScalingPredefinedLoadMetricSchema: EnumSchema<PredefinedMetricTypePredictiveScalingPredefinedLoadMetric> =
  s.enumOf<PredefinedMetricTypePredictiveScalingPredefinedLoadMetric>(
    PredefinedMetricTypePredictiveScalingPredefinedLoadMetric,
  );
