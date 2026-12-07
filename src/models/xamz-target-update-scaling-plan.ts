import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateScalingPlan = {
  AnyScaleScalingPlannerFrontendServiceUpdateScalingPlan:
    "AnyScaleScalingPlannerFrontendService.UpdateScalingPlan",
} as const;
export type XAmzTargetUpdateScalingPlan =
  | (typeof XAmzTargetUpdateScalingPlan)[keyof typeof XAmzTargetUpdateScalingPlan]
  | (string & {});

export const xAmzTargetUpdateScalingPlanSchema: EnumSchema<XAmzTargetUpdateScalingPlan> =
  s.enumOf<XAmzTargetUpdateScalingPlan>(XAmzTargetUpdateScalingPlan);
