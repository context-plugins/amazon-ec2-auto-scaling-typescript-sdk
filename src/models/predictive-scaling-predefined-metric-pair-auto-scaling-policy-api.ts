import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  predefinedMetricTypePredictiveScalingPredefinedMetricPairSchema,
  type PredefinedMetricTypePredictiveScalingPredefinedMetricPair,
} from "./predefined-metric-type-predictive-scaling-predefined-metric-pair.js";

export type PredictiveScalingPredefinedMetricPairAutoScalingPolicyApi = {
  /**
   * Indicates which metrics to use. There are two different types of metrics for each metric type:
   * one is a load metric and one is a scaling metric. For example, if the metric type is
   * ASGCPUUtilization, the Auto Scaling group's total CPU metric is used as the load metric, and
   * the average CPU metric is used for the scaling metric.
   */
  predefinedMetricType: PredefinedMetricTypePredictiveScalingPredefinedMetricPair;
  /**
   * A label that uniquely identifies a specific Application Load Balancer target group from which
   * to determine the total and average request count served by your Auto Scaling group. You can't
   * specify a resource label unless the target group is attached to the Auto Scaling group. You
   * create the resource label by appending the final portion of the load balancer ARN and the final
   * portion of the target group ARN into a single value, separated by a forward slash (/). The
   * format of the resource label is:
   * app/my-alb/778d41231b141a0f/targetgroup/my-alb-target-group/943f017f100becff. Where: app// is
   * the fi
   */
  resourceLabel?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const predictiveScalingPredefinedMetricPairAutoScalingPolicyApiSchema: Schema<PredictiveScalingPredefinedMetricPairAutoScalingPolicyApi> =
  s.object<PredictiveScalingPredefinedMetricPairAutoScalingPolicyApi>(
    {
      predefinedMetricType: predefinedMetricTypePredictiveScalingPredefinedMetricPairSchema,
      resourceLabel: s.optional(s.string()),
      _keysMap: {
        predefinedMetricType: "PredefinedMetricType",
        resourceLabel: "ResourceLabel",
      },
    },
    { additionalProperties: s.json() },
  );
