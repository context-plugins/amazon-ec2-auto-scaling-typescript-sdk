import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeAccountSettingsRequest = {
  /** @default "DescribeAccountSettings" */
  action?: "DescribeAccountSettings";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /**
   * The name of the account setting to describe. If you omit this parameter, all account settings
   * are described.
   */
  name?: string;
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /**
   * The maximum number of items to return with this call. The default value is 50 and the maximum
   * value is 100.
   */
  maxRecords?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeAccountSettingsRequestSchema: Schema<ActionDescribeAccountSettingsRequest> =
  s.object<ActionDescribeAccountSettingsRequest>(
    {
      action: s.defaulted(s.literal("DescribeAccountSettings"), "DescribeAccountSettings"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      name: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      maxRecords: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        name: "Name",
        nextToken: "NextToken",
        maxRecords: "MaxRecords",
      },
    },
    { additionalProperties: s.json() },
  );
