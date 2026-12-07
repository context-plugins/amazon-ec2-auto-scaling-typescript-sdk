import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecordLifecycleActionHeartbeatType = {
  /** The name of the lifecycle hook. */
  lifecycleHookName: string;
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /**
   * A token that uniquely identifies a specific lifecycle action associated with an instance.
   * Amazon EC2 Auto Scaling sends this token to the notification target that you specified when you
   * created the lifecycle hook.
   */
  lifecycleActionToken?: string;
  /** The ID of the instance. */
  instanceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordLifecycleActionHeartbeatTypeSchema: Schema<RecordLifecycleActionHeartbeatType> =
  s.object<RecordLifecycleActionHeartbeatType>(
    {
      lifecycleHookName: s.string(),
      autoScalingGroupName: s.string(),
      lifecycleActionToken: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      _keysMap: {
        lifecycleHookName: "LifecycleHookName",
        autoScalingGroupName: "AutoScalingGroupName",
        lifecycleActionToken: "LifecycleActionToken",
        instanceId: "InstanceId",
      },
    },
    { additionalProperties: s.json() },
  );
