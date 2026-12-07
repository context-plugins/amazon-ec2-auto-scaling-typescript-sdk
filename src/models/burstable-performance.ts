import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether burstable performance instance types are included, excluded, or required. For
 * more information, see Burstable performance instances in the Amazon EC2 User Guide. Default:
 * excluded
 */
export const BurstablePerformance = {
  Included: "included",
  Excluded: "excluded",
  Required: "required",
} as const;
export type BurstablePerformance =
  | (typeof BurstablePerformance)[keyof typeof BurstablePerformance]
  | (string & {});

export const burstablePerformanceSchema: EnumSchema<BurstablePerformance> =
  s.enumOf<BurstablePerformance>(BurstablePerformance);
