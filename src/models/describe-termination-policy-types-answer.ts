import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeTerminationPolicyTypesAnswer = {
  /**
   * The termination policies supported by Amazon EC2 Auto Scaling: OldestInstance,
   * OldestLaunchConfiguration, NewestInstance, ClosestToNextInstanceHour, Default,
   * OldestLaunchTemplate, and AllocationStrategy.
   */
  terminationPolicyTypes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTerminationPolicyTypesAnswerSchema: Schema<DescribeTerminationPolicyTypesAnswer> =
  s.object<DescribeTerminationPolicyTypesAnswer>(
    {
      terminationPolicyTypes: s.optional(s.array(s.string())),
      _keysMap: {
        terminationPolicyTypes: "TerminationPolicyTypes",
      },
    },
    { additionalProperties: s.json() },
  );
