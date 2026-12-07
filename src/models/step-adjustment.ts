import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StepAdjustment = {
  /**
   * The lower bound for the difference between the alarm threshold and the CloudWatch metric. If
   * the metric value is above the breach threshold, the lower bound is inclusive (the metric must
   * be greater than or equal to the threshold plus the lower bound). Otherwise, it is exclusive
   * (the metric must be greater than the threshold plus the lower bound). A null value indicates
   * negative infinity.
   */
  metricIntervalLowerBound?: number;
  /**
   * The upper bound for the difference between the alarm threshold and the CloudWatch metric. If
   * the metric value is above the breach threshold, the upper bound is exclusive (the metric must
   * be less than the threshold plus the upper bound). Otherwise, it is inclusive (the metric must
   * be less than or equal to the threshold plus the upper bound). A null value indicates positive
   * infinity. The upper bound must be greater than the lower bound.
   */
  metricIntervalUpperBound?: number;
  /**
   * The amount by which to scale, based on the specified adjustment type. A positive value adds to
   * the current capacity while a negative number removes from the current capacity. For exact
   * capacity, you must specify a non-negative value.
   */
  scalingAdjustment: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stepAdjustmentSchema: Schema<StepAdjustment> = s.object<StepAdjustment>(
  {
    metricIntervalLowerBound: s.optional(s.float64()),
    metricIntervalUpperBound: s.optional(s.float64()),
    scalingAdjustment: s.int(),
    _keysMap: {
      metricIntervalLowerBound: "MetricIntervalLowerBound",
      metricIntervalUpperBound: "MetricIntervalUpperBound",
      scalingAdjustment: "ScalingAdjustment",
    },
  },
  { additionalProperties: s.json() },
);
