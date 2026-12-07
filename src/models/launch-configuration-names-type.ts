import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LaunchConfigurationNamesType = {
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

export const launchConfigurationNamesTypeSchema: Schema<LaunchConfigurationNamesType> =
  s.object<LaunchConfigurationNamesType>(
    {
      launchConfigurationNames: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      maxRecords: s.optional(s.int()),
      _keysMap: {
        launchConfigurationNames: "LaunchConfigurationNames",
        nextToken: "NextToken",
        maxRecords: "MaxRecords",
      },
    },
    { additionalProperties: s.json() },
  );
