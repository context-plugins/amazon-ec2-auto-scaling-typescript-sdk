import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricSchema, type Metric } from "./metric.js";

export type MetricStat = {
  metric: Metric;
  /**
   * The statistic to return. It can include any CloudWatch statistic or extended statistic. For a
   * list of valid values, see the table in Statistics in the Amazon CloudWatch User Guide. The most
   * commonly used metrics for predictive scaling are Average and Sum.
   */
  stat: string;
  /**
   * The unit to use for the returned data points. For a complete list of the units that CloudWatch
   * supports, see the MetricDatum data type in the Amazon CloudWatch API Reference.
   */
  unit?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricStatSchema: Schema<MetricStat> = s.object<MetricStat>(
  {
    metric: metricSchema,
    stat: s.string(),
    unit: s.optional(s.string()),
    _keysMap: {
      metric: "Metric",
      stat: "Stat",
      unit: "Unit",
    },
  },
  { additionalProperties: s.json() },
);
