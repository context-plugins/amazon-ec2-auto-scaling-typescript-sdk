import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { launchConfigurationSchema, type LaunchConfiguration } from "./launch-configuration.js";

export type LaunchConfigurationsType = {
  /** The launch configurations. */
  launchConfigurations: LaunchConfiguration[];
  /**
   * A string that indicates that the response contains more items than can be returned in a single
   * response. To receive additional items, specify this string for the NextToken value when
   * requesting the next set of items. This value is null when there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchConfigurationsTypeSchema: Schema<LaunchConfigurationsType> =
  s.object<LaunchConfigurationsType>(
    {
      launchConfigurations: s.array(s.lazy(() => launchConfigurationSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        launchConfigurations: "LaunchConfigurations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
