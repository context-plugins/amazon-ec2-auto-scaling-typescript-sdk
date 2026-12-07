import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  capacityReservationPreferenceSchema,
  type CapacityReservationPreference,
} from "./capacity-reservation-preference.js";
import {
  capacityReservationTargetSchema,
  type CapacityReservationTarget,
} from "./capacity-reservation-target.js";

export type CapacityReservationSpecification = {
  /**
   * The capacity reservation preference. The following options are available:
   * capacity-reservations-only - Auto Scaling will only launch instances into a Capacity
   * Reservation or Capacity Reservation resource group. If capacity isn't available, instances will
   * fail to launch. capacity-reservations-first - Auto Scaling will try to launch instances into a
   * Capacity Reservation or Capacity Reservation resource group first. If capacity isn't available,
   * instances will run in On-Demand capacity. none - Auto Scaling will not launch instances into a
   * Capacity Reservation. Instances will run in On-Demand capac
   */
  capacityReservationPreference?: CapacityReservationPreference;
  capacityReservationTarget?: CapacityReservationTarget;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityReservationSpecificationSchema: Schema<CapacityReservationSpecification> =
  s.object<CapacityReservationSpecification>(
    {
      capacityReservationPreference: s.optional(s.lazy(() => capacityReservationPreferenceSchema)),
      capacityReservationTarget: s.optional(s.lazy(() => capacityReservationTargetSchema)),
      _keysMap: {
        capacityReservationPreference: "CapacityReservationPreference",
        capacityReservationTarget: "CapacityReservationTarget",
      },
    },
    { additionalProperties: s.json() },
  );
