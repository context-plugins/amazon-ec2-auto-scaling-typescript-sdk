import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CapacityReservationTarget = {
  /** The Capacity Reservation IDs to launch instances into. */
  capacityReservationIds?: string[];
  /** The resource group ARNs of the Capacity Reservation to launch instances into. */
  capacityReservationResourceGroupArns?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityReservationTargetSchema: Schema<CapacityReservationTarget> =
  s.object<CapacityReservationTarget>(
    {
      capacityReservationIds: s.optional(s.array(s.string())),
      capacityReservationResourceGroupArns: s.optional(s.array(s.string())),
      _keysMap: {
        capacityReservationIds: "CapacityReservationIds",
        capacityReservationResourceGroupArns: "CapacityReservationResourceGroupArns",
      },
    },
    { additionalProperties: s.json() },
  );
