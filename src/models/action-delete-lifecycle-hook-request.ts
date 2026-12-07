import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteLifecycleHookRequest = {
  /** @default "DeleteLifecycleHook" */
  action?: "DeleteLifecycleHook";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** The name of the lifecycle hook. */
  lifecycleHookName: string;
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteLifecycleHookRequestSchema: Schema<ActionDeleteLifecycleHookRequest> =
  s.object<ActionDeleteLifecycleHookRequest>(
    {
      action: s.defaulted(s.literal("DeleteLifecycleHook"), "DeleteLifecycleHook"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      lifecycleHookName: s.string(),
      autoScalingGroupName: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        lifecycleHookName: "LifecycleHookName",
        autoScalingGroupName: "AutoScalingGroupName",
      },
    },
    { additionalProperties: s.json() },
  );
