import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeAutoScalingNotificationTypesAnswer = {
  /** The notification types. */
  autoScalingNotificationTypes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAutoScalingNotificationTypesAnswerSchema: Schema<DescribeAutoScalingNotificationTypesAnswer> =
  s.object<DescribeAutoScalingNotificationTypesAnswer>(
    {
      autoScalingNotificationTypes: s.optional(s.array(s.string())),
      _keysMap: {
        autoScalingNotificationTypes: "AutoScalingNotificationTypes",
      },
    },
    { additionalProperties: s.json() },
  );
