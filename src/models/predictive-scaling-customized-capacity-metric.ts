import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricDataQuerySchema, type MetricDataQuery } from "./metric-data-query.js";

export type PredictiveScalingCustomizedCapacityMetric = {
  /**
   * One or more metric data queries to provide the data points for a capacity metric. Use multiple
   * metric data queries only if you are performing a math expression on returned data.
   */
  metricDataQueries: MetricDataQuery[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const predictiveScalingCustomizedCapacityMetricSchema: Schema<PredictiveScalingCustomizedCapacityMetric> =
  s.object<PredictiveScalingCustomizedCapacityMetric>(
    {
      metricDataQueries: s.array(s.lazy(() => metricDataQuerySchema)),
      _keysMap: {
        metricDataQueries: "MetricDataQueries",
      },
    },
    { additionalProperties: s.json() },
  );
