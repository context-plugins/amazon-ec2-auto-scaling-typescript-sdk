import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricDimensionSchema, type MetricDimension } from "./metric-dimension.js";
import { statisticSchema, type Statistic } from "./statistic.js";
import {
  targetTrackingMetricDataQuerySchema,
  type TargetTrackingMetricDataQuery,
} from "./target-tracking-metric-data-query.js";

export type CustomizedMetricSpecification = {
  /**
   * The name of the metric. To get the exact metric name, namespace, and dimensions, inspect the
   * Metric object that is returned by a call to ListMetrics.
   */
  metricName?: string;
  /** The namespace of the metric. */
  namespace?: string;
  /**
   * The dimensions of the metric. Conditional: If you published your metric with dimensions, you
   * must specify the same dimensions in your scaling policy.
   */
  dimensions?: MetricDimension[];
  /** The statistic of the metric. */
  statistic?: Statistic;
  /**
   * The unit of the metric. For a complete list of the units that CloudWatch supports, see the
   * MetricDatum data type in the Amazon CloudWatch API Reference.
   */
  unit?: string;
  /**
   * The period of the metric in seconds. The default value is 60. Accepted values are 10, 30, and
   * 60. For high resolution metric, set the value to less than 60. For more information, see Create
   * a target tracking policy using high-resolution metrics for faster response.
   */
  period?: number;
  /**
   * The metrics to include in the target tracking scaling policy, as a metric data query. This can
   * include both raw metric and metric math expressions.
   */
  metrics?: TargetTrackingMetricDataQuery[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customizedMetricSpecificationSchema: Schema<CustomizedMetricSpecification> =
  s.object<CustomizedMetricSpecification>(
    {
      metricName: s.optional(s.string()),
      namespace: s.optional(s.string()),
      dimensions: s.optional(s.array(s.lazy(() => metricDimensionSchema))),
      statistic: s.optional(s.lazy(() => statisticSchema)),
      unit: s.optional(s.string()),
      period: s.optional(s.int()),
      metrics: s.optional(s.array(s.lazy(() => targetTrackingMetricDataQuerySchema))),
      _keysMap: {
        metricName: "MetricName",
        namespace: "Namespace",
        dimensions: "Dimensions",
        statistic: "Statistic",
        unit: "Unit",
        period: "Period",
        metrics: "Metrics",
      },
    },
    { additionalProperties: s.json() },
  );
