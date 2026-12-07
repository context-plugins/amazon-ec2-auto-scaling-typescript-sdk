import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricDimensionSchema, type MetricDimension } from "./metric-dimension.js";
import { statisticSchema, type Statistic } from "./statistic.js";

export type CustomizedScalingMetricSpecification = {
  /** The name of the metric. */
  metricName: string;
  /** The namespace of the metric. */
  namespace: string;
  /**
   * The dimensions of the metric. Conditional: If you published your metric with dimensions, you
   * must specify the same dimensions in your customized scaling metric specification.
   */
  dimensions?: MetricDimension[];
  /** The statistic of the metric. */
  statistic: Statistic;
  /** The unit of the metric. */
  unit?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customizedScalingMetricSpecificationSchema: Schema<CustomizedScalingMetricSpecification> =
  s.object<CustomizedScalingMetricSpecification>(
    {
      metricName: s.string(),
      namespace: s.string(),
      dimensions: s.optional(s.array(s.lazy(() => metricDimensionSchema))),
      statistic: statisticSchema,
      unit: s.optional(s.string()),
      _keysMap: {
        metricName: "MetricName",
        namespace: "Namespace",
        dimensions: "Dimensions",
        statistic: "Statistic",
        unit: "Unit",
      },
    },
    { additionalProperties: s.json() },
  );
