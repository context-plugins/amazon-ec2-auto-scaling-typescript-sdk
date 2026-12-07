import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetScalingPlanResourceForecastData = {
  AnyScaleScalingPlannerFrontendServiceGetScalingPlanResourceForecastData:
    "AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData",
} as const;
export type XAmzTargetGetScalingPlanResourceForecastData =
  | (typeof XAmzTargetGetScalingPlanResourceForecastData)[keyof typeof XAmzTargetGetScalingPlanResourceForecastData]
  | (string & {});

export const xAmzTargetGetScalingPlanResourceForecastDataSchema: EnumSchema<XAmzTargetGetScalingPlanResourceForecastData> =
  s.enumOf<XAmzTargetGetScalingPlanResourceForecastData>(XAmzTargetGetScalingPlanResourceForecastData);
