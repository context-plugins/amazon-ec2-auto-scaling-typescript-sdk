import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Defines the behavior that should be applied if the forecast capacity approaches or exceeds the
 * maximum capacity of the Auto Scaling group. Defaults to HonorMaxCapacity if not specified. The
 * following are possible values: HonorMaxCapacity - Amazon EC2 Auto Scaling can't increase the
 * maximum capacity of the group when the forecast capacity is close to or exceeds the maximum
 * capacity. IncreaseMaxCapacity - Amazon EC2 Auto Scaling can increase the maximum capacity of the
 * group when the forecast capacity is close to or exceeds the maximum capacity. The upper limit is
 * determined by the forecasted ca
 */
export const MaxCapacityBreachBehavior = {
  HonorMaxCapacity: "HonorMaxCapacity",
  IncreaseMaxCapacity: "IncreaseMaxCapacity",
} as const;
export type MaxCapacityBreachBehavior =
  | (typeof MaxCapacityBreachBehavior)[keyof typeof MaxCapacityBreachBehavior]
  | (string & {});

export const maxCapacityBreachBehaviorSchema: EnumSchema<MaxCapacityBreachBehavior> =
  s.enumOf<MaxCapacityBreachBehavior>(MaxCapacityBreachBehavior);
