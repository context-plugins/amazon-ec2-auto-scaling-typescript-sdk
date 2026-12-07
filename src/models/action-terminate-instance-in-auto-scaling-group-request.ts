import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionTerminateInstanceInAutoScalingGroupRequest = {
  /** @default "TerminateInstanceInAutoScalingGroup" */
  action?: "TerminateInstanceInAutoScalingGroup";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** The ID of the instance. */
  instanceId?: string;
  /**
   * The IDs of the instances. You can specify up to 100 instances. This parameter requires that you
   * also specify AutoScalingGroupName.
   */
  instanceIds?: string[];
  /** The name of the Auto Scaling group. Required when using InstanceIds. */
  autoScalingGroupName?: string;
  /**
   * Indicates whether terminating the instance also decrements the size of the Auto Scaling group.
   */
  shouldDecrementDesiredCapacity: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionTerminateInstanceInAutoScalingGroupRequestSchema: Schema<ActionTerminateInstanceInAutoScalingGroupRequest> =
  s.object<ActionTerminateInstanceInAutoScalingGroupRequest>(
    {
      action: s.defaulted(
        s.literal("TerminateInstanceInAutoScalingGroup"),
        "TerminateInstanceInAutoScalingGroup",
      ),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      instanceId: s.optional(s.string()),
      instanceIds: s.optional(s.array(s.string())),
      autoScalingGroupName: s.optional(s.string()),
      shouldDecrementDesiredCapacity: s.boolean(),
      _keysMap: {
        action: "Action",
        version: "Version",
        instanceId: "InstanceId",
        instanceIds: "InstanceIds",
        autoScalingGroupName: "AutoScalingGroupName",
        shouldDecrementDesiredCapacity: "ShouldDecrementDesiredCapacity",
      },
    },
    { additionalProperties: s.json() },
  );
