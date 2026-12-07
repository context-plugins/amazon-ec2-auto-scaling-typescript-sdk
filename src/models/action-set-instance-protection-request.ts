import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionSetInstanceProtectionRequest = {
  /** @default "SetInstanceProtection" */
  action?: "SetInstanceProtection";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** One or more instance IDs. You can specify up to 50 instances. */
  instanceIds: string[];
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /**
   * Indicates whether the instance is protected from termination by Amazon EC2 Auto Scaling when
   * scaling in.
   */
  protectedFromScaleIn: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionSetInstanceProtectionRequestSchema: Schema<ActionSetInstanceProtectionRequest> =
  s.object<ActionSetInstanceProtectionRequest>(
    {
      action: s.defaulted(s.literal("SetInstanceProtection"), "SetInstanceProtection"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      instanceIds: s.array(s.string()),
      autoScalingGroupName: s.string(),
      protectedFromScaleIn: s.boolean(),
      _keysMap: {
        action: "Action",
        version: "Version",
        instanceIds: "InstanceIds",
        autoScalingGroupName: "AutoScalingGroupName",
        protectedFromScaleIn: "ProtectedFromScaleIn",
      },
    },
    { additionalProperties: s.json() },
  );
