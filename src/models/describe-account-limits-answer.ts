import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeAccountLimitsAnswer = {
  /**
   * The maximum number of groups allowed for your account. The default is 200 groups per Region.
   */
  maxNumberOfAutoScalingGroups?: number;
  /**
   * The maximum number of launch configurations allowed for your account. The default is 200 launch
   * configurations per Region.
   */
  maxNumberOfLaunchConfigurations?: number;
  /** The current number of groups for your account. */
  numberOfAutoScalingGroups?: number;
  /** The current number of launch configurations for your account. */
  numberOfLaunchConfigurations?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAccountLimitsAnswerSchema: Schema<DescribeAccountLimitsAnswer> =
  s.object<DescribeAccountLimitsAnswer>(
    {
      maxNumberOfAutoScalingGroups: s.optional(s.int()),
      maxNumberOfLaunchConfigurations: s.optional(s.int()),
      numberOfAutoScalingGroups: s.optional(s.int()),
      numberOfLaunchConfigurations: s.optional(s.int()),
      _keysMap: {
        maxNumberOfAutoScalingGroups: "MaxNumberOfAutoScalingGroups",
        maxNumberOfLaunchConfigurations: "MaxNumberOfLaunchConfigurations",
        numberOfAutoScalingGroups: "NumberOfAutoScalingGroups",
        numberOfLaunchConfigurations: "NumberOfLaunchConfigurations",
      },
    },
    { additionalProperties: s.json() },
  );
