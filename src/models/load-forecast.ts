import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  predictiveScalingMetricSpecificationSchema,
  type PredictiveScalingMetricSpecification,
} from "./predictive-scaling-metric-specification.js";

export type LoadForecast = {
  /** The timestamps for the data points, in UTC format. */
  timestamps: Date[];
  /** The values of the data points. */
  values: number[];
  metricSpecification: PredictiveScalingMetricSpecification;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loadForecastSchema: Schema<LoadForecast> = s.object<LoadForecast>(
  {
    timestamps: s.array(s.dateTime()),
    values: s.array(s.float64()),
    metricSpecification: predictiveScalingMetricSpecificationSchema,
    _keysMap: {
      timestamps: "Timestamps",
      values: "Values",
      metricSpecification: "MetricSpecification",
    },
  },
  { additionalProperties: s.json() },
);
