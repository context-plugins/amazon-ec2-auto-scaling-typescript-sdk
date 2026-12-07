import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteNotificationConfigurationType = {
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /** The Amazon Resource Name (ARN) of the Amazon SNS topic. */
  topicArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteNotificationConfigurationTypeSchema: Schema<DeleteNotificationConfigurationType> =
  s.object<DeleteNotificationConfigurationType>(
    {
      autoScalingGroupName: s.string(),
      topicArn: s.string(),
      _keysMap: {
        autoScalingGroupName: "AutoScalingGroupName",
        topicArn: "TopicARN",
      },
    },
    { additionalProperties: s.json() },
  );
