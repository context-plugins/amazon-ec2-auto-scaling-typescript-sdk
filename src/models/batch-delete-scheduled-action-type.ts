import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchDeleteScheduledActionType = {
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /** The names of the scheduled actions to delete. The maximum number allowed is 50. */
  scheduledActionNames: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteScheduledActionTypeSchema: Schema<BatchDeleteScheduledActionType> =
  s.object<BatchDeleteScheduledActionType>(
    {
      autoScalingGroupName: s.string(),
      scheduledActionNames: s.array(s.string()),
      _keysMap: {
        autoScalingGroupName: "AutoScalingGroupName",
        scheduledActionNames: "ScheduledActionNames",
      },
    },
    { additionalProperties: s.json() },
  );
