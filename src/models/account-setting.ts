import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccountSetting = {
  /**
   * The name of the account setting. Each account setting has a unique name that identifies the
   * specific feature it controls.
   */
  name?: string;
  /** The current value of the account setting. */
  value?: string;
  /**
   * The type of enforcement for the account setting. Valid values include: hard (the setting has a
   * hard enforcement date after which the setting will be enforced and cannot be modified),
   * flexible (the setting has a flexible enforcement where you can always modify the setting
   * value), and none (the setting has no enforcement and can always be modified).
   */
  enforcementType?: string;
  /**
   * The date when the account setting will be enforced. After this date, for settings with hard
   * enforcement type, you can no longer modify the setting value. This parameter is only returned
   * for settings with hard or flexible enforcement types.
   */
  enforcementDate?: Date;
  /**
   * The default value of the account setting before the enforcement date. Valid values are enabled
   * and disabled. This parameter is only returned for settings with hard or flexible enforcement
   * types.
   */
  defaultValue?: string;
  /**
   * The value that will be enforced after the enforcement date. Valid values are enabled and
   * disabled. This parameter is only returned for settings with hard or flexible enforcement types.
   */
  enforcedValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountSettingSchema: Schema<AccountSetting> = s.object<AccountSetting>(
  {
    name: s.optional(s.string()),
    value: s.optional(s.string()),
    enforcementType: s.optional(s.string()),
    enforcementDate: s.optional(s.dateTime()),
    defaultValue: s.optional(s.string()),
    enforcedValue: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      value: "Value",
      enforcementType: "EnforcementType",
      enforcementDate: "EnforcementDate",
      defaultValue: "DefaultValue",
      enforcedValue: "EnforcedValue",
    },
  },
  { additionalProperties: s.json() },
);
