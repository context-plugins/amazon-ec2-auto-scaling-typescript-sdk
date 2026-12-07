import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  predefinedMetricTypePredictiveScalingPredefinedScalingMetricSchema,
  type PredefinedMetricTypePredictiveScalingPredefinedScalingMetric,
} from "./predefined-metric-type-predictive-scaling-predefined-scaling-metric.js";

export type PredictiveScalingPredefinedScalingMetric = {
  /** The metric type. */
  predefinedMetricType: PredefinedMetricTypePredictiveScalingPredefinedScalingMetric;
  /**
   * A label that uniquely identifies a specific Application Load Balancer target group from which
   * to determine the average request count served by your Auto Scaling group. You can't specify a
   * resource label unless the target group is attached to the Auto Scaling group. You create the
   * resource label by appending the final portion of the load balancer ARN and the final portion of
   * the target group ARN into a single value, separated by a forward slash (/). The format of the
   * resource label is:
   * app/my-alb/778d41231b141a0f/targetgroup/my-alb-target-group/943f017f100becff. Where: app// is
   * the final portio
   */
  resourceLabel?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const predictiveScalingPredefinedScalingMetricSchema: Schema<PredictiveScalingPredefinedScalingMetric> =
  s.object<PredictiveScalingPredefinedScalingMetric>(
    {
      predefinedMetricType: predefinedMetricTypePredictiveScalingPredefinedScalingMetricSchema,
      resourceLabel: s.optional(s.string()),
      _keysMap: {
        predefinedMetricType: "PredefinedMetricType",
        resourceLabel: "ResourceLabel",
      },
    },
    { additionalProperties: s.json() },
  );
