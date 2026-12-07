import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutNotificationConfigurationType = {
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /** The Amazon Resource Name (ARN) of the Amazon SNS topic. */
  topicArn: string;
  /**
   * The type of event that causes the notification to be sent. To query the notification types
   * supported by Amazon EC2 Auto Scaling, call the DescribeAutoScalingNotificationTypes API.
   */
  notificationTypes: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putNotificationConfigurationTypeSchema: Schema<PutNotificationConfigurationType> =
  s.object<PutNotificationConfigurationType>(
    {
      autoScalingGroupName: s.string(),
      topicArn: s.string(),
      notificationTypes: s.array(s.string()),
      _keysMap: {
        autoScalingGroupName: "AutoScalingGroupName",
        topicArn: "TopicARN",
        notificationTypes: "NotificationTypes",
      },
    },
    { additionalProperties: s.json() },
  );
