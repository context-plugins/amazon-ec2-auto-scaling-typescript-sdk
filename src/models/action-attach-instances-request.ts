import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionAttachInstancesRequest = {
  /** @default "AttachInstances" */
  action?: "AttachInstances";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** The IDs of the instances. You can specify up to 20 instances. */
  instanceIds?: string[];
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAttachInstancesRequestSchema: Schema<ActionAttachInstancesRequest> =
  s.object<ActionAttachInstancesRequest>(
    {
      action: s.defaulted(s.literal("AttachInstances"), "AttachInstances"),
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
