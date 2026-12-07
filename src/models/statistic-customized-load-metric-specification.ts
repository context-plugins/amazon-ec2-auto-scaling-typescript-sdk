import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The statistic of the metric. The only valid value is Sum. */
export const StatisticCustomizedLoadMetricSpecification = {
  Average: "Average",
  Minimum: "Minimum",
  Maximum: "Maximum",
  SampleCount: "SampleCount",
  Sum: "Sum",
} as const;
export type StatisticCustomizedLoadMetricSpecification =
  | (typeof StatisticCustomizedLoadMetricSpecification)[keyof typeof StatisticCustomizedLoadMetricSpecification]
  | (string & {});

export const statisticCustomizedLoadMetricSpecificationSchema: EnumSchema<StatisticCustomizedLoadMetricSpecification> =
  s.enumOf<StatisticCustomizedLoadMetricSpecification>(StatisticCustomizedLoadMetricSpecification);
