import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountSettingSchema, type AccountSetting } from "./account-setting.js";

export type DescribeAccountSettingsAnswer = {
  /** Information about the account settings. */
  settings?: AccountSetting[];
  /**
   * A string that indicates that the response contains more items than can be returned in a single
   * response. To receive additional items, specify this string for the NextToken value when
   * requesting the next set of items. This value is null when there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAccountSettingsAnswerSchema: Schema<DescribeAccountSettingsAnswer> =
  s.object<DescribeAccountSettingsAnswer>(
    {
      settings: s.optional(s.array(s.lazy(() => accountSettingSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        settings: "Settings",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
