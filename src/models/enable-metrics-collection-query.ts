import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnableMetricsCollectionQuery = {
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /**
   * Identifies the metrics to enable. You can specify one or more of the following metrics:
   * GroupMinSize GroupMaxSize GroupDesiredCapacity GroupInServiceInstances GroupPendingInstances
   * GroupStandbyInstances GroupTerminatingInstances GroupTotalInstances GroupInServiceCapacity
   * GroupPendingCapacity GroupStandbyCapacity GroupTerminatingCapacity GroupTotalCapacity
   * WarmPoolDesiredCapacity WarmPoolWarmedCapacity WarmPoolPendingCapacity
   * WarmPoolTerminatingCapacity WarmPoolTotalCapacity GroupAndWarmPoolDesiredCapacity
   * GroupAndWarmPoolTotalCapacity If you specify Granularity and don't specify any metrics, a
   */
  metrics?: string[];
  /**
   * The frequency at which Amazon EC2 Auto Scaling sends aggregated data to CloudWatch. The only
   * valid value is 1Minute.
   */
  granularity: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableMetricsCollectionQuerySchema: Schema<EnableMetricsCollectionQuery> =
  s.object<EnableMetricsCollectionQuery>(
    {
      autoScalingGroupName: s.string(),
      metrics: s.optional(s.array(s.string())),
      granularity: s.string(),
      _keysMap: {
        autoScalingGroupName: "AutoScalingGroupName",
        metrics: "Metrics",
        granularity: "Granularity",
      },
    },
    { additionalProperties: s.json() },
  );
