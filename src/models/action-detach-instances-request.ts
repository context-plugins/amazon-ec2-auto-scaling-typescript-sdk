import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDetachInstancesRequest = {
  /** @default "DetachInstances" */
  action?: "DetachInstances";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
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

export const actionDetachInstancesRequestSchema: Schema<ActionDetachInstancesRequest> =
  s.object<ActionDetachInstancesRequest>(
    {
      action: s.defaulted(s.literal("DetachInstances"), "DetachInstances"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      instanceIds: s.optional(s.array(s.string())),
      autoScalingGroupName: s.string(),
      shouldDecrementDesiredCapacity: s.boolean(),
      _keysMap: {
        action: "Action",
        version: "Version",
        instanceIds: "InstanceIds",
        autoScalingGroupName: "AutoScalingGroupName",
        shouldDecrementDesiredCapacity: "ShouldDecrementDesiredCapacity",
      },
    },
    { additionalProperties: s.json() },
  );
