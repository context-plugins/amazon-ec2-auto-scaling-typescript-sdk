import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the action when a termination lifecycle hook is abandoned due to failure, timeout, or
 * explicit abandonment (calling CompleteLifecycleAction). Set to retain to move instances to a
 * retained state. Set to terminate for default termination behavior. Retained instances don't count
 * toward desired capacity and remain until you call TerminateInstanceInAutoScalingGroup.
 */
export const TerminateHookAbandon = {
  Retain: "retain",
  Terminate: "terminate",
} as const;
export type TerminateHookAbandon =
  | (typeof TerminateHookAbandon)[keyof typeof TerminateHookAbandon]
  | (string & {});

export const terminateHookAbandonSchema: EnumSchema<TerminateHookAbandon> =
  s.enumOf<TerminateHookAbandon>(TerminateHookAbandon);
