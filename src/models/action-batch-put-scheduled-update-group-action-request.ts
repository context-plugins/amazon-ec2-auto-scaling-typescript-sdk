import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  scheduledUpdateGroupActionRequestSchema,
  type ScheduledUpdateGroupActionRequest,
} from "./scheduled-update-group-action-request.js";

export type ActionBatchPutScheduledUpdateGroupActionRequest = {
  /** @default "BatchPutScheduledUpdateGroupAction" */
  action?: "BatchPutScheduledUpdateGroupAction";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /** One or more scheduled actions. The maximum number allowed is 50. */
  scheduledUpdateGroupActions: ScheduledUpdateGroupActionRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionBatchPutScheduledUpdateGroupActionRequestSchema: Schema<ActionBatchPutScheduledUpdateGroupActionRequest> =
  s.object<ActionBatchPutScheduledUpdateGroupActionRequest>(
    {
      action: s.defaulted(
        s.literal("BatchPutScheduledUpdateGroupAction"),
        "BatchPutScheduledUpdateGroupAction",
      ),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      autoScalingGroupName: s.string(),
      scheduledUpdateGroupActions: s.array(s.lazy(() => scheduledUpdateGroupActionRequestSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        autoScalingGroupName: "AutoScalingGroupName",
        scheduledUpdateGroupActions: "ScheduledUpdateGroupActions",
      },
    },
    { additionalProperties: s.json() },
  );
