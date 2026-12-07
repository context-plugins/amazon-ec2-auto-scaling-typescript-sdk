import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The metric type. */
export const PredefinedLoadMetricType = {
  AsgTotalCpuUtilization: "ASGTotalCPUUtilization",
  AsgTotalNetworkIn: "ASGTotalNetworkIn",
  AsgTotalNetworkOut: "ASGTotalNetworkOut",
  AlbTargetGroupRequestCount: "ALBTargetGroupRequestCount",
} as const;
export type PredefinedLoadMetricType =
  | (typeof PredefinedLoadMetricType)[keyof typeof PredefinedLoadMetricType]
  | (string & {});

export const predefinedLoadMetricTypeSchema: EnumSchema<PredefinedLoadMetricType> =
  s.enumOf<PredefinedLoadMetricType>(PredefinedLoadMetricType);
