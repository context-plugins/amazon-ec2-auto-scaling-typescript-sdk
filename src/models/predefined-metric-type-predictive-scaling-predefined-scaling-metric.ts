import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The metric type. */
export const PredefinedMetricTypePredictiveScalingPredefinedScalingMetric = {
  AsgAverageCpuUtilization: "ASGAverageCPUUtilization",
  AsgAverageNetworkIn: "ASGAverageNetworkIn",
  AsgAverageNetworkOut: "ASGAverageNetworkOut",
  AlbRequestCountPerTarget: "ALBRequestCountPerTarget",
} as const;
export type PredefinedMetricTypePredictiveScalingPredefinedScalingMetric =
  | (typeof PredefinedMetricTypePredictiveScalingPredefinedScalingMetric)[keyof typeof PredefinedMetricTypePredictiveScalingPredefinedScalingMetric]
  | (string & {});

export const predefinedMetricTypePredictiveScalingPredefinedScalingMetricSchema: EnumSchema<PredefinedMetricTypePredictiveScalingPredefinedScalingMetric> =
  s.enumOf<PredefinedMetricTypePredictiveScalingPredefinedScalingMetric>(
    PredefinedMetricTypePredictiveScalingPredefinedScalingMetric,
  );
