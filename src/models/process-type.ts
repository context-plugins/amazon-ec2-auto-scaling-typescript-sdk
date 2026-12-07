import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProcessType = {
  /**
   * One of the following processes: Launch Terminate AddToLoadBalancer AlarmNotification
   * AZRebalance HealthCheck InstanceRefresh ReplaceUnhealthy ScheduledActions
   */
  processName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const processTypeSchema: Schema<ProcessType> = s.object<ProcessType>(
  {
    processName: s.string(),
    _keysMap: {
      processName: "ProcessName",
    },
  },
  { additionalProperties: s.json() },
);
