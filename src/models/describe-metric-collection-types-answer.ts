import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricCollectionTypeSchema, type MetricCollectionType } from "./metric-collection-type.js";
import { metricGranularityTypeSchema, type MetricGranularityType } from "./metric-granularity-type.js";

export type DescribeMetricCollectionTypesAnswer = {
  /** The metrics. */
  metrics?: MetricCollectionType[];
  /** The granularities for the metrics. */
  granularities?: MetricGranularityType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeMetricCollectionTypesAnswerSchema: Schema<DescribeMetricCollectionTypesAnswer> =
  s.object<DescribeMetricCollectionTypesAnswer>(
    {
      metrics: s.optional(s.array(s.lazy(() => metricCollectionTypeSchema))),
      granularities: s.optional(s.array(s.lazy(() => metricGranularityTypeSchema))),
      _keysMap: {
        metrics: "Metrics",
        granularities: "Granularities",
      },
    },
    { additionalProperties: s.json() },
  );
