import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to retry asynchronously if the synchronous launch fails. Valid values are NONE
 * (default, no async retry) and RETRY_WITH_GROUP_CONFIGURATION (increase desired capacity and retry
 * with group configuration).
 */
export const RetryStrategy = {
  RetryWithGroupConfiguration: "retry-with-group-configuration",
  None: "none",
} as const;
export type RetryStrategy = (typeof RetryStrategy)[keyof typeof RetryStrategy] | (string & {});

export const retryStrategySchema: EnumSchema<RetryStrategy> = s.enumOf<RetryStrategy>(RetryStrategy);
