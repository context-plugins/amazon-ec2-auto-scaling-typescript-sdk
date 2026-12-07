import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScalingProcessQuery = {
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /**
   * One or more of the following processes: Launch Terminate AddToLoadBalancer AlarmNotification
   * AZRebalance HealthCheck InstanceRefresh ReplaceUnhealthy ScheduledActions If you omit this
   * property, all processes are specified.
   */
  scalingProcesses?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scalingProcessQuerySchema: Schema<ScalingProcessQuery> = s.object<ScalingProcessQuery>(
  {
    autoScalingGroupName: s.string(),
    scalingProcesses: s.optional(s.array(s.string())),
    _keysMap: {
      autoScalingGroupName: "AutoScalingGroupName",
      scalingProcesses: "ScalingProcesses",
    },
  },
  { additionalProperties: s.json() },
);
