import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricDimensionSchema, type MetricDimension } from "./metric-dimension.js";

export type Metric = {
  /**
   * The namespace of the metric. For more information, see the table in Amazon Web Services
   * services that publish CloudWatch metrics in the Amazon CloudWatch User Guide.
   */
  namespace: string;
  /** The name of the metric. */
  metricName: string;
  /**
   * The dimensions for the metric. For the list of available dimensions, see the Amazon Web
   * Services documentation available from the table in Amazon Web Services services that publish
   * CloudWatch metrics in the Amazon CloudWatch User Guide. Conditional: If you published your
   * metric with dimensions, you must specify the same dimensions in your scaling policy.
   */
  dimensions?: MetricDimension[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricSchema: Schema<Metric> = s.object<Metric>(
  {
    namespace: s.string(),
    metricName: s.string(),
    dimensions: s.optional(s.array(s.lazy(() => metricDimensionSchema))),
    _keysMap: {
      namespace: "Namespace",
      metricName: "MetricName",
      dimensions: "Dimensions",
    },
  },
  { additionalProperties: s.json() },
);
