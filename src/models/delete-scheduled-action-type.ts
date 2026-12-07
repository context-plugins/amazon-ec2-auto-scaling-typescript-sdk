import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteScheduledActionType = {
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /** The name of the action to delete. */
  scheduledActionName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteScheduledActionTypeSchema: Schema<DeleteScheduledActionType> =
  s.object<DeleteScheduledActionType>(
    {
      autoScalingGroupName: s.string(),
      scheduledActionName: s.string(),
      _keysMap: {
        autoScalingGroupName: "AutoScalingGroupName",
        scheduledActionName: "ScheduledActionName",
      },
    },
    { additionalProperties: s.json() },
  );
