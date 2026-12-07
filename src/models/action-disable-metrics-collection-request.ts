import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDisableMetricsCollectionRequest = {
  /** @default "DisableMetricsCollection" */
  action?: "DisableMetricsCollection";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /**
   * Identifies the metrics to disable. You can specify one or more of the following metrics:
   * GroupMinSize GroupMaxSize GroupDesiredCapacity GroupInServiceInstances GroupPendingInstances
   * GroupStandbyInstances GroupTerminatingInstances GroupTotalInstances GroupInServiceCapacity
   * GroupPendingCapacity GroupStandbyCapacity GroupTerminatingCapacity GroupTotalCapacity
   * WarmPoolDesiredCapacity WarmPoolWarmedCapacity WarmPoolPendingCapacity
   * WarmPoolTerminatingCapacity WarmPoolTotalCapacity GroupAndWarmPoolDesiredCapacity
   * GroupAndWarmPoolTotalCapacity If you omit this property, all metrics are disabled. For m
   */
  metrics?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDisableMetricsCollectionRequestSchema: Schema<ActionDisableMetricsCollectionRequest> =
  s.object<ActionDisableMetricsCollectionRequest>(
    {
      action: s.defaulted(s.literal("DisableMetricsCollection"), "DisableMetricsCollection"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      autoScalingGroupName: s.string(),
      metrics: s.optional(s.array(s.string())),
      _keysMap: {
        action: "Action",
        version: "Version",
        autoScalingGroupName: "AutoScalingGroupName",
        metrics: "Metrics",
      },
    },
    { additionalProperties: s.json() },
  );
