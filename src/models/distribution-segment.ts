import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { targetCapacityTypeSchema, type TargetCapacityType } from "./target-capacity-type.js";

export type DistributionSegment = {
  /**
   * The capacity types to prioritize, in order. Amazon EC2 Auto Scaling attempts to launch
   * instances in the priority order of the capacity types, and within each capacity type, in the
   * order of instance types listed in your launch template Overrides. The following lists the valid
   * values: on-demand-capacity-reservation On-Demand Capacity Reservations. capacity-block Capacity
   * Blocks. interruptible-capacity-reservation Interruptible Capacity Reservations. on-demand
   * On-Demand capacity. Include this value to allow the group to fall back to On-Demand capacity
   * when the preceding capacity types are unavail
   */
  targetCapacityTypes?: TargetCapacityType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const distributionSegmentSchema: Schema<DistributionSegment> = s.object<DistributionSegment>(
  {
    targetCapacityTypes: s.optional(s.array(s.lazy(() => targetCapacityTypeSchema))),
    _keysMap: {
      targetCapacityTypes: "TargetCapacityTypes",
    },
  },
  { additionalProperties: s.json() },
);
