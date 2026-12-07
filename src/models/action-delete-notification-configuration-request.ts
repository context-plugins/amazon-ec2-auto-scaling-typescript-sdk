import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteNotificationConfigurationRequest = {
  /** @default "DeleteNotificationConfiguration" */
  action?: "DeleteNotificationConfiguration";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /** The Amazon Resource Name (ARN) of the Amazon SNS topic. */
  topicArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteNotificationConfigurationRequestSchema: Schema<ActionDeleteNotificationConfigurationRequest> =
  s.object<ActionDeleteNotificationConfigurationRequest>(
    {
      action: s.defaulted(s.literal("DeleteNotificationConfiguration"), "DeleteNotificationConfiguration"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      autoScalingGroupName: s.string(),
      topicArn: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        autoScalingGroupName: "AutoScalingGroupName",
        topicArn: "TopicARN",
      },
    },
    { additionalProperties: s.json() },
  );
