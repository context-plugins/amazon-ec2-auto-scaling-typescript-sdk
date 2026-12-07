import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceSchema, type Instance } from "./instance.js";
import { warmPoolConfigurationSchema, type WarmPoolConfiguration } from "./warm-pool-configuration.js";

export type DescribeWarmPoolAnswer = {
  warmPoolConfiguration?: WarmPoolConfiguration;
  /** The instances that are currently in the warm pool. */
  instances?: Instance[];
  /**
   * This string indicates that the response contains more items than can be returned in a single
   * response. To receive additional items, specify this string for the NextToken value when
   * requesting the next set of items. This value is null when there are no more items to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeWarmPoolAnswerSchema: Schema<DescribeWarmPoolAnswer> = s.object<DescribeWarmPoolAnswer>(
  {
    warmPoolConfiguration: s.optional(s.lazy(() => warmPoolConfigurationSchema)),
    instances: s.optional(s.array(s.lazy(() => instanceSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      warmPoolConfiguration: "WarmPoolConfiguration",
      instances: "Instances",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
