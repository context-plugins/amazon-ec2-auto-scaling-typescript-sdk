import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  failedScheduledUpdateGroupActionRequestSchema,
  type FailedScheduledUpdateGroupActionRequest,
} from "./failed-scheduled-update-group-action-request.js";

export type BatchDeleteScheduledActionAnswer = {
  /** The names of the scheduled actions that could not be deleted, including an error message. */
  failedScheduledActions?: FailedScheduledUpdateGroupActionRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteScheduledActionAnswerSchema: Schema<BatchDeleteScheduledActionAnswer> =
  s.object<BatchDeleteScheduledActionAnswer>(
    {
      failedScheduledActions: s.optional(
        s.array(s.lazy(() => failedScheduledUpdateGroupActionRequestSchema)),
      ),
      _keysMap: {
        failedScheduledActions: "FailedScheduledActions",
      },
    },
    { additionalProperties: s.json() },
  );
