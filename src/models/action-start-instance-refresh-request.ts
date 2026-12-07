import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { desiredConfigurationSchema, type DesiredConfiguration } from "./desired-configuration.js";
import { refreshPreferencesSchema, type RefreshPreferences } from "./refresh-preferences.js";
import { strategyVariantEcewffSchema, type StrategyVariantEcewff } from "./strategy-variant-ecewff.js";

export type ActionStartInstanceRefreshRequest = {
  /** @default "StartInstanceRefresh" */
  action?: "StartInstanceRefresh";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /** The strategy to use for the instance refresh. The default value is Rolling. */
  strategy?: StrategyVariantEcewff;
  desiredConfiguration?: DesiredConfiguration;
  preferences?: RefreshPreferences;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionStartInstanceRefreshRequestSchema: Schema<ActionStartInstanceRefreshRequest> =
  s.object<ActionStartInstanceRefreshRequest>(
    {
      action: s.defaulted(s.literal("StartInstanceRefresh"), "StartInstanceRefresh"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      autoScalingGroupName: s.string(),
      strategy: s.optional(s.lazy(() => strategyVariantEcewffSchema)),
      desiredConfiguration: s.optional(s.lazy(() => desiredConfigurationSchema)),
      preferences: s.optional(s.lazy(() => refreshPreferencesSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        autoScalingGroupName: "AutoScalingGroupName",
        strategy: "Strategy",
        desiredConfiguration: "DesiredConfiguration",
        preferences: "Preferences",
      },
    },
    { additionalProperties: s.json() },
  );
