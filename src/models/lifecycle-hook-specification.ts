import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LifecycleHookSpecification = {
  /** The name of the lifecycle hook. */
  lifecycleHookName: string;
  /**
   * The lifecycle transition. For Auto Scaling groups, there are two major lifecycle transitions.
   * To create a lifecycle hook for scale-out events, specify autoscaling:EC2_INSTANCE_LAUNCHING. To
   * create a lifecycle hook for scale-in events, specify autoscaling:EC2_INSTANCE_TERMINATING.
   */
  lifecycleTransition: string;
  /**
   * Additional information that you want to include any time Amazon EC2 Auto Scaling sends a
   * message to the notification target.
   */
  notificationMetadata?: string;
  /**
   * The maximum time, in seconds, that can elapse before the lifecycle hook times out. The range is
   * from 30 to 7200 seconds. The default value is 3600 seconds (1 hour).
   */
  heartbeatTimeout?: number;
  /**
   * The action the Auto Scaling group takes when the lifecycle hook timeout elapses or if an
   * unexpected failure occurs. The default value is ABANDON. Valid values: CONTINUE | ABANDON
   */
  defaultResult?: string;
  /**
   * The Amazon Resource Name (ARN) of the notification target that Amazon EC2 Auto Scaling sends
   * notifications to when an instance is in a wait state for the lifecycle hook. You can specify an
   * Amazon SNS topic or an Amazon SQS queue.
   */
  notificationTargetArn?: string;
  /**
   * The ARN of the IAM role that allows the Auto Scaling group to publish to the specified
   * notification target. For information about creating this role, see Prepare to add a lifecycle
   * hook to your Auto Scaling group in the Amazon EC2 Auto Scaling User Guide. Valid only if the
   * notification target is an Amazon SNS topic or an Amazon SQS queue.
   */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecycleHookSpecificationSchema: Schema<LifecycleHookSpecification> =
  s.object<LifecycleHookSpecification>(
    {
      lifecycleHookName: s.string(),
      lifecycleTransition: s.string(),
      notificationMetadata: s.optional(s.string()),
      heartbeatTimeout: s.optional(s.int()),
      defaultResult: s.optional(s.string()),
      notificationTargetArn: s.optional(s.string()),
      roleArn: s.optional(s.string()),
      _keysMap: {
        lifecycleHookName: "LifecycleHookName",
        lifecycleTransition: "LifecycleTransition",
        notificationMetadata: "NotificationMetadata",
        heartbeatTimeout: "HeartbeatTimeout",
        defaultResult: "DefaultResult",
        notificationTargetArn: "NotificationTargetARN",
        roleArn: "RoleARN",
      },
    },
    { additionalProperties: s.json() },
  );
