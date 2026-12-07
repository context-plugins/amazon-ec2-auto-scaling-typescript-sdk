import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  failedScheduledUpdateGroupActionRequestSchema,
  type FailedScheduledUpdateGroupActionRequest,
} from "./failed-scheduled-update-group-action-request.js";

export type BatchPutScheduledUpdateGroupActionAnswer = {
  /**
   * The names of the scheduled actions that could not be created or updated, including an error
   * message.
   */
  failedScheduledUpdateGroupActions?: FailedScheduledUpdateGroupActionRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchPutScheduledUpdateGroupActionAnswerSchema: Schema<BatchPutScheduledUpdateGroupActionAnswer> =
  s.object<BatchPutScheduledUpdateGroupActionAnswer>(
    {
      failedScheduledUpdateGroupActions: s.optional(
        s.array(s.lazy(() => failedScheduledUpdateGroupActionRequestSchema)),
      ),
      _keysMap: {
        failedScheduledUpdateGroupActions: "FailedScheduledUpdateGroupActions",
      },
    },
    { additionalProperties: s.json() },
  );
