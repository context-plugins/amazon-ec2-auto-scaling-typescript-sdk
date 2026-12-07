import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LifecycleHook = {
  /** The name of the lifecycle hook. */
  lifecycleHookName?: string;
  /** The name of the Auto Scaling group for the lifecycle hook. */
  autoScalingGroupName?: string;
  /**
   * The lifecycle transition. Valid values: autoscaling:EC2_INSTANCE_LAUNCHING |
   * autoscaling:EC2_INSTANCE_TERMINATING
   */
  lifecycleTransition?: string;
  /**
   * The ARN of the target that Amazon EC2 Auto Scaling sends notifications to when an instance is
   * in a wait state for the lifecycle hook.
   */
  notificationTargetArn?: string;
  /**
   * The ARN of the IAM role that allows the Auto Scaling group to publish to the specified
   * notification target (an Amazon SNS topic or an Amazon SQS queue).
   */
  roleArn?: string;
  /**
   * Additional information that is included any time Amazon EC2 Auto Scaling sends a message to the
   * notification target.
   */
  notificationMetadata?: string;
  /**
   * The maximum time, in seconds, that can elapse before the lifecycle hook times out. If the
   * lifecycle hook times out, Amazon EC2 Auto Scaling performs the action that you specified in the
   * DefaultResult property.
   */
  heartbeatTimeout?: number;
  /**
   * The maximum time, in seconds, that an instance can remain in a wait state. The maximum is
   * 172800 seconds (48 hours) or 100 times HeartbeatTimeout, whichever is smaller.
   */
  globalTimeout?: number;
  /**
   * The action the Auto Scaling group takes when the lifecycle hook timeout elapses or if an
   * unexpected failure occurs. Valid values: CONTINUE | ABANDON
   */
  defaultResult?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecycleHookSchema: Schema<LifecycleHook> = s.object<LifecycleHook>(
  {
    lifecycleHookName: s.optional(s.string()),
    autoScalingGroupName: s.optional(s.string()),
    lifecycleTransition: s.optional(s.string()),
    notificationTargetArn: s.optional(s.string()),
    roleArn: s.optional(s.string()),
    notificationMetadata: s.optional(s.string()),
    heartbeatTimeout: s.optional(s.int()),
    globalTimeout: s.optional(s.int()),
    defaultResult: s.optional(s.string()),
    _keysMap: {
      lifecycleHookName: "LifecycleHookName",
      autoScalingGroupName: "AutoScalingGroupName",
      lifecycleTransition: "LifecycleTransition",
      notificationTargetArn: "NotificationTargetARN",
      roleArn: "RoleARN",
      notificationMetadata: "NotificationMetadata",
      heartbeatTimeout: "HeartbeatTimeout",
      globalTimeout: "GlobalTimeout",
      defaultResult: "DefaultResult",
    },
  },
  { additionalProperties: s.json() },
);
