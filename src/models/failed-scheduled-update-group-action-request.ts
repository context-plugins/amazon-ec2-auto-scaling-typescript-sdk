import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FailedScheduledUpdateGroupActionRequest = {
  /** The name of the scheduled action. */
  scheduledActionName: string;
  /** The error code. */
  errorCode?: string;
  /** The error message accompanying the error code. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failedScheduledUpdateGroupActionRequestSchema: Schema<FailedScheduledUpdateGroupActionRequest> =
  s.object<FailedScheduledUpdateGroupActionRequest>(
    {
      scheduledActionName: s.string(),
      errorCode: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
      _keysMap: {
        scheduledActionName: "ScheduledActionName",
        errorCode: "ErrorCode",
        errorMessage: "ErrorMessage",
      },
    },
    { additionalProperties: s.json() },
  );
