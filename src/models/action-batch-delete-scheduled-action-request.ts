import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionBatchDeleteScheduledActionRequest = {
  /** @default "BatchDeleteScheduledAction" */
  action?: "BatchDeleteScheduledAction";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /** The names of the scheduled actions to delete. The maximum number allowed is 50. */
  scheduledActionNames: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionBatchDeleteScheduledActionRequestSchema: Schema<ActionBatchDeleteScheduledActionRequest> =
  s.object<ActionBatchDeleteScheduledActionRequest>(
    {
      action: s.defaulted(s.literal("BatchDeleteScheduledAction"), "BatchDeleteScheduledAction"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      autoScalingGroupName: s.string(),
      scheduledActionNames: s.array(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        autoScalingGroupName: "AutoScalingGroupName",
        scheduledActionNames: "ScheduledActionNames",
      },
    },
    { additionalProperties: s.json() },
  );
