import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionEnterStandbyRequest = {
  /** @default "EnterStandby" */
  action?: "EnterStandby";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** The IDs of the instances. You can specify up to 20 instances. */
  instanceIds?: string[];
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /**
   * Indicates whether to decrement the desired capacity of the Auto Scaling group by the number of
   * instances moved to Standby mode.
   */
  shouldDecrementDesiredCapacity: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionEnterStandbyRequestSchema: Schema<ActionEnterStandbyRequest> =
  s.object<ActionEnterStandbyRequest>(
    {
      action: s.defaulted(s.literal("EnterStandby"), "EnterStandby"),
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
