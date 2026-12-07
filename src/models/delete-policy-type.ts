import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeletePolicyType = {
  /** The name of the Auto Scaling group. */
  autoScalingGroupName?: string;
  /** The name or Amazon Resource Name (ARN) of the policy. */
  policyName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePolicyTypeSchema: Schema<DeletePolicyType> = s.object<DeletePolicyType>(
  {
    autoScalingGroupName: s.optional(s.string()),
    policyName: s.string(),
    _keysMap: {
      autoScalingGroupName: "AutoScalingGroupName",
      policyName: "PolicyName",
    },
  },
  { additionalProperties: s.json() },
);
