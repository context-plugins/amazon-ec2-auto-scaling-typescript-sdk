import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { terminateHookAbandonSchema, type TerminateHookAbandon } from "./terminate-hook-abandon.js";

export type RetentionTriggers = {
  /**
   * Specifies the action when a termination lifecycle hook is abandoned due to failure, timeout, or
   * explicit abandonment (calling CompleteLifecycleAction). Set to retain to move instances to a
   * retained state. Set to terminate for default termination behavior. Retained instances don't
   * count toward desired capacity and remain until you call TerminateInstanceInAutoScalingGroup.
   */
  terminateHookAbandon?: TerminateHookAbandon;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retentionTriggersSchema: Schema<RetentionTriggers> = s.object<RetentionTriggers>(
  {
    terminateHookAbandon: s.optional(s.lazy(() => terminateHookAbandonSchema)),
    _keysMap: {
      terminateHookAbandon: "TerminateHookAbandon",
    },
  },
  { additionalProperties: s.json() },
);
