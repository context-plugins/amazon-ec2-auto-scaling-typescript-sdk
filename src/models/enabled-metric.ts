import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnabledMetric = {
  /**
   * One of the following metrics: GroupMinSize GroupMaxSize GroupDesiredCapacity
   * GroupInServiceInstances GroupPendingInstances GroupStandbyInstances GroupTerminatingInstances
   * GroupTotalInstances GroupInServiceCapacity GroupPendingCapacity GroupStandbyCapacity
   * GroupTerminatingCapacity GroupTotalCapacity WarmPoolDesiredCapacity WarmPoolWarmedCapacity
   * WarmPoolPendingCapacity WarmPoolTerminatingCapacity WarmPoolTotalCapacity
   * GroupAndWarmPoolDesiredCapacity GroupAndWarmPoolTotalCapacity For more information, see Amazon
   * CloudWatch metrics for Amazon EC2 Auto Scaling in the Amazon EC2 Auto Scaling User G
   */
  metric?: string;
  /** The granularity of the metric. The only valid value is 1Minute. */
  granularity?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enabledMetricSchema: Schema<EnabledMetric> = s.object<EnabledMetric>(
  {
    metric: s.optional(s.string()),
    granularity: s.optional(s.string()),
    _keysMap: {
      metric: "Metric",
      granularity: "Granularity",
    },
  },
  { additionalProperties: s.json() },
);
