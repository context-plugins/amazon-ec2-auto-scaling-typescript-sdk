import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricDimensionSchema, type MetricDimension } from "./metric-dimension.js";
import {
  statisticCustomizedLoadMetricSpecificationSchema,
  type StatisticCustomizedLoadMetricSpecification,
} from "./statistic-customized-load-metric-specification.js";

export type CustomizedLoadMetricSpecification = {
  /** The name of the metric. */
  metricName: string;
  /** The namespace of the metric. */
  namespace: string;
  /**
   * The dimensions of the metric. Conditional: If you published your metric with dimensions, you
   * must specify the same dimensions in your customized load metric specification.
   */
  dimensions?: MetricDimension[];
  /** The statistic of the metric. The only valid value is Sum. */
  statistic: StatisticCustomizedLoadMetricSpecification;
  /** The unit of the metric. */
  unit?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customizedLoadMetricSpecificationSchema: Schema<CustomizedLoadMetricSpecification> =
  s.object<CustomizedLoadMetricSpecification>(
    {
      metricName: s.string(),
      namespace: s.string(),
      dimensions: s.optional(s.array(s.lazy(() => metricDimensionSchema))),
      statistic: statisticCustomizedLoadMetricSpecificationSchema,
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
