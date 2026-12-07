import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeletePolicyRequest = {
  /** @default "DeletePolicy" */
  action?: "DeletePolicy";
  /** @default "2011-01-01" */
  version?: "2011-01-01";
  /** The name of the Auto Scaling group. */
  autoScalingGroupName?: string;
  /** The name or Amazon Resource Name (ARN) of the policy. */
  policyName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeletePolicyRequestSchema: Schema<ActionDeletePolicyRequest> =
  s.object<ActionDeletePolicyRequest>(
    {
      action: s.defaulted(s.literal("DeletePolicy"), "DeletePolicy"),
      version: s.defaulted(s.literal("2011-01-01"), "2011-01-01"),
      autoScalingGroupName: s.optional(s.string()),
      policyName: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        autoScalingGroupName: "AutoScalingGroupName",
        policyName: "PolicyName",
      },
    },
    { additionalProperties: s.json() },
  );
