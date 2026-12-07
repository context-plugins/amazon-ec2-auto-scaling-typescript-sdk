import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NotificationConfiguration = {
  /** The name of the Auto Scaling group. */
  autoScalingGroupName?: string;
  /** The Amazon Resource Name (ARN) of the Amazon SNS topic. */
  topicArn?: string;
  /**
   * One of the following event notification types: autoscaling:EC2_INSTANCE_LAUNCH
   * autoscaling:EC2_INSTANCE_LAUNCH_ERROR autoscaling:EC2_INSTANCE_TERMINATE
   * autoscaling:EC2_INSTANCE_TERMINATE_ERROR autoscaling:TEST_NOTIFICATION
   */
  notificationType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notificationConfigurationSchema: Schema<NotificationConfiguration> =
  s.object<NotificationConfiguration>(
    {
      autoScalingGroupName: s.optional(s.string()),
      topicArn: s.optional(s.string()),
      notificationType: s.optional(s.string()),
      _keysMap: {
        autoScalingGroupName: "AutoScalingGroupName",
        topicArn: "TopicARN",
        notificationType: "NotificationType",
      },
    },
    { additionalProperties: s.json() },
  );
