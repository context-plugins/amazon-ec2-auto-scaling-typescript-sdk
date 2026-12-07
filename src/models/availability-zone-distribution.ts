import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityDistributionStrategySchema,
  type CapacityDistributionStrategy,
} from "./capacity-distribution-strategy.js";

export type AvailabilityZoneDistribution = {
  /**
   * If launches fail in an Availability Zone, the following strategies are available. The default
   * is balanced-best-effort. balanced-only - If launches fail in an Availability Zone, Auto Scaling
   * will continue to attempt to launch in the unhealthy zone to preserve a balanced distribution.
   * balanced-best-effort - If launches fail in an Availability Zone, Auto Scaling will attempt to
   * launch in another healthy Availability Zone instead. reservations-then-balanced - Auto Scaling
   * will first attempt to launch into your Capacity Reservations, and then balance any remaining
   * capacity across healthy Availabili
   */
  capacityDistributionStrategy?: CapacityDistributionStrategy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const availabilityZoneDistributionSchema: Schema<AvailabilityZoneDistribution> =
  s.object<AvailabilityZoneDistribution>(
    {
      capacityDistributionStrategy: s.optional(s.lazy(() => capacityDistributionStrategySchema)),
      _keysMap: {
        capacityDistributionStrategy: "CapacityDistributionStrategy",
      },
    },
    { additionalProperties: s.json() },
  );
