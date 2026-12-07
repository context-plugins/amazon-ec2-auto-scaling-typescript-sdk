import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetricGranularityType = {
  /** The granularity. The only valid value is 1Minute. */
  granularity?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricGranularityTypeSchema: Schema<MetricGranularityType> = s.object<MetricGranularityType>(
  {
    granularity: s.optional(s.string()),
    _keysMap: {
      granularity: "Granularity",
    },
  },
  { additionalProperties: s.json() },
);
