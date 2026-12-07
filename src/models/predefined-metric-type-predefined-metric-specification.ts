import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The metric type. The following predefined metrics are available: ASGAverageCPUUtilization -
 * Average CPU utilization of the Auto Scaling group. ASGAverageNetworkIn - Average number of bytes
 * received on all network interfaces by the Auto Scaling group. ASGAverageNetworkOut - Average
 * number of bytes sent out on all network interfaces by the Auto Scaling group.
 * ALBRequestCountPerTarget - Average Application Load Balancer request count per target for your
 * Auto Scaling group.
 */
export const PredefinedMetricTypePredefinedMetricSpecification = {
  AsgAverageCpuUtilization: "ASGAverageCPUUtilization",
  AsgAverageNetworkIn: "ASGAverageNetworkIn",
  AsgAverageNetworkOut: "ASGAverageNetworkOut",
  AlbRequestCountPerTarget: "ALBRequestCountPerTarget",
} as const;
export type PredefinedMetricTypePredefinedMetricSpecification =
  | (typeof PredefinedMetricTypePredefinedMetricSpecification)[keyof typeof PredefinedMetricTypePredefinedMetricSpecification]
  | (string & {});

export const predefinedMetricTypePredefinedMetricSpecificationSchema: EnumSchema<PredefinedMetricTypePredefinedMetricSpecification> =
  s.enumOf<PredefinedMetricTypePredefinedMetricSpecification>(
    PredefinedMetricTypePredefinedMetricSpecification,
  );
