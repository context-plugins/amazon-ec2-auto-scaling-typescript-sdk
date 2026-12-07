import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  predefinedLoadMetricTypeSchema,
  type PredefinedLoadMetricType,
} from "./predefined-load-metric-type.js";

export type PredefinedLoadMetricSpecification = {
  /** The metric type. */
  predefinedLoadMetricType: PredefinedLoadMetricType;
  /**
   * Identifies the resource associated with the metric type. You can't specify a resource label
   * unless the metric type is ALBTargetGroupRequestCount and there is a target group for an
   * Application Load Balancer attached to the Auto Scaling group. You create the resource label by
   * appending the final portion of the load balancer ARN and the final portion of the target group
   * ARN into a single value, separated by a forward slash (/). The format is app///targetgroup//,
   * where: app// is the final portion of the load balancer ARN targetgroup// is the final portion
   * of the target group ARN. This is an exampl
   */
  resourceLabel?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const predefinedLoadMetricSpecificationSchema: Schema<PredefinedLoadMetricSpecification> =
  s.object<PredefinedLoadMetricSpecification>(
    {
      predefinedLoadMetricType: predefinedLoadMetricTypeSchema,
      resourceLabel: s.optional(s.string()),
      _keysMap: {
        predefinedLoadMetricType: "PredefinedLoadMetricType",
        resourceLabel: "ResourceLabel",
      },
    },
    { additionalProperties: s.json() },
  );
