import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionExitStandbyRequest = {
  /** @default "ExitStandby" */
  action?: "ExitStandby";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** The IDs of the instances. You can specify up to 20 instances. */
  instanceIds?: string[];
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionExitStandbyRequestSchema: Schema<ActionExitStandbyRequest> =
  s.object<ActionExitStandbyRequest>(
    {
      action: s.defaulted(s.literal("ExitStandby"), "ExitStandby"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      instanceIds: s.optional(s.array(s.string())),
      autoScalingGroupName: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        instanceIds: "InstanceIds",
        autoScalingGroupName: "AutoScalingGroupName",
      },
    },
    { additionalProperties: s.json() },
  );
