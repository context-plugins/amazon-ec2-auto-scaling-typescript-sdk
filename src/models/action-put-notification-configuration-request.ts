import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionPutNotificationConfigurationRequest = {
  /** @default "PutNotificationConfiguration" */
  action?: "PutNotificationConfiguration";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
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

export const actionPutNotificationConfigurationRequestSchema: Schema<ActionPutNotificationConfigurationRequest> =
  s.object<ActionPutNotificationConfigurationRequest>(
    {
      action: s.defaulted(s.literal("PutNotificationConfiguration"), "PutNotificationConfiguration"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      autoScalingGroupName: s.string(),
      topicArn: s.string(),
      notificationTypes: s.array(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        autoScalingGroupName: "AutoScalingGroupName",
        topicArn: "TopicARN",
        notificationTypes: "NotificationTypes",
      },
    },
    { additionalProperties: s.json() },
  );
