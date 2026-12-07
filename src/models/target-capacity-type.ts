import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TargetCapacityType = {
  OnDemandCapacityReservation: "on-demand-capacity-reservation",
  CapacityBlock: "capacity-block",
  InterruptibleCapacityReservation: "interruptible-capacity-reservation",
  OnDemand: "on-demand",
} as const;
export type TargetCapacityType = (typeof TargetCapacityType)[keyof typeof TargetCapacityType] | (string & {});

export const targetCapacityTypeSchema: EnumSchema<TargetCapacityType> =
  s.enumOf<TargetCapacityType>(TargetCapacityType);
