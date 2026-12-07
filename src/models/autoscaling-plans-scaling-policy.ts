import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoscalingPlansTargetTrackingConfigurationSchema,
  type AutoscalingPlansTargetTrackingConfiguration,
} from "./autoscaling-plans-target-tracking-configuration.js";

export type AutoscalingPlansScalingPolicy = {
  /** The name of the scaling policy. */
  policyName: string;
  /** The type of scaling policy. @default "TargetTrackingScaling" */
  policyType?: "TargetTrackingScaling";
  targetTrackingConfiguration?: AutoscalingPlansTargetTrackingConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoscalingPlansScalingPolicySchema: Schema<AutoscalingPlansScalingPolicy> =
  s.object<AutoscalingPlansScalingPolicy>(
    {
      policyName: s.string(),
      policyType: s.defaulted(s.literal("TargetTrackingScaling"), "TargetTrackingScaling"),
      targetTrackingConfiguration: s.optional(
        s.lazy(() => autoscalingPlansTargetTrackingConfigurationSchema),
      ),
      _keysMap: {
        policyName: "PolicyName",
        policyType: "PolicyType",
        targetTrackingConfiguration: "TargetTrackingConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
