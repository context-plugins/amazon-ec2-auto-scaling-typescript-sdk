import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteScheduledActionRequest = {
  /** @default "DeleteScheduledAction" */
  action?: "DeleteScheduledAction";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /** The name of the action to delete. */
  scheduledActionName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteScheduledActionRequestSchema: Schema<ActionDeleteScheduledActionRequest> =
  s.object<ActionDeleteScheduledActionRequest>(
    {
      action: s.defaulted(s.literal("DeleteScheduledAction"), "DeleteScheduledAction"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      autoScalingGroupName: s.string(),
      scheduledActionName: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        autoScalingGroupName: "AutoScalingGroupName",
        scheduledActionName: "ScheduledActionName",
      },
    },
    { additionalProperties: s.json() },
  );
