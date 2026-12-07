import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The capacity reservation preference. The following options are available:
 * capacity-reservations-only - Auto Scaling will only launch instances into a Capacity Reservation
 * or Capacity Reservation resource group. If capacity isn't available, instances will fail to
 * launch. capacity-reservations-first - Auto Scaling will try to launch instances into a Capacity
 * Reservation or Capacity Reservation resource group first. If capacity isn't available, instances
 * will run in On-Demand capacity. none - Auto Scaling will not launch instances into a Capacity
 * Reservation. Instances will run in On-Demand capac
 */
export const CapacityReservationPreference = {
  CapacityReservationsOnly: "capacity-reservations-only",
  CapacityReservationsFirst: "capacity-reservations-first",
  None: "none",
  Default: "default",
} as const;
export type CapacityReservationPreference =
  | (typeof CapacityReservationPreference)[keyof typeof CapacityReservationPreference]
  | (string & {});

export const capacityReservationPreferenceSchema: EnumSchema<CapacityReservationPreference> =
  s.enumOf<CapacityReservationPreference>(CapacityReservationPreference);
