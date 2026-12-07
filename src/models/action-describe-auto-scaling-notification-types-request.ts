import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeAutoScalingNotificationTypesRequest = {
  /** @default "DescribeAutoScalingNotificationTypes" */
  action?: "DescribeAutoScalingNotificationTypes";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeAutoScalingNotificationTypesRequestSchema: Schema<ActionDescribeAutoScalingNotificationTypesRequest> =
  s.object<ActionDescribeAutoScalingNotificationTypesRequest>(
    {
      action: s.defaulted(
        s.literal("DescribeAutoScalingNotificationTypes"),
        "DescribeAutoScalingNotificationTypes",
      ),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      _keysMap: {
        action: "Action",
        version: "Version",
      },
    },
    { additionalProperties: s.json() },
  );
