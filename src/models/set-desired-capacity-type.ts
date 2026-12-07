import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SetDesiredCapacityType = {
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /**
   * The desired capacity is the initial capacity of the Auto Scaling group after this operation
   * completes and the capacity it attempts to maintain.
   */
  desiredCapacity: number;
  /**
   * Indicates whether Amazon EC2 Auto Scaling waits for the cooldown period to complete before
   * initiating a scaling activity to set your Auto Scaling group to its new capacity. By default,
   * Amazon EC2 Auto Scaling does not honor the cooldown period during manual scaling activities.
   */
  honorCooldown?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setDesiredCapacityTypeSchema: Schema<SetDesiredCapacityType> = s.object<SetDesiredCapacityType>(
  {
    autoScalingGroupName: s.string(),
    desiredCapacity: s.int(),
    honorCooldown: s.optional(s.boolean()),
    _keysMap: {
      autoScalingGroupName: "AutoScalingGroupName",
      desiredCapacity: "DesiredCapacity",
      honorCooldown: "HonorCooldown",
    },
  },
  { additionalProperties: s.json() },
);
