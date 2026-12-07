import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricSchema, type Metric } from "./metric.js";

export type TargetTrackingMetricStat = {
  metric: Metric;
  /**
   * The statistic to return. It can include any CloudWatch statistic or extended statistic. For a
   * list of valid values, see the table in Statistics in the Amazon CloudWatch User Guide. The most
   * commonly used metric for scaling is Average.
   */
  stat: string;
  /**
   * The unit to use for the returned data points. For a complete list of the units that CloudWatch
   * supports, see the MetricDatum data type in the Amazon CloudWatch API Reference.
   */
  unit?: string;
  /**
   * The period of the metric in seconds. The default value is 60. Accepted values are 10, 30, and
   * 60. For high resolution metric, set the value to less than 60. For more information, see Create
   * a target tracking policy using high-resolution metrics for faster response.
   */
  period?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetTrackingMetricStatSchema: Schema<TargetTrackingMetricStat> =
  s.object<TargetTrackingMetricStat>(
    {
      metric: metricSchema,
      stat: s.string(),
      unit: s.optional(s.string()),
      period: s.optional(s.int()),
      _keysMap: {
        metric: "Metric",
        stat: "Stat",
        unit: "Unit",
        period: "Period",
      },
    },
    { additionalProperties: s.json() },
  );
