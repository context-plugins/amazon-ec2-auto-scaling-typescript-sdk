import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LaunchConfigurationNameType = {
  /** The name of the launch configuration. */
  launchConfigurationName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchConfigurationNameTypeSchema: Schema<LaunchConfigurationNameType> =
  s.object<LaunchConfigurationNameType>(
    {
      launchConfigurationName: s.string(),
      _keysMap: {
        launchConfigurationName: "LaunchConfigurationName",
      },
    },
    { additionalProperties: s.json() },
  );
