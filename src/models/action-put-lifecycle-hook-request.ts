import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionPutLifecycleHookRequest = {
  /** @default "PutLifecycleHook" */
  action?: "PutLifecycleHook";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** The name of the lifecycle hook. */
  lifecycleHookName: string;
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /**
   * The lifecycle transition. For Auto Scaling groups, there are two major lifecycle transitions.
   * To create a lifecycle hook for scale-out events, specify autoscaling:EC2_INSTANCE_LAUNCHING. To
   * create a lifecycle hook for scale-in events, specify autoscaling:EC2_INSTANCE_TERMINATING.
   * Required for new lifecycle hooks, but optional when updating existing hooks.
   */
  lifecycleTransition?: string;
  /**
   * The ARN of the IAM role that allows the Auto Scaling group to publish to the specified
   * notification target. Valid only if the notification target is an Amazon SNS topic or an Amazon
   * SQS queue. Required for new lifecycle hooks, but optional when updating existing hooks.
   */
  roleArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the notification target that Amazon EC2 Auto Scaling uses to
   * notify you when an instance is in a wait state for the lifecycle hook. You can specify either
   * an Amazon SNS topic or an Amazon SQS queue. If you specify an empty string, this overrides the
   * current ARN. This operation uses the JSON format when sending notifications to an Amazon SQS
   * queue, and an email key-value pair format when sending notifications to an Amazon SNS topic.
   * When you specify a notification target, Amazon EC2 Auto Scaling sends it a test message. Test
   * messages contain the following addit
   */
  notificationTargetArn?: string;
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionPutLifecycleHookRequestSchema: Schema<ActionPutLifecycleHookRequest> =
  s.object<ActionPutLifecycleHookRequest>(
    {
      action: s.defaulted(s.literal("PutLifecycleHook"), "PutLifecycleHook"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      lifecycleHookName: s.string(),
      autoScalingGroupName: s.string(),
      lifecycleTransition: s.optional(s.string()),
      roleArn: s.optional(s.string()),
      notificationTargetArn: s.optional(s.string()),
      notificationMetadata: s.optional(s.string()),
      heartbeatTimeout: s.optional(s.int()),
      defaultResult: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        lifecycleHookName: "LifecycleHookName",
        autoScalingGroupName: "AutoScalingGroupName",
        lifecycleTransition: "LifecycleTransition",
        roleArn: "RoleARN",
        notificationTargetArn: "NotificationTargetARN",
        notificationMetadata: "NotificationMetadata",
        heartbeatTimeout: "HeartbeatTimeout",
        defaultResult: "DefaultResult",
      },
    },
    { additionalProperties: s.json() },
  );
