import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetricCollectionType = {
  /**
   * One of the following metrics: GroupMinSize GroupMaxSize GroupDesiredCapacity
   * GroupInServiceInstances GroupPendingInstances GroupStandbyInstances GroupTerminatingInstances
   * GroupTotalInstances GroupInServiceCapacity GroupPendingCapacity GroupStandbyCapacity
   * GroupTerminatingCapacity GroupTotalCapacity WarmPoolDesiredCapacity WarmPoolWarmedCapacity
   * WarmPoolPendingCapacity WarmPoolTerminatingCapacity WarmPoolTotalCapacity
   * GroupAndWarmPoolDesiredCapacity GroupAndWarmPoolTotalCapacity
   */
  metric?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricCollectionTypeSchema: Schema<MetricCollectionType> = s.object<MetricCollectionType>(
  {
    metric: s.optional(s.string()),
    _keysMap: {
      metric: "Metric",
    },
  },
  { additionalProperties: s.json() },
);
