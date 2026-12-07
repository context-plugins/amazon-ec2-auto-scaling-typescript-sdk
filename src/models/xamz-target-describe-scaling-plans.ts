import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeScalingPlans = {
  AnyScaleScalingPlannerFrontendServiceDescribeScalingPlans:
    "AnyScaleScalingPlannerFrontendService.DescribeScalingPlans",
} as const;
export type XAmzTargetDescribeScalingPlans =
  | (typeof XAmzTargetDescribeScalingPlans)[keyof typeof XAmzTargetDescribeScalingPlans]
  | (string & {});

export const xAmzTargetDescribeScalingPlansSchema: EnumSchema<XAmzTargetDescribeScalingPlans> =
  s.enumOf<XAmzTargetDescribeScalingPlans>(XAmzTargetDescribeScalingPlans);
