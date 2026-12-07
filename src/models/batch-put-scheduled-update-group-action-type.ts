import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  scheduledUpdateGroupActionRequestSchema,
  type ScheduledUpdateGroupActionRequest,
} from "./scheduled-update-group-action-request.js";

export type BatchPutScheduledUpdateGroupActionType = {
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /** One or more scheduled actions. The maximum number allowed is 50. */
  scheduledUpdateGroupActions: ScheduledUpdateGroupActionRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchPutScheduledUpdateGroupActionTypeSchema: Schema<BatchPutScheduledUpdateGroupActionType> =
  s.object<BatchPutScheduledUpdateGroupActionType>(
    {
      autoScalingGroupName: s.string(),
      scheduledUpdateGroupActions: s.array(s.lazy(() => scheduledUpdateGroupActionRequestSchema)),
      _keysMap: {
        autoScalingGroupName: "AutoScalingGroupName",
        scheduledUpdateGroupActions: "ScheduledUpdateGroupActions",
      },
    },
    { additionalProperties: s.json() },
  );
