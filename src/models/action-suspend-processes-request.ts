import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionSuspendProcessesRequest = {
  /** @default "SuspendProcesses" */
  action?: "SuspendProcesses";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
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

export const actionSuspendProcessesRequestSchema: Schema<ActionSuspendProcessesRequest> =
  s.object<ActionSuspendProcessesRequest>(
    {
      action: s.defaulted(s.literal("SuspendProcesses"), "SuspendProcesses"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      autoScalingGroupName: s.string(),
      scalingProcesses: s.optional(s.array(s.string())),
      _keysMap: {
        action: "Action",
        version: "Version",
        autoScalingGroupName: "AutoScalingGroupName",
        scalingProcesses: "ScalingProcesses",
      },
    },
    { additionalProperties: s.json() },
  );
