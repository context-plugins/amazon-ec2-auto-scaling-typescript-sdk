import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAutoScalingScalingPlanApi = {
  AnyScaleScalingPlannerFrontendServiceCreateScalingPlan:
    "AnyScaleScalingPlannerFrontendService.CreateScalingPlan",
} as const;
export type XAmzTargetAutoScalingScalingPlanApi =
  | (typeof XAmzTargetAutoScalingScalingPlanApi)[keyof typeof XAmzTargetAutoScalingScalingPlanApi]
  | (string & {});

export const xAmzTargetAutoScalingScalingPlanApiSchema: EnumSchema<XAmzTargetAutoScalingScalingPlanApi> =
  s.enumOf<XAmzTargetAutoScalingScalingPlanApi>(XAmzTargetAutoScalingScalingPlanApi);
