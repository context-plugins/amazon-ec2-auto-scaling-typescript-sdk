import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  predefinedScalingMetricTypeSchema,
  type PredefinedScalingMetricType,
} from "./predefined-scaling-metric-type.js";

export type PredefinedScalingMetricSpecification = {
  /**
   * The metric type. The ALBRequestCountPerTarget metric type applies only to Auto Scaling groups,
   * Spot Fleet requests, and ECS services.
   */
  predefinedScalingMetricType: PredefinedScalingMetricType;
  /**
   * Identifies the resource associated with the metric type. You can't specify a resource label
   * unless the metric type is ALBRequestCountPerTarget and there is a target group for an
   * Application Load Balancer attached to the Auto Scaling group, Spot Fleet request, or ECS
   * service. You create the resource label by appending the final portion of the load balancer ARN
   * and the final portion of the target group ARN into a single value, separated by a forward slash
   * (/). The format is app///targetgroup//, where: app// is the final portion of the load balancer
   * ARN targetgroup// is the final portion of the t
   */
  resourceLabel?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const predefinedScalingMetricSpecificationSchema: Schema<PredefinedScalingMetricSpecification> =
  s.object<PredefinedScalingMetricSpecification>(
    {
      predefinedScalingMetricType: predefinedScalingMetricTypeSchema,
      resourceLabel: s.optional(s.string()),
      _keysMap: {
        predefinedScalingMetricType: "PredefinedScalingMetricType",
        resourceLabel: "ResourceLabel",
      },
    },
    { additionalProperties: s.json() },
  );
