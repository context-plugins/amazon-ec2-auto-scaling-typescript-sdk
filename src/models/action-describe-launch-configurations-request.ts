import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeLaunchConfigurationsRequest = {
  /** @default "DescribeLaunchConfigurations" */
  action?: "DescribeLaunchConfigurations";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /**
   * The launch configuration names. If you omit this property, all launch configurations are
   * described. Array Members: Maximum number of 50 items.
   */
  launchConfigurationNames?: string[];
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

export const actionDescribeLaunchConfigurationsRequestSchema: Schema<ActionDescribeLaunchConfigurationsRequest> =
  s.object<ActionDescribeLaunchConfigurationsRequest>(
    {
      action: s.defaulted(s.literal("DescribeLaunchConfigurations"), "DescribeLaunchConfigurations"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      launchConfigurationNames: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      maxRecords: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        launchConfigurationNames: "LaunchConfigurationNames",
        nextToken: "NextToken",
        maxRecords: "MaxRecords",
      },
    },
    { additionalProperties: s.json() },
  );
