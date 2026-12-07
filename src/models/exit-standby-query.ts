import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExitStandbyQuery = {
  /** The IDs of the instances. You can specify up to 20 instances. */
  instanceIds?: string[];
  /** The name of the Auto Scaling group. */
  autoScalingGroupName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exitStandbyQuerySchema: Schema<ExitStandbyQuery> = s.object<ExitStandbyQuery>(
  {
    instanceIds: s.optional(s.array(s.string())),
    autoScalingGroupName: s.string(),
    _keysMap: {
      instanceIds: "InstanceIds",
      autoScalingGroupName: "AutoScalingGroupName",
    },
  },
  { additionalProperties: s.json() },
);
