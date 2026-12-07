import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteLaunchConfigurationRequest = {
  /** @default "DeleteLaunchConfiguration" */
  action?: "DeleteLaunchConfiguration";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** The name of the launch configuration. */
  launchConfigurationName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteLaunchConfigurationRequestSchema: Schema<ActionDeleteLaunchConfigurationRequest> =
  s.object<ActionDeleteLaunchConfigurationRequest>(
    {
      action: s.defaulted(s.literal("DeleteLaunchConfiguration"), "DeleteLaunchConfiguration"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      launchConfigurationName: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        launchConfigurationName: "LaunchConfigurationName",
      },
    },
    { additionalProperties: s.json() },
  );
