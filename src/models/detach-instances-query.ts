import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetachInstancesQuery = {
  /** The IDs of the instances. You can specify up to 20 instances. */
  instanceIds?: string[];
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /**
   * Indicates whether the Auto Scaling group decrements the desired capacity value by the number of
   * instances detached.
   */
  shouldDecrementDesiredCapacity: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detachInstancesQuerySchema: Schema<DetachInstancesQuery> = s.object<DetachInstancesQuery>(
  {
    instanceIds: s.optional(s.array(s.string())),
    autoScalingGroupName: s.string(),
    shouldDecrementDesiredCapacity: s.boolean(),
    _keysMap: {
      instanceIds: "InstanceIds",
      autoScalingGroupName: "AutoScalingGroupName",
      shouldDecrementDesiredCapacity: "ShouldDecrementDesiredCapacity",
    },
  },
  { additionalProperties: s.json() },
);
