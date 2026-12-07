import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionPutAccountSettingRequest = {
  /** @default "PutAccountSetting" */
  action?: "PutAccountSetting";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /**
   * The name of the account setting to modify. Each account setting has a unique name that
   * identifies the specific feature it controls.
   */
  name: string;
  /** The value for the account setting. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionPutAccountSettingRequestSchema: Schema<ActionPutAccountSettingRequest> =
  s.object<ActionPutAccountSettingRequest>(
    {
      action: s.defaulted(s.literal("PutAccountSetting"), "PutAccountSetting"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      name: s.string(),
      value: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        name: "Name",
        value: "Value",
      },
    },
    { additionalProperties: s.json() },
  );
