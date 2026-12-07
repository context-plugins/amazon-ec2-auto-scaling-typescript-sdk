import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteScalingPlan = {
  AnyScaleScalingPlannerFrontendServiceDeleteScalingPlan:
    "AnyScaleScalingPlannerFrontendService.DeleteScalingPlan",
} as const;
export type XAmzTargetDeleteScalingPlan =
  | (typeof XAmzTargetDeleteScalingPlan)[keyof typeof XAmzTargetDeleteScalingPlan]
  | (string & {});

export const xAmzTargetDeleteScalingPlanSchema: EnumSchema<XAmzTargetDeleteScalingPlan> =
  s.enumOf<XAmzTargetDeleteScalingPlan>(XAmzTargetDeleteScalingPlan);
