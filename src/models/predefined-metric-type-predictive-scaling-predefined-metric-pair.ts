import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates which metrics to use. There are two different types of metrics for each metric type:
 * one is a load metric and one is a scaling metric. For example, if the metric type is
 * ASGCPUUtilization, the Auto Scaling group's total CPU metric is used as the load metric, and the
 * average CPU metric is used for the scaling metric.
 */
export const PredefinedMetricTypePredictiveScalingPredefinedMetricPair = {
  AsgcpuUtilization: "ASGCPUUtilization",
  AsgNetworkIn: "ASGNetworkIn",
  AsgNetworkOut: "ASGNetworkOut",
  AlbRequestCount: "ALBRequestCount",
} as const;
export type PredefinedMetricTypePredictiveScalingPredefinedMetricPair =
  | (typeof PredefinedMetricTypePredictiveScalingPredefinedMetricPair)[keyof typeof PredefinedMetricTypePredictiveScalingPredefinedMetricPair]
  | (string & {});

export const predefinedMetricTypePredictiveScalingPredefinedMetricPairSchema: EnumSchema<PredefinedMetricTypePredictiveScalingPredefinedMetricPair> =
  s.enumOf<PredefinedMetricTypePredictiveScalingPredefinedMetricPair>(
    PredefinedMetricTypePredictiveScalingPredefinedMetricPair,
  );
