import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutAccountSettingType = {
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

export const putAccountSettingTypeSchema: Schema<PutAccountSettingType> = s.object<PutAccountSettingType>(
  {
    name: s.string(),
    value: s.string(),
    _keysMap: {
      name: "Name",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
