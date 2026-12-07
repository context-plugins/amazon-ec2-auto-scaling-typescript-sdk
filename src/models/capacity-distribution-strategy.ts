import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If launches fail in an Availability Zone, the following strategies are available. The default is
 * balanced-best-effort. balanced-only - If launches fail in an Availability Zone, Auto Scaling will
 * continue to attempt to launch in the unhealthy zone to preserve a balanced distribution.
 * balanced-best-effort - If launches fail in an Availability Zone, Auto Scaling will attempt to
 * launch in another healthy Availability Zone instead. reservations-then-balanced - Auto Scaling
 * will first attempt to launch into your Capacity Reservations, and then balance any remaining
 * capacity across healthy Availabili
 */
export const CapacityDistributionStrategy = {
  BalancedOnly: "balanced-only",
  BalancedBestEffort: "balanced-best-effort",
  ReservationsThenBalanced: "reservations-then-balanced",
} as const;
export type CapacityDistributionStrategy =
  | (typeof CapacityDistributionStrategy)[keyof typeof CapacityDistributionStrategy]
  | (string & {});

export const capacityDistributionStrategySchema: EnumSchema<CapacityDistributionStrategy> =
  s.enumOf<CapacityDistributionStrategy>(CapacityDistributionStrategy);
