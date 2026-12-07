import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionCompleteLifecycleActionRequest = {
  /** @default "CompleteLifecycleAction" */
  action?: "CompleteLifecycleAction";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** The name of the lifecycle hook. */
  lifecycleHookName: string;
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /**
   * A universally unique identifier (UUID) that identifies a specific lifecycle action associated
   * with an instance. Amazon EC2 Auto Scaling sends this token to the notification target you
   * specified when you created the lifecycle hook.
   */
  lifecycleActionToken?: string;
  /** The action for the group to take. You can specify either CONTINUE or ABANDON. */
  lifecycleActionResult: string;
  /** The ID of the instance. */
  instanceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCompleteLifecycleActionRequestSchema: Schema<ActionCompleteLifecycleActionRequest> =
  s.object<ActionCompleteLifecycleActionRequest>(
    {
      action: s.defaulted(s.literal("CompleteLifecycleAction"), "CompleteLifecycleAction"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      lifecycleHookName: s.string(),
      autoScalingGroupName: s.string(),
      lifecycleActionToken: s.optional(s.string()),
      lifecycleActionResult: s.string(),
      instanceId: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        lifecycleHookName: "LifecycleHookName",
        autoScalingGroupName: "AutoScalingGroupName",
        lifecycleActionToken: "LifecycleActionToken",
        lifecycleActionResult: "LifecycleActionResult",
        instanceId: "InstanceId",
      },
    },
    { additionalProperties: s.json() },
  );
