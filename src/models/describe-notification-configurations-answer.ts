import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  notificationConfigurationSchema,
  type NotificationConfiguration,
} from "./notification-configuration.js";

export type DescribeNotificationConfigurationsAnswer = {
  /** The notification configurations. */
  notificationConfigurations: NotificationConfiguration[];
  /**
   * A string that indicates that the response contains more items than can be returned in a single
   * response. To receive additional items, specify this string for the NextToken value when
   * requesting the next set of items. This value is null when there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeNotificationConfigurationsAnswerSchema: Schema<DescribeNotificationConfigurationsAnswer> =
  s.object<DescribeNotificationConfigurationsAnswer>(
    {
      notificationConfigurations: s.array(s.lazy(() => notificationConfigurationSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        notificationConfigurations: "NotificationConfigurations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
